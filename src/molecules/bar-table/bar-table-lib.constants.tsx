import React from "react";
import { BarTableLib, type BarTableRow } from "@/molecules/bar-table/bar-table-lib";

const COLUMNS = [
    { id: "tickets", label: "Tickets" },
    { id: "messages", label: "Messages", color: "var(--lana-chart-1)" },
];

const ROWS: BarTableRow[] = [
    { id: "design", label: "Design", detail: "March", values: { tickets: { value: 24, note: "18 closed" }, messages: { value: 310 } } },
    { id: "build", label: "Build", detail: "April and May", values: { tickets: { value: 96, note: "81 closed" }, messages: { value: 1240 } } },
    { id: "launch", label: "Launch", detail: "June", values: { tickets: { value: 12, note: "all closed" } } },
];

export const getBarTableSections = () => [
    {
        title: "Figures and bars",
        description: "Each bar compares a value with the others of its column. A missing value becomes a dash, and `totalLabel` adds a row with the sums.",
        code: `<BarTableLib
  ariaLabel="Activity per phase"
  rowHeader="Phase"
  totalLabel="Total"
  columns={[{ id: "tickets", label: "Tickets" }, { id: "messages", label: "Messages", color: "var(--lana-chart-1)" }]}
  rows={[
    { id: "design", label: "Design", detail: "March", values: { tickets: { value: 24, note: "18 closed" }, messages: { value: 310 } } },
    { id: "launch", label: "Launch", detail: "June", values: { tickets: { value: 12, note: "all closed" } } },
  ]}
/>`,
        component: <BarTableLib ariaLabel="Activity per phase" rowHeader="Phase" totalLabel="Total" columns={COLUMNS} rows={ROWS} />,
    },
];
