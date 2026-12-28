"use client";

import React from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import { ChartContainerLib } from "@/molecules/chart/wrapper/chart-container-lib";
import { ChartLegendLib, buildLegendItems } from "@/molecules/chart/wrapper/chart-legend-lib";
import {polarChartSx, chartTooltipSlotProps} from "@/molecules/chart/theme/chart.config";
import {defaultChartColors} from "@/molecules/chart/theme/chart-default-theme";
import { useChartValueFormatter } from "@/molecules/chart/theme/chart-number-format";
import { type ChartColorByLabel, withLabelColors } from "@/molecules/chart/theme/chart-colors";

export type PieChartDatum = {
    label: string;
    value: number;
    color?: string;
};

export interface PieChartLibProps {
    data: PieChartDatum[];
    title?: string;
    subtitle?: string;
    loading?: boolean;
    height?: number;
    emptyLabel?: string;
    className?: string;
    showLegend?: boolean;
    /** Color specific to each slice's label (otherwise the palette). */
    colorByLabel?: ChartColorByLabel;
}

export const PieChartLib: React.FC<PieChartLibProps> = ({
                                                            data,
                                                            title,
                                                            subtitle,
                                                            loading = false,
                                                            height = 320,
                                                            emptyLabel,
                                                            className,
                                                            showLegend = true,
                                                            colorByLabel,
                                                        }) => {
    const formatValue = useChartValueFormatter();
    const empty = data.length === 0;
    const seriesWithColors = withLabelColors(data, colorByLabel, defaultChartColors);

    return (
        <ChartContainerLib
            title={title}
            subtitle={subtitle}
            loading={loading}
            empty={empty}
            emptyLabel={emptyLabel}
            className={className}
            height={height}
            legend={showLegend && <ChartLegendLib items={buildLegendItems(seriesWithColors, defaultChartColors)} />}
        >
            <PieChart
                height={height}
                colors={defaultChartColors}
                series={[
                    {
                        data: seriesWithColors,
                        valueFormatter: (part: { value: number }) => formatValue(part.value),
                    },
                ]}
                hideLegend
                slotProps={chartTooltipSlotProps}
                sx={polarChartSx}
            />
        </ChartContainerLib>
    );
};
