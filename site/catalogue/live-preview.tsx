import React, { useEffect, useRef, useState } from "react";
import { COMPONENT_PREVIEWS } from "./component-previews";

/** Real render of a component, scaled down to its card. Mounted when it comes near the screen; neither clickable nor read aloud. */
export default function LivePreview({ path }: { path: string }) {
    const frame = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [zoom, setZoom] = useState(1);
    const preview = COMPONENT_PREVIEWS[path];
    const width = preview?.width ?? 560;

    useEffect(() => {
        const element = frame.current!;
        const onScreen = new IntersectionObserver(([entry]) => {
            if (!entry?.isIntersecting) return;
            setVisible(true);
            onScreen.disconnect();
        }, { rootMargin: "300px" });
        const onResize = new ResizeObserver(() => setZoom(Math.min(1, (element.clientWidth - 32) / width)));
        onScreen.observe(element);
        onResize.observe(element);
        return () => {
            onScreen.disconnect();
            onResize.disconnect();
        };
    }, [width]);

    return (
        <div ref={frame} className="site-preview" inert aria-hidden="true">
            {visible && <div style={{ width, zoom }}>{preview?.render()}</div>}
        </div>
    );
}
