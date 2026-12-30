import type { FilterBarQuery } from "@/_core/filtering/filter-bar.types";
import { whereConditions } from "@/_core/filtering/filter-bar-where";

export type AnyRow = object;

/** Value of a field targeted by the FilterBar (a string: the row cannot be indexed by its type). */
function fieldValue(row: AnyRow, field: string): unknown {
    return (row as Record<string, unknown>)[field];
}

function getFirstOrderBy(orderBy: FilterBarQuery["orderBy"]) {
    if (!Array.isArray(orderBy) || orderBy.length === 0) return null;
    const rule = orderBy[0];
    const field = Object.keys(rule ?? {})[0];
    if (!field) return null;
    const dir = rule?.[field];
    if (dir !== "asc" && dir !== "desc") return null;
    return { field, dir } as const;
}

/** Number typed in a filter: "2,5" and "1 234.5" are accepted. NaN when it is not a finite number. */
function parseBound(filterValue: unknown): number {
    if (typeof filterValue === "number") return Number.isFinite(filterValue) ? filterValue : NaN;
    if (typeof filterValue !== "string") return NaN;
    const text = filterValue.replace(/\s/g, "").replace(",", ".");
    const bound = text === "" ? NaN : Number(text);
    return Number.isFinite(bound) ? bound : NaN;
}

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;
const DATE_AND_TIME = /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/;

/**
 * Row value to compare with a bound. A bound without a time stands for the whole day,
 * so the time of the row is left out. The day is the one written in the row: no time zone conversion.
 */
function comparableText(rowValue: unknown, bound: string): string {
    const text = String(rowValue);
    return DATE_ONLY.test(bound) && DATE_AND_TIME.test(text) ? text.slice(0, 10) : text;
}

function match(rowValue: unknown, operator: string, filterValue: unknown): boolean {
    if (filterValue === undefined || filterValue === null) return true;

    // Multi-valued field (e.g. both members of a pair): the row matches
    // if AT LEAST ONE of the values matches — "equals A" keeps every
    // pair that includes A, whichever side.
    if (Array.isArray(rowValue)) {
        return rowValue.some((v) => match(v, operator, filterValue));
    }

    if (typeof rowValue === "number" && (operator === "equals" || operator === "gte" || operator === "lte")) {
        const bound = parseBound(filterValue);
        // A number being typed ("-") must not empty the list.
        if (Number.isNaN(bound)) return true;
        if (!Number.isFinite(rowValue)) return false;
        if (operator === "gte") return rowValue >= bound;
        if (operator === "lte") return rowValue <= bound;
        return rowValue === bound;
    }

    // Normalisation string (simple)
    const a = rowValue ?? "";
    const b = filterValue;

    const as = String(a).toLowerCase();
    const bs = String(b).toLowerCase();

    switch (operator) {
        case "contains":
            return as.includes(bs);
        case "startsWith":
            return as.startsWith(bs);
        case "endsWith":
            return as.endsWith(bs);
        case "equals":
            return comparableText(a, String(b)) === String(b);
        case "gte":
            return comparableText(a, String(b)) >= String(b);
        case "lte":
            return comparableText(a, String(b)) <= String(b);
        default:
            return true;
    }
}

export function applyFilterBarQueryClient<T extends AnyRow>(rows: T[], query: FilterBarQuery): T[] {
    const conditions = whereConditions(query.where);

    let out = rows;

    // filter
    if (conditions.length > 0) {
        out = out.filter((row) => {
            return conditions.every(({ field, operator, value }) => match(fieldValue(row, field), operator, value));
        });
    }

    // sort (1 regle max)
    const sortRule = getFirstOrderBy(query.orderBy);
    if (sortRule) {
        const { field, dir } = sortRule;
        const factor = dir === "asc" ? 1 : -1;

        out = [...out].sort((ra, rb) => {
            const a = fieldValue(ra, field);
            const b = fieldValue(rb, field);

            // strings / numbers / null
            if (a == null && b == null) return 0;
            if (a == null) return 1;
            if (b == null) return -1;

            if (typeof a === "number" && typeof b === "number") return (a - b) * factor;

            return String(a).localeCompare(String(b), undefined, { sensitivity: "base" }) * factor;
        });
    }

    return out;
}
