"use client";

import React, { useState } from "react";
import { RotateCcw } from "lucide-react";
import { StatusBannerLib } from "@/molecules/status-banner/status-banner-lib";

const CODE_DEFAULT = `<StatusBannerLib
  label="Default scale"
  text="The default setting. Pick a scenario or adjust the weights: the result will follow."
/>
`;

const CODE_CHOSEN = `<StatusBannerLib
  label="Your choice: Review"
  text="The displayed result follows this scenario. Can be changed at any time."
  highlighted
  action={{ text: "Default scale", icon: RotateCcw, onClick: reset }}
/>
`;

function DemoChoisi() {
    const [chosen, setChosen] = useState(true);
    return chosen ? (
        <StatusBannerLib
            label="Your choice: Review"
            text="The displayed result follows this scenario. Can be changed at any time."
            highlighted
            action={{ text: "Default scale", icon: RotateCcw, onClick: () => setChosen(false) }}
        />
    ) : (
        <StatusBannerLib
            label="Default scale"
            text="The default setting. Pick a scenario or adjust the weights: the result will follow."
            action={{ text: "Change the choice", onClick: () => setChosen(true) }}
        />
    );
}

export const getStatusBannerSections = () => [
    {
        title: "Default value",
        description: "Nothing was changed: the banner says which setting applies.",
        code: CODE_DEFAULT,
        component: (
            <StatusBannerLib
                label="Default scale"
                text="The default setting. Pick a scenario or adjust the weights: the result will follow."
            />
        ),
    },
    {
        title: "The user's own choice",
        description: "`highlighted` marks a setting chosen by the user, and `action` offers the way back to the default.",
        code: CODE_CHOSEN,
        component: <DemoChoisi />,
    },
];
