"use client"

import {DifficultyGaugeLib} from "@/molecules/difficulty-gauge/difficulty-gauge-lib";
import {SpanLib} from "@/atoms/span/span-lib";

export const DIFFICULTY_GAUGE_CODE_LEVELS = `<div className="flex flex-col gap-2">
  <DifficultyGaugeLib level={1} />
  <DifficultyGaugeLib level={2} />
  <DifficultyGaugeLib level={3} />
  <DifficultyGaugeLib level={4} />
  <DifficultyGaugeLib level={5} />
</div>`;

export const DIFFICULTY_GAUGE_CODE_NO_LABEL = `<DifficultyGaugeLib level={4} showLabel={false} />`;

export const DIFFICULTY_GAUGE_CODE_CUSTOM_LABEL = `<DifficultyGaugeLib level={3} label="Seasoned" />`;

export const DIFFICULTY_GAUGE_CODE_SMALL = `<DifficultyGaugeLib level={2} size="small" />`;

export const DIFFICULTY_GAUGE_CODE_USE_CASE = `<div className="flex items-center justify-between gap-4">
  <SpanLib>Statistics aggregation (ETL)</SpanLib>
  <DifficultyGaugeLib level={4} size="small" />
</div>`;

export const getDifficultyGaugeSections = () => [
    {
        title: "The 5 levels",
        code: DIFFICULTY_GAUGE_CODE_LEVELS,
        component: (
            <div className="flex flex-col gap-2">
                <DifficultyGaugeLib level={1}/>
                <DifficultyGaugeLib level={2}/>
                <DifficultyGaugeLib level={3}/>
                <DifficultyGaugeLib level={4}/>
                <DifficultyGaugeLib level={5}/>
            </div>
        )
    },
    {
        title: "No label",
        code: DIFFICULTY_GAUGE_CODE_NO_LABEL,
        component: <DifficultyGaugeLib level={4} showLabel={false}/>
    },
    {
        title: "Custom label",
        code: DIFFICULTY_GAUGE_CODE_CUSTOM_LABEL,
        component: <DifficultyGaugeLib level={3} label="Seasoned"/>
    },
    {
        title: "Small size",
        code: DIFFICULTY_GAUGE_CODE_SMALL,
        component: <DifficultyGaugeLib level={2} size="small"/>
    },
    {
        title: "Use case",
        code: DIFFICULTY_GAUGE_CODE_USE_CASE,
        component: (
            <div className="flex items-center justify-between gap-4 max-w-sm">
                <SpanLib>Statistics aggregation (ETL)</SpanLib>
                <DifficultyGaugeLib level={4} size="small"/>
            </div>
        )
    }
];
