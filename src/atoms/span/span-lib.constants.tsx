"use client"

import { SpanLib } from "@/atoms/span/span-lib";
import { Heart, ChevronRight, X } from "lucide-react";

export const SPAN_TEXT = `<SpanLib>Plain inline text</SpanLib>`;
export const SPAN_EMOJI = `<SpanLib>🎉 With an emoji</SpanLib>`;
export const SPAN_LUCIDE_ICON = `<SpanLib>
  <Heart size={16}/> J'aime
</SpanLib>`;
export const SPAN_ICON_CLICKABLE = `<SpanLib onClick={() => alert('Clicked!')}>
  See more <ChevronRight size={16}/>
</SpanLib>`;
export const SPAN_CLICKABLE = `<SpanLib onClick={() => setClickCount(clickCount + 1)}>
  Clique-moi
</SpanLib>`;
export const SPAN_ICON_ONLY = `// Clickable, SpanLib renders a <button>: ariaLabel gives it a name
// when its content does not (icon only, "×"…).
<SpanLib onClick={() => setClickCount(0)} ariaLabel="Reset the counter">
  <X size={16}/>
</SpanLib>`;

export const getSpanSections = (clickCount: number, setClickCount: (count: number) => void) => [
    {
        title: "Plain text",
        code: SPAN_TEXT,
        component: <SpanLib>Plain inline text</SpanLib>
    },
    {
        title: "With an emoji",
        code: SPAN_EMOJI,
        component: <SpanLib>🎉 With an emoji</SpanLib>
    },
    {
        title: "With a Lucide icon",
        code: SPAN_LUCIDE_ICON,
        component: (
            <SpanLib>
                <Heart size={16}/> J&apos;aime
            </SpanLib>
        )
    },
    {
        title: "Clickable icon + text",
        code: SPAN_ICON_CLICKABLE,
        component: (
            <SpanLib onClick={() => alert('Clicked!')}>
                See more <ChevronRight size={16}/>
            </SpanLib>
        )
    },
    {
        title: "With a dynamic counter",
        code: SPAN_CLICKABLE,
        component: (
            <div className="space-y-2">
                <SpanLib onClick={() => setClickCount(clickCount + 1)}>
                    Clique-moi 👆
                </SpanLib>
                <p className="text-sm">{`Clicked ${clickCount} times`}</p>
            </div>
        )
    },
    {
        title: "Clickable icon only (ariaLabel)",
        code: SPAN_ICON_ONLY,
        component: (
            <SpanLib onClick={() => setClickCount(0)} ariaLabel="Reset the counter">
                <X size={16}/>
            </SpanLib>
        )
    }
];