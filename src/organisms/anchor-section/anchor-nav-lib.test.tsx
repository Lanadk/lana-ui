import { Users } from "lucide-react";
import React, { useState } from "react";
import { act, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Gauge } from "lucide-react";
import { AnchorNavLib } from "@/organisms/anchor-section/anchor-nav-lib";
import { AnchorSectionProvider } from "@/organisms/anchor-section/anchor-section-provider";

const place = (id: string, top: number) =>
    jest.spyOn(document.getElementById(id)!, "getBoundingClientRect").mockReturnValue({ top } as DOMRect);

const scroll = () => act(async () => {
    window.dispatchEvent(new Event("scroll"));
    await new Promise((resolve) => requestAnimationFrame(resolve));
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
    const active = (label: string) => screen.getByText(label).closest("a");

    async function load() {
        render(<Page />);
        await act(async () => {
            screen.getByText("load").click();
        });
        place("s-one", -900);
        place("s-two", 10);
    }

    it("follows scrolling even when sections appear after the nav mounts", async () => {
        await load();
        await scroll();

        expect(active("Section two")).toHaveClass("sidebar-link--active");
        expect(active("Section two")).toHaveAttribute("aria-current", "location");
        expect(active("Section one")).not.toHaveClass("sidebar-link--active");
        expect(active("Section one")).not.toHaveAttribute("aria-current");
    });

    it("leaves Ctrl or Cmd + click to the browser", async () => {
        const scrolled = (Element.prototype.scrollIntoView = jest.fn());
        await load();
        for (const key of ["ctrlKey", "metaKey"]) {
            const click = new MouseEvent("click", { bubbles: true, cancelable: true, [key]: true });
            // jsdom cannot open a tab: only what the component does is observed.
            window.addEventListener("click", (event) => {
                expect(event.defaultPrevented).toBe(false);
                event.preventDefault();
            }, { once: true });
            act(() => void active("Section one")!.dispatchEvent(click));
        }
        expect(scrolled).not.toHaveBeenCalled();
    });

    it("keeps the clicked entry until the user scrolls", async () => {
        Element.prototype.scrollIntoView = jest.fn();
        await load();
        await act(async () => {
            screen.getByText("Section one").click();
        });
        await scroll();
        expect(active("Section one")).toHaveClass("sidebar-link--active");

        window.dispatchEvent(new Event("wheel"));
        await scroll();
        expect(active("Section two")).toHaveClass("sidebar-link--active");
    });

    it("renders sub-entries and releases the clicked entry when scrolling ends", async () => {
        Element.prototype.scrollIntoView = jest.fn();
        render(
            <AnchorSectionProvider initialId="p">
                <AnchorNavLib sections={[{ id: "p", label: "Parent", icon: Users, children: [{ id: "e", label: "Child" }] }]} />
                <div id="p" />
                <div id="e" />
            </AnchorSectionProvider>,
        );
        place("p", -500);
        place("e", 10);
        await act(async () => {
            screen.getByText("Parent").click();
        });
        await scroll();
        expect(active("Parent")).toHaveClass("sidebar-link--active");

        window.dispatchEvent(new Event("scrollend"));
        await scroll();
        expect(active("Child")).toHaveClass("sidebar-link--active");
    });

    it("scrolls a long table of contents to the active entry", async () => {
        const box = document.body.appendChild(document.createElement("div"));
        Object.defineProperties(box, { scrollHeight: { value: 500 }, clientHeight: { value: 100 } });
        jest.spyOn(box, "getBoundingClientRect").mockReturnValue({ top: 0, bottom: 100 } as DOMRect);
        const rect = jest.spyOn(HTMLAnchorElement.prototype, "getBoundingClientRect")
            .mockReturnValue({ top: 180, bottom: 200 } as DOMRect);

        render(
            <AnchorSectionProvider initialId="s-one">
                <AnchorNavLib sections={SECTIONS} />
            </AnchorSectionProvider>,
            { container: box },
        );
        expect(box.scrollTop).toBe(100);
        rect.mockRestore();
    });
});
