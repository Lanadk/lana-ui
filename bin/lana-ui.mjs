#!/usr/bin/env node
// lana-ui init: wires lana-ui into a Tailwind CSS v4 project.
//   npx lana-ui init [--css <file>] [--charts | --no-charts] [--yes]
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { spawnSync } from "node:child_process";

const CHART_PEERS = ["@mui/x-charts", "@mui/material", "@emotion/react", "@emotion/styled"];
const CSS_CANDIDATES = [
    "app/globals.css",
    "src/app/globals.css",
    "src/index.css",
    "src/main.css",
    "src/styles/globals.css",
    "styles/globals.css",
    "src/App.css",
];
const IGNORED_DIRS = new Set(["node_modules", ".git", ".next", "dist", "build", "out", "storybook-static"]);

const args = process.argv.slice(2);
const command = args[0];
const flag = (name) => args.includes(name);
const option = (name) => {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
};

function usage() {
    console.log(`Usage : npx lana-ui init [options]

  --css <file>      entry stylesheet (the one containing @import "tailwindcss")
  --charts          installs the charts (MUI X Charts) without asking
  --no-charts       does not install the charts
  --yes             accepts the defaults (no charts)`);
}

function fail(message) {
    console.error(message);
    process.exit(1);
}

function findTailwindEntry(dir, depth = 0) {
    if (depth > 4) return undefined;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (entry.isDirectory()) {
            if (IGNORED_DIRS.has(entry.name) || entry.name.startsWith(".")) continue;
            const found = findTailwindEntry(path.join(dir, entry.name), depth + 1);
            if (found) return found;
        } else if (entry.name.endsWith(".css")) {
            const full = path.join(dir, entry.name);
            if (/@import\s+["']tailwindcss["']/.test(fs.readFileSync(full, "utf8"))) return full;
        }
    }
    return undefined;
}

function resolveCssEntry(cwd) {
    if (flag("--css")) {
        const explicit = option("--css");
        if (!explicit || explicit.startsWith("--")) fail("--css expects a file");
        const full = path.resolve(cwd, explicit);
        if (!fs.statSync(full, { throwIfNoEntry: false })?.isFile()) fail(`Stylesheet not found: ${explicit}`);
        return full;
    }
    for (const candidate of CSS_CANDIDATES) {
        const full = path.join(cwd, candidate);
        if (fs.existsSync(full) && /@import\s+["']tailwindcss["']/.test(fs.readFileSync(full, "utf8"))) return full;
    }
    return findTailwindEntry(cwd);
}

/** Folder of the installed package: in a monorepo, it can be in a parent's `node_modules`. */
function findPackageDir(cwd) {
    for (let dir = cwd; ; dir = path.dirname(dir)) {
        const candidate = path.join(dir, "node_modules/lana-ui");
        if (fs.existsSync(candidate)) return candidate;
        if (dir === path.dirname(dir)) return path.join(cwd, "node_modules/lana-ui");
    }
}

/** The `@import` rules, up to the end of their line; an address can contain a `;`. */
function findImports(css) {
    // Comments blanked, not removed: the positions stay those of the file.
    const code = css.replace(/\/\*[\s\S]*?\*\//g, (comment) => " ".repeat(comment.length));
    const rule = /@import\s+(?:url\(\s*(?:"[^"]*"|'[^']*'|[^)]*)\s*\)|"[^"]*"|'[^']*')[^;]*;[^\S\r\n]*(?:\r?\n)?/g;
    return [...code.matchAll(rule)].map((match) => ({ text: match[0], end: match.index + match[0].length }));
}

function patchCss(cssFile, cwd) {
    let css = fs.readFileSync(cssFile, "utf8");
    const eol = css.includes("\r\n") ? "\r\n" : "\n";
    const dist = path.relative(path.dirname(cssFile), path.join(findPackageDir(cwd), "dist")).split(path.sep).join("/");
    const missingStyles = !css.includes("lana-ui/styles.css");
    const missingSource = !css.includes("node_modules/lana-ui/dist");
    if (!missingStyles && !missingSource) return false;

    const insertAt = (position, line) => {
        const before = css.slice(0, position);
        css = before + (before === "" || before.endsWith("\n") ? "" : eol) + line + eol + css.slice(position);
    };
    // The styles right after Tailwind, so that the project's own files can override them.
    if (missingStyles) insertAt(findImports(css).find(({ text }) => /["']tailwindcss["']/.test(text))?.end ?? 0, `@import "lana-ui/styles.css";`);
    // CSS expects every @import before the other rules.
    if (missingSource) insertAt(findImports(css).at(-1)?.end ?? 0, `@source "${dist}";`);
    fs.writeFileSync(cssFile, css);
    return true;
}

function detectPackageManager(cwd) {
    if (fs.existsSync(path.join(cwd, "pnpm-lock.yaml"))) return "pnpm";
    if (fs.existsSync(path.join(cwd, "yarn.lock"))) return "yarn";
    if (fs.existsSync(path.join(cwd, "bun.lock")) || fs.existsSync(path.join(cwd, "bun.lockb"))) return "bun";
    return "npm";
}

function readDependencies(cwd) {
    const pkgFile = path.join(cwd, "package.json");
    if (!fs.existsSync(pkgFile)) return {};
    const pkg = JSON.parse(fs.readFileSync(pkgFile, "utf8"));
    return { ...pkg.dependencies, ...pkg.devDependencies };
}

async function askCharts() {
    if (flag("--charts")) return true;
    if (flag("--no-charts") || flag("--yes") || !process.stdin.isTTY) return false;
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const answer = await rl.question("Include the charts (MUI X Charts, via lana-ui/charts)? (y/N) ");
    rl.close();
    return /^(y|yes)$/i.test(answer.trim());
}

function install(pm, packages, cwd) {
    const verb = pm === "npm" ? "install" : "add";
    console.log(`\n> ${pm} ${verb} ${packages.join(" ")}`);
    const result = spawnSync(pm, [verb, ...packages], { cwd, stdio: "inherit", shell: process.platform === "win32" });
    if (result.status !== 0) {
        console.error(`\nInstallation failed. Run it manually: ${pm} ${verb} ${packages.join(" ")}`);
        process.exit(result.status ?? 1);
    }
}

async function init() {
    const cwd = process.cwd();
    if (!fs.existsSync(path.join(cwd, "package.json"))) fail("No package.json here: run the command at the project root.");

    // Before installing anything: a wrong --css stops here.
    const cssFile = resolveCssEntry(cwd);
    const deps = readDependencies(cwd);
    const withCharts = await askCharts();
    const toInstall = [];
    if (!deps["lana-ui"]) toInstall.push("lana-ui");
    if (withCharts) toInstall.push(...CHART_PEERS.filter((p) => !deps[p]));
    if (toInstall.length > 0) install(detectPackageManager(cwd), toInstall, cwd);

    if (!cssFile) {
        console.warn(`\nTailwind stylesheet not found. Add after @import "tailwindcss":
  @import "lana-ui/styles.css";
  @source "<path to>/node_modules/lana-ui/dist";
(or run again with --css <file>)`);
    } else if (patchCss(cssFile, cwd)) {
        console.log(`\n${path.relative(cwd, cssFile)}: lana-ui styles and @source added.`);
    } else {
        console.log(`\n${path.relative(cwd, cssFile)}: already configured.`);
    }

    console.log(`\nlana-ui is ready.
  import { ButtonLib } from "lana-ui";${withCharts ? `\n  import { BarChartLib } from "lana-ui/charts";` : ""}`);
}

if (command === "init") {
    await init();
} else {
    usage();
    process.exit(command === undefined || command === "--help" || command === "-h" ? 0 : 1);
}
