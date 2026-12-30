"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ActiveFieldFilter, FilterBarQuery, FilterField } from "@/_core/filtering/filter-bar.types";
import { buildQuery } from "./filter-bar-lib.query";
import { whereConditions } from "@/_core/filtering/filter-bar-where";
import {FilterBarProps} from "@/molecules/filter-bar/filter-bar-lib";


const EMPTY_QUERY: FilterBarQuery = { orderBy: [], where: {} };

function parseDefaultQuery(
    defaultQuery: FilterBarQuery,
    sortOptions: FilterBarProps["sortOptions"] = [],
) {
    let activeId: string | null = null;
    const activeFieldFilters: Record<string, ActiveFieldFilter> = {};
    const visibleFields: string[] = [];

    const firstOrder = defaultQuery.orderBy?.[0];
    if (firstOrder) {
        const field = Object.keys(firstOrder)[0];
        const direction = firstOrder[field as keyof typeof firstOrder];

        const foundSort = sortOptions.find(
            (option) =>
                option.field === field && option.direction === direction
        );

        if (foundSort) {
            activeId = foundSort.id;
        }
    }

    for (const { field, operator, value } of whereConditions(defaultQuery.where)) {
        activeFieldFilters[field] = {
            operator,
            value: String(value),
            ...(typeof value === "string" ? {} : { originalValue: value }),
        };

        if (!visibleFields.includes(field)) {
            visibleFields.push(field);
        }
    }

    return {
        activeId,
        activeFieldFilters,
        visibleFields,
    };
}

export function useFilterBar(props: FilterBarProps) {
    const {
        sortOptions = [],
        filterFields = [],
        onQueryChange,
        onDraftChange,
        applyMode = "auto",
        defaultQuery = EMPTY_QUERY,
    } = props;

    const initialState = useMemo(
        () => parseDefaultQuery(defaultQuery, sortOptions),
        [defaultQuery, sortOptions]
    );

    const [activeId, setActiveId] = useState<string | null>(initialState.activeId);
    const [activeFieldFilters, setActiveFieldFilters] = useState<Record<string, ActiveFieldFilter>>(
        initialState.activeFieldFilters
    );
    const [visibleFields, setVisibleFields] = useState<string[]>(initialState.visibleFields);

    // only useful in manual mode (the state is always kept, without updating it in an effect)
    const [appliedQuery, setAppliedQuery] = useState<FilterBarQuery>(defaultQuery);

    const handleSortClick = useCallback((id: string) => {
        setActiveId((prev) => (prev === id ? null : id));
    }, []);

    const handleFieldChange = useCallback((field: string, value: ActiveFieldFilter | null) => {
        setActiveFieldFilters((prev) => {
            const next = { ...prev };
            if (value === null) delete next[field];
            else {
                const previous = prev[field];
                // Keep the original type when the displayed value is unchanged or restored.
                next[field] = previous && "originalValue" in previous
                    ? { ...value, originalValue: previous.originalValue }
                    : value;
            }
            return next;
        });
    }, []);

    const handleAddField = useCallback((field: string) => {
        setVisibleFields((prev) => [...prev, field]);
    }, []);

    const handleRemoveField = useCallback((field: string) => {
        setVisibleFields((prev) => prev.filter((f) => f !== field));
        setActiveFieldFilters((prev) => {
            const next = { ...prev };
            delete next[field];
            return next;
        });
    }, []);

    const draftQuery = useMemo(
        () => buildQuery(activeId, sortOptions, activeFieldFilters),
        [activeId, sortOptions, activeFieldFilters]
    );

    const onQueryChangeRef = useRef(onQueryChange);
    const onDraftChangeRef = useRef(onDraftChange);

    useEffect(() => {
        onQueryChangeRef.current = onQueryChange;
    }, [onQueryChange]);

    useEffect(() => {
        onDraftChangeRef.current = onDraftChange;
    }, [onDraftChange]);

    useEffect(() => {
        onDraftChangeRef.current?.(draftQuery);

        if (applyMode === "auto") {
            // in auto mode, the effective query = draft
            onQueryChangeRef.current(draftQuery);
        }
    }, [draftQuery, applyMode]);

    // query used by the consumer (useful to show a “pending” badge)
    const effectiveQuery = applyMode === "auto" ? draftQuery : appliedQuery;

    const apply = useCallback(() => {
        // in auto mode, apply is useless (left without side effects)
        if (applyMode === "manual") {
            setAppliedQuery(draftQuery);
            onQueryChangeRef.current(draftQuery);
        }
    }, [applyMode, draftQuery]);

    const reset = useCallback(() => {
        setActiveId(null);
        setActiveFieldFilters({});
        setVisibleFields([]);

        // reset the applied query for manual mode
        setAppliedQuery(defaultQuery);

        // in auto mode, the default query is pushed too
        if (applyMode === "auto") {
            onQueryChangeRef.current(defaultQuery);
        } else {
            onDraftChangeRef.current?.(defaultQuery);
        }
    }, [applyMode, defaultQuery]);

    const hasPendingChanges = useMemo(() => {
        if (applyMode === "auto") return false;
        return JSON.stringify(draftQuery) !== JSON.stringify(appliedQuery);
    }, [applyMode, draftQuery, appliedQuery]);

    const visibleFieldDefs: FilterField[] = visibleFields
        .map((f) => filterFields.find((ff) => ff.field === f))
        .filter((f): f is FilterField => f !== undefined);

    return {
        activeId,
        activeFieldFilters,
        visibleFields,
        visibleFieldDefs,
        sortOptions,
        filterFields,
        handleSortClick,
        handleFieldChange,
        handleAddField,
        handleRemoveField,
        applyMode,
        draftQuery,
        appliedQuery,
        effectiveQuery,
        hasPendingChanges,
        apply,
        reset,
    };
}