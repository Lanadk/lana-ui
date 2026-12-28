import React from "react";
import { ThresholdBarsLib } from "@/molecules/threshold-bars/threshold-bars-lib";

const BARS = [{ name: "Example A", value: 80, tone: "strong" as const, display: "80%" }, { name: "Example B", value: 45, tone: "second" as const, display: "45%" }];

export const getThresholdBarsSections = () => [
    {
        title: "Two values against a threshold",
        code: `<ThresholdBarsLib bars={bars} threshold={{ value: 66.7, name: "the threshold" }} />`,
        component: <ThresholdBarsLib bars={BARS} threshold={{ value: 66.7, name: "the threshold" }} />,
    },
];
