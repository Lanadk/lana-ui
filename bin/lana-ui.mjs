#!/usr/bin/env node
// lana-ui init : branche lana-ui dans un projet Tailwind CSS v4.
//   npx lana-ui init [--css <fichier>] [--charts | --no-charts] [--yes]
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

  --css <fichier>   feuille CSS d'entrée (celle qui contient @import "tailwindcss")
  --charts          installe les graphiques (MUI X Charts) sans demander
  --no-charts       n'installe pas les graphiques
  --yes             accepte les choix par défaut (sans graphiques)`);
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
    const explicit = option("--css");
    if (explicit) return path.resolve(cwd, explicit);
    for (const candidate of CSS_CANDIDATES) {
        const full = path.join(cwd, candidate);
        if (fs.existsSync(full) && /@import\s+["']tailwindcss["']/.test(fs.readFileSync(full, "utf8"))) return full;
    }
    return findTailwindEntry(cwd);
}

function patchCss(cssFile, cwd) {
    const css = fs.readFileSync(cssFile, "utf8");
    const eol = css.includes("\r\n") ? "\r\n" : "\n";
    const dist = path.relative(path.dirname(cssFile), path.join(cwd, "node_modules/lana-ui/dist")).split(path.sep).join("/");
    const lines = [];
    if (!css.includes("lana-ui/styles.css")) lines.push(`@import "lana-ui/styles.css";`);
    if (!css.includes("node_modules/lana-ui/dist")) lines.push(`@source "${dist}";`);
    if (lines.length === 0) return false;

    const tailwindImport = css.match(/@import\s+["']tailwindcss["'][^;]*;[^\S\r\n]*\r?\n?/);
    const block = lines.join(eol) + eol;
    const patched = tailwindImport
        ? css.replace(tailwindImport[0], tailwindImport[0].endsWith("\n") ? tailwindImport[0] + block : tailwindImport[0] + eol + block)
        : block + css;
    fs.writeFileSync(cssFile, patched);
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
    const answer = await rl.question("Inclure les graphiques (MUI X Charts, via lana-ui/charts) ? (o/N) ");
    rl.close();
    return /^(o|oui|y|yes)$/i.test(answer.trim());
}

function install(pm, packages, cwd) {
    const verb = pm === "npm" ? "install" : "add";
    console.log(`\n> ${pm} ${verb} ${packages.join(" ")}`);
    const result = spawnSync(pm, [verb, ...packages], { cwd, stdio: "inherit", shell: process.platform === "win32" });
    if (result.status !== 0) {
        console.error(`\nÉchec de l'installation. Lancez à la main : ${pm} ${verb} ${packages.join(" ")}`);
        process.exit(result.status ?? 1);
    }
}

async function init() {
    const cwd = process.cwd();
    if (!fs.existsSync(path.join(cwd, "package.json"))) {
        console.error("Aucun package.json ici : lancez la commande à la racine du projet.");
        process.exit(1);
    }

    const deps = readDependencies(cwd);
    const withCharts = await askCharts();
    const toInstall = [];
    if (!deps["lana-ui"]) toInstall.push("lana-ui");
    if (withCharts) toInstall.push(...CHART_PEERS.filter((p) => !deps[p]));
    if (toInstall.length > 0) install(detectPackageManager(cwd), toInstall, cwd);

    const cssFile = resolveCssEntry(cwd);
    if (!cssFile) {
        console.warn(`\nFeuille CSS Tailwind introuvable. Ajoutez après @import "tailwindcss" :
  @import "lana-ui/styles.css";
  @source "<chemin vers>/node_modules/lana-ui/dist";
(ou relancez avec --css <fichier>)`);
    } else if (patchCss(cssFile, cwd)) {
        console.log(`\n${path.relative(cwd, cssFile)} : styles et @source lana-ui ajoutés.`);
    } else {
        console.log(`\n${path.relative(cwd, cssFile)} : déjà configuré.`);
    }

    console.log(`\nlana-ui est prêt.
  import { ButtonLib } from "lana-ui";${withCharts ? `\n  import { BarChartLib } from "lana-ui/charts";` : ""}`);
}

if (command === "init") {
    await init();
} else {
    usage();
    process.exit(command === undefined || command === "--help" || command === "-h" ? 0 : 1);
}
