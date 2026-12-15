// Régénère src/index.ts et src/charts.ts : un `export *` par module public.
// Les graphiques (MUI) vont dans l'entrée `lana-ui/charts`, le reste dans `lana-ui`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const src = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src");
const PRIVATE = /(\.test\.|\.stories\.|constants|\.mock\.|\.fixtures\.|(^|\/)demo\.tsx$|\.d\.ts$)/;
const PRIVATE_DIRS = new Set(["_demo"]);
const CHARTS = "molecules/chart/";

const main = [];
const charts = [];
function walk(dir, rel = "") {
    for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
        const relPath = rel ? `${rel}/${e.name}` : e.name;
        if (e.isDirectory()) {
            if (!PRIVATE_DIRS.has(e.name)) walk(path.join(dir, e.name), relPath);
            continue;
        }
        if (!/\.tsx?$/.test(e.name) || PRIVATE.test(relPath)) continue;
        if (rel === "" ) continue;
        const spec = `./${relPath.replace(/\.tsx?$/, "")}`;
        (relPath.startsWith(CHARTS) ? charts : main).push(`export * from "${spec}";`);
    }
}
walk(src);

const header = "// Généré par scripts/generate-barrels.mjs : ne pas modifier à la main.\n";
fs.writeFileSync(path.join(src, "index.ts"), `${header}${main.join("\n")}\n`);
fs.writeFileSync(path.join(src, "charts.ts"), `${header}${charts.join("\n")}\n`);
console.log(`index.ts : ${main.length} modules, charts.ts : ${charts.length} modules`);
