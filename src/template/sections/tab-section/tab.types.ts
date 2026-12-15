import { AnchorSection } from "@/template/sections/anchor-section/anchor.types";

/** A TabLayout tab and its sections (subtopics), in display order. */
export type TabDefinition<S extends AnchorSection = AnchorSection> = AnchorSection & { sections: S[] };

/** DOM ids tying a tab to its panel (aria-controls / aria-labelledby). */
export const tabId = (tabKey: string) => `tab-${tabKey}`;
export const tabPanelId = (tabKey: string) => `tabpanel-${tabKey}`;
