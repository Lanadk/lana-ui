/** @jest-environment node */
import fs from "node:fs";
import path from "node:path";

const files = fs.readdirSync(__dirname, { recursive: true, encoding: "utf8" })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => /\.tsx?$/.test(file) && !/_demo|constants|\.test\.|(^|\/)demo\.tsx$|^(index|charts)\.ts$/.test(file))
    .map((file) => ({ file, code: fs.readFileSync(path.join(__dirname, file), "utf8") }));

/** Hook, context, or a function written in place for an event: the browser has to run it. */
const NEEDS_BROWSER = /\b(use[A-Z]\w*|createContext|lazy)(<[^(]*>)?\(|\bon[A-Z]\w*=\{[^}]*=>/;
const isClient = (code: string) => /^\s*["']use client["']/.test(code);

describe('"use client"', () => {
    it("is on every file that needs the browser", () => {
        expect(files.filter(({ code }) => !isClient(code) && NEEDS_BROWSER.test(code.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, ""))).map(({ file }) => file)).toEqual([]);
    });

    it("is not on the helpers a server can call", () => {
        const helpers = ["_core/utils/", "_core/export/", "molecules/tabs/tab-panel-props.ts", "organisms/chart/chart-heights.ts", "organisms/filter-bar/filter-bar-lib.client-query.ts", "organisms/anchor-section/anchor-section-block-lib.tsx"];
        const found = files.filter(({ file }) => helpers.some((helper) => file.startsWith(helper)));
        expect(found.length).toBeGreaterThan(helpers.length);
        expect(found.filter(({ code }) => isClient(code)).map(({ file }) => file)).toEqual([]);
    });

    it("is on the labels: a Server Component gives them to LanaUIProvider, and a function only crosses as a reference", () => {
        const names = ["_core/i18n/lana-labels.ts", "_core/i18n/lana-ui-provider.tsx"];
        expect(files.filter(({ file }) => names.includes(file)).map(({ code }) => isClient(code))).toEqual([true, true]);
    });
});
