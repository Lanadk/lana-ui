"use client";

import { useState } from "react";
import { DemoPage } from "@/_demo/demo-page";
import { getButtonSections } from "@/atoms/button/button-lib.constants";

export default function ButtonDemo() {
    const [message, setMessage] = useState('');

    return <DemoPage sections={getButtonSections(message, setMessage)} />;
}
