import { CatalogCard } from "./catalog-card";
import { COMPONENT_PREVIEWS } from "./component-previews";
import { PageHeaderLib } from "@/template/headers/page-header/page-header-lib";

type ComponentEntry = { name: string; description: string; path: string };
type ComponentTheme = { theme: string; items: ComponentEntry[] };

export const CATALOG_TYPES = ["Atoms", "Molecules", "Templates"] as const;
export type CatalogType = (typeof CATALOG_TYPES)[number];

// Sorted by level (atoms / molecules / templates), then by theme. The names
// are the component names, without the `Lib` suffix.
const components: Record<CatalogType, ComponentTheme[]> = {
    Atoms: [
        {
            theme: 'Actions',
            items: [
                { name: 'Button', description: 'Button and its variants', path: '/atoms/button' },
                { name: 'BareButton', description: 'Unstyled button around any content', path: '/atoms/bare-button' },
                { name: 'BackLink', description: 'Back link: chevron and destination', path: '/atoms/back-link' },
            ],
        },
        {
            theme: 'Text and labels',
            items: [
                { name: 'Span', description: 'Inline text with an icon', path: '/atoms/span' },
                { name: 'Badge', description: 'Label, tag or status', path: '/atoms/badge' },
                { name: 'Avatar', description: 'Round photo or initials', path: '/atoms/badge-avatar' },
            ],
        },
    ],
    Molecules: [
        {
            theme: 'Forms and filters',
            items: [
                { name: 'Input', description: 'Text and search field', path: '/molecules/input' },
                { name: 'Select', description: 'Dropdown list', path: '/molecules/select' },
                { name: 'Checkbox', description: 'Checkbox', path: '/molecules/checkbox' },
                { name: 'ToggleSwitch', description: 'On / off switch', path: '/molecules/toggle-switch' },
                { name: 'FilterGroup', description: 'Group of filter controls', path: '/molecules/filter-group' },
                { name: 'FilterPanel', description: 'Filters in a "Filter (n)" panel on phones', path: '/molecules/filter-panel' },
                { name: 'FilterBar', description: 'Full filter bar', path: '/molecules/filter-bar' },
                { name: 'RadioCards', description: 'Single choice shown as cards', path: '/molecules/radio-cards' },
                { name: 'RangeStepper', description: 'Slider with − / + buttons for precise steps', path: '/molecules/range-stepper' },
                { name: 'TargetTotal', description: 'Target total, submission blocked otherwise', path: '/molecules/target-total' },
            ],
        },
        {
            theme: 'Data',
            items: [
                { name: 'Table', description: 'Table, paginated or not', path: '/molecules/table' },
                { name: 'Charts', description: 'Bars, lines, pies, scatter plots', path: '/molecules/chart' },
                { name: 'Formula', description: "An indicator's formula and its legend", path: '/molecules/formula' },
                { name: 'ActivityCalendar', description: 'Activity calendar', path: '/molecules/activity-calendar' },
                { name: 'DifficultyGauge', description: '1 to 5 gauge', path: '/molecules/difficulty-gauge' },
                { name: 'Timeline', description: 'Timeline in lanes', path: '/molecules/timeline' },
                { name: 'OrgChart', description: 'Org chart (hierarchy tree)', path: '/molecules/org-chart' },
                { name: 'ProportionBar', description: 'Breakdown of a total in one bar', path: '/molecules/proportion-bar' },
                { name: 'ThresholdBars', description: 'Bars compared with a threshold', path: '/molecules/threshold-bars' },
                { name: 'TileGrid', description: 'Colored or hatched tiles, counted by state', path: '/molecules/tile-grid' },
            ],
        },
        {
            theme: 'Cards',
            items: [
                { name: 'KpiCards', description: 'KPI cards, bar and summary list', path: '/molecules/cards' },
                { name: 'ExpandableCard', description: 'Expandable card', path: '/molecules/expandable-card' },
                { name: 'Bento', description: 'Grid of tiles of various sizes', path: '/molecules/bento' },
                { name: 'LinkCard', description: 'Fully clickable card', path: '/molecules/link-card' },
                { name: 'HeroPanel', description: 'Page header set apart from the content', path: '/molecules/hero-panel' },
                { name: 'Person', description: 'Photo or initials, name and affiliation', path: '/molecules/person' },
                { name: 'Conversation', description: 'Exchange shown as a messaging app', path: '/molecules/conversation' },
                { name: 'ScrollHint', description: 'Animated invitation to scroll', path: '/molecules/scroll-hint' },
                { name: 'ScrollProgress', description: 'Page progress bar, one dot per section', path: '/molecules/scroll-progress' },
                { name: 'DeviceFrame', description: 'Tablet or phone frame around content', path: '/molecules/device-frame' },
            ],
        },
        {
            theme: 'Page states',
            items: [
                { name: 'PageState', description: '404, error, no results', path: '/molecules/page-state' },
                { name: 'ErrorState', description: 'Loading error and "Retry"', path: '/molecules/error-state' },
                { name: 'Callout', description: 'Note / Info / Warning box', path: '/molecules/callout' },
                { name: 'ComingSoon', description: 'Blurred "Coming soon" preview', path: '/molecules/coming-soon' },
                { name: 'InfoTip', description: '"i" icon and information bubble', path: '/molecules/info-tip' },
                { name: 'HeadingInfo', description: 'Block title and its information bubble', path: '/molecules/heading-info' },
                { name: 'StatusBanner', description: 'Banner of the applied setting, with an action', path: '/molecules/status-banner' },
                { name: 'Tooltip', description: 'Help bubble on hover and keyboard focus', path: '/molecules/tooltip' },
                { name: 'Notification', description: 'Temporary notification (toast)', path: '/molecules/notification' },
                { name: 'InstallPrompt', description: 'Suggests installing the app', path: '/molecules/install-prompt' },
                { name: 'Spinner', description: 'Loading indicator', path: '/molecules/spinner' },
                { name: 'SkeletonCards', description: 'Greyed cards in place of a loading list', path: '/molecules/skeleton-cards' },
            ],
        },
        {
            theme: 'Tools',
            items: [
                { name: 'ThemeSwitcher', description: 'Site theme picker', path: '/molecules/theme-switcher' },
                { name: 'CodeBlock', description: 'Preview + code of the demos', path: '/molecules/code-block' },
                { name: 'CodeViewer', description: 'Code file with a highlighted passage', path: '/molecules/code-viewer' },
            ],
        },
        {
            theme: 'Navigation',
            items: [
                { name: 'Tabs', description: 'Accessible tabs', path: '/molecules/tabs' },
                { name: 'Accordion', description: 'Accessible collapsible panels', path: '/molecules/accordion' },
                { name: 'MobileDisclosure', description: 'Folded on mobile, open on large screens', path: '/molecules/mobile-disclosure' },
                { name: 'StepList', description: 'Numbered steps, one highlighted', path: '/molecules/step-list' },
                { name: 'Stepper', description: 'Previous, position, next', path: '/molecules/stepper' },
                { name: 'MatchNavigator', description: 'Jump between the matches of a search', path: '/molecules/match-navigator' },
            ],
        },
    ],
    Templates: [
        {
            theme: 'Layout',
            items: [
                { name: 'BaseLayout', description: 'Common page container', path: '/template/base-layout' },
                { name: 'PageContent', description: 'Section stacking', path: '/template/page-content' },
            ],
        },
        {
            theme: 'Headers',
            items: [
                { name: 'PageHeader', description: 'Page title and subtitle', path: '/template/headers/page-header' },
            ],
        },
        {
            theme: 'Sections',
            items: [
                { name: 'AnchorSection', description: 'Anchor navigation and its layouts', path: '/template/sections/anchor-section' },
                { name: 'TabSection', description: 'One section per tab and its layout', path: '/template/sections/tab-section' },
            ],
        },
    ],
};

export function CatalogPage({ type }: { type: CatalogType }) {
    return (
        <>
            <PageHeaderLib
                title={type}
                subtitle="Hover a component for a preview, click to see all its variants"
            />

            <div className="flex flex-col gap-10">
                {components[type].map((group) => (
                    <section key={group.theme} aria-labelledby={`theme-${group.theme}`}>
                        <h2
                            id={`theme-${group.theme}`}
                            className="mb-4 text-sm font-semibold uppercase tracking-wide"
                            style={{ color: 'var(--lana-subtitle-accent)' }}
                        >
                            {group.theme}
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {group.items.map((component) => (
                                <CatalogCard
                                    key={component.name}
                                    name={component.name}
                                    description={component.description}
                                    path={component.path}
                                    preview={COMPONENT_PREVIEWS[component.path]}
                                />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
}
