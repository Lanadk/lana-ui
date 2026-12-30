"use client";

import React, { useState } from "react";
import { FilterPanelLib } from "@/organisms/filter-panel/filter-panel-lib";
import { InputLib } from "@/molecules/input/input-lib";
import { SelectLib } from "@/molecules/select/select-lib";

const DEFAULTS = { status: "all", type: "all" };

const STATUS_OPTIONS = [
    { value: "all", label: "All statuses" },
    { value: "shipped", label: "Shipped" },
    { value: "cancelled", label: "Cancelled" },
];

const TYPE_OPTIONS = [
    { value: "all", label: "All types" },
    { value: "standard", label: "Standard order" },
    { value: "express", label: "Express order" },
];

const CODE_GRID = `<div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:grid-cols-3 items-end">
  <InputLib label="Search" value={search} onChange={setSearch} />
  <FilterPanelLib
    activeCount={countActiveFilters(filters)}
    resultLabel={\`See \${total} result(s)\`}
    onReset={() => setFilters(DEFAULTS)}
  >
    <SelectLib label="Status" ... />
    <SelectLib label="Type" ... />
  </FilterPanelLib>
</div>
`;

function FilterPanelGridExample() {
    const [search, setSearch] = useState("");
    const [filters, setFilters] = useState(DEFAULTS);
    const activeCount = (Object.keys(DEFAULTS) as (keyof typeof DEFAULTS)[])
        .filter((key) => filters[key] !== DEFAULTS[key]).length;

    return (
        <div className="flex flex-col gap-3">
            <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 sm:grid-cols-3 items-end">
                <InputLib label="Search" placeholder="Search in the title" value={search} onChange={setSearch}/>
                <FilterPanelLib
                    activeCount={activeCount}
                    resultLabel="See 42 result(s)"
                    onReset={() => setFilters(DEFAULTS)}
                >
                    <SelectLib
                        label="Status"
                        options={STATUS_OPTIONS}
                        value={filters.status}
                        onChange={(status) => setFilters((prev) => ({ ...prev, status }))}
                    />
                    <SelectLib
                        label="Type"
                        options={TYPE_OPTIONS}
                        value={filters.type}
                        onChange={(type) => setFilters((prev) => ({ ...prev, type }))}
                    />
                </FilterPanelLib>
            </div>
            <span className="text-sm text-subtitle-accent">
                Filters: {filters.status} · {filters.type} — {activeCount} active
            </span>
        </div>
    );
}

export const getFilterPanelSections = () => [
    {
        title: "Search and filters",
        description: "Shrink the window below 640 px: the search field stays visible, and the filters move into a panel behind a button that shows how many are active.",
        code: CODE_GRID,
        component: <FilterPanelGridExample/>,
    },
];
