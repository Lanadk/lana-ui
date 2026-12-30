import { format } from "node:util";
import { deserialize, serialize } from "node:v8";
import "@testing-library/jest-dom";

// What jsdom lacks and the components rely on. A test that needs another answer replaces it.
if (typeof window !== "undefined") {
    window.matchMedia ??= (query) => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: () => {},
        removeEventListener: () => {},
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => false,
    });
    window.CSS ??= {} as typeof window.CSS;
    window.CSS.supports ??= () => true;
    window.structuredClone ??= (value) => deserialize(serialize(value));
    HTMLCanvasElement.prototype.getContext = () => null;
}

// React reports duplicate keys, invalid nesting or a missing `act` with console.error: the test fails.
// A test that expects an error replaces console.error itself.
const consoleError = console.error;
let errors: string[] = [];
beforeEach(() => {
    errors = [];
    console.error = (...args: unknown[]) => void errors.push(format(...args));
});
afterEach(() => {
    console.error = consoleError;
    if (errors.length > 0) throw new Error(`console.error was called:\n${errors.join("\n")}`);
});
