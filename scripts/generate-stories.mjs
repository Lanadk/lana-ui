// Génère une story Storybook par démo (src/**/demo.tsx) dans .storybook/generated/.
// Le titre vient du chemin : molecules/chart/bar-chart → « Molecules/Chart/Bar Chart ».
import fs from "node:fs";
import path from "node:path";

const SRC = path.resolve("src");
const OUT = path.resolve(".storybook/generated");

function* demos(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) yield* demos(full);
        else if (entry.name === "demo.tsx") yield full;
    }
}

const words = (segment) => segment.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

let count = 0;
for (const file of demos(SRC)) {
    const rel = path.relative(SRC, path.dirname(file)).split(path.sep);
    const title = rel.map(words).join("/");
    const importPath = `@/${rel.join("/")}/demo`;
    const story = `import Demo from "${importPath}";

export default { title: "${title}", component: Demo, parameters: { layout: "fullscreen" } };

export const Démo = {};
`;
    fs.writeFileSync(path.join(OUT, `${rel.join("--")}.stories.tsx`), story);
    count++;
}
console.log(`${count} stories générées dans .storybook/generated/`);
