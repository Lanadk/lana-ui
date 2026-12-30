export const axisTextColor = "var(--lana-foreground)";
export const axisLineColor = "var(--lana-border-main)";
export const gridColor = "var(--lana-border-main)";

export const cartesianChartSx = {
    "& .MuiChartsAxis-root .MuiChartsAxis-line": {
        stroke: axisLineColor,
    },

    "& .MuiChartsAxis-root .MuiChartsAxis-tick": {
        stroke: axisLineColor,
    },

    "& .MuiChartsGrid-root .MuiChartsGrid-line": {
        stroke: gridColor,
    },

    "& .MuiChartsAxis-root .MuiChartsAxis-tickLabel": {
        fill: axisTextColor,
    },

    "& .MuiChartsAxis-root .MuiChartsAxis-label": {
        fill: axisTextColor,
    },

    "& .MuiChartsLegend-root": {
        color: axisTextColor,
    },

    "& .MuiChartsLegend-root text": {
        fill: axisTextColor,
    },

    "& .MuiChartsAxisHighlight-root": {
        stroke: axisTextColor,
    },
} as const;

/**
 * Chart tooltip: rendered in a portal outside the chart, without a default
 * maximum width, with `nowrap` labels. A long label made it overflow the
 * screen; it is bounded to the window and allowed to wrap.
 */
export const chartTooltipSlotProps = {
    tooltip: {
        sx: {
            maxWidth: "calc(100vw - 32px)",
            "& .MuiChartsTooltip-paper": {maxWidth: "100%"},
            "& .MuiChartsTooltip-table": {maxWidth: "100%"},
            // `!important`: MUI's cell styles (nowrap) are injected after ours, with equal specificity.
            "& .MuiChartsTooltip-table caption, & .MuiChartsTooltip-labelCell": {
                whiteSpace: "normal !important",
                overflowWrap: "anywhere",
            },
        },
    },
} as const;

export const polarChartSx = {
    "& .MuiChartsLegend-root": {
        color: axisTextColor,
    },
    "& .MuiChartsLegend-label": {
        fill: axisTextColor,
        color: axisTextColor,
    },
    "& .MuiChartsLegend-root text": {
        fill: axisTextColor,
    },
    "& .MuiChartsLegend-root .MuiTypography-root": {
        color: axisTextColor,
    },
} as const;

/** Text of the axes, shared by every cartesian chart. */
export const axisTextStyles = {
    tickLabelStyle: { fill: axisTextColor, color: axisTextColor, fontSize: 12 },
    labelStyle: { fill: axisTextColor, color: axisTextColor },
};

/**
 * Height kept for the ticks under the drawing. MUI reserves 25px whatever the text,
 * and `.chart-lib__body` has a fixed height with `overflow: hidden`: a taller label
 * was silently cut instead of pushing the container.
 */
export const X_AXIS_HEIGHT = 36;
