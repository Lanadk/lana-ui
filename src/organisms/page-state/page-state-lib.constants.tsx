import React from "react";
import { PageStateLib } from "@/organisms/page-state/page-state-lib";
import { ButtonLib } from "@/atoms/button/button-lib";

const CODE_NOT_FOUND = `<PageStateLib
  code="404"
  title="Page not found"
  description="This page does not exist or has been moved."
>
  <a href="/" className="btn-lib btn-lib--primary btn-lib--medium">Home</a>
  <a href="/" className="btn-lib btn-lib--secondary btn-lib--medium">Home</a>
</PageStateLib>
`;

const CODE_ERROR = `<PageStateLib
  title="Something went wrong"
  description="The page failed to load."
>
  <ButtonLib text="Retry" onClick={() => retry()} />
</PageStateLib>
`;

const CODE_MINIMAL = `<PageStateLib title="No results" />
`;

export const getPageStateSections = () => [
    {
        title: "Page not found",
        description: "`code`, a title, a sentence, and one or two ways out as children.",
        code: CODE_NOT_FOUND,
        component: (
            <PageStateLib
                code="404"
                title="Page not found"
                description="This page does not exist or has been moved."
            >
                <a href="#" className="btn-lib btn-lib--primary btn-lib--medium">Home</a>
                <a href="#" className="btn-lib btn-lib--secondary btn-lib--medium">Home</a>
            </PageStateLib>
        ),
    },
    {
        title: "Error",
        description: "Any action can go in the children, here a retry button.",
        code: CODE_ERROR,
        component: (
            <PageStateLib title="Something went wrong" description="The page failed to load.">
                <ButtonLib text="Retry" />
            </PageStateLib>
        ),
    },
    {
        title: "Title only",
        description: "Only `title` is required.",
        code: CODE_MINIMAL,
        component: <PageStateLib title="No results" />,
    },
];
