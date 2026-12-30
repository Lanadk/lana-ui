"use client"

import { FilterGroupLib } from "@/molecules/filter-group/filter-group-lib";
import { ButtonLib } from "@/atoms/button/button-lib";

export const FILTER_GROUP_CODE_BASIC = `<FilterGroupLib label="Edition">
  <ButtonLib text="2025 edition" size="small" variant="primary" onClick={() => {}} />
  <ButtonLib text="2026 edition" size="small" variant="tertiary" onClick={() => {}} />
</FilterGroupLib>`;

export const FILTER_GROUP_CODE_MULTIPLE = `<div className="flex flex-col gap-3">
  <FilterGroupLib label="Scope">
    <ButtonLib text="One specific group" size="small" variant="secondary" onClick={() => {}} />
    <ButtonLib text="All groups" size="small" variant="primary" onClick={() => {}} />
  </FilterGroupLib>

  <FilterGroupLib label="Edition">
    <ButtonLib text="2025 edition" size="small" variant="tertiary" onClick={() => {}} />
    <ButtonLib text="2026 edition" size="small" variant="primary" onClick={() => {}} />
  </FilterGroupLib>
</div>`;

export const getFilterGroupSections = () => [
    {
        title: "One group",
        description: "`label` says what the buttons filter. Your own controls go inside, unchanged.",
        code: FILTER_GROUP_CODE_BASIC,
        component: (
            <FilterGroupLib label="Edition">
                <ButtonLib text="2025 edition" size="small" variant="primary" onClick={() => {}} />
                <ButtonLib text="2026 edition" size="small" variant="tertiary" onClick={() => {}} />
            </FilterGroupLib>
        ),
    },
    {
        title: "Several groups",
        description: "Stacked groups are separated clearly: the reader sees which buttons go together.",
        code: FILTER_GROUP_CODE_MULTIPLE,
        component: (
            <div className="flex flex-col gap-3">
                <FilterGroupLib label="Scope">
                    <ButtonLib text="One specific group" size="small" variant="secondary" onClick={() => {}} />
                    <ButtonLib text="All groups" size="small" variant="primary" onClick={() => {}} />
                </FilterGroupLib>

                <FilterGroupLib label="Edition">
                    <ButtonLib text="2025 edition" size="small" variant="tertiary" onClick={() => {}} />
                    <ButtonLib text="2026 edition" size="small" variant="primary" onClick={() => {}} />
                </FilterGroupLib>
            </div>
        ),
    },
];
