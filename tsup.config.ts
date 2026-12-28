import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "tsup";

const USE_CLIENT = '"use client";\n';
const BARRELS = { index: "src/index.ts", charts: "src/charts.ts" };

/**
 * One output file per public module, re-exported by the barrels: an app that
 * only imports BadgeLib does not load the code highlighter with it.
 */
const modules = Object.values(BARRELS).flatMap((barrel) => [...readFileSync(barrel, "utf8").matchAll(/from "\.\/(.+)"/g)].map((m) => m[1] as string));
const moduleEntry = (path: string) => [`modules/${path}`, [".tsx", ".ts"].map((ext) => `src/${path}${ext}`).find(existsSync) as string];

export default defineConfig({
    entry: { ...BARRELS, ...Object.fromEntries(modules.map(moduleEntry)) },
    format: ["esm"],
    dts: { entry: BARRELS },
    splitting: true,
    treeshake: true,
    clean: true,
    sourcemap: true,
    target: "es2022",
    onSuccess: async () => {
        // Interactive components (hooks, context): usable as is in a Server Component.
        // Added afterwards: the bundler strips module-level directives.
        // Not on the barrels: a Server Component would then load every component.
        const files = readdirSync("dist", { recursive: true, encoding: "utf8" });
        for (const file of files.filter((f) => f.endsWith(".js") && !(f.replace(".js", "") in BARRELS))) {
            const path = `dist/${file}`;
            const code = readFileSync(path, "utf8");
            if (!code.startsWith(USE_CLIENT)) writeFileSync(path, USE_CLIENT + code);
        }
        copyFileSync("src/_core/styles/lana-ui.css", "dist/lana-ui.css");
    },
});
