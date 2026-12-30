import type { FilterBarQuery, SortDirection, SortOption, ActiveFieldFilter } from "@/_core/filtering/filter-bar.types";

export function buildQuery(
    activeId: string | null,
    sortOptions: SortOption[],
    activeFieldFilters: Record<string, ActiveFieldFilter>,
    /** Typed values of the default query, by field: inputs only hold text. */
    originalValues: Record<string, unknown> = {},
): FilterBarQuery {
    const orderBy: Record<string, SortDirection>[] = [];

    if (activeId) {
        const option = sortOptions.find((o) => o.id === activeId);
        if (option) orderBy.push({ [option.field]: option.direction });
    }

    const conditions = Object.entries(activeFieldFilters)
        .filter(([, f]) => f.value.trim() !== "")
        .map(([field, f]) => {
            const value = field in originalValues && String(originalValues[field]) === f.value ? originalValues[field] : f.value;
            return { [field]: { [f.operator]: value } };
        });

    const where = conditions.length > 1 ? { AND: conditions } : conditions[0] ?? {};

    return { orderBy, where };
}