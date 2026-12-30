"use client"

import { PageHeaderLib } from "@/organisms/page-header/page-header-lib";

export const PAGE_HEADER_CODE_BASIC = `<PageHeaderLib
  title="Page title"
  subtitle="Page description or subtitle"
/>`;

export const PAGE_HEADER_CODE_USE_CASE = `// In the Button page
<PageHeaderLib
  title="Button"
  subtitle="Button component with several variants and options"
/>

// In the Input page
<PageHeaderLib
  title="Input"
  subtitle="Input component for search, filters and data entry"
/>

// In the Avatar page
<PageHeaderLib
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
        title: "Title and subtitle",
        description: "The subtitle says what the page offers, in one sentence.",
        code: PAGE_HEADER_CODE_BASIC,
        component: (
            <PageHeaderLib
                title="Page title"
                subtitle="Page description or subtitle"
            />
        )
    },
    {
        title: "Collapsible subtitle",
        description: "On phones, `collapsible` limits the subtitle to two lines with “Read more”: the list comes first. Shrink the window below 640 px to see it.",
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
        title: "More examples",
        description: "A short title, and a subtitle that completes it rather than repeats it.",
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