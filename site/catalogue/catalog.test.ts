/** @jest-environment node */
import fs from "node:fs";
import path from "node:path";
import { CATALOG, ENTRIES, findEntry, matches } from "./catalog";
import { readComponentApi } from "../component-api";

const root = path.join(__dirname, "../..");
const demos = fs.readdirSync(path.join(root, "src"), { recursive: true, encoding: "utf8" })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file.endsWith("/demo.tsx"))
    .map((file) => file.replace("/demo.tsx", ""));
const paths = ENTRIES.map((entry) => entry.path);

describe("catalogue", () => {
    it("has one page per demo", () => {
        expect([...paths].sort()).toEqual([...demos].sort());
        expect(new Set(paths).size).toBe(paths.length);
    });

    it("shows a preview of each component", () => {
        // Read as text: the module loads every component, some of which Jest cannot import (ES modules).
        const source = fs.readFileSync(path.join(__dirname, "component-previews.tsx"), "utf8");
        const previews = [...source.matchAll(/^ {4}"([^"]+)": \{ width:/gm)].map((match) => match[1]);
        expect(previews.sort()).toEqual([...paths].sort());
    });

    it("only sends the reader to pages that exist", () => {
        const missing = ENTRIES.flatMap((entry) => (entry.instead ?? []).filter(({ use }) => !findEntry(use) || use === entry.path));
        expect(missing).toEqual([]);
    });

    it("only gives imports the library exports", () => {
        const api = readComponentApi(root);
        const exported = fs.readdirSync(path.join(root, "src"), { recursive: true, encoding: "utf8" })
            .filter((file) => /\.tsx?$/.test(file) && !/\.test\./.test(file))
            .map((file) => fs.readFileSync(path.join(root, "src", file), "utf8"))
            .join("\n");
        for (const entry of ENTRIES) {
            for (const name of entry.imports ?? [`${entry.name}Lib`]) {
                expect(exported).toMatch(new RegExp(`export (default )?(function|const) ${name}\\b`));
            }
            expect(api[entry.path]?.components.length).toBeGreaterThan(0);
        }
    });

    it("explains every example", () => {
        for (const page of paths) {
            const folder = path.join(root, "src", page);
            const constants = fs.readdirSync(folder).find((file) => /constants\.tsx$/.test(file))!;
            const source = fs.readFileSync(path.join(folder, constants), "utf8");
            const sections = source.slice(source.lastIndexOf("export const get"));
            const titles = sections.match(/\btitle: ".*?",\s*(description:|code:)/g) ?? [];
            expect({ page, count: titles.length > 0, unexplained: titles.filter((title) => title.endsWith("code:")) }).toEqual({ page, count: true, unexplained: [] });
        }
    });
});

describe("search", () => {
    const names = (query: string) => ENTRIES.filter((entry) => matches(entry, query)).map((entry) => entry.name);

    it("finds a component by what it is for", () => {
        expect(names("on off")).toContain("ToggleSwitch");
        expect(names("LOADING")).toContain("Spinner");
    });

    it("requires every word", () => {
        expect(names("spinner table")).toEqual([]);
    });

    it("keeps every category filled", () => {
        expect(CATALOG.filter((category) => category.entries.length === 0)).toEqual([]);
    });
});
