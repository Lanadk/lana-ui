import React from "react";
import { render, screen, within } from "@testing-library/react";
import { TableLib, type ColumnDef } from "@/organisms/table/table-lib";

type Order = { id: string; client: string; total: number };
const ROWS: Order[] = [{ id: "a", client: "Ada", total: 12 }, { id: "b", client: "Grace", total: 0 }];
const COLUMNS: ColumnDef<Order>[] = [
    { id: "client", header: "Client", cell: (row) => row.client, align: "left" },
    { id: "total", header: "Total", cell: (row) => row.total, width: 80 },
    { id: "open", header: "", cell: (row) => <a href={`/${row.id}`}>Open</a> },
];
const table = (props = {}) => <TableLib rows={ROWS} columns={COLUMNS} getRowKeyAction={(row) => row.id} {...props} />;

it("one row per item, one cell per column", () => {
    render(table({ ariaLabel: "Orders" }));
    const rows = within(screen.getByRole("table", { name: "Orders" })).getAllByRole("row");
    expect(rows).toHaveLength(3);
    expect(within(rows[0]!).getAllByRole("columnheader").map((cell) => cell.textContent)).toEqual(["Client", "Total", ""]);
    expect(within(rows[1]!).getAllByRole("cell")[0]).toHaveStyle({ textAlign: "left" });
    expect(within(rows[2]!).getByText("0")).toBeInTheDocument();
    expect(within(rows[2]!).getByRole("link", { name: "Open" })).toHaveAttribute("href", "/b");
});

it("repeats the header in the cells for the cards of a phone, unless it is empty", () => {
    const { container } = render(table());
    expect([...container.querySelectorAll(".table-lib__td-label")].map((label) => label.textContent)).toEqual(["Client", "Total", "Client", "Total"]);
});

it("marks the highlighted row", () => {
    render(table({ highlightedRowKey: "b" }));
    expect(screen.getAllByRole("row").map((row) => row.getAttribute("aria-current"))).toEqual([null, null, "true"]);
});

it.each([
    ["loading", { loading: true }, "Loading…"],
    ["empty", { rows: [] }, "No results"],
    ["empty, given text", { rows: [], emptyLabel: "No order" }, "No order"],
])("%s: one message across the columns", (_, props, text) => {
    render(table(props));
    const cells = screen.getAllByRole("cell");
    expect(cells).toHaveLength(1);
    expect(cells[0]).toHaveTextContent(text);
    expect(cells[0]).toHaveAttribute("colspan", "3");
});
