import { copyFileSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "tsup";

const USE_CLIENT = '"use client";\n';

export default defineConfig({
    entry: { index: "src/index.ts", charts: "src/charts.ts" },
    format: ["esm"],
    dts: true,
    splitting: true,
    treeshake: true,
    clean: true,
    sourcemap: true,
    target: "es2022",
    onSuccess: async () => {
        // Composants interactifs (hooks, contexte) : utilisables tels quels dans un Server Component.
        // Ajouté après coup : le bundler retire les directives de tête de module.
        for (const file of readdirSync("dist").filter((f) => f.endsWith(".js"))) {
            const path = `dist/${file}`;
            const code = readFileSync(path, "utf8");
            if (!code.startsWith(USE_CLIENT)) writeFileSync(path, USE_CLIENT + code);
        }
        copyFileSync("src/_core/styles/lana-ui.css", "dist/lana-ui.css");
    },
});
