"use client"

import React from "react";
import { BentoGridLib, BentoTileLib } from "@/molecules/bento/bento-lib";

export const BENTO_CODE = `<BentoGridLib columns={4}>
    <BentoTileLib colSpan={2} rowSpan={2} href="/catalogue">Large tile</BentoTileLib>
    <BentoTileLib colSpan={2}>Wide tile</BentoTileLib>
    <BentoTileLib variant="solid">Opaque</BentoTileLib>
    <BentoTileLib loading />
    <BentoTileLib colSpan={2}>Wide tile</BentoTileLib>
    <BentoTileLib>Small</BentoTileLib>
    <BentoTileLib href="/catalogue" variant="accent">Call to action</BentoTileLib>
</BentoGridLib>
`;

export const BENTO_3_CODE = `<BentoGridLib columns={3} rowMinHeight={140}>
    <BentoTileLib colSpan={2}>…</BentoTileLib>
    <BentoTileLib rowSpan={2}>…</BentoTileLib>
    <BentoTileLib>…</BentoTileLib>
    <BentoTileLib>…</BentoTileLib>
</BentoGridLib>
`;

const Content = ({ title, text }: { title: string; text: string }) => (
    <>
        <span className="text-xs font-bold uppercase tracking-wider text-subtitle-accent">{title}</span>
        <span className="text-3xl font-extrabold">{text}</span>
    </>
);

export const BENTO_FILL_CODE = `<div style={{ height: 420, display: "flex", flexDirection: "column" }}>
    <BentoGridLib columns={3} rowMinHeight={100} fill>…</BentoGridLib>
</div>
`;

export const BENTO_MOBILE_CODE = `<BentoGridLib columns={4} mobileColumns={2}>
    <BentoTileLib colSpan={2}>Full width on mobile</BentoTileLib>
    <BentoTileLib>Half</BentoTileLib>
    <BentoTileLib>Half</BentoTileLib>
</BentoGridLib>
`;

export const BENTO_COLOR_CODE = `<BentoGridLib columns={3} rowMinHeight={140}>
    <BentoTileLib href="/statistics" variant="solid"
        color="var(--lana-chart-1)" ink="var(--lana-chart-1)">…</BentoTileLib>
    <BentoTileLib href="/statistics" variant="solid"
        color="var(--lana-chart-2)" ink="var(--lana-chart-2)">…</BentoTileLib>
    <BentoTileLib href="/statistics" variant="solid"
        color="var(--lana-chart-3)" ink="var(--lana-chart-3)">…</BentoTileLib>
</BentoGridLib>
// In the tile: var(--bento-tile-color) for the accent and tinted backgrounds
// (color-mix), var(--bento-tile-ink) for text and icons.
`;

export const getBentoSections = () => [
    {
        title: "Tiles of various sizes",
        description: "`colSpan` and `rowSpan` give each tile its place. A tile with `href` is a link, and `loading` keeps the place of a tile whose content is not there yet.",
        code: BENTO_CODE,
        component: (
            <BentoGridLib columns={4}>
                <BentoTileLib colSpan={2} rowSpan={2} href="#"><Content title="2 × 2, link" text="Large tile" /></BentoTileLib>
                <BentoTileLib colSpan={2}><Content title="2 × 1" text="Wide tile" /></BentoTileLib>
                <BentoTileLib variant="solid"><Content title="1 × 1, solid" text="Opaque" /></BentoTileLib>
                <BentoTileLib loading />
                <BentoTileLib colSpan={2}><Content title="2 × 1" text="Wide tile" /></BentoTileLib>
                <BentoTileLib><Content title="1 × 1" text="Small" /></BentoTileLib>
                <BentoTileLib href="#" variant="accent"><span className="text-xl font-extrabold">Call to action →</span></BentoTileLib>
            </BentoGridLib>
        ),
    },
    {
        title: "Three columns",
        description: "`columns` sets the number of columns on a large screen, `rowMinHeight` the height of the rows.",
        code: BENTO_3_CODE,
        component: (
            <BentoGridLib columns={3} rowMinHeight={140}>
                <BentoTileLib colSpan={2}><Content title="2 × 1" text="Wide" /></BentoTileLib>
                <BentoTileLib rowSpan={2}><Content title="1 × 2" text="Tall" /></BentoTileLib>
                <BentoTileLib><Content title="1 × 1" text="A" /></BentoTileLib>
                <BentoTileLib><Content title="1 × 1" text="B" /></BentoTileLib>
            </BentoGridLib>
        ),
    },
    {
        title: "Fill the available height",
        description: "With `fill`, the rows share the height of the container, 420 px here. The container must have a height.",
        code: BENTO_FILL_CODE,
        component: (
            <div style={{ height: 420, display: "flex", flexDirection: "column" }}>
                <BentoGridLib columns={3} rowMinHeight={100} fill>
                    <BentoTileLib colSpan={2}><Content title="2 × 1" text="Wide" /></BentoTileLib>
                    <BentoTileLib rowSpan={2}><Content title="1 × 2" text="Tall" /></BentoTileLib>
                    <BentoTileLib><Content title="1 × 1" text="A" /></BentoTileLib>
                    <BentoTileLib><Content title="1 × 1" text="B" /></BentoTileLib>
                </BentoGridLib>
            </div>
        ),
    },
    {
        title: "Colored tiles",
        description: "`color` tints the halo and the border, `ink` is the matching color to use for text: it stays readable on the tile.",
        code: BENTO_COLOR_CODE,
        component: (
            <BentoGridLib columns={3} rowMinHeight={140}>
                {[1, 2, 3].map((series) => (
                    <BentoTileLib
                        key={series}
                        href="#"
                        variant="solid"
                        color={`var(--lana-chart-${series})`}
                        ink={`var(--lana-chart-${series})`}
                    >
                        <span
                            className="self-start rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider"
                            style={{
                                background: "color-mix(in srgb, var(--bento-tile-color) 18%, transparent)",
                                color: "var(--bento-tile-ink)",
                            }}
                        >
                            Series {series}
                        </span>
                        <span className="text-3xl font-extrabold">Color</span>
                    </BentoTileLib>
                ))}
            </BentoGridLib>
        ),
    },
    {
        title: "Two columns on phones",
        description: "`mobileColumns={2}` puts small tiles side by side on a phone. Shrink the window until the grid is under 520 px to see it.",
        code: BENTO_MOBILE_CODE,
        component: (
            <div style={{ maxWidth: 400 }}>
                <BentoGridLib columns={4} mobileColumns={2}>
                    <BentoTileLib colSpan={2}><Content title="2 × 1" text="Full width" /></BentoTileLib>
                    <BentoTileLib><Content title="1 × 1" text="A" /></BentoTileLib>
                    <BentoTileLib><Content title="1 × 1" text="B" /></BentoTileLib>
                </BentoGridLib>
            </div>
        ),
    },
];
