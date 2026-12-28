import { AnchorSection } from "@/template/sections/anchor-section/anchor.types";

/** A TabLayout tab and its sections (subtopics), in display order. */
export type TabDefinition<S extends AnchorSection = AnchorSection> = AnchorSection & { sections: S[] };

/** The tab of each section, to open the right tab from a link to a section. */
export const tabsBySection = (tabs: TabDefinition[]): Record<string, string> =>
    Object.fromEntries(tabs.flatMap((tab) => tab.sections.map((section) => [section.id, tab.id])));

/** DOM ids tying a tab to its panel (aria-controls / aria-labelledby). */
export const tabId = (tabKey: string) => `tab-${tabKey}`;
export const tabPanelId = (tabKey: string) => `tabpanel-${tabKey}`;
