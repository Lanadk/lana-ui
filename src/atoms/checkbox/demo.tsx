"use client";

import { useState } from "react";
import { DemoPage } from "@/_demo/demo-page";
import { getCheckboxSections } from "@/atoms/checkbox/checkbox-lib.constants";

export default function CheckboxDemo() {
    const [checked, setChecked] = useState(false);
    const [labelChecked, setLabelChecked] = useState(true);
    const [selected, setSelected] = useState<string[]>(["age"]);

    const toggle = (id: string) =>
        setSelected((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

    return <DemoPage sections={getCheckboxSections(checked, setChecked, labelChecked, setLabelChecked, selected, toggle)} />;
}
