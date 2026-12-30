import type { ComponentPreview } from "./catalog-card";
import { getInputControlSections } from "@/atoms/input-control/input-control-lib.constants";
import { getSelectControlSections } from "@/atoms/select-control/select-control-lib.constants";
import { getFormFieldSections } from "@/molecules/form-field/form-field-lib.constants";
import { getButtonSections } from "@/atoms/button/button-lib.constants";
import { getSpanSections } from "@/atoms/span/span-lib.constants";
import { getBadgeSections } from "@/atoms/badge/badge-lib.constants";
import { getAvatarSections } from "@/atoms/badge-avatar/avatar-picture-lib.constants";
import { getBackLinkSections } from "@/atoms/back-link/back-link-lib.constants";
import { getInputSections } from "@/molecules/input/input-lib.constants";
import { getSelectSections } from "@/molecules/select/select-lib.constants";
import { getCheckboxSections } from "@/atoms/checkbox/checkbox-lib.constants";
import { getToggleSwitchSections } from "@/atoms/toggle-switch/toggle-switch-lib.constants";
import { getFilterGroupSections } from "@/molecules/filter-group/filter-group-lib.constants";
import { getFilterBarSections } from "@/organisms/filter-bar/filter-bar-lib.constants";
import { getFilterPanelSections } from "@/organisms/filter-panel/filter-panel-lib.constants";
import { getTableSections } from "@/organisms/table/table-lib.constants";
import { getChartSection } from "@/organisms/chart/chart.constants";
import { getActivityCalendarSections } from "@/organisms/activity-calendar/activity-calendar.constants-lib";
import { getDifficultyGaugeSections } from "@/atoms/difficulty-gauge/difficulty-gauge-lib.constants";
import { getCardsSections } from "@/molecules/cards/cards-lib.constants";
import { getExpandableCardSections } from "@/organisms/expandable-card/expandable-card-lib.constants";
import { getBentoSections } from "@/molecules/bento/bento-lib.constants";
import { getScrollHintSections } from "@/atoms/scroll-hint/scroll-hint-lib.constants";
import { getScrollProgressSections } from "@/organisms/scroll-progress/scroll-progress-lib.constants";
import { getDeviceFrameSections } from "@/molecules/device-frame/device-frame-lib.constants";
import { getPageStateSections } from "@/organisms/page-state/page-state-lib.constants";
import { getTimelineSections } from "@/organisms/timeline/timeline-lib.constants";
import { getOrgChartSections } from "@/organisms/org-chart/org-chart-lib.constants";
import { getInfoTipSections } from "@/molecules/info-tip/info-tip-lib.constants";
import { getTooltipSections } from "@/molecules/tooltip/tooltip-lib.constants";
import { getProportionBarSections } from "@/molecules/proportion-bar/proportion-bar-lib.constants";
import { getErrorStateSections } from "@/molecules/error-state/error-state-lib.constants";
import { getFormulaSections } from "@/molecules/formula/formula-lib.constants";
import { getAccordionSections } from "@/molecules/accordion/accordion-lib.constants";
import { getCalloutSections } from "@/molecules/callout/callout-lib.constants";
import { getInstallPromptSections } from "@/organisms/install-prompt/install-prompt-lib.constants";
import { getComingSoonSections } from "@/molecules/coming-soon/coming-soon-lib.constants";
import { getNotificationSections } from "@/organisms/notification/notification-lib.constants";
import { getSpinnerSections } from "@/atoms/spinner/spinner-lib.constants";
import { getThemeSwitcherSections } from "@/molecules/theme-switcher/theme-switcher-lib.constants";
import { getCodeBlockSections } from "@/molecules/code-block/code-block-lib.constants";
import { getTabsSections } from "@/molecules/tabs/tabs-lib.constants";
import { getBareButtonSections } from "@/atoms/bare-button/bare-button-lib.constants";
import { getHeadingInfoSections } from "@/molecules/heading-info/heading-info-lib.constants";
import { getStatusBannerSections } from "@/molecules/status-banner/status-banner-lib.constants";
import { getRadioCardsSections } from "@/molecules/radio-cards/radio-cards-lib.constants";
import { getRangeStepperSections } from "@/molecules/range-stepper/range-stepper-lib.constants";
import { getTargetTotalSections } from "@/molecules/target-total/target-total-lib.constants";
import { getCodeViewerSections } from "@/organisms/code-viewer/code-viewer-lib.constants";
import { getConversationSections } from "@/organisms/conversation/conversation-lib.constants";
import { getHeroPanelSections } from "@/organisms/hero-panel/hero-panel-lib.constants";
import { getLinkCardSections } from "@/molecules/link-card/link-card-lib.constants";
import { getMatchNavigatorSections } from "@/molecules/match-navigator/match-navigator-lib.constants";
import { getMobileDisclosureSections } from "@/molecules/mobile-disclosure/mobile-disclosure-lib.constants";
import { getPersonSections } from "@/molecules/person/person-lib.constants";
import { getSkeletonCardsSections } from "@/molecules/skeleton-cards/skeleton-cards-lib.constants";
import { getStepListSections } from "@/molecules/step-list/step-list-lib.constants";
import { getStepperSections } from "@/molecules/stepper/stepper-lib.constants";
import { getThresholdBarsSections } from "@/molecules/threshold-bars/threshold-bars-lib.constants";
import { getTileGridSections } from "@/molecules/tile-grid/tile-grid-lib.constants";
import { getBaseLayoutSections } from "@/template/base-layout/base-layout-lib.constants";
import { getPageContentSections } from "@/template/page-content/page-content-lib.constants";
import { getPageHeaderSections } from "@/organisms/page-header/page-header-lib.constants";
import { getAnchorSectionLibSections } from "@/template/sections/anchor-section/anchor-section-lib.constants";
import { getTabSectionLibSections } from "@/template/sections/tab-section/tab-section-lib.constants";

/*
 * Catalog previews: reuse a section of the demo pages (the most
 * representative one, picked by index) so as not to maintain two examples.
 * Interactive demos expect state: since the preview is inert, they get
 * fixed values and no-op setters.
 */
const noop = () => {};

// `width`: render width of the component (the preview is at least 560 px wide).
export const COMPONENT_PREVIEWS: Record<string, ComponentPreview> = {
    // Atoms
    '/atoms/button': { width: 440, render: () => getButtonSections("", noop)[0]?.component },
    '/atoms/bare-button': { width: 440, render: () => getBareButtonSections()[1]?.component },
    '/atoms/span': { width: 440, render: () => getSpanSections(0, noop)[2]?.component },
    '/atoms/badge': { width: 440, render: () => getBadgeSections()[3]?.component },
    '/atoms/badge-avatar': { width: 520, render: () => getAvatarSections()[0]?.component },
    '/atoms/back-link': { width: 440, render: () => getBackLinkSections()[0]?.component },
    '/atoms/checkbox': { width: 440, render: () => getCheckboxSections(true, noop, true, noop, [], noop)[3]?.component },
    '/atoms/toggle-switch': { width: 440, render: () => getToggleSwitchSections(true, noop, false, noop, true, noop, false, noop, true, noop)[0]?.component },
    '/atoms/difficulty-gauge': { width: 440, render: () => getDifficultyGaugeSections()[0]?.component },
    '/atoms/scroll-hint': { width: 440, render: () => getScrollHintSections()[0]?.component },
    '/atoms/spinner': { width: 440, render: () => getSpinnerSections()[1]?.component },
    '/atoms/input-control': { width: 440, render: () => getInputControlSections()[0]?.component },
    '/atoms/select-control': { width: 440, render: () => getSelectControlSections()[0]?.component },
    // Molecules
    '/molecules/input': { width: 440, render: () => getInputSections("", noop, "", noop, "Disabled")[1]?.component },
    '/molecules/select': { width: 440, render: () => getSelectSections("", noop, "", noop, "", noop)[1]?.component },
    '/molecules/filter-group': { width: 600, render: () => getFilterGroupSections()[1]?.component },
    '/molecules/radio-cards': { width: 760, render: () => getRadioCardsSections()[0]?.component },
    '/molecules/range-stepper': { width: 440, render: () => getRangeStepperSections()[0]?.component },
    '/molecules/target-total': { width: 600, render: () => getTargetTotalSections()[0]?.component },
    '/molecules/formula': { width: 600, render: () => getFormulaSections()[0]?.component },
    '/molecules/cards': { width: 600, render: () => getCardsSections()[2]?.component },
    '/molecules/bento': { width: 1000, render: () => getBentoSections()[0]?.component },
    '/molecules/device-frame': { width: 600, render: () => getDeviceFrameSections()[0]?.component },
    '/molecules/info-tip': { width: 560, render: () => getInfoTipSections()[1]?.component },
    '/molecules/heading-info': { width: 560, render: () => getHeadingInfoSections()[0]?.component },
    '/molecules/status-banner': { width: 600, render: () => getStatusBannerSections()[1]?.component },
    '/molecules/tooltip': { width: 440, render: () => getTooltipSections()[0]?.component },
    '/molecules/proportion-bar': { width: 700, render: () => getProportionBarSections()[0]?.component },
    '/molecules/error-state': { width: 560, render: () => getErrorStateSections()[1]?.component },
    '/molecules/callout': { width: 560, render: () => getCalloutSections()[0]?.component },
    '/molecules/coming-soon': { width: 320, render: () => getComingSoonSections()[0]?.component },
    '/molecules/theme-switcher': { width: 440, render: () => getThemeSwitcherSections()[0]?.component },
    '/molecules/code-block': { width: 600, render: () => getCodeBlockSections()[0]?.component },
    '/molecules/tabs': { width: 560, render: () => getTabsSections()[1]?.component },
    '/molecules/accordion': { width: 600, render: () => getAccordionSections()[1]?.component },
    '/molecules/link-card': { width: 440, render: () => getLinkCardSections()[0]?.component },
    '/molecules/match-navigator': { width: 440, render: () => getMatchNavigatorSections()[0]?.component },
    '/molecules/mobile-disclosure': { width: 440, render: () => getMobileDisclosureSections()[0]?.component },
    '/molecules/person': { width: 440, render: () => getPersonSections()[0]?.component },
    '/molecules/skeleton-cards': { width: 440, render: () => getSkeletonCardsSections()[0]?.component },
    '/molecules/step-list': { width: 560, render: () => getStepListSections()[0]?.component },
    '/molecules/stepper': { width: 440, render: () => getStepperSections()[0]?.component },
    '/molecules/threshold-bars': { width: 560, render: () => getThresholdBarsSections()[0]?.component },
    '/molecules/tile-grid': { width: 440, render: () => getTileGridSections()[0]?.component },
    '/molecules/form-field': { width: 440, render: () => getFormFieldSections()[0]?.component },
    // Organisms
    '/organisms/filter-panel': { width: 1000, render: () => getFilterPanelSections()[0]?.component },
    '/organisms/filter-bar': { width: 1000, render: () => getFilterBarSections()[0]?.component },
    '/organisms/table': { width: 1000, render: () => getTableSections()[1]?.component },
    '/organisms/chart': { width: 700, render: () => getChartSection()[0]?.component },
    '/organisms/activity-calendar': { width: 1000, render: () => getActivityCalendarSections()[0]?.component },
    '/organisms/expandable-card': { width: 700, render: () => getExpandableCardSections()[0]?.component },
    '/organisms/scroll-progress': { width: 440, render: () => getScrollProgressSections()[0]?.component },
    '/organisms/timeline': { width: 1000, render: () => getTimelineSections()[0]?.component },
    '/organisms/org-chart': { width: 700, render: () => getOrgChartSections()[0]?.component },
    '/organisms/page-state': { width: 700, render: () => getPageStateSections()[0]?.component },
    '/organisms/notification': { width: 440, render: () => getNotificationSections()[1]?.component },
    '/organisms/install-prompt': { width: 440, render: () => getInstallPromptSections()[0]?.component },
    '/organisms/code-viewer': { width: 700, render: () => getCodeViewerSections()[0]?.component },
    '/organisms/conversation': { width: 600, render: () => getConversationSections()[0]?.component },
    '/organisms/hero-panel': { width: 700, render: () => getHeroPanelSections()[0]?.component },
    '/organisms/page-header': { width: 700, render: () => getPageHeaderSections()[0]?.component },
    // Templates
    '/template/base-layout': { width: 700, render: () => getBaseLayoutSections()[0]?.component },
    '/template/page-content': { width: 600, render: () => getPageContentSections()[0]?.component },
    '/template/sections/anchor-section': { width: 1000, render: () => getAnchorSectionLibSections()[0]?.component },
    '/template/sections/tab-section': { width: 1000, render: () => getTabSectionLibSections()[0]?.component },
};
