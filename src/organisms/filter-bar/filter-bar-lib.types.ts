import type { ApplyMode, FilterBarQuery, FilterField, SortOption } from "@/_core/filtering/filter-bar.types";

export interface FilterBarProps {
    sortOptions?: SortOption[];
    filterFields?: FilterField[];
    onQueryChange: (query: FilterBarQuery) => void;
    applyMode?: ApplyMode;
    showActions?: boolean;
    applyLabel?: string;
    resetLabel?: string;
    defaultQuery?: FilterBarQuery;
    onDraftChange?: (query: FilterBarQuery) => void;
    className?: string;
}
