/** @jest-environment node */
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as lib from "@/index";
import { ChartLegendLib } from "@/organisms/chart/wrapper/chart-legend-lib";
import { withLabelColors } from "@/organisms/chart/theme/chart-colors";

/** Every component that writes a color it receives in a style. */
const ELEMENTS: Record<string, (color: string) => React.ReactElement> = {
    "BentoTileLib color": (color) => <lib.BentoTileLib color={color}>x</lib.BentoTileLib>,
    "BentoTileLib ink": (color) => <lib.BentoTileLib color="red" ink={color}>x</lib.BentoTileLib>,
    KpiBarCardLib: (color) => <lib.KpiBarCardLib items={[{ label: "A", value: 1, color }]} />,
    LinkCardLib: (color) => <lib.LinkCardLib href="#" title="Title" color={color} />,
    PersonLib: (color) => <lib.PersonLib name="Ada Lovelace" tag="Team" tagColor={color} />,
    ProportionBarLib: (color) => <lib.ProportionBarLib segments={[{ id: "a", label: "A", value: 1, color }]} ariaLabel="Split" />,
    ConversationLib: (color) => <lib.ConversationLib messages={[{ id: "a", author: "Ada", text: "Hello", tag: "Team", tagColor: color }]} />,
    HeroPanelLib: (color) => <lib.HeroPanelLib title="Title" color={color} />,
    "OrgChartLib background": (color) => <lib.OrgChartLib root={{ id: "a", title: "A", badge: { label: "B", background: color, color: "red" } }} />,
    "OrgChartLib color": (color) => <lib.OrgChartLib root={{ id: "a", title: "A", badge: { label: "B", background: "red", color } }} />,
    TimelineLib: (color) => <lib.TimelineLib start="2026-01-01" end="2026-12-31" lanes={[{ id: "a", label: "A", color, periods: [] }]} />,
    ChartLegendLib: (color) => <ChartLegendLib items={[{ label: "A", color }]} />,
    "ChartLegendLib, clickable": (color) => <ChartLegendLib items={[{ label: "A", color }]} onToggle={() => {}} />,
};

describe("color props, rendered on the server", () => {
    it.each(Object.entries(ELEMENTS))("%s writes a color, and nothing else", (_, element) => {
        expect(renderToStaticMarkup(element("var(--mine)"))).toContain("var(--mine)");
        expect(renderToStaticMarkup(element("blue;position:fixed;inset:0"))).not.toContain("position:fixed");
    });

    it("a chart falls back on the next color: the one of the label, then the palette", () => {
        const items = [{ label: "A", color: "blue;position:fixed" }];
        expect(withLabelColors(items, () => "green", ["red"])[0]?.color).toBe("green");
        expect(withLabelColors(items, () => "url(//hostname.domain/a)", ["red"])[0]?.color).toBe("red");
    });
});
