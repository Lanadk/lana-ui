import React from "react";
import { JourneyLib, type JourneyStep } from "@/molecules/journey/journey-lib";

const order: JourneyStep[] = [
    { id: "1", label: "Ordered", detail: "March 3", state: "done" },
    { id: "2", label: "Prepared", detail: "March 4", state: "done" },
    { id: "3", label: "On its way", detail: "since March 5", state: "current" },
    { id: "4", label: "Delivered", detail: "not yet", state: "upcoming" },
];

const review: JourneyStep[] = [
    { id: "1", lane: "design", label: "First draft", detail: "Approved", state: "done" },
    { id: "2", lane: "legal", label: "First reading", detail: "Rejected", state: "done", tone: "danger" },
    { id: "3", lane: "design", label: "Second draft", detail: "Approved", state: "done" },
    { id: "4", lane: "legal", label: "Second reading", detail: "in progress", state: "current" },
    { id: "5", lane: "design", label: "Published", state: "upcoming" },
];

export const getJourneySections = () => [
    {
        title: "One line",
        description: "`state` says what is done, where things stand, and what is still to come.",
        code: `<JourneyLib ariaLabel="Order" steps={[
  { id: "1", label: "Ordered", detail: "March 3", state: "done" },
  { id: "3", label: "On its way", state: "current" },
  { id: "4", label: "Delivered", state: "upcoming" },
]} />`,
        component: <JourneyLib ariaLabel="Order" steps={order} />,
    },
    {
        title: "Back and forth between two teams",
        description: "`lanes` gives each team its row. `tone` colors the outcome of a step, which `detail` also writes in words.",
        code: `<JourneyLib
  ariaLabel="Review"
  lanes={[{ id: "design", label: "Design" }, { id: "legal", label: "Legal" }]}
  steps={[
    { id: "1", lane: "design", label: "First draft", detail: "Approved", state: "done" },
    { id: "2", lane: "legal", label: "First reading", detail: "Rejected", state: "done", tone: "danger" },
  ]}
/>`,
        component: <JourneyLib ariaLabel="Review" lanes={[{ id: "design", label: "Design" }, { id: "legal", label: "Legal" }]} steps={review} />,
    },
];
