import React from "react";
import { ErrorStateLib } from "@/molecules/error-state/error-state-lib";

const CODE_DEFAULT = `<ErrorStateLib onRetry={retry} />
`;

const CODE_MESSAGE = `<ErrorStateLib
  message="Could not load the articles right now."
  onRetry={retry}
/>
`;

const CODE_NO_RETRY = `<ErrorStateLib message="Update date unavailable." />
`;

const noop = () => {};

export const getErrorStateSections = () => [
    {
        title: "Default",
        description: "With `onRetry`, a button lets the user try again. The default message suits any content.",
        code: CODE_DEFAULT,
        component: <ErrorStateLib onRetry={noop} />,
    },
    {
        title: "Name what is missing",
        description: "`message` says what could not be loaded: the user knows whether the rest of the page can be trusted.",
        code: CODE_MESSAGE,
        component: <ErrorStateLib message="Could not load the articles right now." onRetry={noop} />,
    },
    {
        title: "Without a retry",
        description: "Without `onRetry`, there is no button. Use it when trying again would change nothing.",
        code: CODE_NO_RETRY,
        component: <ErrorStateLib message="Update date unavailable." />,
    },
];
