"use client";

import React from "react";
import { LANA_LABELS_EN, type LanaLabels } from "@/_core/i18n/lana-labels";
import { useLanaLabels } from "@/_core/i18n/lana-ui-provider";
import { cn } from "@/_core/utils/cn";

export interface FormulaLegendItem {
    /** Symbol as it appears in the formula (same mini-syntax: `J_{d}`). */
    symbol: string;
    /** May quote symbols in the same mini-syntax, like the note. */
    description: string;
}

export interface FormulaLibProps {
    /** Indicator name, above the formula (e.g. "Attendance rate"). */
    label?: string;
    /** Left-hand side (e.g. `τ`). */
    result: string;
    /** Numerator — or the whole expression when there is no denominator. */
    numerator: string;
    denominator?: string;
    /** Factor after the fraction (e.g. `× 100`). */
    factor?: string;
    /** Each symbol of the formula and what it stands for. */
    legend: FormulaLegendItem[];
    /** Note under the legend (special cases, exclusions). */
    note?: string;
    /** Own frame (border + background, default). `false` inside a container that already has one (accordion panel). */
    framed?: boolean;
    className?: string;
}

type FormulaToken = { kind: "text"; value: string } | { kind: "sub" | "sup"; children: FormulaToken[] };

/** Beyond this depth, an expression stays text: no formula goes that far, and each level calls the next one. */
const MAX_DEPTH = 50;

/** Position of the closing brace of each opening one, read in a single pass. */
function matchBraces(expression: string): Map<number, number> {
    const closing = new Map<number, number>();
    const open: number[] = [];
    for (let i = 0; i < expression.length; i++) {
        if (expression[i] === "{") open.push(i);
        else if (expression[i] === "}") {
            const start = open.pop();
            if (start !== undefined) closing.set(start, i);
        }
    }
    return closing;
}

/**
 * Splits an expression of the mini-syntax: `_{…}` subscript, `^{…}` superscript,
 * the rest as is (Unicode: Σ, ∧, ∈, 𝟙, ÷…). Braces are matched
 * by depth, so a subscript can contain another one (`Σ_{s ∈ S_{m}}`);
 * a brace without `_` / `^` before it (`{yes, no}`) stays text.
 */
export function tokenizeFormula(expression: string): FormulaToken[] {
    const closing = matchBraces(expression);

    const read = (from: number, to: number, depth: number): FormulaToken[] => {
        const tokens: FormulaToken[] = [];
        let textStart = from;
        const endText = (end: number) => {
            if (end > textStart) tokens.push({ kind: "text", value: expression.slice(textStart, end) });
        };
        for (let i = from; i < to; i++) {
            const c = expression[i];
            const end = c === "_" || c === "^" ? closing.get(i + 1) : undefined;
            if (end === undefined || depth === MAX_DEPTH) continue;
            endText(i);
            tokens.push({ kind: c === "_" ? "sub" : "sup", children: read(i + 2, end, depth + 1) });
            textStart = end + 1;
            i = end;
        }
        endText(to);
        return tokens;
    };
    return read(0, expression.length, 0);
}

function renderTokens(tokens: FormulaToken[], keyPrefix = ""): React.ReactNode[] {
    return tokens.map((t, i) => {
        if (t.kind === "text") return t.value;
        const Tag = t.kind;
        // relative em: a subscript of a subscript shrinks further, without going below ~50%.
        return <Tag key={`${keyPrefix}${i}`} className="text-[0.75em]">{renderTokens(t.children, `${keyPrefix}${i}-`)}</Tag>;
    });
}

/** React rendering of a mini-syntax expression (nested subscripts / superscripts). */
export function parseFormula(expression: string): React.ReactNode[] {
    return renderTokens(tokenizeFormula(expression));
}

/** Plain text of an expression (screen readers, `aria-label`). */
export function formulaToText(expression: string, labels: LanaLabels["formula"] = LANA_LABELS_EN.formula): string {
    const toText = (tokens: FormulaToken[]): string =>
        tokens.map((t) => (t.kind === "text" ? t.value : ` ${t.kind === "sub" ? labels.subscript : labels.superscript} ${toText(t.children)}`)).join("");
    return toText(tokenizeFormula(expression));
}

/**
 * FormulaLib
 * Mathematical formula of an indicator (optional fraction, subscripts,
 * superscripts) followed by a legend for each of its symbols — to explain
 * the EXACT computation of a statistic rather than an approximate sentence.
 */
export const FormulaLib: React.FC<FormulaLibProps> = ({ label, result, numerator, denominator, factor, legend, note, framed = true, className }) => {
    const l = useLanaLabels().formula;
    const text = (expression: string) => formulaToText(expression, l);
    const ariaLabel = `${text(result)} ${l.equals} ${text(numerator)}${denominator ? ` ${l.over} ${text(denominator)}` : ""}${factor ? ` ${factor}` : ""}`;

    return (
        <figure
            className={cn("m-0 flex flex-col gap-3", framed && "rounded-lg border border-main px-4 py-3", className)}
            style={framed ? { backgroundColor: "var(--lana-surface-2)" } : undefined}
        >
            {label && (
                <figcaption className="text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--lana-subtitle-accent)" }}>
                    {label}
                </figcaption>
            )}

            <div role="math" aria-label={ariaLabel} className="flex flex-wrap items-center gap-2 overflow-x-auto font-serif text-base" style={{ color: "var(--lana-foreground)" }}>
                <span className="italic">{parseFormula(result)}</span>
                <span>=</span>
                {denominator ? (
                    <span className="inline-flex flex-col items-center text-center">
                        <span className="px-1 pb-0.5">{parseFormula(numerator)}</span>
                        <span className="w-full border-t" style={{ borderColor: "var(--lana-foreground)" }} />
                        <span className="px-1 pt-0.5">{parseFormula(denominator)}</span>
                    </span>
                ) : (
                    <span>{parseFormula(numerator)}</span>
                )}
                {factor && <span>{parseFormula(factor)}</span>}
            </div>

            {legend.length > 0 && (
                <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
                    {legend.map((item) => (
                        <React.Fragment key={item.symbol}>
                            <dt className="font-serif italic" style={{ color: "var(--lana-foreground)" }}>{parseFormula(item.symbol)}</dt>
                            <dd style={{ color: "var(--lana-subtitle-accent)" }}>{parseFormula(item.description)}</dd>
                        </React.Fragment>
                    ))}
                </dl>
            )}

            {note && <p className="text-xs leading-relaxed" style={{ color: "var(--lana-subtitle-accent)" }}>{parseFormula(note)}</p>}
        </figure>
    );
};
