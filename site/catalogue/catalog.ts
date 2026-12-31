/** One page of the catalogue. Its examples are in `src/<path>/demo.tsx`, its props come from the types. */
export type CatalogEntry = {
    /** Folder in `src/`, also the address of the page (`?page=<path>`). */
    path: string;
    name: string;
    /** What it is, in one line. */
    summary: string;
    /** Situations where it is the right choice. */
    when: string[];
    /** Neighbouring needs, and the component that answers them. */
    instead?: { need: string; use: string }[];
    /** What to import, when it is not just the component named after the page. */
    imports?: string[];
};

export type CatalogCategory = { id: string; label: string; intro: string; entries: CatalogEntry[] };

/** Sorted by what the reader wants to do: the levels (atom, molecule…) only matter to those who maintain the library. */
export const CATALOG: CatalogCategory[] = [
    {
        id: "actions",
        label: "Actions",
        intro: "Trigger something, or go somewhere.",
        entries: [
            {
                path: "atoms/button", name: "Button", summary: "The button of the library: three variants, three sizes, an optional icon.",
                when: ["Submit a form, open a panel, start an export.", "Icon only: give it an `ariaLabel`, or a screen reader has nothing to say."],
                instead: [{ need: "Make a badge, an image or any content clickable", use: "atoms/bare-button" }, { need: "Turn a setting on or off", use: "atoms/toggle-switch" }],
            },
            {
                path: "atoms/bare-button", name: "BareButton", summary: "A button without any style, around the content of your choice.",
                when: ["Make a badge or an image clickable and reachable with the keyboard.", "Give a tooltip a trigger that can take focus."],
                instead: [{ need: "A button with text or an icon", use: "atoms/button" }],
            },
            {
                path: "atoms/back-link", name: "BackLink", summary: "A link back to the previous level, which names where it leads.",
                when: ["At the top of a detail page, to go back to its list."],
                instead: [{ need: "Move between the sections of one page", use: "template/anchor-layout" }],
            },
        ],
    },
    {
        id: "text",
        label: "Text and people",
        intro: "Name, label and explain.",
        entries: [
            {
                path: "atoms/span", name: "Span", summary: "Inline text, with an icon or an emoji if needed.",
                when: ["Put an icon and a word on the same line.", "With `onClick`, it becomes a real button that looks like text."],
                instead: [{ need: "A main action", use: "atoms/button" }, { need: "A status that must stand out", use: "atoms/badge" }],
            },
            {
                path: "atoms/badge", name: "Badge", summary: "A short label: a status, a tag, a category.",
                when: ["Show a state in one or two words.", "Use `style` instead of `variant` when the color comes from your data."],
                instead: [{ need: "A sentence that warns the reader", use: "molecules/callout" }],
            },
            {
                path: "atoms/avatar", name: "Avatar", summary: "A round photo, or initials when there is none.",
                when: ["Show a person in a list or a header.", "A photo that fails to load falls back to the initials by itself."],
                instead: [{ need: "The photo with a name and a team", use: "molecules/person" }],
            },
            {
                path: "molecules/person", name: "Person", summary: "Photo or initials, name and affiliation of a person.",
                when: ["Name an author, a speaker or a member next to some content.", "Show several people side by side with `PersonListLib`."],
                instead: [{ need: "The photo alone", use: "atoms/avatar" }, { need: "Who reports to whom", use: "organisms/org-chart" }],
                imports: ["PersonLib", "PersonListLib"],
            },
            {
                path: "molecules/quote", name: "Quote", summary: "Someone's words, with their portrait and where they come from.",
                when: ["Let a person explain something in their own words."],
                instead: [{ need: "A whole exchange", use: "organisms/conversation" }, { need: "A remark of yours", use: "molecules/callout" }],
            },
            {
                path: "molecules/heading-info", name: "HeadingInfo", summary: "A block heading with an information bubble on its right.",
                when: ["Explain a block without adding a paragraph above it."],
                instead: [{ need: "The bubble next to any text", use: "molecules/info-tip" }],
            },
            {
                path: "molecules/info-tip", name: "InfoTip", summary: "An “i” icon that opens a definition on click.",
                when: ["Define a term or a figure right where it is read.", "The content can hold links and lists: it stays open until closed."],
                instead: [{ need: "A few words on hover", use: "molecules/tooltip" }, { need: "A warning everyone must read", use: "molecules/callout" }],
            },
            {
                path: "molecules/tooltip", name: "Tooltip", summary: "A short help bubble, on hover and on keyboard focus.",
                when: ["Name an icon-only button or a collapsed menu entry."],
                instead: [{ need: "An explanation to read on a phone, or with links", use: "molecules/info-tip" }],
            },
        ],
    },
    {
        id: "forms",
        label: "Forms and filters",
        intro: "Enter a value, choose, narrow a list down.",
        entries: [
            {
                path: "molecules/input", name: "Input", summary: "A text or search field with its label.",
                when: ["Ask for a short text, or search a list as the user types.", "Without a visible `label`, give it an `ariaLabel`."],
                instead: [{ need: "Pick from a known list", use: "molecules/select" }, { need: "A native type or attribute that Input does not offer", use: "atoms/input-control" }],
            },
            {
                path: "molecules/select", name: "Select", summary: "A native dropdown list with its label.",
                when: ["Choose one value among more than four or five."],
                instead: [{ need: "A few options worth comparing", use: "molecules/radio-cards" }, { need: "Switch between views", use: "molecules/tabs" }],
            },
            {
                path: "atoms/checkbox", name: "Checkbox", summary: "A box to tick, alone or in a list.",
                when: ["Choose several items in a list.", "Accept something before submitting."],
                instead: [{ need: "A setting that applies at once", use: "atoms/toggle-switch" }, { need: "Only one possible answer", use: "molecules/radio-cards" }],
            },
            {
                path: "atoms/toggle-switch", name: "ToggleSwitch", summary: "An on / off switch.",
                when: ["Turn on a setting whose effect is immediate."],
                instead: [{ need: "A choice confirmed later by a button", use: "atoms/checkbox" }],
            },
            {
                path: "molecules/radio-cards", name: "RadioCards", summary: "A single choice, each option shown as a card.",
                when: ["Choose between a few options that need a line of explanation."],
                instead: [{ need: "A long list of options", use: "molecules/select" }],
            },
            {
                path: "molecules/range-stepper", name: "RangeStepper", summary: "A slider with − and + buttons to land on a precise value.",
                when: ["Set a weight, a size or a threshold within known bounds.", "On phones, where a slider alone rarely stops on the right value."],
                instead: [{ need: "Several settings that must add up", use: "molecules/target-total" }],
            },
            {
                path: "molecules/target-total", name: "TargetTotal", summary: "A total that must be exact before the user can validate.",
                when: ["Weights that must add up to 100%: it states the gap and blocks validation until then."],
                instead: [{ need: "Set each value", use: "molecules/range-stepper" }],
            },
            {
                path: "molecules/form-field", name: "FormField", summary: "A label tied to any control, yours included.",
                when: ["Wrap a control the library does not have, such as a date picker."],
                instead: [{ need: "A text field, ready to use", use: "molecules/input" }, { need: "A dropdown list, ready to use", use: "molecules/select" }],
            },
            {
                path: "atoms/input-control", name: "InputControl", summary: "The field alone, with every native attribute of an input.",
                when: ["Compose it with FormField when Input is not enough: `type=\"date\"`, `min`, `pattern`…"],
                instead: [{ need: "A field with its label", use: "molecules/input" }],
            },
            {
                path: "atoms/select-control", name: "SelectControl", summary: "The dropdown list alone, with every native attribute of a select.",
                when: ["Write the `<option>` elements yourself, for instance to group them."],
                instead: [{ need: "A list with its label", use: "molecules/select" }],
            },
            {
                path: "molecules/filter-group", name: "FilterGroup", summary: "A label above a group of filter controls.",
                when: ["Say what a row of buttons filters, when the buttons alone do not."],
                instead: [{ need: "A full set of filters built from a list of fields", use: "organisms/filter-bar" }],
            },
            {
                path: "organisms/filter-bar", name: "FilterBar", summary: "Sorts and filters built from a description of your fields.",
                when: ["Let the user combine sorts and filters on a table.", "It only gives you a query: apply it with `applyFilterBarQueryClient`, or send it to your API."],
                instead: [{ need: "A few filters laid out by hand", use: "organisms/filter-panel" }],
                imports: ["FilterBarLib", "applyFilterBarQueryClient"],
            },
            {
                path: "organisms/filter-panel", name: "FilterPanel", summary: "Filters in the page, tucked into a panel on phones.",
                when: ["Your own filters take too much room on a small screen."],
                instead: [{ need: "Filters generated from a list of fields", use: "organisms/filter-bar" }],
            },
        ],
    },
    {
        id: "data",
        label: "Data",
        intro: "Show figures, lists and dates.",
        entries: [
            {
                path: "organisms/table", name: "Table", summary: "A typed table: columns described once, cards on phones.",
                when: ["Compare rows on the same columns.", "Pagination, filters and export are separate parts to add when needed."],
                instead: [{ need: "One or two figures", use: "molecules/cards" }, { need: "A trend rather than exact values", use: "organisms/chart" }],
                imports: ["TableLib", "TablePaginationLib"],
            },
            {
                path: "organisms/chart", name: "Charts", summary: "Bars, lines, pies, scatter plots and radars, in one style.",
                when: ["Compare values, follow a trend, show a distribution.", "Prefer the `Lazy…` version of each chart: its code is only downloaded when the chart is shown."],
                instead: [{ need: "The breakdown of a single total", use: "molecules/proportion-bar" }, { need: "Two values and a limit", use: "molecules/threshold-bars" }],
                imports: ["LazyBarChartLib", "LazyLineChartLib"],
            },
            {
                path: "molecules/cards", name: "KpiCards", summary: "Key figures: a single one, several with bars, or a short list.",
                when: ["Put the figures that matter at the top of a page."],
                instead: [{ need: "Tiles of various sizes with free content", use: "molecules/bento" }],
                imports: ["KpiCardLib", "KpiBarCardLib", "SummaryListCardLib"],
            },
            {
                path: "molecules/proportion-bar", name: "ProportionBar", summary: "The breakdown of a total in a single bar, with its legend.",
                when: ["Show how a total is shared between a few categories, up to seven or eight."],
                instead: [{ need: "Compare several totals", use: "organisms/chart" }],
            },
            {
                path: "molecules/threshold-bars", name: "ThresholdBars", summary: "A few bars compared with a dashed threshold.",
                when: ["Show whether a value reaches a limit, such as a majority or a quota."],
                instead: [{ need: "Many categories, or axes", use: "organisms/chart" }],
            },
            {
                path: "molecules/tile-grid", name: "TileGrid", summary: "One tile per unit, and a legend that counts each state.",
                when: ["Make a small number tangible: 12 seats out of 100, days present in a month."],
                instead: [{ need: "Large numbers", use: "molecules/proportion-bar" }],
            },
            {
                path: "atoms/difficulty-gauge", name: "DifficultyGauge", summary: "A level from 1 to 5, in bars and in words.",
                when: ["Rate the difficulty of a text, a task or an exercise."],
                instead: [{ need: "A measured value", use: "molecules/cards" }],
            },
            {
                path: "molecules/formula", name: "Formula", summary: "The exact formula of an indicator, each symbol explained.",
                when: ["Show how a statistic is computed, rather than describe it roughly."],
                instead: [{ need: "A definition in a few words", use: "molecules/info-tip" }],
            },
            {
                path: "organisms/activity-calendar", name: "ActivityCalendar", summary: "A year of activity, one square per day.",
                when: ["Show regularity: which weeks are busy, which are empty."],
                instead: [{ need: "Exact values over time", use: "organisms/chart" }, { need: "Periods with a start and an end", use: "organisms/timeline" }],
            },
            {
                path: "organisms/timeline", name: "Timeline", summary: "Periods in parallel lanes, on the same time scale.",
                when: ["See what was in place on a given date: teams, contracts, versions."],
                instead: [{ need: "Something counted day by day", use: "organisms/activity-calendar" }],
            },
            {
                path: "organisms/activity-tracks", name: "ActivityTracks", summary: "Several activities on the same time axis, one row each.",
                when: ["See when things happened, and what happened together.", "Over a long period, bars add up per week, then per month."],
                instead: [{ need: "A single activity over a year", use: "organisms/activity-calendar" }, { need: "Compare the values", use: "organisms/chart" }],
            },
            {
                path: "molecules/journey", name: "Journey", summary: "The stages something goes through, and where it stands now.",
                when: ["Follow an order, a request or a file.", "Give each team its row with `lanes` when it goes back and forth."],
                instead: [{ need: "Tell each event in a few lines", use: "molecules/dated-list" }, { need: "Move the reader through the steps of a form", use: "molecules/stepper" }],
            },
            {
                path: "molecules/dated-list", name: "DatedList", summary: "What happened, one event under the other, each next to its day.",
                when: ["Tell a story in order, with links and details for each event."],
                instead: [{ need: "The stages at a glance", use: "molecules/journey" }, { need: "Periods that overlap", use: "organisms/timeline" }],
            },
            {
                path: "organisms/org-chart", name: "OrgChart", summary: "A hierarchy as a tree or a pyramid, each branch foldable.",
                when: ["Show who reports to whom, or how a set is divided."],
                instead: [{ need: "People without a hierarchy", use: "molecules/person" }],
            },
        ],
    },
    {
        id: "cards",
        label: "Cards and content",
        intro: "Present an item, a conversation or a file.",
        entries: [
            {
                path: "molecules/link-card", name: "LinkCard", summary: "A card that is a link over its whole surface.",
                when: ["List items that each have their own page.", "Pass your router's link with `linkAs` to avoid a full reload."],
                instead: [{ need: "Unfold the details in place", use: "organisms/expandable-card" }],
            },
            {
                path: "organisms/expandable-card", name: "ExpandableCard", summary: "A summary card whose details load when it is opened.",
                when: ["The details are long or slow to fetch, and few readers need them."],
                instead: [{ need: "Fold content that is already in the page", use: "molecules/accordion" }],
            },
            {
                path: "molecules/bento", name: "Bento", summary: "A grid of tiles of various sizes.",
                when: ["Build a home page where some news deserves more room than the rest."],
                instead: [{ need: "Cards of equal size", use: "molecules/link-card" }],
                imports: ["BentoGridLib", "BentoTileLib"],
            },
            {
                path: "organisms/conversation", name: "Conversation", summary: "An exchange shown like a messaging app.",
                when: ["Make a transcript, a debate or an interview easy to follow."],
                instead: [{ need: "Go from one search result to the next in it", use: "molecules/match-navigator" }],
            },
            {
                path: "molecules/device-frame", name: "DeviceFrame", summary: "A phone or tablet frame around your content.",
                when: ["Show an app screen on a landing page. The content stays live and accessible."],
            },
            {
                path: "organisms/code-viewer", name: "CodeViewer", summary: "A source file, with a passage highlighted or on its own.",
                when: ["Show the code behind a result, and the lines that matter in it."],
            },
        ],
    },
    {
        id: "navigation",
        label: "Navigation",
        intro: "Move within a page or a series of steps.",
        entries: [
            {
                path: "molecules/tabs", name: "Tabs", summary: "Accessible tabs to switch between views.",
                when: ["Show one view at a time inside a block.", "You render the panel: `tabPanelProps` ties it to its tab."],
                instead: [{ need: "One tab per section of a whole page", use: "template/tab-layout" }, { need: "Several panels open at once", use: "molecules/accordion" }],
                imports: ["TabsLib", "tabPanelProps"],
            },
            {
                path: "molecules/accordion", name: "Accordion", summary: "Panels that fold under their heading.",
                when: ["Questions and answers, definitions, secondary details."],
                instead: [{ need: "Views of equal importance", use: "molecules/tabs" }, { need: "Fold on phones only", use: "molecules/mobile-disclosure" }],
            },
            {
                path: "molecules/mobile-disclosure", name: "MobileDisclosure", summary: "Content folded on phones, always open on large screens.",
                when: ["A secondary block pushes the main content down on a small screen."],
                instead: [{ need: "Fold on every screen", use: "molecules/accordion" }],
            },
            {
                path: "molecules/step-list", name: "StepList", summary: "Numbered steps, one highlighted at a time.",
                when: ["Explain a process next to an illustration that follows the chosen step."],
                instead: [{ need: "Previous and next buttons", use: "molecules/stepper" }],
            },
            {
                path: "molecules/stepper", name: "Stepper", summary: "Previous, position, next.",
                when: ["Go through a series one item at a time, on a phone in particular."],
                instead: [{ need: "See every step at once", use: "molecules/step-list" }, { need: "Pages of a table", use: "organisms/table" }],
            },
            {
                path: "molecules/match-navigator", name: "MatchNavigator", summary: "A bar to jump between the matches of a search.",
                when: ["Find a word in a long text. Your text must mark each match with a `<mark>`."],
                instead: [{ need: "A text field to search with", use: "molecules/input" }],
            },
            {
                path: "organisms/scroll-progress", name: "ScrollProgress", summary: "A vertical bar with one dot per section of the page.",
                when: ["Show progress through a long landing page, and jump to a section."],
                instead: [{ need: "A table of contents with labels", use: "template/anchor-layout" }],
            },
            {
                path: "atoms/scroll-hint", name: "ScrollHint", summary: "An animated invitation to scroll down.",
                when: ["The first screen of a landing page hides the fact that there is more below."],
            },
            {
                path: "molecules/theme-switcher", name: "ThemeSwitcher", summary: "The choice between the themes of the site.",
                when: ["Your application uses `next-themes`: the switcher reads and writes its theme."],
            },
        ],
    },
    {
        id: "feedback",
        label: "Feedback and states",
        intro: "Loading, empty, failed, done.",
        entries: [
            {
                path: "atoms/spinner", name: "Spinner", summary: "A circular loading indicator.",
                when: ["Wait for something short whose shape is unknown."],
                instead: [{ need: "Wait for a list of cards", use: "molecules/skeleton-cards" }],
            },
            {
                path: "molecules/skeleton-cards", name: "SkeletonCards", summary: "Greyed cards in place of a list being loaded.",
                when: ["Keep the page from jumping when the list arrives."],
                instead: [{ need: "Anything other than cards", use: "atoms/spinner" }],
            },
            {
                path: "molecules/error-state", name: "ErrorState", summary: "What could not be loaded, and a button to retry.",
                when: ["A section or a list fails to load: show it in its place."],
                instead: [{ need: "The whole page fails", use: "organisms/page-state" }, { need: "A failure in the background", use: "organisms/notification" }],
            },
            {
                path: "organisms/page-state", name: "PageState", summary: "A full page state: not found, error, no results.",
                when: ["A 404 page, or the error page of your framework."],
                instead: [{ need: "One section of the page", use: "molecules/error-state" }],
            },
            {
                path: "organisms/notification", name: "Notification", summary: "A temporary message at the bottom of the screen.",
                when: ["Confirm an action, or report a failure that takes no room on the page.", "Put `NotificationProvider` once at the root, then call `notify` from anywhere below it."],
                instead: [{ need: "Content that could not be shown", use: "molecules/error-state" }, { need: "A message that must stay", use: "molecules/callout" }],
                imports: ["NotificationProvider", "useNotifications"],
            },
            {
                path: "molecules/callout", name: "Callout", summary: "A note, a piece of information or a warning, in the text.",
                when: ["Point out a limit of the data or an approximation, where it matters."],
                instead: [{ need: "A temporary message", use: "organisms/notification" }],
            },
            {
                path: "molecules/status-banner", name: "StatusBanner", summary: "Which setting applies, and a way to change it.",
                when: ["Remind the user that the results depend on a setting, theirs or the default one."],
                instead: [{ need: "A message without a setting", use: "molecules/callout" }],
            },
            {
                path: "molecules/coming-soon", name: "ComingSoon", summary: "A blurred preview of something not available yet.",
                when: ["Announce a feature in the place it will take."],
            },
            {
                path: "organisms/install-prompt", name: "InstallPrompt", summary: "A suggestion to install the site as an app.",
                when: ["Your site is a PWA. You decide when to show it and where to place it."],
            },
        ],
    },
    {
        id: "layout",
        label: "Page layout",
        intro: "Frame a page and its sections.",
        entries: [
            {
                path: "template/base-layout", name: "BaseLayout", summary: "The container of a page: background, width and margins.",
                when: ["Around every page, so that all of them line up."],
                instead: [{ need: "A long page with a table of contents", use: "template/anchor-layout" }],
            },
            {
                path: "organisms/page-header", name: "PageHeader", summary: "The title and subtitle of a page.",
                when: ["At the top of a page inside BaseLayout.", "AnchorLayout and TabLayout already include it: give them `title`."],
                instead: [{ need: "A tinted banner", use: "organisms/hero-panel" }],
            },
            {
                path: "organisms/hero-panel", name: "HeroPanel", summary: "A page header set apart by a tinted banner.",
                when: ["Give an item's page its own color: a date, a category, a team."],
                instead: [{ need: "A plain title", use: "organisms/page-header" }],
            },
            {
                path: "template/page-content", name: "PageContent", summary: "Stacks the sections of a page with even spacing.",
                when: ["Under a page header, rather than setting margins section by section."],
            },
            {
                path: "template/anchor-layout", name: "AnchorLayout", summary: "A whole page with its sections and a table of contents that follows.",
                when: ["Every section is worth reading, or searching with the browser."],
                instead: [{ need: "Show one section at a time", use: "template/tab-layout" }],
                imports: ["AnchorLayoutLib", "AnchorSectionBlockLib"],
            },
            {
                path: "template/tab-layout", name: "TabLayout", summary: "A whole page with one tab per section.",
                when: ["The page is too long to scroll through, and readers want one section.", "The open tab is kept in the address: it can be shared."],
                instead: [{ need: "Keep every section visible", use: "template/anchor-layout" }, { need: "Tabs inside a block", use: "molecules/tabs" }],
                imports: ["TabLayoutLib", "TabPanelLib"],
            },
        ],
    },
];

export const ENTRIES: CatalogEntry[] = CATALOG.flatMap((category) => category.entries);

export const findEntry = (path: string) => ENTRIES.find((entry) => entry.path === path);

export const categoryOf = (path: string) => CATALOG.find((category) => category.entries.some((entry) => entry.path === path));

/** Every searched word must be found: in the name, the summary or the situations. */
export function matches(entry: CatalogEntry, query: string) {
    const text = [entry.name, entry.summary, ...entry.when].join(" ").toLowerCase();
    return query.toLowerCase().split(/\s+/).every((word) => text.includes(word));
}
