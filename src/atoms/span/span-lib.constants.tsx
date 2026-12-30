"use client"

import { SpanLib } from "@/atoms/span/span-lib";
import { Heart, ChevronRight, X } from "lucide-react";

export const SPAN_TEXT = `<SpanLib>Plain inline text</SpanLib>`;
export const SPAN_EMOJI = `<SpanLib>🎉 With an emoji</SpanLib>`;
export const SPAN_LUCIDE_ICON = `<SpanLib>
  <Heart size={16}/> Like
</SpanLib>`;
export const SPAN_ICON_CLICKABLE = `<SpanLib onClick={() => alert('Clicked!')}>
  See more <ChevronRight size={16}/>
</SpanLib>`;
export const SPAN_CLICKABLE = `<SpanLib onClick={() => setClickCount(clickCount + 1)}>
  Click me
</SpanLib>`;
export const SPAN_ICON_ONLY = `// Clickable, SpanLib renders a <button>: ariaLabel gives it a name
// when its content does not (icon only, "×"…).
<SpanLib onClick={() => setClickCount(0)} ariaLabel="Reset the counter">
  <X size={16}/>
</SpanLib>`;

export const getSpanSections = (clickCount: number, setClickCount: (count: number) => void) => [
    {
        title: "Plain text",
        description: "Text in the color and size of the library.",
        code: SPAN_TEXT,
        component: <SpanLib>Plain inline text</SpanLib>
    },
    {
        title: "With an emoji",
        description: "Icons, emojis and text line up on the same baseline.",
        code: SPAN_EMOJI,
        component: <SpanLib>🎉 With an emoji</SpanLib>
    },
    {
        title: "With an icon",
        description: "Put the icon and the text side by side as children.",
        code: SPAN_LUCIDE_ICON,
        component: (
            <SpanLib>
                <Heart size={16}/> Like
            </SpanLib>
        )
    },
    {
        title: "Clickable text",
        description: "With `onClick`, a real `<button>` is rendered: it can be reached and pressed with the keyboard.",
        code: SPAN_ICON_CLICKABLE,
        component: (
            <SpanLib onClick={() => alert('Clicked!')}>
                See more <ChevronRight size={16}/>
            </SpanLib>
        )
    },
    {
        title: "Update a state",
        description: "The click handler can change the state of your component like any button.",
        code: SPAN_CLICKABLE,
        component: (
            <div className="space-y-2">
                <SpanLib onClick={() => setClickCount(clickCount + 1)}>
                    Click me 👆
                </SpanLib>
                <p className="text-sm">{`Clicked ${clickCount} times`}</p>
            </div>
        )
    },
    {
        title: "Clickable icon",
        description: "An icon says nothing to a screen reader: `ariaLabel` gives the button its name.",
        code: SPAN_ICON_ONLY,
        component: (
            <SpanLib onClick={() => setClickCount(0)} ariaLabel="Reset the counter">
                <X size={16}/>
            </SpanLib>
        )
    }
];