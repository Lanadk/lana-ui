"use client";

import React, { useRef } from "react";
import { MatchNavigatorLib } from "@/molecules/match-navigator/match-navigator-lib";

function Demo() {
    const zone = useRef<HTMLDivElement>(null);
    return (
        <div ref={zone}>
            <p>A <mark>word</mark> here, the same <mark>word</mark> there.</p>
            <MatchNavigatorLib targetRef={zone} query="word" />
        </div>
    );
}

export const getMatchNavigatorSections = () => [
    {
        title: "Go through the matches",
        code: `<MatchNavigatorLib targetRef={zone} query={word} />`,
        component: <Demo />,
    },
];
