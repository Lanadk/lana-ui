import React from "react";
import { render, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { eventMarkerRows, TimelineLib, timelinePosition, yearTicks } from "@/organisms/timeline/timeline-lib";

describe("TimelineLib — computations", () => {
    it("position of a date on the axis, clamped", () => {
        expect(timelinePosition("2022-01-01", "2022-01-01", "2024-01-01")).toBe(0);
        expect(timelinePosition("2024-01-01", "2022-01-01", "2024-01-01")).toBe(100);
        expect(timelinePosition("2023-01-01", "2022-01-01", "2024-01-01")).toBeCloseTo(49.9, 0);
        expect(timelinePosition("2010-01-01", "2022-01-01", "2024-01-01")).toBe(0);
    });

    it("year ticks inside the axis", () => {
        expect(yearTicks("2022-05-17", "2025-03-01")).toEqual(["2023-01-01", "2024-01-01", "2025-01-01"]);
        expect(yearTicks("2022-05-17", "2022-12-31")).toEqual([]);
    });

    it("year ticks: none for a date that is not valid, a limited number on an endless axis", () => {
        expect(yearTicks("2022-05-17", "present")).toEqual([]);
        expect(yearTicks("", "2025-03-01")).toEqual([]);
        const ticks = yearTicks("2020-01-01", "9999-12-31");
        expect(ticks.length).toBeLessThanOrEqual(200);
        expect(ticks[0]).toBe("2021-01-01");
    });
});

describe("TimelineLib — rendering", () => {
    const lanes = [
        {
            id: "g", label: "Teams", color: "var(--lana-chart-2)",
            periods: [
                { id: "a", label: "Team A", detail: "Lead: X", start: "2022-05-17", end: "2024-01-08" },
                { id: "b", label: "Team B", start: "2024-01-09", end: null, href: "/b" },
            ],
        },
    ];

    it("one list per lane, each period described (dates, ongoing) and linked when it has a link", () => {
        render(<TimelineLib start="2022-05-01" end="2026-11-22" lanes={lanes} />);

        const lane = screen.getByRole("list", { name: "Teams" });
        expect(within(lane).getAllByRole("listitem")).toHaveLength(2);
        expect(screen.getByText("Team A (Lead: X), from 5/17/2022 to 1/8/2024")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Team B, since 1/9/2024" })).toHaveAttribute("href", "/b");
    });

    it("a period too short hides its label visually but keeps it accessible", () => {
        render(
            <TimelineLib
                start="2022-01-01"
                end="2026-01-01"
                lanes={[{ id: "g", label: "Teams", color: "var(--lana-chart-2)", periods: [{ id: "c", label: "Short team", start: "2025-09-09", end: "2025-10-09" }] }]}
            />
        );

        expect(screen.getByText("Short team")).toHaveClass("sr-only");
        expect(screen.getByText("Short team, from 9/9/2025 to 10/9/2025")).toBeInTheDocument();
    });

    it("events: numbered markers on the timeline, same numbers in the legend (chronological order)", () => {
        const { container } = render(
            <TimelineLib
                start="2022-05-01"
                end="2026-11-22"
                lanes={lanes}
                events={[{ date: "2024-07-07", label: "Launch" }, { date: "2024-06-09", label: "Kickoff" }]}
            />
        );

        const markers = [...container.querySelectorAll(".timeline-lib__markers > .timeline-lib__marker")];
        expect(markers.map((r) => [r.textContent, r.getAttribute("title")])).toEqual([
            ["1", "6/9/2024: Kickoff"],
            ["2", "7/7/2024: Launch"],
        ]);
        const legend = screen.getAllByRole("listitem").filter((li) => li.closest(".timeline-lib__legend"));
        expect(legend.map((li) => li.textContent)).toEqual(["16/9/2024 Kickoff", "27/7/2024 Launch"]);
    });

    it("markers too close: stacked on another row", () => {
        expect(eventMarkerRows([10, 11, 12, 20, 21])).toEqual([0, 1, 2, 0, 1]);
        expect(eventMarkerRows([10, 50])).toEqual([0, 0]);
    });

    it("an event's line carries its marker's row, to reach up to its bubble", () => {
        const { container } = render(
            <TimelineLib
                start="2022-05-01"
                end="2026-11-22"
                lanes={lanes}
                events={[{ date: "2024-06-09", label: "Kickoff" }, { date: "2024-07-07", label: "Launch" }]}
            />
        );

        const rowOf = (el: Element) => (el as HTMLElement).style.getPropertyValue("--timeline-marker-row");
        const markers = [...container.querySelectorAll(".timeline-lib__markers > .timeline-lib__marker")].map(rowOf);
        const lines = [...container.querySelectorAll(".timeline-lib__event-line")].map(rowOf);
        expect(markers).toEqual(["0", "1"]);
        expect(lines).toEqual(markers);
    });

    it("shows two events of the same date without duplicate keys", () => {
        const errors = jest.spyOn(console, "error").mockImplementation(() => {});
        const events = [{ date: "2023-03-01", label: "Vote" }, { date: "2023-03-01", label: "Speech" }];
        render(<TimelineLib start="2022-05-01" end="2026-11-22" lanes={lanes} events={events} />);

        expect(screen.getByText("Vote")).toBeInTheDocument();
        expect(screen.getByText("Speech")).toBeInTheDocument();
        expect(errors).not.toHaveBeenCalled();
        errors.mockRestore();
    });
});
