"use client"

import {DifficultyGaugeLib} from "@/atoms/difficulty-gauge/difficulty-gauge-lib";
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
        title: "The five levels",
        description: "The word next to the bars comes from the level, in the language of the provider.",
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
        title: "Without the word",
        description: "`showLabel={false}` keeps the bars alone, where space is short.",
        code: DIFFICULTY_GAUGE_CODE_NO_LABEL,
        component: <DifficultyGaugeLib level={4} showLabel={false}/>
    },
    {
        title: "Your own word",
        description: "`label` replaces the default word.",
        code: DIFFICULTY_GAUGE_CODE_CUSTOM_LABEL,
        component: <DifficultyGaugeLib level={3} label="Seasoned"/>
    },
    {
        title: "Small size",
        description: "`size=\"small\"` for a dense list or the footer of a card.",
        code: DIFFICULTY_GAUGE_CODE_SMALL,
        component: <DifficultyGaugeLib level={2} size="small"/>
    },
    {
        title: "Next to a title",
        description: "The gauge gives an idea of the effort before the reader opens the item.",
        code: DIFFICULTY_GAUGE_CODE_USE_CASE,
        component: (
            <div className="flex items-center justify-between gap-4 max-w-sm">
                <SpanLib>Statistics aggregation (ETL)</SpanLib>
                <DifficultyGaugeLib level={4} size="small"/>
            </div>
        )
    }
];
