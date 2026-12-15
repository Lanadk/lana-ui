"use client";

import React from "react";
import { SpanLib } from "@/atoms/span/span-lib";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

interface ChartContainerLibProps {
    title?: string;
    subtitle?: string;
    loading?: boolean;
    empty?: boolean;
    emptyLabel?: string;
    height?: number;
    children: React.ReactNode;
    /**
     * Legend rendered AFTER `.chart-lib__body`, outside its fixed height — see
     * `ChartLegendLib`. `.chart-lib__body` stays sized for the drawing
     * (donut/pie/axes) only; a legend with many items pushes
     * the card height instead of overflowing it.
     */
    legend?: React.ReactNode;
    /** Chart settings (e.g. color choice), under the title. */
    toolbar?: React.ReactNode;
    className?: string;
}

export const ChartContainerLib: React.FC<ChartContainerLibProps> = ({
                                                                        title,
                                                                        subtitle,
                                                                        loading = false,
                                                                        empty = false,
                                                                        emptyLabel,
                                                                        height = 320,
                                                                        children,
                                                                        legend,
                                                                        toolbar,
                                                                        className,
                                                                    }) => {
    const labels = useLanaLabels().common;
    return (
        <div className={cn("chart-lib", className)}>
            {(title || subtitle) && (
                <div className="chart-lib__header">
                    {title && <h3 className="chart-lib__title">{title}</h3>}
                    {subtitle && <SpanLib className="chart-lib__subtitle">{subtitle}</SpanLib>}
                </div>
            )}

            {toolbar && <div className="chart-lib__toolbar">{toolbar}</div>}

            <div className="chart-lib__body" style={{ height }}>
                {loading ? (
                    <SpanLib>{labels.loading}</SpanLib>
                ) : empty ? (
                    <SpanLib>{emptyLabel ?? labels.noData}</SpanLib>
                ) : (
                    children
                )}
            </div>

            {!loading && !empty && legend}
        </div>
    );
};