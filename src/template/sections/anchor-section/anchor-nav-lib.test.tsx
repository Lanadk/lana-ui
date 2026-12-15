import React, { useState } from "react";
import { act, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Gauge } from "lucide-react";
import { AnchorNavLib } from "@/template/sections/anchor-section/anchor-nav-lib";
import { AnchorSectionProvider } from "@/template/sections/anchor-section/anchor-section-provider";

type Callback = (entries: { isIntersecting: boolean; target: Element }[]) => void;
const observers: { callback: Callback; observed: Set<Element> }[] = [];

beforeEach(() => {
    observers.length = 0;
    (global as unknown as { IntersectionObserver: unknown }).IntersectionObserver = class {
        observed = new Set<Element>();
        constructor(private callback: Callback) {
            observers.push(this as unknown as { callback: Callback; observed: Set<Element> });
        }
        observe(el: Element) { this.observed.add(el); }
        unobserve(el: Element) { this.observed.delete(el); }
        disconnect() { this.observed.clear(); }
    };
});

const SECTIONS = [
    { id: "s-one", label: "Section one", icon: Gauge },
    { id: "s-two", label: "Section two", icon: Gauge },
];

/** Sections rendered only later, like data-driven sections (spinner while data loads). */
function Page() {
    const [ready, setReady] = useState(false);
    return (
        <AnchorSectionProvider initialId="s-one">
            <AnchorNavLib sections={SECTIONS} />
            <button onClick={() => setReady(true)}>load</button>
            {ready && SECTIONS.map((s) => <div key={s.id} id={s.id} />)}
        </AnchorSectionProvider>
    );
}

describe("AnchorNavLib", () => {
    it("follows scrolling even when sections appear after the nav mounts", async () => {
        render(<Page />);
        const observer = observers[0];
        expect(observer!.observed.size).toBe(0);

        await act(async () => {
            screen.getByText("load").click();
        });
        // MutationObserver: callback in a microtask
        await act(async () => {});

        expect(observer!.observed.size).toBe(2);

        act(() => observer!.callback([{ isIntersecting: true, target: document.getElementById("s-two")! }]));

        expect(screen.getByText("Section two").closest("a")).toHaveClass("sidebar-link--active");
        expect(screen.getByText("Section one").closest("a")).not.toHaveClass("sidebar-link--active");
    });
});
