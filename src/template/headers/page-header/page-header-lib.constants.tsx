"use client"

import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";

export const PAGE_HEADER_CODE_BASIC = `<PageHeader
  title="Page title"
  subtitle="Page description or subtitle"
/>`;

export const PAGE_HEADER_CODE_USE_CASE = `// In the Button page
<PageHeader
  title="Button"
  subtitle="Button component with several variants and options"
/>

// In the Input page
<PageHeader
  title="Input"
  subtitle="Input component for search, filters and data entry"
/>

// In the Avatar page
<PageHeader
  title="Avatar"
  subtitle="Round avatar component with a photo or initials as fallback"
/>`;

const COLLAPSIBLE_SUBTITLE = "The shop's orders: status of each order and detail of each item. By default, only important orders are shown: express orders, returns and bulk orders.";

export const PAGE_HEADER_CODE_COLLAPSIBLE = `<PageHeaderLib
  collapsible
  title="Messages"
  subtitle="The shop's orders: …"
/>`;

export const getPageHeaderSections = () => [
    {
        title: "Basic usage",
        code: PAGE_HEADER_CODE_BASIC,
        component: (
            <PageHeaderLib
                title="Page title"
                subtitle="Page description or subtitle"
            />
        )
    },
    {
        title: "Collapsible subtitle on phones (list pages, shrink the window below 640 px)",
        code: PAGE_HEADER_CODE_COLLAPSIBLE,
        component: (
            <PageHeaderLib
                collapsible
                title="Messages"
                subtitle={COLLAPSIBLE_SUBTITLE}
            />
        )
    },
    {
        title: "Real examples (component pages)",
        code: PAGE_HEADER_CODE_USE_CASE,
        component: (
            <div className="space-y-8">
                <PageHeaderLib
                    title="Button"
                    subtitle="Button component with several variants and options"
                />
                <PageHeaderLib
                    title="Input"
                    subtitle="Input component for search, filters and data entry"
                />
                <PageHeaderLib
                    title="Avatar"
                    subtitle="Round avatar component with a photo or initials as fallback"
                />
            </div>
        )
    }
];