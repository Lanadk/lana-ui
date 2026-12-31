/*
 * Public API of `lana-ui`: what is not listed here stays internal and can change at any time.
 * Adding a name is a promise: removing or renaming it later needs a major version.
 */

// Hooks, labels and helpers
export type { CsvColumn } from "./_core/export/csv";
export { exportRows } from "./_core/export/export-rows";
export type { ExportFormat } from "./_core/export/export.types";
export type { SortDirection, ApplyMode, SortOption, FilterField, ActiveFieldFilter, FilterBarQuery } from "./_core/filtering/filter-bar.types";
export { useBreakpoint, MEDIA_QUERIES, type Breakpoint } from "./_core/hooks/use-breakpoint";
export { useExceedsLines } from "./_core/hooks/use-exceeds-lines";
export { useMediaQuery } from "./_core/hooks/use-media-query";
export type { AvatarImageProps } from "./_core/i18n/avatar-image.types";
export { LANA_LABELS_FR, LANA_LABELS_EN, type LanaLabels } from "./_core/i18n/lana-labels";
export { LanaUIProvider, useLanaLabels, useLanaLocale, useLanaImage, type LanaLabelsOverride, type LanaUIProviderProps } from "./_core/i18n/lana-ui-provider";
export { cn } from "./_core/utils/cn";
export { getInitials } from "./_core/utils/format";
export { splitMatches } from "./_core/utils/split-matches";
export { TONE_STYLES, type LanaTone } from "./_core/utils/tones";

// Atoms
export { AvatarLib, type AvatarLibProps } from "./atoms/avatar/avatar-lib";
export { BackLinkLib, type BackLinkLibProps } from "./atoms/back-link/back-link-lib";
export { BadgeLib, type BadgeLibProps } from "./atoms/badge/badge-lib";
export { BareButtonLib, type BareButtonLibProps } from "./atoms/bare-button/bare-button-lib";
export { ButtonLib, type ButtonLibProps } from "./atoms/button/button-lib";
export { CheckboxLib, type CheckboxLibProps } from "./atoms/checkbox/checkbox-lib";
export { DifficultyGaugeLib, type DifficultyLevel, type DifficultyGaugeLibProps } from "./atoms/difficulty-gauge/difficulty-gauge-lib";
export { InputControlLib, type InputControlLibProps } from "./atoms/input-control/input-control-lib";
export { ScrollHintLib, type ScrollHintLibProps } from "./atoms/scroll-hint/scroll-hint-lib";
export { SelectControlLib, type SelectControlLibProps } from "./atoms/select-control/select-control-lib";
export { SpanLib, type SpanLibProps } from "./atoms/span/span-lib";
export { SpinnerLib, type SpinnerLibProps } from "./atoms/spinner/spinner-lib";
export { ToggleSwitchLib, type ToggleSwitchLibProps } from "./atoms/toggle-switch/toggle-switch-lib";

// Molecules
export { CardContainer, CardBody, CardItem } from "./molecules/3d-card/3d-card";
export { AccordionLib, type AccordionLibItem } from "./molecules/accordion/accordion-lib";
export { BentoGridLib, BentoTileLib, type BentoGridLibProps, type BentoTileLibProps } from "./molecules/bento/bento-lib";
export { CalloutLib, type CalloutVariant, type CalloutLibProps } from "./molecules/callout/callout-lib";
export { KpiBarCardLib, type KpiBarCardItem } from "./molecules/cards/kpi-bar-card/kpi-bar-card-lib";
export { KpiCardLib, type KpiCardSize } from "./molecules/cards/kpi-card/kpi-card-lib";
export { SummaryListCardLib, type SummaryListItem } from "./molecules/cards/summary-list-card/summary-list-card-lib";
export { ComingSoonLib } from "./molecules/coming-soon/coming-soon-lib";
export { DatedListLib, type DatedListItem, type DatedListLibProps } from "./molecules/dated-list/dated-list-lib";
export { DeviceFrameLib, type DeviceFrameKind, type DeviceFrameLibProps } from "./molecules/device-frame/device-frame-lib";
export { ErrorStateLib, type ErrorStateLibProps } from "./molecules/error-state/error-state-lib";
export { FilterGroupLib, type FilterGroupLibProps } from "./molecules/filter-group/filter-group-lib";
export { FormFieldLib, type FormFieldLibProps } from "./molecules/form-field/form-field-lib";
export { FormulaLib, type FormulaLegendItem, type FormulaLibProps } from "./molecules/formula/formula-lib";
export { HeadingInfoLib, type HeadingInfoLibProps } from "./molecules/heading-info/heading-info-lib";
export { InfoTipLib, type InfoTipLibProps } from "./molecules/info-tip/info-tip-lib";
export { InputLib, type InputLibProps } from "./molecules/input/input-lib";
export { JourneyLib, type JourneyStep, type JourneyLibProps } from "./molecules/journey/journey-lib";
export { LinkCardLib, type LinkCardLibProps } from "./molecules/link-card/link-card-lib";
export { MatchNavigatorLib, type MatchNavigatorLibProps } from "./molecules/match-navigator/match-navigator-lib";
export { MobileDisclosureLib, type MobileDisclosureLibProps } from "./molecules/mobile-disclosure/mobile-disclosure-lib";
export { PersonLib, PersonListLib, type PersonLibProps, type PersonListLibProps } from "./molecules/person/person-lib";
export { ProportionBarLib, type ProportionSegment, type ProportionBarLibProps } from "./molecules/proportion-bar/proportion-bar-lib";
export { QuoteLib, type QuoteLibProps } from "./molecules/quote/quote-lib";
export { RadioCardsLib, type RadioCardOption, type RadioCardsLibProps } from "./molecules/radio-cards/radio-cards-lib";
export { RangeStepperLib, type RangeStepperLibProps } from "./molecules/range-stepper/range-stepper-lib";
export { SelectLib, type SelectOption, type SelectLibProps } from "./molecules/select/select-lib";
export { SkeletonCardsLib, type SkeletonCardsLibProps } from "./molecules/skeleton-cards/skeleton-cards-lib";
export { StatusBannerLib, type StatusBannerAction, type StatusBannerLibProps } from "./molecules/status-banner/status-banner-lib";
export { StepListLib, type StepListLibProps } from "./molecules/step-list/step-list-lib";
export { StepperLib, type StepperLibProps } from "./molecules/stepper/stepper-lib";
export { tabPanelProps } from "./molecules/tabs/tab-panel-props";
export { TabsLib, type TabLibItem, type TabsLibVariant } from "./molecules/tabs/tabs-lib";
export { TargetTotalLib, type TargetTotalLibProps } from "./molecules/target-total/target-total-lib";
export { ThemeSwitcherLib, type ThemeSwitcherTheme, type ThemeSwitcherLibProps } from "./molecules/theme-switcher/theme-switcher-lib";
export { ThresholdBarsLib, type ThresholdBar, type ThresholdBarsLibProps } from "./molecules/threshold-bars/threshold-bars-lib";
export { TileGridLib, type TileGridItem, type TileGridLibProps } from "./molecules/tile-grid/tile-grid-lib";
export { TooltipLib, type TooltipPlacement, type TooltipLibProps } from "./molecules/tooltip/tooltip-lib";

// Organisms
export { ActivityCalendarLib, type ActivityCalendarLibProps } from "./organisms/activity-calendar/activity-calendar-lib";
export { ActivityTracksLib, type ActivityPoint, type ActivityTrack, type ActivityTracksLibProps } from "./organisms/activity-tracks/activity-tracks-lib";
export { activeAnchor, type AnchorPosition } from "./organisms/anchor-section/active-anchor";
export { AnchorMenuLib } from "./organisms/anchor-section/anchor-menu-lib";
export { AnchorNavLib } from "./organisms/anchor-section/anchor-nav-lib";
export { gridColsClass, AnchorSectionBlockLib } from "./organisms/anchor-section/anchor-section-block-lib";
export { AnchorSectionProvider, useAnchorSection } from "./organisms/anchor-section/anchor-section-provider";
export { AnchorSpacerLib } from "./organisms/anchor-section/anchor-spacer-lib";
export type { AnchorSection } from "./organisms/anchor-section/anchor.types";
export { CodeViewerLib, type CodeViewerLibProps } from "./organisms/code-viewer/code-viewer-lib";
export { ConversationLib, type ConversationMessage, type ConversationLibProps } from "./organisms/conversation/conversation-lib";
export { ExpandableCardLib, type ExpandableCardStat, type ExpandableCardItemTone, type ExpandableCardItem, type ExpandableCardLibProps } from "./organisms/expandable-card/expandable-card-lib";
export { applyFilterBarQueryClient, type AnyRow } from "./organisms/filter-bar/filter-bar-lib.client-query";
export { FilterBarLib } from "./organisms/filter-bar/filter-bar-lib";
export type { FilterBarProps } from "./organisms/filter-bar/filter-bar-lib.types";
export { FilterPanelLib } from "./organisms/filter-panel/filter-panel-lib";
export { HeroPanelLib, type HeroPanelLibProps } from "./organisms/hero-panel/hero-panel-lib";
export { InstallPromptLib, type InstallPromptLibProps } from "./organisms/install-prompt/install-prompt-lib";
export { NotificationLib, NotificationProvider, useNotifications, type NotificationVariant, type NotificationInput, type Notification } from "./organisms/notification/notification-lib";
export { OrgChartLib, type OrgChartBadge, type OrgChartInfo, type OrgChartNode, type OrgChartLayout, type OrgChartLibProps } from "./organisms/org-chart/org-chart-lib";
export { PageHeaderCollapsibleSubtitleLib } from "./organisms/page-header/page-header-collapsible-subtitle-lib";
export { PageHeaderLib, type PageHeaderProps } from "./organisms/page-header/page-header-lib";
export { PageStateLib, type PageStateLibProps } from "./organisms/page-state/page-state-lib";
export { ScrollProgressLib, type ScrollProgressSection, type ScrollProgressLibProps } from "./organisms/scroll-progress/scroll-progress-lib";
export { TabBarLib } from "./organisms/tab-section/tab-bar-lib";
export { TabPanelLib } from "./organisms/tab-section/tab-panel-lib";
export { TabSectionProvider, useTabSection } from "./organisms/tab-section/tab-section-provider";
export { tabsBySection, type TabDefinition } from "./organisms/tab-section/tab.types";
export { TableExportActionsLib } from "./organisms/table/components/table-export-actions-lib";
export { TablePaginationLib } from "./organisms/table/components/table-pagination-lib";
export { TableLib, type ColumnDef } from "./organisms/table/table-lib";
export { TimelineLib, type TimelinePeriod, type TimelineLane, type TimelineEvent, type TimelineLibProps } from "./organisms/timeline/timeline-lib";

// Templates
export { AnchorLayoutLib, type AnchorLayoutLibProps } from "./template/anchor-layout/anchor-layout-lib";
export { BaseLayoutLib } from "./template/base-layout/base-layout-lib";
export { PageContentLib, type PageContentProps } from "./template/page-content/page-content-lib";
export { TabLayoutLib } from "./template/tab-layout/tab-layout-lib";

// Shared types
export type { IconLibType } from "./types/icons.types";
