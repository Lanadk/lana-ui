"use client";

import { useCallback } from "react";
import { useLanaLocale } from "@/_core/i18n/lana-ui-provider";
import { formatNumber } from "@/_core/utils/format";

/** Value of an axis or a tooltip; a missing value is not shown. */
export function formatChartValue(value: number | null | undefined, locale: string): string {
    return value == null ? "" : formatNumber(value, { max: 3, locale });
}

/** `valueFormatter` of the charts, in the library locale: without it, MUI always writes ticks in English (“8,000”). */
export function useChartValueFormatter(locale?: string) {
    const contextLocale = useLanaLocale();
    const resolved = locale ?? contextLocale;
    return useCallback((value: number | null | undefined) => formatChartValue(value, resolved), [resolved]);
}
