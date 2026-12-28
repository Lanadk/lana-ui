import React from "react";
import { BackLinkLib } from "@/atoms/back-link/back-link-lib";

const CODE_SIMPLE = `<BackLinkLib href="/component-library" label="Components" />
`;

const CODE_LONG = `<div className="w-40">
  <BackLinkLib href="/component-library" label="A destination with a very long name" />
</div>
`;

export const getBackLinkSections = () => [
    {
        title: "Back link",
        code: CODE_SIMPLE,
        component: <BackLinkLib href="/component-library" label="Components" />,
    },
    {
        title: "Label truncated when space is short",
        code: CODE_LONG,
        component: (
            <div className="w-40">
                <BackLinkLib href="/component-library" label="A destination with a very long name" />
            </div>
        ),
    },
];