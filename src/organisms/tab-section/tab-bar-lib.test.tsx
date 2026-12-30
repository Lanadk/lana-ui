import React from "react";
import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";
import { Gauge, Activity, BookOpen } from "lucide-react";
import { TabSectionProvider } from "@/organisms/tab-section/tab-section-provider";
import { TabBarLib } from "@/organisms/tab-section/tab-bar-lib";
import { tabsBySection } from "@/organisms/tab-section/tab.types";
import { TabPanelLib } from "@/organisms/tab-section/tab-panel-lib";

const SECTIONS = [
    { id: "presence", label: "Overview", icon: Gauge },
    { id: "activity", label: "Activity", icon: Activity },
    { id: "history", label: "History", icon: BookOpen },
];

beforeEach(() => window.history.replaceState(null, "", "/profiles/P1"));

/** Same assembly as TabLayoutLib (without BaseLayoutLib): tab bar, one panel per section. */
function Page() {
    return (
        <TabSectionProvider ids={SECTIONS.map((s) => s.id)}>
            <TabBarLib sections={SECTIONS} label="Profile page" />
            {SECTIONS.map((s) => (
                <TabPanelLib key={s.id} id={s.id}>
                    <p>{s.label} content</p>
                </TabPanelLib>
            ))}
        </TabSectionProvider>
    );
}

const visible = (text: string) => expect(screen.getByText(text)).toBeVisible();
const hidden = (text: string) => expect(screen.getByText(text)).not.toBeVisible();

describe("TabBarLib / TabPanelLib", () => {
    it("one tab per section; only the first one is shown", () => {
        render(<Page />);

        expect(screen.getByRole("tablist", { name: "Profile page" })).toBeInTheDocument();
        expect(screen.getAllByRole("tab").map((t) => t.textContent)).toEqual(["Overview", "Activity", "History"]);
        expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
        visible("Overview content");
        hidden("Activity content");
        expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "tab-presence");
    });

    it("a click opens the section and keeps the tab in the URL", async () => {
        const user = userEvent.setup();
        render(<Page />);

        await user.click(screen.getByRole("tab", { name: "Activity" }));

        visible("Activity content");
        hidden("Overview content");
        expect(window.location.hash).toBe("#activity");
    });

    it("keyboard: arrows (looping), Home and End; a single tab in the tab order", async () => {
        const user = userEvent.setup();
        render(<Page />);

        await user.tab();
        expect(screen.getByRole("tab", { name: "Overview" })).toHaveFocus();
        expect(screen.getByRole("tab", { name: "Activity" })).toHaveAttribute("tabindex", "-1");

        await user.keyboard("{ArrowRight}");
        expect(screen.getByRole("tab", { name: "Activity" })).toHaveFocus();
        visible("Activity content");

        await user.keyboard("{End}{ArrowRight}");
        expect(screen.getByRole("tab", { name: "Overview" })).toHaveAttribute("aria-selected", "true");
        await user.keyboard("{ArrowLeft}");
        expect(screen.getByRole("tab", { name: "History" })).toHaveFocus();
        await user.keyboard("{Home}");
        expect(screen.getByRole("tab", { name: "Overview" })).toHaveFocus();
    });

    it("a tab's sections: a side nav as soon as there is one section, none without sections", () => {
        (global as unknown as { IntersectionObserver: unknown }).IntersectionObserver = class {
            observe() {}
            unobserve() {}
            disconnect() {}
        };
        render(
            <TabSectionProvider ids={["presence", "history"]}>
                <TabPanelLib id="presence" navLabel="Overview" sections={[
                    { id: "presence-summary", label: "Summary", icon: Gauge },
                    { id: "presence-monthly", label: "Month by month", icon: Gauge },
                ]}>
                    <p>Subtopics</p>
                </TabPanelLib>
                <TabPanelLib id="history" navLabel="History" sections={[{ id: "history-list", label: "Timeline", icon: BookOpen }]}>
                    <p>One section</p>
                </TabPanelLib>
                <TabPanelLib id="other" navLabel="Other">
                    <p>No sections</p>
                </TabPanelLib>
            </TabSectionProvider>
        );

        expect(screen.getByRole("navigation", { name: "Navigation — Overview" })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Month by month" })).toHaveAttribute("href", "#presence-monthly");
        expect(screen.getByRole("navigation", { name: "Navigation — History", hidden: true })).toBeInTheDocument();
        expect(screen.queryByRole("navigation", { name: "Navigation — Other", hidden: true })).not.toBeInTheDocument();
    });

    it("link to a section: opens its tab and scrolls to it, until the user takes over", async () => {
        const scrolled = jest.fn();
        Element.prototype.scrollIntoView = scrolled;
        window.history.replaceState(null, "", "/profiles/P1#activity-recent");
        const tabs = SECTIONS.map((tab) => ({ ...tab, sections: [{ id: `${tab.id}-recent`, label: tab.label, icon: tab.icon }] }));
        const tree = (loaded: boolean) => (
            <TabSectionProvider ids={tabs.map(({ id }) => id)} sectionTabs={tabsBySection(tabs)}>
                {tabs.map(({ id, sections }) => (
                    <TabPanelLib key={id} id={id}>{loaded && <p id={sections[0]?.id}>Content {id}</p>}</TabPanelLib>
                ))}
            </TabSectionProvider>
        );
        const { rerender } = render(tree(false));
        expect(scrolled).not.toHaveBeenCalled();

        rerender(tree(true));
        visible("Content activity");
        hidden("Content presence");
        await waitFor(() => expect(scrolled.mock.contexts[0]).toHaveAttribute("id", "activity-recent"));

        window.dispatchEvent(new Event("wheel"));
        scrolled.mockClear();
        rerender(tree(false));
        rerender(tree(true));
        await act(() => new Promise((resolve) => setTimeout(resolve, 50)));
        expect(scrolled).not.toHaveBeenCalled();
    });

    it("direct link: #section opens that tab; an unknown # keeps the first one", () => {
        window.history.replaceState(null, "", "/profiles/P1#history");
        const { unmount } = render(<Page />);
        visible("History content");
        hidden("Overview content");
        unmount();

        window.history.replaceState(null, "", "/profiles/P1#other");
        render(<Page />);
        visible("Overview content");
    });

    it.each([
        ["#présence", "présence"],
        ["#100%", "overview"],
    ])("address %s opens the tab %s", (hash, expected) => {
        window.history.replaceState(null, "", `/profiles/P1${hash}`);
        const ids = ["overview", "présence"];
        render(
            <TabSectionProvider ids={ids}>
                {ids.map((id) => <TabPanelLib key={id} id={id}><p>{id}</p></TabPanelLib>)}
            </TabSectionProvider>,
        );

        for (const id of ids) (id === expected ? visible : hidden)(id);
    });
});
