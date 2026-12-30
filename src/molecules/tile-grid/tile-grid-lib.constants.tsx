import React from "react";
import { TileGridLib } from "@/molecules/tile-grid/tile-grid-lib";

const ITEMS = Array.from({ length: 20 }, (_, i) => (i % 5 === 0 ? { tone: "struck" as const, name: "removed" } : { tone: "strong" as const, name: "counted" }));

export const getTileGridSections = () => [
    {
        title: "Counted and removed tiles",
        description: "One item per tile. `name` is the state it belongs to, used by the legend, and `tone` its look.",
        code: `<TileGridLib items={[{ tone: "strong", name: "counted" }, { tone: "struck", name: "removed" }]} />`,
        component: <TileGridLib items={ITEMS} />,
    },
];
