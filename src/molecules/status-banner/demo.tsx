"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getStatusBannerSections } from "@/molecules/status-banner/status-banner-lib.constants";

export default function StatusBannerDemo() {
    return <DemoPage sections={getStatusBannerSections()} />;
}
