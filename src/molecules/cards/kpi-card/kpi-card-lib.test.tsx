import React from "react";
import { render, screen } from "@testing-library/react";
import { KpiCardLib } from "@/molecules/cards/kpi-card/kpi-card-lib";

it("shows the value with its label, zero included", () => {
    render(<KpiCardLib kpiValue={0} kpiLabel="Late orders" />);
    expect(screen.getByText("0")).toBeInTheDocument();
    expect(screen.getByText("Late orders")).toBeInTheDocument();
});

it("`sm` reduces the value", () => {
    render(<KpiCardLib kpiValue="1,284" kpiLabel="Orders" size="sm" />);
    expect(screen.getByText("1,284")).toHaveClass("text-sm");
});
