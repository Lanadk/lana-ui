# Changelog

All notable changes to `lana-ui` are listed here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions follow [Semantic Versioning](https://semver.org/). Breaking changes are marked **Breaking**: since 1.0.0, only a major version contains any; before, a minor version could.

## [Unreleased]

## [2.2.0] - 2026-12-31

Tell how something unfolded over time, and pick a date. Nothing to change in your code to upgrade.

### Added

- `JourneyLib`: the stages something goes through, and where it stands now. With `lanes`, each team has its row and the line goes from one to the other.
- `DatedListLib`: what happened, one event under the other, each next to its day.
- `BarTableLib`: every figure in writing, with a bar per value to spot the largest ones, and an optional row of totals. A figure can link to what it counts.
- `QuoteLib`: someone's words, with their portrait and where they come from.
- `InputLib`: `type="date"` opens the browser's date picker, with `min` and `max`.
- `InputControlLib`: the browser's own icons and calendar follow the dark theme.
- `SummaryListCardLib`: `linkAs` uses the link of your router; links then open in the same tab.

## [2.1.0] - 2026-12-31

Components that stay safe with data from someone else. Nothing to change in your code to upgrade.

### Added

- `exportRows`: `jsonFields` chooses the fields written in a JSON file. Without it, the file still holds every field of the rows, even those the page does not show.

### Security

- A link to a `javascript:`, `data:` or `vbscript:` address is ignored, also when `linkAs` replaces `<a>`: the text stays, without its link. Other addresses, those of mobile apps included, work as before.
- `exportRows`: in a CSV file, a formula is also neutralised in the middle of a text, where a spreadsheet set to another separator starts a new cell, and when it is written with full-width signs.
- `TimelineLib`: a date that is not valid no longer blocks the page. An axis of more than 200 years shows one year out of several.
- `FormulaLib`: a very long expression no longer slows the page down. Beyond 50 levels, a subscript stays text.
- `AvatarLib`: the site that hosts the photo no longer receives the address of the page. A component given to `imageComponent` chooses for itself.
- A color given to a component (`color`, `tagColor`, `ink`, the colors of a badge or of a chart) can no longer add other styles to the page when it is rendered on the server. A value that is not a color, or that calls `url()`, is ignored: the component keeps its default color. Names, hexadecimal values, `var()`, `color-mix()` and the other color functions work as before.
- Versions are published to npm without a stored token, by a job that does not run the code of the dependencies.

## [2.0.0] - 2026-12-30

A lighter library, usable in Server Components, with a public API limited to what is documented.

To upgrade from 1.0.0, let TypeScript guide you: it reports the removed names and the icon-only buttons without a name. Then check three things by hand:

- a `className` given to `FilterGroupLib` now applies to the whole group;
- a rule of yours for `.theme-switching` can go, the library has it;
- a test that replaces `react-syntax-highlighter` must provide `PrismAsyncLight` instead of `Prism`.

### Added

- `SpinnerLib`: `label` says what is loading, `decorative` hides the spinner next to a visible text ([#34]).
- `TableLib`: `ariaLabel` names the table ([#34]).
- `LineChartLib`: `dashed` draws dashed lines, with `markers` too. `PieChartLib`: `innerRadius` and `outerRadius`. `StackedBarChartLib`: `colorByLabel` ([#14]).
- `className` on every component: `BadgeLib`, `SummaryListCardLib`, `MatchNavigatorLib`, `TooltipLib` (its bubble), `NotificationLib`, `ChartLegendLib`, `ChartLoadingFrameLib`, `AnchorLayoutLib` and `TabLayoutLib` had none ([#18]).
- High-contrast colors for the `accessible` theme, which an app had to write itself; `ThemeSwitcherLib`: `themes` chooses the themes offered ([#40]).
- `--text-title` (18px) in the text scale, and `--lana-z-sticky`, `--lana-z-fixed`, `--lana-z-popover` and `--lana-z-overlay`, to place the library among the layers of an app ([#19]).

### Changed

- The public API is now an explicit list. Components, the types of their props and the documented helpers are still exported; only the internal names below are not ([#20]).
- **Breaking** (types): `ButtonLib` without `text` requires `ariaLabel`; its icon is hidden from screen readers ([#4]).
- **Breaking** (types): an object that implements the whole `LanaLabels` interface must provide `table.region` and no longer has `codeBlock`.
- `exportRows`: in a CSV file, a text that a spreadsheet would run as a formula (`=`, `+`, `-`, `@`…) starts with an apostrophe. Numbers do not change; `escapeFormulas: false` turns it off ([#33]).
- **Breaking:** `FilterGroupLib` puts `className` on the group, like the other components, and no longer on the container of the controls ([#18]).
- A Tailwind class in `className` replaces the component's own class for the same property (`p-2` over `p-5`), in every component ([#18]).
- `CodeViewerLib` downloads the grammar of its language only: 27 kB instead of 319 kB (compressed) for the component. The code shows at once, its colors follow ([#39]).
- Only the components that need the browser carry `"use client"`: the others are rendered on the server without sending JavaScript, and accept an icon there. `cn`, `tabPanelProps`, `gridColsClass` and the default chart heights can be called in a Server Component ([#38]).
- Texts and corners follow a scale: no text below 12px, corners from the `--radius-*` variables of Tailwind. Some elements change by one or two pixels ([#19]).

### Deprecated

- `DashedLineChartLib`, `LazyDashedLineChartLib` and the `DashedLine…` types: use `LineChartLib` or `LazyLineChartLib` with `dashed` ([#14]).

### Removed

- **Breaking**: components that only served the catalogue or debugging: `CodeBlockLib`, `ComponentSectionCodeBlockLib`, `WireBox`, `WireLabel`, `FilterBarLibDebug`, and the `codeBlock` group of `LanaLabels`. To show code, use `CodeViewerLib` ([#13]).
- **Breaking**: internal names that were exported by accident ([#20]).
  - Filters: `AddFieldDropdownLib`, `FilterBarActionsLib`, `FilterBarSectionLib`, `FilterFieldRowLib`, `FilterFieldsTableLib`, `useFilterBar`, `buildQuery`, `operatorsFor`, `whereConditions`, `WhereCondition`, `isPlainObject`.
  - Formatting and labels: `formatNumber`, `formatDay`, `DEFAULT_LOCALE`, `mergeLabels`, `toCsv` (use `exportRows`).
  - Charts: `formatChartValue` (use `useChartValueFormatter`), `axisTextColor`, `axisLineColor`, `gridColor`, `cartesianChartSx`, `polarChartSx`, `chartTooltipSlotProps`, `defaultChartColors`, `withLabelColors`, `buildLegendItems`, `toggleLegendSelection`, `initialRadarSelection`, `toggleRadarSelection`.
  - Navigation, tables and timeline: `GRID_COLS_CLASS` (use `gridColsClass`), `followAnchor`, `tabId`, `tabPanelId` (use `tabPanelProps`), `scrollShare`, `sectionPositions`, `activeSectionIndex`, `tableMinWidth`, `MIN_FLEX_COLUMN_WIDTH`, `timelinePosition`, `yearTicks`, `eventMarkerRows`.
  - Others: `tooltipAnchor`, `tooltipShift`, `tokenizeFormula`, `parseFormula`, `formulaToText`, `useMouseEnter`, `NotificationStackLib`, `DEFAULT_NOTIFICATION_DURATION_MS`, `ACTION_NOTIFICATION_DURATION_MS`, `DEFAULT_ERROR_MESSAGE`, and the `BaseProps`, `VariantProps` and `CustomProps` types of `BadgeLib` (use `BadgeLibProps`).

### Fixed

- Accessibility ([#34]): `SpinnerLib` says that something is loading; `FilterGroupLib` ties its label to its controls; `AnchorNavLib` marks the current link and lets Ctrl or Cmd + click open a tab; `TableLib` scrolls with the keyboard when it is wider than the screen, and ties its cells to their headers; the colors of `ScatterChartLib` are chosen with buttons, no longer with tabs without a panel; periods of `TimelineLib`, badges of `OrgChartLib` and areas of `CodeViewerLib` are always read; `AnchorNavLib` and `CodeViewerLib` no longer scroll smoothly when animations are refused.
- `cn` keeps the library's text sizes next to a color: `text-main` removed `text-caption` ([#18]).
- `ThemeSwitcherLib`: the rule that stops transitions while the theme changes ships with the styles. Without a copy in the app, each element faded at its own speed ([#40]).
- `CardItem` (3D card) follows its `translate` and `rotate` props when they change.

## [1.0.0] - 2026-12-30

First stable version. To upgrade from 0.5.0, rename the components listed under Removed, and check the two type changes marked **Breaking**.

### Added

- `FormFieldLib`, a label tied to any control, and the bare `InputControlLib` and `SelectControlLib`. `InputLib` and `SelectLib` are built with them and keep their props.
- `LanaLabels`: `rangeStepper` group. The − / + buttons of `RangeStepperLib` are named in the provider's language ([#9]).

### Changed

- Components are sorted into atoms, molecules, organisms and templates ([#11]), and CI checks that none imports a higher level ([#12]). Imports from `lana-ui` and `lana-ui/charts` do not change.
- The [catalogue](https://lanadk.github.io/lana-ui/) is redone: a presentation page, components sorted by use, every example explained and the props of each component.
- The required mark of `InputLib` and `SelectLib` has the `form-field__required` class instead of `input-required` and `select-required`.
- `TableExportActionsLib`: the buttons are disabled while `exporting`, and keep their format in their text ([#32](https://github.com/Lanadk/lana-ui/issues/32)).
- `AnchorLayoutLib` gains `fixedBar` and `collapsibleSubtitle`, and hides its navigation without sections. `TabLayoutLib` gains `collapsibleSubtitle`. Their default header is more compact on phones ([#16]).
- `BadgeLib`: a badge without `variant` nor `style` is `primary`; it had no colors ([#7](https://github.com/Lanadk/lana-ui/issues/7)).
- **Breaking** (types): `AnchorLayoutLib` and `TabLayoutLib` require `title` when there is no `header` ([#16]).
- **Breaking** (types): an object that implements the whole `LanaLabels` interface must provide `rangeStepper`. Nothing to do with `LANA_LABELS_EN`, `LANA_LABELS_FR` or the `labels` prop ([#9]).

### Removed

- **Breaking**: every visual component now ends in `Lib` ([#21]). `BaseLayout`, `AnchorLayout`, `TabLayout`, `AnchorSpacer`, `TableExportActions`, `PageHeaderCollapsibleSubtitle` and `ChartLoadingFrame` become `BaseLayoutLib`, `AnchorLayoutLib`, `TabLayoutLib`, `AnchorSpacerLib`, `TableExportActionsLib`, `PageHeaderCollapsibleSubtitleLib` and `ChartLoadingFrameLib`, with the same props.
- **Breaking**: `AnchorLayoutFixHeader`. Use `AnchorLayoutLib`, which has the same props ([#16]).
- `lana-ui/styles.css`: the `lib-catalog-*` and `nav-link` classes, which only served the former catalogue site.

### Fixed

- Translations: `TargetTotalLib` writes percentages as the locale does ("100%" in English), `LANA_LABELS_FR` translates the light and dark themes and the code buttons, and an `undefined` label in the `labels` prop no longer erases the default one ([#35](https://github.com/Lanadk/lana-ui/issues/35)).
- `lana-ui init`: `@source` goes after the last `@import`, a missing `--css` file gives a clear message before anything is installed, and the package is found when a monorepo installs it higher up ([#37](https://github.com/Lanadk/lana-ui/issues/37)).
- `FilterBarLib`: compare numeric fields as numbers, preserve the types of default query values, and label inclusive number and date bounds accurately in English and French ([#24]).
- `applyFilterBarQueryClient`: number filters accept thousands spaces, and an incomplete or invalid number is ignored instead of matching no row. A date without a time covers the whole day of a row that has one, as written in the row ([#47]).
- `useNotifications`: `notify` returns the id of the notification already shown when the message is repeated, so that `dismiss` closes it ([#31](https://github.com/Lanadk/lana-ui/issues/31)).
- `FilterBarLib`: no more endless rendering when `sortOptions` is missing or written inline. `onQueryChange` and `onDraftChange` are only called when the content changes ([#22]).
- `BareButtonLib`: `ref` is accepted by the types. The buttons of `FilterPanelLib`, `MatchNavigatorLib`, `StepperLib`, `MobileDisclosureLib`, the chart legend and the “Read more” links are built with the library buttons, and all show the keyboard focus ring ([#17]).
- `FilterBarLib`: Reset goes back to `defaultQuery`, or to an empty bar without one, and applies it at once in manual mode ([#6]).
- `FilterBarLib`: Apply and Reset are also shown when there are only sort options ([#25]).
- `TimelineLib` and `ExpandableCardLib`: no more duplicate keys for events of the same date or a group that comes back. `OrgChartLib` and `PageStateLib`: unique ids with several of them on a page; the fixed `page-state-title` id is gone ([#30](https://github.com/Lanadk/lana-ui/issues/30)).
- `RangeStepperLib`: the − / + buttons count steps from `min`, like the slider, and no longer get stuck on decimal steps ([#29]).
- `TabSectionProvider` opens a tab whose id has an accent; `AnchorMenuLib` restores the `overflow` of the page; `MatchNavigatorLib` counts matches in an area mounted after it; `AvatarLib`, and so `PersonLib`, only use `span` elements, valid inside a paragraph ([#36](https://github.com/Lanadk/lana-ui/issues/36)).

## [0.5.0] - 2026-12-30

### Added

- `InputLib`, `SelectLib`: `id` prop (generated by default).
- `ButtonLib`: accepts every native `<button>` attribute, listener and `ref`. The `ButtonLibProps` type is exported.
- `ToggleSwitchLib`: `ariaLabel` and `disabled` props.
- `CheckboxLib`: `ariaLabel` prop.
- `LanaLabels`: `activityCalendar` group, and `operatorLabel`, `valueLabel` and `types` in `filterBar`, in English and French.

### Changed

- **Breaking** (styles): `PageHeaderLib` styles its title and subtitle itself, with the `page-header-lib__title` and `page-header-lib__subtitle` classes. The subtitle no longer has the `subtitle` class.
- **Breaking** (types): an object that implements the whole `LanaLabels` interface must provide the new entries. Nothing to do with `LANA_LABELS_EN`, `LANA_LABELS_FR` or the `labels` prop.
- `PageHeaderLib`: `subtitle` is optional.
- `ActivityCalendarLib`: months, days, legend and total follow the labels and locale of `LanaUIProvider`. The `labels` prop keeps precedence.
- `FilterBarLib`: the "add a filter" menu shows translated field types instead of `string` or `enum`.

### Fixed

- `InputLib`, `SelectLib`: the label is tied to its field ([#5]).
- `KpiBarCardLib`: the bar track is visible on the card ([#8]).
- `PageHeaderLib`: the title and subtitle are styled without any CSS from the application ([#10]).
- `FilterBarLib`: operator and value fields have an accessible name, the active sort and the open menu are announced, Escape closes the menu and focus returns to its button ([#23]).
- `ActivityCalendarLib`: empty data shows a message instead of throwing ([#26]).
- `ToggleSwitchLib`: the label names the switch and toggles it ([#27]).
- `AvatarLib`: an empty `alt` is respected, and a new `src` is tried after a failed one ([#28]).
- `TooltipLib`: the tooltip shows when placed around a `ButtonLib` ([#17]).

## [0.4.0] - 2026-12-29

### Added

- 14 components: `BackLinkLib`, `CodeViewerLib`, `ConversationLib`, `HeroPanelLib`, `LinkCardLib`, `MatchNavigatorLib`, `MobileDisclosureLib`, `PersonLib`, `PersonListLib`, `SkeletonCardsLib`, `StepListLib`, `StepperLib`, `ThresholdBarsLib` and `TileGridLib`.
- `AnchorMenuLib`, the menu of an anchor page on its own.
- `LanaUIProvider`: `imageComponent` prop, an image component shared by all avatars.
- Helpers: `useExceedsLines`, `splitMatches`, `TONE_STYLES`, `useChartValueFormatter`.

### Changed

- Tables can be shown as cards on phones, and the anchor menu as a sticky bar.
- Numbers in charts are written in the locale of the library.

## [0.3.1] - 2026-12-29

### Fixed

- The build outputs one file per component, so an application only loads the ones it imports. Public exports are unchanged.

## [0.3.0] - 2026-12-16

### Changed

- **Breaking**: default labels are in English (`LANA_LABELS_EN`) and the default locale is `en-US`. For French, pass `base={LANA_LABELS_FR}` and `locale="fr-FR"` to `LanaUIProvider`.
- **Breaking**: `OrgChartLayout` values are `"tree"` and `"pyramid"` (were `"arbre"` and `"pyramide"`).
- **Breaking**: exports, CSS classes and the `--range-fill` variable have English names.

  | Before | After |
  |---|---|
  | `formatNombre` | `formatNumber` |
  | `formatJour` | `formatDay` |
  | `initiales` | `getInitials` |
  | `progressionDefilement` | `scrollShare` |
  | `positionsSections` | `sectionPositions` |
  | `indexSectionActive` | `activeSectionIndex` |
  | `LARGEUR_MIN_COLONNE_LIBRE` | `MIN_FLEX_COLUMN_WIDTH` |
  | `largeurMinTable` | `tableMinWidth` |
  | `ancrageTooltip` | `tooltipAnchor` |
  | `recalageTooltip` | `tooltipShift` |

- The component catalogue replaces Storybook.

## [0.2.0] - 2026-12-15

First version of this library: React 19 and Tailwind CSS v4 components, optional MUI X charts in `lana-ui/charts`, and the `npx lana-ui init` command. Earlier versions on npm (0.0.x and 0.1.x) are not covered here.

[Unreleased]: https://github.com/Lanadk/lana-ui/compare/v2.2.0...HEAD
[2.2.0]: https://github.com/Lanadk/lana-ui/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/Lanadk/lana-ui/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/Lanadk/lana-ui/compare/v1.0.0...v2.0.0
[1.0.0]: https://github.com/Lanadk/lana-ui/compare/v0.5.0...v1.0.0
[0.5.0]: https://github.com/Lanadk/lana-ui/compare/v0.4.0...v0.5.0
[0.4.0]: https://github.com/Lanadk/lana-ui/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/Lanadk/lana-ui/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/Lanadk/lana-ui/compare/v0.2.0...v0.3.0
[0.2.0]: https://github.com/Lanadk/lana-ui/releases/tag/v0.2.0
[#4]: https://github.com/Lanadk/lana-ui/issues/4
[#5]: https://github.com/Lanadk/lana-ui/issues/5
[#6]: https://github.com/Lanadk/lana-ui/issues/6
[#8]: https://github.com/Lanadk/lana-ui/issues/8
[#9]: https://github.com/Lanadk/lana-ui/issues/9
[#10]: https://github.com/Lanadk/lana-ui/issues/10
[#11]: https://github.com/Lanadk/lana-ui/issues/11
[#12]: https://github.com/Lanadk/lana-ui/issues/12
[#13]: https://github.com/Lanadk/lana-ui/issues/13
[#14]: https://github.com/Lanadk/lana-ui/issues/14
[#16]: https://github.com/Lanadk/lana-ui/issues/16
[#17]: https://github.com/Lanadk/lana-ui/issues/17
[#18]: https://github.com/Lanadk/lana-ui/issues/18
[#19]: https://github.com/Lanadk/lana-ui/issues/19
[#20]: https://github.com/Lanadk/lana-ui/issues/20
[#21]: https://github.com/Lanadk/lana-ui/issues/21
[#22]: https://github.com/Lanadk/lana-ui/issues/22
[#23]: https://github.com/Lanadk/lana-ui/issues/23
[#24]: https://github.com/Lanadk/lana-ui/issues/24
[#25]: https://github.com/Lanadk/lana-ui/issues/25
[#26]: https://github.com/Lanadk/lana-ui/issues/26
[#27]: https://github.com/Lanadk/lana-ui/issues/27
[#28]: https://github.com/Lanadk/lana-ui/issues/28
[#29]: https://github.com/Lanadk/lana-ui/issues/29
[#33]: https://github.com/Lanadk/lana-ui/issues/33
[#34]: https://github.com/Lanadk/lana-ui/issues/34
[#38]: https://github.com/Lanadk/lana-ui/issues/38
[#39]: https://github.com/Lanadk/lana-ui/issues/39
[#40]: https://github.com/Lanadk/lana-ui/issues/40
[#42]: https://github.com/Lanadk/lana-ui/issues/42
[#47]: https://github.com/Lanadk/lana-ui/issues/47
