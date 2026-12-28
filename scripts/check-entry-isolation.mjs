// Checks that the main entry (dist/index.js) does not import @mui, even indirectly:
// charts must only be loaded through `lana-ui/charts`.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const STATIC_IMPORT = /(?:^|[\s;])(?:import|export)\s[^;]*?from\s*["']([^"']+)["']|(?:^|[\s;])import\s*["']([^"']+)["']/g;
const seen = new Set();
const offenders = [];

function visit(file) {
    if (seen.has(file)) return;
    seen.add(file);
    const code = fs.readFileSync(path.join(dist, file), "utf8");
    for (const m of code.matchAll(STATIC_IMPORT)) {
        const spec = m[1] ?? m[2];
        if (spec.startsWith(".")) visit(path.join(path.dirname(file), spec));
        else if (spec.startsWith("@mui/") || spec.startsWith("@emotion/")) offenders.push(`${file} → ${spec}`);
    }
}

visit("index.js");
if (offenders.length > 0) {
    console.error(`lana-ui importe MUI hors de lana-ui/charts :\n${offenders.join("\n")}`);
    process.exit(1);
}
console.log(`Main entry isolated from MUI (${seen.size} files checked).`);
