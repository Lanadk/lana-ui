"use client"

import { SpinnerLib } from "@/atoms/spinner/spinner-lib";
import { SpanLib } from "@/atoms/span/span-lib";

export const SPINNER_CODE_DEFAULT = `<SpinnerLib />`;

export const SPINNER_CODE_SIZES = `<div className="flex items-center gap-6">
  <SpinnerLib size={16} />
  <SpinnerLib size={32} />
  <SpinnerLib size={48} />
</div>`;

export const SPINNER_CODE_USE_CASE = `<div className="flex items-center justify-center gap-3 py-12">
  <SpinnerLib size={24} />
  <SpanLib>Loading data…</SpanLib>
</div>`;

export const getSpinnerSections = () => [
    {
        title: "Default size",
        description: "32 px, in the accent color of the theme.",
        code: SPINNER_CODE_DEFAULT,
        component: <SpinnerLib />,
    },
    {
        title: "Sizes",
        description: "`size` is in pixels: small inside a line of text, large for a whole area.",
        code: SPINNER_CODE_SIZES,
        component: (
            <div className="flex items-center gap-6">
                <SpinnerLib size={16} />
                <SpinnerLib size={32} />
                <SpinnerLib size={48} />
            </div>
        ),
    },
    {
        title: "In a section being loaded",
        description: "Center it in the place of the content to come, and keep the height of that content to avoid a jump.",
        code: SPINNER_CODE_USE_CASE,
        component: (
            <div className="flex items-center justify-center gap-3 py-12">
                <SpinnerLib size={24} />
                <SpanLib>Loading data…</SpanLib>
            </div>
        ),
    },
];
