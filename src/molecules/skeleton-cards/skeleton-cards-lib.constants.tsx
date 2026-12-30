import React from "react";
import { SkeletonCardsLib } from "@/molecules/skeleton-cards/skeleton-cards-lib";

export const getSkeletonCardsSections = () => [
    { title: "Loading list", description: "Set `count` to the number of cards you expect, or to what fits on the screen.", code: `<SkeletonCardsLib count={2} />`, component: <SkeletonCardsLib count={2} /> },
];
