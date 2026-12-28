import React from "react";
import { render, screen } from "@testing-library/react";
import { ThresholdBarsLib } from "@/molecules/threshold-bars/threshold-bars-lib";

it("shows the values and names the threshold", () => {
    render(<ThresholdBarsLib bars={[{ name: "A", value: 8, tone: "strong" }]} threshold={{ value: 5, name: "half" }} />);
    expect(screen.getByText("8")).toBeInTheDocument();
    expect(screen.getByText("Dashed line: half.")).toBeInTheDocument();
});
