import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { defineConfig } from "tsup";

const USE_CLIENT = /^\s*["']use client["']/;
const BARRELS = { index: "src/index.ts", charts: "src/charts.ts" };

/**
 * One output file per source module, re-exported by the barrels. An app that only imports
 * BadgeLib does not load the code highlighter with it, and a file never mixes
 * code for the browser with code a server can run.
 */
const sourceOf = (path: string) => ["", ".tsx", ".ts"].map((ext) => `${path}${ext}`).find((file) => /\.tsx?$/.test(file) && existsSync(file));

function collect(file: string, found = new Set<string>()) {
    if (found.has(file)) return found;
    found.add(file);
    for (const [, spec] of readFileSync(file, "utf8").matchAll(/(?:from |import\()"([.@]\/.+?|\.\.\/.+?)"/g)) {
        const target = sourceOf(spec!.startsWith("@/") ? spec!.replace("@", "src") : join(dirname(file), spec!).replaceAll("\\", "/"));
        if (target) collect(target, found);
    }
    return found;
}

const sources = Object.values(BARRELS).flatMap((barrel) => [...collect(barrel)].filter((file) => file !== barrel));

/** The stylesheet with its imports written in place: the application only knows one file. */
const bundleStyles = (file: string) => readFileSync(file, "utf8").replace(/@import "(.+)";\r?\n/g, (_, spec: string) => `${readFileSync(join(dirname(file), spec), "utf8")}\n`);

export default defineConfig({
    entry: { ...BARRELS, ...Object.fromEntries(sources.map((file) => [file.replace(/^src\/(.+)\.tsx?$/, "modules/$1"), file])) },
    format: ["esm"],
    dts: { entry: BARRELS },
    splitting: true,
    treeshake: true,
    clean: true,
    sourcemap: true,
    metafile: true,
    target: "es2022",
    onSuccess: async () => {
        // The bundler strips the directives: put back on the files whose source has one, and only there.
        // A Server Component can then render the others without sending them to the browser, and call the helpers.
        const { outputs } = JSON.parse(readFileSync("dist/metafile-esm.json", "utf8")) as { outputs: Record<string, { inputs: Record<string, { bytesInOutput: number }> }> };
        for (const [file, { inputs }] of Object.entries(outputs)) {
            const own = Object.keys(inputs).filter((input) => inputs[input]!.bytesInOutput > 0);
            const client = own.filter((input) => USE_CLIENT.test(readFileSync(input, "utf8")));
            if (client.length === 0 || !file.endsWith(".js")) continue;
            if (client.length < own.length) throw new Error(`${file} mixes client and server code: ${own.join(", ")}`);
            writeFileSync(file, `"use client";\n${readFileSync(file, "utf8")}`);
        }
        rmSync("dist/metafile-esm.json");
        writeFileSync("dist/lana-ui.css", bundleStyles("src/styles.css"));
    },
});
