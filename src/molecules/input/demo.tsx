"use client";

import { useState } from "react";
import { DemoPage } from "@/_demo/demo-page";
import { getInputSections } from "@/molecules/input/input-lib.constants";

export default function InputDemo() {
    const [searchValue, setSearchValue] = useState('')
    const [filterValue, setFilterValue] = useState('')
    const [disabledValue] = useState('Read only value')

    return <DemoPage sections={getInputSections(
        searchValue,
        setSearchValue,
        filterValue,
        setFilterValue,
        disabledValue
    )} />;
}
