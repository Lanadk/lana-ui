"use client";

import React, { useState } from "react";
import { PrismLight as SyntaxHighlighter } from "react-syntax-highlighter";
import tsx from "react-syntax-highlighter/dist/esm/languages/prism/tsx";
import css from "react-syntax-highlighter/dist/esm/languages/prism/css";
import bash from "react-syntax-highlighter/dist/esm/languages/prism/bash";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import { Check, Copy } from "lucide-react";

/*
 * Examples of a component, as the catalogue shows them. The `site-*` classes are in
 * site/site.css: nothing here is exported by the library.
 */

SyntaxHighlighter.registerLanguage("tsx", tsx);
SyntaxHighlighter.registerLanguage("css", css);
SyntaxHighlighter.registerLanguage("bash", bash);

const COLLAPSED_LINES = 14;

export interface DemoSection {
    title: string;
    /** What the example shows and when to use it; `code` between backticks. */
    description?: string;
    code: string;
    component: React.ReactNode;
}

/** Text whose passages between backticks are shown as code. */
export function InlineCode({ children }: { children: string }) {
    return children.split("`").map((part, index) => (index % 2 === 1 ? <code key={index} className="site-code">{part}</code> : part));
}

export const toAnchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
    const [copied, setCopied] = useState(false);
    const copy = async () => {
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            // Clipboard refused by the browser: the code can still be selected by hand.
            return;
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };
    return (
        <button type="button" className="site-copy" onClick={copy}>
            {copied ? <Check aria-hidden="true" size={14} /> : <Copy aria-hidden="true" size={14} />}
            <span aria-live="polite">{copied ? "Copied" : label}</span>
        </button>
    );
}

/** Highlighted code with a copy button; beyond a few lines, the end is folded. */
export function CodeSample({ code, language = "tsx" }: { code: string; language?: "tsx" | "css" | "bash" }) {
    const text = code.trim();
    const lines = text.split("\n");
    const isLong = lines.length > COLLAPSED_LINES + 4;
    const [expanded, setExpanded] = useState(false);
    const shown = isLong && !expanded ? lines.slice(0, COLLAPSED_LINES).join("\n") : text;

    return (
        <div className="site-sample">
            <CopyButton text={text} />
            <SyntaxHighlighter
                language={language}
                style={vscDarkPlus}
                customStyle={{ margin: 0, padding: "14px 16px", background: "transparent", fontSize: "13px", lineHeight: 1.6 }}
                codeTagProps={{ style: { fontFamily: "var(--site-mono)" } }}
                // Long lines scroll sideways: the block must be reachable with the keyboard.
                tabIndex={0}
            >
                {shown}
            </SyntaxHighlighter>
            {isLong && (
                <button type="button" className="site-sample__more" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                    {expanded ? "Show less" : `Show all ${lines.length} lines`}
                </button>
            )}
        </div>
    );
}

export function DemoPage({ sections }: { sections: DemoSection[] }) {
    return sections.map((section) => {
        const id = toAnchor(section.title);
        return (
            <section key={id} className="site-example" aria-labelledby={id}>
                <h3 id={id} data-toc="example">{section.title}</h3>
                {section.description && <p><InlineCode>{section.description}</InlineCode></p>}
                <div className="site-example__frame">
                    <div className="site-example__stage">{section.component}</div>
                    <CodeSample code={section.code} />
                </div>
            </section>
        );
    });
}
