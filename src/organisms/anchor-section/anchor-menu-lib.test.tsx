import { act, fireEvent, render, screen } from "@testing-library/react";
import { Users, Activity } from "lucide-react";
import { AnchorMenuLib } from "@/organisms/anchor-section/anchor-menu-lib";
import { AnchorSectionProvider } from "@/organisms/anchor-section/anchor-section-provider";

const SECTIONS = [
    { id: "s-one", label: "Section one", icon: Users },
    { id: "s-two", label: "Section two", icon: Activity, children: [{ id: "s-child", label: "Subsection" }] },
];

let switchToLargeScreen: () => void;
const largeScreen = { matches: false, addEventListener: jest.fn((_: string, f: () => void) => { switchToLargeScreen = f; }), removeEventListener: jest.fn() };

beforeAll(() => {
    window.matchMedia = jest.fn().mockReturnValue(largeScreen);
    HTMLDialogElement.prototype.showModal = function () { this.open = true; };
    HTMLDialogElement.prototype.close = function () {
        this.open = false;
        this.dispatchEvent(new Event("close"));
    };
});

const renderMenu = (active = "s-child") => render(
    <AnchorSectionProvider initialId={active}>
        <AnchorMenuLib sections={SECTIONS} />
        <div id="s-one" />
    </AnchorSectionProvider>,
);
const bar = () => screen.getByRole("button", { name: /Subsection|Section|Sections/ });
const panel = () => document.querySelector("dialog")!;

describe("AnchorMenuLib", () => {
    it("tells where you are, with the parent section of a subsection", () => {
        renderMenu();

        expect(bar()).toHaveTextContent("Section twoSubsection");
    });

    it("opens the table of contents, locks the page and releases everything on close", () => {
        renderMenu("s-one");
        fireEvent.click(bar());
        expect(panel().open).toBe(true);
        expect(document.body.style.overflow).toBe("hidden");

        fireEvent.click(screen.getByRole("button", { name: "Close" }));
        expect(panel().open).toBe(false);
        expect(document.body.style.overflow).toBe("");
    });

    it("closes when an entry is chosen or on a tap outside", () => {
        Element.prototype.scrollIntoView = jest.fn();
        renderMenu("s-two");
        fireEvent.click(bar());
        fireEvent.click(screen.getByRole("link", { name: /Section one/ }));
        expect(panel().open).toBe(false);

        fireEvent.click(bar());
        fireEvent.click(panel());
        expect(panel().open).toBe(false);
    });

    it("does not leave the page locked if the bar disappears while open", () => {
        const { unmount } = renderMenu();
        fireEvent.click(bar());
        unmount();

        expect(document.body.style.overflow).toBe("");
    });

    it("closes when the screen becomes wide", () => {
        renderMenu();
        fireEvent.click(bar());
        largeScreen.matches = true;
        act(() => switchToLargeScreen());

        expect(panel().open).toBe(false);
        largeScreen.matches = false;
    });

    it("gives the page back the overflow set by the application", () => {
        document.body.style.overflow = "scroll";
        renderMenu("s-one");
        fireEvent.click(bar());
        expect(document.body.style.overflow).toBe("hidden");

        fireEvent.click(screen.getByRole("button", { name: "Close" }));
        expect(document.body.style.overflow).toBe("scroll");
        document.body.style.overflow = "";
    });
});
