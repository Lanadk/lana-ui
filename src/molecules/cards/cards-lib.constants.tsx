"use client"

import {KpiCardLib} from "@/molecules/cards/kpi-card/kpi-card-lib";
import {KpiBarCardLib} from "@/molecules/cards/kpi-bar-card/kpi-bar-card-lib";
import {SummaryListCardLib} from "@/molecules/cards/summary-list-card/summary-list-card-lib";

const KPI_CODE_SIMPLE_USAGE = `<KpiCardLib
    kpiValue="88"
    kpiLabel="members"
/>`

const KPI_CODE_SMALL_USAGE = `<KpiCardLib
    size="sm"
    kpiValue="Graphic design, copywriting and web development"
    kpiLabel="category"
/>`

const KPI_BAR_CARD_SIMPLE_USAGE = `<KpiBarCardLib
    title='Breakdown'
    items={[
        { label: 'Online', value: 50},
        { label: 'In store', value: 50},
    ]}
    maxValue={100}
/>`

const KPI_BAR_CARD_FOOTER_USAGE = `<KpiBarCardLib
    title='Breakdown'
    items={[
        { label: 'Online', value: 50},
        { label: 'In store', value: 50},
    ]}
    maxValue={100}
    footer='Data as of 10/09/2022'
    showFooterDivider={true}
/>`

const SUMMARY_LIST_CARD_SIMPLE_USAGE = `<SummaryListCardLib
    title="Orders"
    items={[
        { label: "Online", value: 25 },
        { label: "In store", value: 25 },
    ]}
/>`

const SUMMARY_LIST_CARD_BADGE_USAGE = `<SummaryListCardLib
    title="Latest tasks"
    items={[
        { label: "Prepare the delivery", badge: { text: "Done", variant: "primary" } },
        { label: "Follow up with the supplier", badge: { text: "Blocked", variant: "secondary" } },
        { label: "Update the catalog", badge: { text: "On hold", variant: "tertiary" } },
        { label: "Text with a link", href: "https://example.com", badge: { text: "Done", variant: "primary" } },
    ]}
/>`


export const getCardsSections = () => [
    {
        title: "A single figure",
        description: "`KpiCardLib`: the figure and what it counts.",
        code: KPI_CODE_SIMPLE_USAGE,
        component: (
            <KpiCardLib
                kpiValue="88"
                kpiLabel="members"
            />
        )
    },
    {
        title: "A long value",
        description: "`size=\"sm\"` when the value is a text rather than a number: it wraps instead of overflowing.",
        code: KPI_CODE_SMALL_USAGE,
        component: (
            <div className="w-40">
                <KpiCardLib
                    size="sm"
                    kpiValue="Graphic design, copywriting and web development"
                    kpiLabel="category"
                />
            </div>
        )
    },
    {
        title: "Figures with bars",
        description: "`KpiBarCardLib`: each value with a bar, measured against `maxValue`.",
        code: KPI_BAR_CARD_SIMPLE_USAGE,
        component: (
            <KpiBarCardLib
                title='Breakdown'
                items={[
                    {label: 'Online', value: 50},
                    {label: 'In store', value: 50},
                ]}
                maxValue={100}
            />
        )
    },
    {
        title: "With a footer",
        description: "`footer` tells the date or the source of the figures.",
        code: KPI_BAR_CARD_FOOTER_USAGE,
        component: (
            <KpiBarCardLib
                title='Breakdown'
                items={[
                    {label: 'Online', value: 50},
                    {label: 'In store', value: 50},
                ]}
                maxValue={100}
                footer='Data as of 10/09/2022'
                showFooterDivider={true}
            />
        )
    },
    {
        title: "A short list",
        description: "`SummaryListCardLib`: a label and a value per line.",
        code: SUMMARY_LIST_CARD_SIMPLE_USAGE,
        component: (
            <SummaryListCardLib
                title='Orders'
                items={[
                    {label: 'Online', value: 25},
                    {label: 'In store', value: 25},
                ]}
            />
        )
    },
    {
        title: "A list with statuses",
        description: "Each line can carry a badge instead of a value, and a link.",
        code: SUMMARY_LIST_CARD_BADGE_USAGE,
        component: (
            <SummaryListCardLib
                title='Latest tasks'
                items={[
                    {label: 'Prepare the delivery', badge: {text: 'Done', variant: 'primary'}},
                    {label: 'Follow up with the supplier', badge: {text: 'Blocked', variant: 'secondary'}},
                    {label: 'Update the catalog', badge: {text: 'On hold', variant: 'tertiary'}},
                    {label: 'Text with a link', href: 'https://example.com', badge: {text: 'Done', variant: 'primary'}},
                ]}
            />
        )
    },
];
