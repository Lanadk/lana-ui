"use client"

import { ExpandableCardItem, ExpandableCardLib } from "@/organisms/expandable-card/expandable-card-lib";

const DEMO_ITEMS: ExpandableCardItem[] = [
    {
        id: "am-12",
        label: "n° I-12",
        group: "Plan no. 324 · round 1",
        context: "Article 3",
        status: "Accepted",
        tone: "success",
        date: "15/10/2024",
        summary: "This proposal raises the cap set in section 3.",
        href: "https://example.com/",
    },
    {
        id: "am-40",
        label: "n° I-40",
        group: "Project #512 · Second review",
        context: "After section 5",
        status: "Rejected",
        date: "16/10/2024",
        summary: "Proposal on team funding.",
    },
    {
        id: "am-41",
        label: "Long clamped text",
        summary: "First paragraph.\nSecond paragraph.\nThird paragraph.\n" + "The rest is shown with “Read more”. ".repeat(8),
        expandableSummary: true,
    },
];

const delay = <T,>(value: T, ms = 600) => new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));

export const EXPANDABLE_CARD_CODE_DEFAULT = `<ExpandableCardLib
  title="2025 annual budget plan"
  href="https://example.com/projects/42"
  subtitle="Yearly budget plan"
  badges={["Reviewer · round 1"]}
  stats={[
    { label: "submitted", value: 65 },
    { label: "accepted", value: 15 },
    { label: "co-signed", value: 2375 },
  ]}
  itemsLabel="Submitted proposals"
  // Consecutive items with the same \`group\` are gathered under a heading (here: one per plan)
  loadItems={() => gateway.getItems()}
/>`;

export const EXPANDABLE_CARD_CODE_EMPTY = `<ExpandableCardLib
  title="Proposal to …"
  stats={[{ label: "co-signed", value: 12 }]}
  itemsLabel="Submitted proposals"
  emptyLabel="No proposal submitted on this plan."
  loadItems={async () => []}
/>`;

export const EXPANDABLE_CARD_CODE_ERROR = `<ExpandableCardLib
  title="Project unavailable"
  itemsLabel="Submitted proposals"
  loadItems={() => Promise.reject(new Error("network"))}
/>`;

export const getExpandableCardSections = () => [
    {
        title: "Details loaded on demand",
        description: "`loadItems` is only called the first time the card is opened. Items in a row with the same `group` are gathered under one heading.",
        code: EXPANDABLE_CARD_CODE_DEFAULT,
        component: (
            <ExpandableCardLib
                title="2025 annual budget plan"
                href="https://example.com/"
                subtitle="Yearly budget plan"
                badges={["Reviewer · round 1"]}
                stats={[
                    { label: "submitted", value: 65 },
                    { label: "accepted", value: 15 },
                    { label: "co-signed", value: 2375 },
                ]}
                itemsLabel="Submitted proposals"
                loadItems={() => delay(DEMO_ITEMS)}
            />
        ),
    },
    {
        title: "Empty details",
        description: "When `loadItems` returns an empty list, `emptyLabel` says so.",
        code: EXPANDABLE_CARD_CODE_EMPTY,
        component: (
            <ExpandableCardLib
                title="Proposal to …"
                stats={[{ label: "co-signed", value: 12 }]}
                itemsLabel="Submitted proposals"
                emptyLabel="No proposal submitted on this plan."
                loadItems={() => delay<ExpandableCardItem[]>([])}
            />
        ),
    },
    {
        title: "Loading error",
        description: "When `loadItems` fails, the card shows an error in place of the details.",
        code: EXPANDABLE_CARD_CODE_ERROR,
        component: (
            <ExpandableCardLib
                title="Project unavailable"
                itemsLabel="Submitted proposals"
                loadItems={() => delay(null).then(() => Promise.reject(new Error("network")))}
            />
        ),
    },
];
