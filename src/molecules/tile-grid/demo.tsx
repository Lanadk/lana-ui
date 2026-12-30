"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getTileGridSections } from "@/molecules/tile-grid/tile-grid-lib.constants";

export default function TileGridDemo() {
    return <DemoPage sections={getTileGridSections()} />;
}
