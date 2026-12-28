import React from "react";
import { SkeletonCardsLib } from "@/molecules/skeleton-cards/skeleton-cards-lib";

export const getSkeletonCardsSections = () => [
    { title: "Loading list", code: `<SkeletonCardsLib count={2} />`, component: <SkeletonCardsLib count={2} /> },
];
