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
}
