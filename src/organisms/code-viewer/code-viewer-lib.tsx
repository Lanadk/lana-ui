"use client";

import React, { useEffect, useRef } from "react";
// The async build: the highlighter and the grammar of `language` are downloaded when needed.
import { PrismAsyncLight as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { ErrorStateLib } from "@/molecules/error-state/error-state-lib";
import { safeHref } from "@/_core/utils/safe-href";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { scrollBehavior } from "@/_core/utils/scroll-behavior";
import { cn } from "@/_core/utils/cn";

export interface CodeViewerLibProps {
    /** File content; `null` until it is loaded. */
    code: string | null;
    /** Prism name of the language (`sql`, `tsx`, `python`…), downloaded with the first file that uses it. */
    language: string;
    /** File path: its name is shown at the top. */
    fileName: string;
    link?: { href: string; label: string };
    /** First and last lines to highlight, starting at 1. */
    highlight?: [number, number] | null;
    /** Only shows the highlighted lines, wrapped. */
    excerpt?: boolean;
    /** Notice line above the code. */
    notice?: string;
    error?: boolean;
    onRetry?: () => void;
    className?: string;
}

// The code keeps its dark theme whatever the page's: background and text come from the highlighter.
const BASE = vscDarkPlus['pre[class*="language-"]'];

/** The requested lines, without their common indent or alignment spaces. */
function extract(code: string, [start, end]: [number, number]): string {
    const lines = code.split("\n").slice(start - 1, end);
    const indent = Math.min(...lines.filter((l) => l.trim()).map((l) => l.length - l.trimStart().length));
    return lines.map((l) => l.slice(indent).trimEnd().replace(/(\S) {2,}/g, "$1 ")).join("\n");
}

export function CodeViewerLib({ code, language, fileName, link, highlight = null, excerpt = false, notice, error = false, onRetry, className }: Readonly<CodeViewerLibProps>) {
    const labels = useLanaLabels().codeViewer;
    const box = useRef<HTMLDivElement>(null);
    const start = highlight?.[0];

    useEffect(() => {
        const zone = box.current;
        const line = zone?.querySelector<HTMLElement>(`[data-line="${start}"]`);
        if (!zone || !line) return;
        zone.scrollTo?.({ top: zone.scrollTop + line.getBoundingClientRect().top - zone.getBoundingClientRect().top - 40, behavior: scrollBehavior() });
    }, [start, code]);

    const excerptRange = excerpt ? highlight : null;

    return (
        <div className={cn("overflow-hidden rounded-lg border border-main", className)} style={{ background: BASE?.background, color: BASE?.color }}>
            <div className="flex items-center justify-between gap-3 border-b border-main px-3 py-2 text-xs">
                <span className="truncate font-mono">{fileName.split("/").at(-1)}</span>
                {link && <a href={safeHref(link.href)} target="_blank" rel="noopener noreferrer" className="shrink-0 hover:underline">{link.label}</a>}
            </div>
            {error && <div className="bg-main p-3"><ErrorStateLib message={labels.error} onRetry={onRetry} /></div>}
            {!error && code === null && <p className={excerpt ? "p-3 text-xs" : "h-80 p-3 text-xs"}>{labels.loading}</p>}
            {code !== null && notice && <p className="border-b border-main px-3 py-2 text-xs text-inherit">{notice}</p>}
            {code !== null && excerptRange && (
                <div role="group" aria-label={labels.excerptOf(fileName, ...excerptRange)}>
                    <p className="px-3 pt-2 text-xs text-inherit opacity-70">{labels.lines(...excerptRange)}</p>
                    <SyntaxHighlighter language={language} style={vscDarkPlus} wrapLongLines customStyle={{ margin: 0, fontSize: "0.75rem", background: "transparent" }} codeTagProps={{ style: { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } }}>
                        {extract(code, excerptRange)}
                    </SyntaxHighlighter>
                </div>
            )}
            {code !== null && !excerptRange && (
                <div key={fileName} ref={box} tabIndex={0} role="region" aria-label={fileName} className="code-viewer-lib__scroll">
                    <SyntaxHighlighter
                        language={language}
                        style={vscDarkPlus}
                        showLineNumbers
                        wrapLines
                        lineProps={(number: number) => {
                            const marked = highlight !== null && number >= highlight[0] && number <= highlight[1];
                            return {
                                "data-line": number,
                                "data-highlighted": marked ? true : undefined,
                                className: cn("code-viewer-lib__line", highlight && !marked && "code-viewer-lib__line--dimmed", marked && "code-viewer-lib__line--marked"),
                            } as React.HTMLProps<HTMLElement>;
                        }}
                        customStyle={{ margin: 0, fontSize: "0.75rem", background: "transparent", overflow: "visible" }}
                    >
                        {code}
                    </SyntaxHighlighter>
                </div>
            )}
        </div>
    );
}
