"use client";

/** jsdom lays nothing out: gives every text the height `height`, in pixels. */
export function mockTextHeight(height: number) {
    Object.defineProperty(HTMLElement.prototype, "scrollHeight", { configurable: true, get: () => height });
    window.ResizeObserver = class {
        constructor(private readonly callback: ResizeObserverCallback) {}
        observe() {
            this.callback([], this);
        }
        unobserve() {}
        disconnect() {}
    };
}
