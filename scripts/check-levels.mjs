// Checks the level order: a component only imports from its own level or a lower one.
// Demos, their data, constants and tests are left out: they present a component with any other.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LEVELS = [["_core", "types"], ["atoms"], ["molecules"], ["organisms"], ["template"]];
const EXCLUDED = /(^_demo\/|\.test\.|\.mock\.|constants|(^|\/)demo\.tsx$)/;
const IMPORT = /(?:\bfrom|\bimport)\s*\(?\s*["']([^"']+)["']/g;
const src = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "src");

const levelOf = (file) => LEVELS.findIndex((folders) => folders.includes(file.split("/")[0]));
const errors = [];
let checked = 0;

for (const entry of fs.readdirSync(src, { recursive: true, encoding: "utf8" })) {
    const file = entry.replaceAll("\\", "/");
    // The entry points, at the root, export every level.
    if (!/\.tsx?$/.test(file) || !file.includes("/") || EXCLUDED.test(file)) continue;
    const level = levelOf(file);
    if (level === -1) {
        errors.push(`${file}: folder outside the levels (${LEVELS.flat().join(", ")})`);
        continue;
    }
    checked++;
    for (const [, spec] of fs.readFileSync(path.join(src, file), "utf8").matchAll(IMPORT)) {
        const target = spec.startsWith("@/") ? spec.slice(2) : spec.startsWith(".") ? path.posix.join(path.posix.dirname(file), spec) : null;
        if (target && levelOf(target) > level) errors.push(`${file} imports ${target}, from a higher level`);
    }
}

if (errors.length > 0) {
    console.error(errors.join("\n"));
    process.exit(1);
}
console.log(`Levels respected (${checked} files checked).`);
