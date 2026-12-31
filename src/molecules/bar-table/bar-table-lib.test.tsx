import { render, screen, within } from "@testing-library/react";
import { BarTableLib } from "@/molecules/bar-table/bar-table-lib";

const columns = [{ id: "a", label: "Tickets" }, { id: "b", label: "Messages" }];
const rows = [
    { id: "1", label: "Design", detail: "March", values: { a: { value: 1000, note: "18 closed" }, b: { value: 5 } } },
    { id: "2", label: "Launch", values: { a: { value: 250 } } },
];

describe("BarTableLib", () => {
    it("writes every figure, and a dash where there is none", () => {
        render(<BarTableLib ariaLabel="Activity" rowHeader="Phase" columns={columns} rows={rows} />);
        const [, first, second] = within(screen.getByRole("table", { name: "Activity" })).getAllByRole("row");

        expect(first).toHaveTextContent("DesignMarch1,00018 closed5");
        expect(second).toHaveTextContent("Launch250–");
        expect(screen.queryByText("Total")).not.toBeInTheDocument();
    });

    it("scales the bars per column, and adds up on request", () => {
        const { container } = render(<BarTableLib ariaLabel="Activity" rowHeader="Phase" totalLabel="Total" columns={columns} rows={rows} />);

        expect([...container.querySelectorAll<HTMLElement>(".bar-table-lib__bar")].map((bar) => bar.style.width)).toEqual(["100%", "100%", "25%"]);
        expect(screen.getByRole("row", { name: /Total/ })).toHaveTextContent("Total1,2505");
    });

    it("links a figure to what it counts, and names the link", () => {
        render(
            <BarTableLib
                ariaLabel="Activity" rowHeader="Phase" totalLabel="Total"
                columns={[{ id: "a", label: "Tickets", totalHref: "/tickets" }]}
                rows={[{ id: "1", label: "Design", values: { a: { value: 3, href: "/tickets?phase=design" } } }, { id: "2", label: "Launch", values: { a: { value: 1 } } }]}
            />,
        );
        expect(screen.getByRole("link", { name: "3, Tickets, Design" })).toHaveAttribute("href", "/tickets?phase=design");
        expect(screen.getByRole("link", { name: "4, Tickets, Total" })).toHaveAttribute("href", "/tickets");
        expect(screen.getAllByRole("link")).toHaveLength(2);
    });
});
