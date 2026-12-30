"use client";

import { useState } from "react";
import { DemoPage } from "@/_demo/demo-page";
import { getSelectSections } from "@/molecules/select/select-lib.constants";

export default function SelectDemo() {
    const [country, setCountry] = useState('')
    const [city, setCity] = useState('')
    const [category, setCategory] = useState('')

    return <DemoPage sections={getSelectSections(
        country,
        setCountry,
        city,
        setCity,
        category,
        setCategory
    )} />;
}
