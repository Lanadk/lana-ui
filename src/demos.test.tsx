import fs from "node:fs";
import path from "node:path";
import React from "react";
import { act, render } from "@testing-library/react";
import axe from "axe-core";
import { ThemeProvider } from "next-themes";
import { LazyBarChartLib, LazyDonutChartLib, LazyLineChartLib, LazyPieChartLib, LazyRadarChartLib, LazyScatterChartLib, LazyStackedBarChartLib } from "@/organisms/chart/lazy-charts";

// Highlights at once: the real one downloads the grammar, after the end of the test.
jest.mock("react-syntax-highlighter", () => {
    const actual = jest.requireActual("react-syntax-highlighter");
    return { ...actual, PrismAsyncLight: actual.PrismLight };
});

// The examples alone: the page around them belongs to the catalogue.
jest.mock("@/_demo/demo-page", () => ({
    ...jest.requireActual("@/_demo/demo-page"),
    DemoPage: ({ sections }: { sections: { title: string; component: React.ReactNode }[] }) => (
        <main>{sections.map((section) => <section key={section.title} aria-label={section.title}>{section.component}</section>)}</main>
    ),
}));

const demos = fs.readdirSync(__dirname, { recursive: true, encoding: "utf8" })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file.endsWith("/demo.tsx"));

beforeAll(async () => {
    await Promise.all([LazyBarChartLib, LazyDonutChartLib, LazyLineChartLib, LazyPieChartLib, LazyRadarChartLib, LazyScatterChartLib, LazyStackedBarChartLib].map((chart) => chart.preload()));
    class Observer { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
    window.ResizeObserver ??= Observer as unknown as typeof ResizeObserver;
    window.IntersectionObserver ??= Observer as unknown as typeof IntersectionObserver;
});

it("finds the demos", () => expect(demos.length).toBeGreaterThan(60));

it.each(demos)("%s: no accessibility violation, no React error", async (file) => {
    const { default: Demo } = await import(path.join(__dirname, file)) as { default: React.ComponentType };
    const { container, unmount } = render(<ThemeProvider attribute="class"><Demo /></ThemeProvider>);
    // Inside `act`: a component may update while axe reads the page.
    const { violations } = await act(() => axe.run(container, {
        rules: {
            // jsdom has no layout: colors cannot be measured.
            "color-contrast": { enabled: false },
            // Several examples of one component on a page, where an application has one.
            region: { enabled: false },
            "landmark-unique": { enabled: false },
        },
    }));
    unmount();
    expect(violations.map(({ id, nodes }) => `${id}: ${nodes.map((node) => node.html.slice(0, 160)).join(" | ")}`)).toEqual([]);
});
