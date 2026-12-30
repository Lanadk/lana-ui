import React from "react";
import { render, screen } from "@testing-library/react";
import type { Props } from "react-activity-calendar";
import { LANA_LABELS_FR } from "@/_core/i18n/lana-labels";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";
import { ActivityCalendarLib } from "@/molecules/activity-calendar/activity-calendar-lib";

// Published as ES modules only, which jest does not load: the labels it receives are enough here.
const mockCalendar = jest.fn((_props: Props) => <div data-testid="calendar" />);
jest.mock("react-activity-calendar", () => ({ ActivityCalendar: (props: Props) => mockCalendar(props) }));

const DATA = [{ date: "2024-01-01", count: 1200, level: 1 }, { date: "2024-12-31", count: 34, level: 2 }];
const receivedLabels = () => mockCalendar.mock.lastCall![0].labels!;

describe("ActivityCalendarLib", () => {
    beforeEach(() => mockCalendar.mockClear());

    it("is in English by default", () => {
        render(<ActivityCalendarLib data={DATA} />);
        expect(receivedLabels()).toMatchObject({ totalCount: "1,234 activities in 2024", legend: { less: "Less", more: "More" } });
        expect(receivedLabels().months![1]).toBe("Feb");
        expect(receivedLabels().weekdays![0]).toBe("Sun");
    });

    it("follows the labels and the locale of the provider", () => {
        render(<LanaUIProvider base={LANA_LABELS_FR} locale="fr-FR"><ActivityCalendarLib data={DATA} /></LanaUIProvider>);
        const { totalCount, legend, months, weekdays } = receivedLabels();
        expect(totalCount!.replace(/\s/g, " ")).toBe("1 234 activités en 2024");
        expect(legend).toEqual({ less: "Moins", more: "Plus" });
        expect(months![1]).toBe("févr.");
        expect(weekdays![0]).toBe("dim.");
    });

    it("gives precedence to the labels prop, one by one", () => {
        render(<ActivityCalendarLib data={DATA} labels={{ totalCount: "{{count}} visits", legend: { less: "Few" } }} />);
        expect(receivedLabels()).toMatchObject({ totalCount: "{{count}} visits", legend: { less: "Few", more: "More" } });
    });

    it("says there is no data instead of failing", () => {
        render(<ActivityCalendarLib data={[]} />);
        expect(screen.getByText("No data")).toBeInTheDocument();
        expect(screen.queryByTestId("calendar")).not.toBeInTheDocument();
    });

    it("still shows the loading state without data", () => {
        render(<ActivityCalendarLib data={[]} loading />);
        expect(screen.getByTestId("calendar")).toBeInTheDocument();
    });
});
