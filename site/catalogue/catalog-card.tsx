import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { SpanLib } from "@/atoms/span/span-lib";

export type ComponentPreview = {
    /** Real render of the component, mounted only while hovered. */
    render: () => React.ReactNode;
    /**
     * Width (px) at which the component is rendered. The preview takes this
     * width (at least MIN_PANEL_WIDTH) and only scales the component down if
     * the screen is too narrow.
     */
    width?: number;
};

type CatalogCardProps = {
    name: string;
    description: string;
    path: string;
    preview?: ComponentPreview;
};

// Delay before showing the preview: sweeping the grid with the mouse must not
// open a window for every card crossed.
const OPEN_DELAY_MS = 250;
const DEFAULT_RENDER_WIDTH = 800;
const MIN_PANEL_WIDTH = 560;
// Margins around the preview, and height of its header.
const SCREEN_MARGIN = 48;
const HEADER_HEIGHT = 46;

/** Renders the component at its width, scaled down only if it does not fit on screen. */
function PreviewPanel({ name, preview }: { name: string; preview: ComponentPreview }) {
    const stageRef = useRef<HTMLDivElement>(null);
    const [contentHeight, setContentHeight] = useState<number | null>(null);

    const renderWidth = Math.max(preview.width ?? DEFAULT_RENDER_WIDTH, MIN_PANEL_WIDTH);
    const availableWidth = window.innerWidth - 2 * SCREEN_MARGIN;
    const maxViewportHeight = window.innerHeight * 0.85 - HEADER_HEIGHT;
    const scale = Math.min(1, availableWidth / renderWidth);

    // The height follows the component's (charts and tables size
    // themselves after mount, hence the ResizeObserver).
    useLayoutEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const measure = () => setContentHeight(el.offsetHeight);
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const scaledHeight = contentHeight === null ? maxViewportHeight : contentHeight * scale;
    const overflows = scaledHeight > maxViewportHeight;

    return (
        <>
            <div className="lib-catalog-backdrop" aria-hidden="true" />
            <div className="lib-catalog-preview" style={{ width: renderWidth * scale }} aria-hidden="true">
                <div className="lib-catalog-preview__header">
                    <SpanLib>Preview</SpanLib>
                    <SpanLib className="lib-catalog-preview__name">{name}</SpanLib>
                </div>
                <div
                    className={`lib-catalog-preview__viewport ${overflows ? "lib-catalog-preview__viewport--fade" : ""}`}
                    style={{ height: Math.ceil(Math.min(scaledHeight, maxViewportHeight)) }}
                >
                    {/* inert: the preview takes neither focus nor clicks. */}
                    <div
                        ref={stageRef}
                        className="lib-catalog-preview__stage"
                        style={{ width: renderWidth, transform: `scale(${scale})` }}
                        inert
                    >
                        {preview.render()}
                    </div>
                </div>
            </div>
        </>
    );
}

/**
 * Catalog card. On hover (or keyboard focus),
 * shows a large, non-interactive preview of the real component in the middle of the screen,
 * over a blurred backdrop. The preview closes as soon as the mouse leaves the card.
 */
export function CatalogCard({ name, description, path, preview }: CatalogCardProps) {
    const [isOpen, setIsOpen] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

    const open = () => {
        if (!preview) return;
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setIsOpen(true), OPEN_DELAY_MS);
    };

    const close = () => {
        if (timer.current) clearTimeout(timer.current);
        setIsOpen(false);
    };

    return (
        <div className="h-full" onMouseEnter={open} onMouseLeave={close}>
            <a
                href={`?page=${path.slice(1)}`}
                onFocus={open}
                onBlur={close}
                className="lib-catalog-card block border border-main bg-card rounded-lg p-6"
            >
                <h3>{name}</h3>
                <p className="mt-1 text-sm" style={{ color: "var(--lana-subtitle-accent)" }}>
                    {description}
                </p>
            </a>

            {/* Portal to <body>: the preview centers on the screen regardless of
                its parents (a parent with `transform` would offset a `position: fixed`). */}
            {isOpen && preview && createPortal(<PreviewPanel name={name} preview={preview} />, document.body)}
        </div>
    );
}
