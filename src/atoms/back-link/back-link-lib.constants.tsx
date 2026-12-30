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
        title: "Simple link",
        description: "`label` names the destination: “Orders” says more than “Back”. In a single page application, intercept `onClick` to navigate without a reload.",
        code: CODE_SIMPLE,
        component: <BackLinkLib href="/component-library" label="Components" />,
    },
    {
        title: "Label truncated when space is short",
        description: "A long name is cut with an ellipsis instead of pushing the layout.",
        code: CODE_LONG,
        component: (
            <div className="w-40">
                <BackLinkLib href="/component-library" label="A destination with a very long name" />
            </div>
        ),
    },
];