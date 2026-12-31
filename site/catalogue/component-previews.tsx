import type React from "react";
import { getInputControlSections } from "@/atoms/input-control/input-control-lib.constants";
import { getSelectControlSections } from "@/atoms/select-control/select-control-lib.constants";
import { getFormFieldSections } from "@/molecules/form-field/form-field-lib.constants";
import { getButtonSections } from "@/atoms/button/button-lib.constants";
import { getSpanSections } from "@/atoms/span/span-lib.constants";
import { getBadgeSections } from "@/atoms/badge/badge-lib.constants";
import { getAvatarSections } from "@/atoms/avatar/avatar-lib.constants";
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
import { getActivityCalendarSections } from "@/organisms/activity-calendar/activity-calendar-lib.constants";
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
import { getActivityTracksSections } from "@/organisms/activity-tracks/activity-tracks-lib.constants";
import { getDatedListSections } from "@/molecules/dated-list/dated-list-lib.constants";
import { getJourneySections } from "@/molecules/journey/journey-lib.constants";
import { getQuoteSections } from "@/molecules/quote/quote-lib.constants";
import { getBaseLayoutSections } from "@/template/base-layout/base-layout-lib.constants";
import { getPageContentSections } from "@/template/page-content/page-content-lib.constants";
import { getPageHeaderSections } from "@/organisms/page-header/page-header-lib.constants";
import { getAnchorLayoutSections } from "@/template/anchor-layout/anchor-layout-lib.constants";
import { getTabLayoutSections } from "@/template/tab-layout/tab-layout-lib.constants";

/*
 * Previews of the home page: reuse a section of the demo pages (the most
 * representative one, picked by index) so as not to maintain two examples.
 * Interactive demos expect state: since the preview is inert, they get
 * fixed values and no-op setters.
 */
const noop = () => {};

export type ComponentPreview = {
    /** Width the component is rendered at, in px; the preview is then scaled down to the card. */
    width: number;
    render: () => React.ReactNode;
};

export const COMPONENT_PREVIEWS: Record<string, ComponentPreview> = {
    // Atoms
    "atoms/button": { width: 380, render: () => getButtonSections("", noop)[0]?.component },
    "atoms/bare-button": { width: 120, render: () => getBareButtonSections()[1]?.component },
    "atoms/span": { width: 100, render: () => getSpanSections(0, noop)[2]?.component },
    "atoms/badge": { width: 180, render: () => getBadgeSections()[3]?.component },
    "atoms/avatar": { width: 240, render: () => getAvatarSections()[0]?.component },
    "atoms/back-link": { width: 160, render: () => getBackLinkSections()[0]?.component },
    "atoms/checkbox": { width: 210, render: () => getCheckboxSections(true, noop, true, noop, [], noop)[3]?.component },
    "atoms/toggle-switch": { width: 230, render: () => getToggleSwitchSections(true, noop, false, noop, true, noop, false, noop, true, noop)[0]?.component },
    "atoms/difficulty-gauge": { width: 340, render: () => getDifficultyGaugeSections()[0]?.component },
    "atoms/scroll-hint": { width: 300, render: () => getScrollHintSections()[0]?.component },
    "atoms/spinner": { width: 260, render: () => getSpinnerSections()[1]?.component },
    "atoms/input-control": { width: 240, render: () => getInputControlSections()[0]?.component },
    "atoms/select-control": { width: 200, render: () => getSelectControlSections()[0]?.component },
    // Molecules
    "molecules/input": { width: 260, render: () => getInputSections("", noop, "", noop, "Disabled")[1]?.component },
    "molecules/select": { width: 520, render: () => getSelectSections("", noop, "", noop, "", noop)[1]?.component },
    "molecules/filter-group": { width: 420, render: () => getFilterGroupSections()[1]?.component },
    "molecules/radio-cards": { width: 520, render: () => getRadioCardsSections()[0]?.component },
    "molecules/range-stepper": { width: 320, render: () => getRangeStepperSections()[0]?.component },
    "molecules/target-total": { width: 480, render: () => getTargetTotalSections()[0]?.component },
    "molecules/formula": { width: 440, render: () => getFormulaSections()[0]?.component },
    "molecules/cards": { width: 420, render: () => getCardsSections()[2]?.component },
    "molecules/bento": { width: 760, render: () => getBentoSections()[0]?.component },
    "molecules/device-frame": { width: 520, render: () => getDeviceFrameSections()[0]?.component },
    "molecules/info-tip": { width: 280, render: () => getInfoTipSections()[1]?.component },
    "molecules/heading-info": { width: 320, render: () => getHeadingInfoSections()[0]?.component },
    "molecules/status-banner": { width: 480, render: () => getStatusBannerSections()[1]?.component },
    "molecules/tooltip": { width: 200, render: () => getTooltipSections()[0]?.component },
    "molecules/proportion-bar": { width: 480, render: () => getProportionBarSections()[0]?.component },
    "molecules/error-state": { width: 380, render: () => getErrorStateSections()[1]?.component },
    "molecules/callout": { width: 420, render: () => getCalloutSections()[0]?.component },
    "molecules/coming-soon": { width: 320, render: () => getComingSoonSections()[0]?.component },
    "molecules/theme-switcher": { width: 170, render: () => getThemeSwitcherSections()[0]?.component },
    "molecules/tabs": { width: 380, render: () => getTabsSections()[1]?.component },
    "molecules/accordion": { width: 460, render: () => getAccordionSections()[1]?.component },
    "molecules/link-card": { width: 320, render: () => getLinkCardSections()[0]?.component },
    "molecules/match-navigator": { width: 340, render: () => getMatchNavigatorSections()[0]?.component },
    "molecules/mobile-disclosure": { width: 300, render: () => getMobileDisclosureSections()[0]?.component },
    "molecules/person": { width: 180, render: () => getPersonSections()[0]?.component },
    "molecules/skeleton-cards": { width: 360, render: () => getSkeletonCardsSections()[0]?.component },
    "molecules/step-list": { width: 360, render: () => getStepListSections()[0]?.component },
    "molecules/stepper": { width: 300, render: () => getStepperSections()[0]?.component },
    "molecules/threshold-bars": { width: 440, render: () => getThresholdBarsSections()[0]?.component },
    "molecules/tile-grid": { width: 340, render: () => getTileGridSections()[0]?.component },
    "molecules/form-field": { width: 260, render: () => getFormFieldSections()[0]?.component },
    "molecules/journey": { width: 760, render: () => getJourneySections()[1]?.component },
    "molecules/dated-list": { width: 420, render: () => getDatedListSections()[0]?.component },
    "molecules/quote": { width: 460, render: () => getQuoteSections()[0]?.component },
    // Organisms
    "organisms/activity-tracks": { width: 700, render: () => getActivityTracksSections()[0]?.component },
    "organisms/filter-panel": { width: 660, render: () => getFilterPanelSections()[0]?.component },
    "organisms/filter-bar": { width: 760, render: () => getFilterBarSections()[0]?.component },
    "organisms/table": { width: 640, render: () => getTableSections()[1]?.component },
    "organisms/chart": { width: 520, render: () => getChartSection()[0]?.component },
    "organisms/activity-calendar": { width: 760, render: () => getActivityCalendarSections()[0]?.component },
    "organisms/expandable-card": { width: 480, render: () => getExpandableCardSections()[0]?.component },
    "organisms/scroll-progress": { width: 440, render: () => getScrollProgressSections()[0]?.component },
    "organisms/timeline": { width: 760, render: () => getTimelineSections()[0]?.component },
    "organisms/org-chart": { width: 560, render: () => getOrgChartSections()[0]?.component },
    "organisms/page-state": { width: 460, render: () => getPageStateSections()[0]?.component },
    "organisms/notification": { width: 380, render: () => getNotificationSections()[1]?.component },
    "organisms/install-prompt": { width: 440, render: () => getInstallPromptSections()[0]?.component },
    "organisms/code-viewer": { width: 460, render: () => getCodeViewerSections()[0]?.component },
    "organisms/conversation": { width: 420, render: () => getConversationSections()[0]?.component },
    "organisms/hero-panel": { width: 500, render: () => getHeroPanelSections()[0]?.component },
    "organisms/page-header": { width: 480, render: () => getPageHeaderSections()[0]?.component },
    // Templates
    "template/base-layout": { width: 560, render: () => getBaseLayoutSections()[0]?.component },
    "template/page-content": { width: 460, render: () => getPageContentSections()[0]?.component },
    "template/anchor-layout": { width: 760, render: () => getAnchorLayoutSections()[0]?.component },
    "template/tab-layout": { width: 700, render: () => getTabLayoutSections()[0]?.component },
};
