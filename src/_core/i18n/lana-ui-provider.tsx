"use client";

import React, { createContext, useContext, useMemo } from "react";
import { DEFAULT_LOCALE } from "@/_core/utils/format";
import type { AvatarImageProps } from "@/_core/i18n/avatar-image.types";
import { LANA_LABELS_EN, type LanaLabels } from "@/_core/i18n/lana-labels";

/** Partial override: each label group is merged into the one of the base set. */
export type LanaLabelsOverride = { [K in keyof LanaLabels]?: LanaLabels[K] extends string ? string : Partial<LanaLabels[K]> };

type ImageComponent = React.ComponentType<AvatarImageProps>;

type LanaUIContextValue = { labels: LanaLabels; locale: string; imageComponent?: ImageComponent };

const LanaUIContext = createContext<LanaUIContextValue>({ labels: LANA_LABELS_EN, locale: DEFAULT_LOCALE });

export function mergeLabels(base: LanaLabels, override?: LanaLabelsOverride): LanaLabels {
    if (!override) return base;
    const merged: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(override)) {
        if (value === undefined) continue;
        const current = merged[key];
        if (typeof value === "object" && typeof current === "object") {
            // An undefined label would erase the base one and leave an empty button.
            const labels = Object.entries(value).filter(([, label]) => label !== undefined);
            merged[key] = { ...current, ...Object.fromEntries(labels) };
        } else {
            merged[key] = value;
        }
    }
    return merged as unknown as LanaLabels;
}

export type LanaUIProviderProps = {
    /** Base label set (default: English, `LANA_LABELS_EN`). */
    base?: LanaLabels;
    /** Labels to replace in the base set. */
    labels?: LanaLabelsOverride;
    /** Locale for numbers and dates (default: en-US). */
    locale?: string;
    /** Image component of every avatar instead of `<img>` (e.g. the framework's optimized image component). */
    imageComponent?: ImageComponent;
    children: React.ReactNode;
};

/** Optional: without a provider, components are in English, locale en-US. */
export function LanaUIProvider({ base = LANA_LABELS_EN, labels, locale = DEFAULT_LOCALE, imageComponent, children }: LanaUIProviderProps) {
    const value = useMemo(() => ({ labels: mergeLabels(base, labels), locale, imageComponent }), [base, labels, locale, imageComponent]);
    return <LanaUIContext.Provider value={value}>{children}</LanaUIContext.Provider>;
}

export const useLanaLabels = (): LanaLabels => useContext(LanaUIContext).labels;

export const useLanaLocale = (): string => useContext(LanaUIContext).locale;

export const useLanaImage = (): ImageComponent | undefined => useContext(LanaUIContext).imageComponent;
