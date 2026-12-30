import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import type { Plugin } from "vite";

/** Reference of the catalogue, read from the types and comments of `src/`: it cannot drift from the code. */
export type ApiProp = { name: string; type: string; required: boolean; description: string; defaultValue?: string };
export type ApiComponent = { name: string; description: string; from: "lana-ui" | "lana-ui/charts"; props: ApiProp[]; acceptsNative: boolean };
export type ApiFunction = { name: string; description: string; signature: string };
export type ApiType = { name: string; description: string; props: ApiProp[] };
export type ComponentApi = { components: ApiComponent[]; functions: ApiFunction[]; types: ApiType[] };

const ENTRIES = { "src/index.ts": "lana-ui", "src/charts.ts": "lana-ui/charts" } as const;

const slashes = (file: string) => file.split(path.sep).join("/");
const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

/** Folders that have a page in the catalogue, e.g. `molecules/range-stepper`. */
function demoFolders(src: string) {
    return fs.readdirSync(src, { recursive: true, encoding: "utf8" })
        .map(slashes)
        .filter((file) => file.endsWith("/demo.tsx"))
        .map((file) => file.replace("/demo.tsx", ""));
}

export function readComponentApi(root: string): Record<string, ComponentApi> {
    const src = `${slashes(path.join(root, "src"))}/`;
    const { config } = ts.readConfigFile(path.join(root, "tsconfig.json"), ts.sys.readFile);
    const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);
    const program = ts.createProgram(Object.keys(ENTRIES).map((entry) => path.join(root, entry)), options);
    const checker = program.getTypeChecker();

    const documentation = (symbol: ts.Symbol) => {
        const lines = ts.displayPartsToString(symbol.getDocumentationComment(checker)).split("\n");
        // Some comments start with the component's own name.
        return oneLine((lines[0]?.trim() === symbol.name ? lines.slice(1) : lines).join(" "));
    };
    const isDeprecated = (symbol: ts.Symbol) => symbol.getJsDocTags(checker).some((tag) => tag.name === "deprecated");
    const isOwn = (symbol: ts.Symbol) => symbol.declarations?.some((node) => slashes(node.getSourceFile().fileName).startsWith(src)) ?? false;

    function typeText(symbol: ts.Symbol, location: ts.Node) {
        const type = checker.getTypeOfSymbolAtLocation(symbol, location);
        const parts = (type.isUnion() ? type.types : [type]).filter((part) => !(part.flags & ts.TypeFlags.Undefined));
        if (parts.every((part) => part.flags & ts.TypeFlags.BooleanLike)) return "boolean";
        if (parts.length > 0 && parts.every((part) => part.isLiteral())) return parts.map((part) => checker.typeToString(part)).join(" | ");
        // As written in the source: shorter than the type once resolved.
        const node = symbol.declarations?.find((declaration) => ts.isPropertySignature(declaration))?.type;
        return oneLine(node?.getText() ?? checker.typeToString(type, location, ts.TypeFormatFlags.NoTruncation));
    }

    function readProps(type: ts.Type, location: ts.Node, defaults = new Map<string, string>()) {
        // Every member of a union: a prop can exist in only one of its forms.
        const members = type.isUnion() ? type.types : [type];
        const symbols = new Map<string, ts.Symbol>();
        for (const member of members) for (const symbol of member.getProperties()) if (!symbols.has(symbol.name)) symbols.set(symbol.name, symbol);
        const own = [...symbols.values()].filter(isOwn).filter((symbol) => typeText(symbol, location) !== "never");
        const props = own.map((symbol): ApiProp => ({
            name: symbol.name,
            type: typeText(symbol, location),
            required: members.every((member) => {
                const property = member.getProperty(symbol.name);
                return property !== undefined && !(property.flags & ts.SymbolFlags.Optional);
            }),
            description: documentation(symbol),
            defaultValue: defaults.get(symbol.name),
        }));
        return { props: props.sort((a, b) => Number(b.required) - Number(a.required)), acceptsNative: symbols.size - own.length > 20 };
    }

    /** `{ size = "medium" }` in the parameters of the component. */
    function readDefaults(declaration: ts.Declaration) {
        const fn = ts.isVariableDeclaration(declaration) ? declaration.initializer : declaration;
        const defaults = new Map<string, string>();
        if (!fn || !(ts.isFunctionDeclaration(fn) || ts.isArrowFunction(fn))) return defaults;
        const pattern = fn.parameters[0]?.name;
        if (!pattern || !ts.isObjectBindingPattern(pattern)) return defaults;
        for (const element of pattern.elements) {
            const text = element.initializer?.getText();
            if (text && text !== '""' && text !== "''") defaults.set((element.propertyName ?? element.name).getText(), text.replaceAll("'", '"'));
        }
        return defaults;
    }

    const api: Record<string, ComponentApi> = Object.fromEntries(demoFolders(src).map((folder) => [folder, { components: [], functions: [], types: [] }]));

    for (const [entry, from] of Object.entries(ENTRIES)) {
        const module = checker.getSymbolAtLocation(program.getSourceFile(path.join(root, entry))!)!;
        for (const exported of checker.getExportsOfModule(module)) {
            const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
            const declaration = symbol.declarations?.[0];
            if (!declaration || isDeprecated(symbol)) continue;
            const file = slashes(declaration.getSourceFile().fileName).replace(src, "");
            const page = Object.keys(api).find((folder) => file.startsWith(`${folder}/`));
            const target = page ? api[page] : undefined;
            if (!target) continue;

            if (symbol.flags & (ts.SymbolFlags.Interface | ts.SymbolFlags.TypeAlias)) {
                const { props } = readProps(checker.getDeclaredTypeOfSymbol(symbol), declaration);
                if (props.length > 0) target.types.push({ name: symbol.name, description: documentation(symbol), props });
                continue;
            }
            const signature = checker.getTypeOfSymbolAtLocation(symbol, declaration).getCallSignatures()[0];
            if (!signature) continue;
            if (/^[A-Z]/.test(symbol.name)) {
                const parameter = signature.getParameters()[0];
                const { props, acceptsNative } = parameter
                    ? readProps(checker.getTypeOfSymbolAtLocation(parameter, declaration), declaration, readDefaults(declaration))
                    : { props: [], acceptsNative: false };
                target.components.push({ name: symbol.name, description: documentation(symbol), from, props, acceptsNative });
            } else if (documentation(symbol)) {
                target.functions.push({ name: symbol.name, description: documentation(symbol), signature: `${symbol.name}${checker.signatureToString(signature)}` });
            }
        }
    }

    // Only the types a reader meets in the props, directly or through another type.
    for (const page of Object.values(api)) {
        const kept = new Set<ApiType>();
        const visit = (props: ApiProp[]) => {
            for (const type of page.types) {
                if (kept.has(type) || !props.some((prop) => new RegExp(`\\b${type.name}\\b`).test(prop.type))) continue;
                kept.add(type);
                visit(type.props);
            }
        };
        page.components.forEach((component) => visit(component.props));
        page.types = page.types.filter((type) => kept.has(type));
    }
    return api;
}

const ID = "virtual:component-api";

/** Gives the site `import api from "virtual:component-api"`. */
export function componentApi(root: string): Plugin {
    return {
        name: "lana-ui-component-api",
        resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
        load: (id) => (id === `\0${ID}` ? `export default ${JSON.stringify(readComponentApi(root))};` : undefined),
    };
}
