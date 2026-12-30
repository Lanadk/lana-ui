/** @jest-environment node */
import fs from "node:fs";
import path from "node:path";

const entries = ["index.ts", "charts.ts"].map((file) => fs.readFileSync(path.join(__dirname, file), "utf8"));
const exported = entries.flatMap((source) => [...source.matchAll(/export (?:type )?\{([^}]+)\}/g)])
    .flatMap((match) => match[1]!.split(",").map((name) => name.trim().replace(/^type /, "")));

describe("public API", () => {
    it("names each export: `export *` would publish the helpers of a file", () => {
        expect(entries.filter((source) => /export \*/.test(source))).toEqual([]);
        expect(new Set(exported).size).toBe(exported.length);
    });

    it("exports no private folder", () => {
        expect(entries.flatMap((source) => source.match(/from "\.\/.*(_internal|_demo|constants|\.test).*"/g) ?? [])).toEqual([]);
    });

    it("publishes every component, unless it is in an `_internal` folder", () => {
        const components = fs.readdirSync(__dirname, { recursive: true, encoding: "utf8" })
            .filter((file) => file.endsWith("-lib.tsx") && !file.includes("_internal"))
            .flatMap((file) => {
                const name = path.basename(file, ".tsx").replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase());
                return new RegExp(`export (?:const|function) ${name}\\b`).test(fs.readFileSync(path.join(__dirname, file), "utf8")) ? [name] : [];
            });
        expect(components.length).toBeGreaterThan(80);
        expect(components.filter((name) => !exported.includes(name))).toEqual([]);
    });
});
