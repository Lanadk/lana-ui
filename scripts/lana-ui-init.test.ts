/** @jest-environment node */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BIN = path.resolve(__dirname, "../bin/lana-ui.mjs");

let root: string;
beforeEach(() => { root = fs.mkdtempSync(path.join(os.tmpdir(), "lana-ui-init-")); });
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

/** Project that already depends on lana-ui: the command installs nothing. */
function writeProject(css: string, dir = root) {
    fs.mkdirSync(path.join(dir, "src"), { recursive: true });
    fs.writeFileSync(path.join(dir, "package.json"), JSON.stringify({ dependencies: { "lana-ui": "*" } }));
    fs.writeFileSync(path.join(dir, "src/index.css"), css);
}
const init = (args: string[] = [], cwd = root) => spawnSync(process.execPath, [BIN, "init", "--yes", ...args], { cwd, encoding: "utf8" });
const readCss = (dir = root) => fs.readFileSync(path.join(dir, "src/index.css"), "utf8");

const TAILWIND = `@import "tailwindcss";\n`;
const STYLES = `@import "lana-ui/styles.css";\n`;
const SOURCE = `@source "../node_modules/lana-ui/dist";\n`;

describe("lana-ui init", () => {
    it("adds the styles and @source, once", () => {
        writeProject(`${TAILWIND}\nbody { margin: 0; }\n`);

        expect(init().status).toBe(0);
        const expected = `${TAILWIND}${STYLES}${SOURCE}\nbody { margin: 0; }\n`;
        expect(readCss()).toBe(expected);

        expect(init().stdout).toContain("already configured");
        expect(readCss()).toBe(expected);
    });

    it("puts @source after the last @import, the styles staying before the project's own", () => {
        const fonts = `@import url("https://fonts.example/css2?family=Inter:wght@400;700");\n`;
        const own = `@import "./theme.css" layer(theme);\n`;
        const rest = `/* @import "./old.css"; */\nbody { margin: 0; }\n`;
        writeProject(TAILWIND + fonts + own + rest);

        init();

        expect(readCss()).toBe(TAILWIND + STYLES + fonts + own + SOURCE + rest);
    });

    it("keeps Windows line endings and a last line without one", () => {
        writeProject(`@import "tailwindcss";\r\n@import "./theme.css";`);

        init();

        expect(readCss()).toBe(`@import "tailwindcss";\r\n@import "lana-ui/styles.css";\r\n@import "./theme.css";\r\n@source "../node_modules/lana-ui/dist";\r\n`);
    });

    it("finds the package installed higher up in a monorepo", () => {
        const app = path.join(root, "apps/site");
        writeProject(TAILWIND, app);
        fs.mkdirSync(path.join(root, "node_modules/lana-ui"), { recursive: true });

        init([], app);

        expect(readCss(app)).toContain(`@source "../../../node_modules/lana-ui/dist";`);
    });

    it.each([
        [["--css", "src/missing.css"], "Stylesheet not found: src/missing.css"],
        [["--css"], "--css expects a file"],
    ])("explains the problem with %j and changes nothing", (args, message) => {
        writeProject(TAILWIND);

        const { status, stderr } = init(args);

        expect(status).toBe(1);
        expect(stderr.trim()).toBe(message);
        expect(readCss()).toBe(TAILWIND);
    });
});
