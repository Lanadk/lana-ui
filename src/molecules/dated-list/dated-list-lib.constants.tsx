import React from "react";
import { DatedListLib, type DatedListItem } from "@/molecules/dated-list/dated-list-lib";

const items: DatedListItem[] = [
    { id: "1", date: "2026-11-18", title: "The team is formed", description: "Four people, from two offices." },
    { id: "2", date: "2026-12-04", title: "First version", description: "Tested by twelve customers.", children: <a href="#">Read the report</a> },
    { id: "3", date: "2027-01-12", title: "The project is approved", tone: "success" },
];

export const getDatedListSections = () => [
    {
        title: "Events and their day",
        description: "`children` holds what goes with an event: links, a card. `tone` marks the one that matters.",
        code: `<DatedListLib items={[
  { id: "1", date: "2026-11-18", title: "The team is formed", description: "Four people." },
  { id: "3", date: "2027-01-12", title: "The project is approved", tone: "success" },
]} />`,
        component: <DatedListLib items={items} />,
    },
];
