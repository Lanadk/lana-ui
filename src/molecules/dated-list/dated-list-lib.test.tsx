import { render, screen } from "@testing-library/react";
import { LanaUIProvider } from "@/_core/i18n/lana-ui-provider";
import { DatedListLib } from "@/molecules/dated-list/dated-list-lib";

describe("DatedListLib", () => {
    it("writes each day in the locale, and the year only when it changes", () => {
        render(
            <LanaUIProvider locale="fr-FR">
                <DatedListLib
                    items={[
                        { id: "1", date: "2026-11-18", title: "One" },
                        { id: "2", date: "2026-12-04", title: "Two" },
                        { id: "3", date: "2027-01-12", title: "Three", children: <a href="/x">Read</a> },
                    ]}
                />
            </LanaUIProvider>,
        );

        expect(screen.getAllByRole("time").map((time) => time.textContent)).toEqual(["18 novembre 2026", "4 décembre", "12 janvier 2027"]);
        expect(screen.getAllByRole("heading", { level: 3 }).map((title) => title.textContent)).toEqual(["One", "Two", "Three"]);
        expect(screen.getByRole("link", { name: "Read" })).toHaveAttribute("href", "/x");
    });

    it("keeps an event whose date is not valid", () => {
        render(<DatedListLib headingLevel={2} items={[{ id: "1", date: "soon", title: "Later" }]} />);
        expect(screen.getByRole("heading", { level: 2, name: "Later" })).toBeInTheDocument();
    });
});
