import type { FilterBarQuery } from "@/_core/filtering/filter-bar.types";

/** The query an example receives, shown under it. */
export function QueryPreview({ query }: { query: FilterBarQuery }) {
    return <pre className="overflow-x-auto rounded-lg border border-main bg-surface-1 p-3 text-xs">{JSON.stringify(query, null, 2)}</pre>;
}
