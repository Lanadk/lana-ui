/** @jest-environment node */
import fs from "node:fs";
import path from "node:path";

const files = fs.readdirSync(__dirname, { recursive: true, encoding: "utf8" }).map((file) => file.replaceAll("\\", "/")).filter((file) => file.endsWith(".css"));
const read = (file: string) => fs.readFileSync(path.join(__dirname, file), "utf8");
const entry = read("styles.css");
const components = files.filter((file) => file !== "styles.css" && !file.startsWith("_core/"));
const found = (pattern: RegExp, except = /$^/) => components.filter((file) => !except.test(file)).flatMap((file) => [...read(file).matchAll(pattern)].map(([text]) => `${file}: ${text}`));

describe("styles", () => {
    it("styles.css imports every stylesheet", () => {
        expect(components.length).toBeGreaterThan(50);
        expect(files.filter((file) => file !== "styles.css" && !entry.includes(`@import "./${file}";`))).toEqual([]);
    });

    it("a stylesheet has the name of the component next to it", () => {
        expect(components.filter((file) => !fs.existsSync(path.join(__dirname, file.replace(/\.css$/, ".tsx"))))).toEqual([]);
    });

    it("texts use the --text-* scale: only the display sizes of a page state are free", () => {
        expect(found(/font-size: \d+px/g, /page-state/)).toEqual([]);
    });

    it("corners use the --radius-* scale of Tailwind, except for the drawing of a device", () => {
        expect(found(/border-radius: (?!999px)[1-9][^;]*px/g, /device-frame|conversation-lib/)).toEqual([]);
    });

    it("layers use the --lana-z-* scale; 0 to 3 order the inside of a component", () => {
        expect(found(/z-index: (?:[4-9]|\d\d)/g)).toEqual([]);
    });
});
