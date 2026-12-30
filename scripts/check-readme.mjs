// Compiles the ```tsx examples of the README against the sources of the library.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const readme = fs.readFileSync(path.join(root, "README.md"), "utf8").replaceAll("\r\n", "\n");

/** What the examples take from the reader's application. */
const APPLICATION = `
declare const App: () => React.ReactNode;
declare module "next/image" {
    export default function Image(props: React.ComponentProps<"img"> & { unoptimized?: boolean }): React.ReactNode;
}
`;

// In memory only, at the root: `react` is resolved as from any file of the project.
const files = new Map([[path.join(root, "readme-application.d.ts"), { text: APPLICATION, line: 0 }]]);
for (const { 1: text, index } of readme.matchAll(/^```tsx\n([\s\S]*?)^```$/gm)) {
    const line = readme.slice(0, index).split("\n").length + 1;
    // `export {}`: each example is its own module, even without an import.
    files.set(path.join(root, `readme-line-${line}.tsx`), { text: `${text}export {};\n`, line });
}
if (files.size === 1) throw new Error("No ```tsx example found in README.md");

const { config } = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);
options.paths = { ...options.paths, "lana-ui": ["./src/index.ts"], "lana-ui/charts": ["./src/charts.ts"] };

const host = ts.createCompilerHost(options);
const { fileExists, readFile, getSourceFile } = host;
const find = (name) => files.get(path.resolve(name));
host.fileExists = (name) => !!find(name) || fileExists(name);
host.readFile = (name) => find(name)?.text ?? readFile(name);
host.getSourceFile = (name, target, ...rest) => {
    const file = find(name);
    return file ? ts.createSourceFile(name, file.text, target) : getSourceFile(name, target, ...rest);
};

const program = ts.createProgram([...files.keys()], options, host);
let errors = 0;
for (const [name, { line }] of files) {
    const source = program.getSourceFile(name);
    for (const { start = 0, messageText } of [...program.getSyntacticDiagnostics(source), ...program.getSemanticDiagnostics(source)]) {
        errors++;
        console.error(`README.md:${line + source.getLineAndCharacterOfPosition(start).line} ${ts.flattenDiagnosticMessageText(messageText, "\n")}`);
    }
}
if (errors > 0) process.exit(1);
console.log(`README: ${files.size - 1} examples compile.`);
