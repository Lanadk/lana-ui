"use client";

import React from "react";
import { PieChartLib, type PieChartDatum, type PieChartLibProps } from "@/organisms/chart/pie-chart/pie-chart-lib";

export type DonutChartDatum = PieChartDatum & { id: string | number };

type DonutChartLibProps = Omit<PieChartLibProps, "data"> & { data: DonutChartDatum[] };

/** `PieChartLib` with a hole. */
export const DonutChartLib: React.FC<DonutChartLibProps> = ({ innerRadius = 60, outerRadius = 100, ...props }) => (
    <PieChartLib {...props} innerRadius={innerRadius} outerRadius={outerRadius} />
);
