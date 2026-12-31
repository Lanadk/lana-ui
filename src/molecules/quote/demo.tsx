"use client";

import { DemoPage } from "@/_demo/demo-page";
import { getQuoteSections } from "@/molecules/quote/quote-lib.constants";

export default function QuoteDemo() {
    return <DemoPage sections={getQuoteSections()} />;
}
