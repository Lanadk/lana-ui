import React from "react";
import { QuoteLib } from "@/molecules/quote/quote-lib";

export const getQuoteSections = () => [
    {
        title: "A quote and its author",
        description: "`source` says where the words come from: a role, a date, a link.",
        code: `<QuoteLib author="Alice Martin" source={<a href="#">Interview of March 12</a>}>
  We wanted a tool that people open without thinking about it.
</QuoteLib>`,
        component: (
            <QuoteLib author="Alice Martin" source={<a href="#">Interview of March 12</a>}>
                We wanted a tool that people open without thinking about it.
            </QuoteLib>
        ),
    },
];
