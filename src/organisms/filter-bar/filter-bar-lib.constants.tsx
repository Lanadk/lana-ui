'use client';

import { FilterBarLib } from "@/organisms/filter-bar/filter-bar-lib";
import { FilterBarLibDebug } from "@/organisms/filter-bar/filter-bar-lib-debug";
import { useEffect, useState } from "react";
import { FilterBarQuery } from "@/_core/filtering/filter-bar.types";
import {
    DEMO_PEOPLE_FILTER_FIELDS,
    DEMO_PEOPLE_SORT_OPTIONS,
    DemoPerson,
    searchDemoPeople,
} from "@/_demo/people.fixtures";

const CODE_BASIC_SORT = `import { FilterBarLib } from "lana-ui";

const SORT_OPTIONS = [
  { id: "lastName-asc", label: "Last name A → Z", field: "lastName", direction: "asc" },
  { id: "lastName-desc", label: "Last name Z → A", field: "lastName", direction: "desc" },
];

<FilterBarLib
  sortOptions={SORT_OPTIONS}
  onQueryChange={setQuery}
/>`;

const CODE_AND_SORT = `import { FilterBarLib } from "lana-ui";

const FILTER_FIELDS = [
  { field: "lastName", label: "Last name", type: "string" },
  { field: "title", label: "Title", type: "enum", enumValues: ["Mr", "Ms"] },
  { field: "birthDate", label: "Date of birth", type: "date" },
  { field: "score", label: "Score", type: "number" },
];

<FilterBarLib
  sortOptions={SORT_OPTIONS}
  filterFields={FILTER_FIELDS}
  onQueryChange={setQuery}
/>`;

const CODE_SERVER = `import { useEffect, useState } from "react";
import { FilterBarLib } from "lana-ui";

function Example() {
  const [query, setQuery] = useState({ orderBy: [], where: {} });
  const [people, setPeople] = useState([]);

  useEffect(() => {
    // your API: it receives the FilterBarQuery and returns a page of results
    searchPeople(query, page, pageSize).then((res) => setPeople(res.items));
  }, [query, page]);

  return (
    <>
      <FilterBarLib
        sortOptions={SORT_OPTIONS}
        filterFields={FILTER_FIELDS}
        applyMode="manual"
        onQueryChange={setQuery}
      />
      <table>{/* people.map(...) */}</table>
    </>
  );
}
`;

function BasicSort() {
    const [query, setQuery] = useState<FilterBarQuery>({ orderBy: [], where: {} });

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <FilterBarLib sortOptions={DEMO_PEOPLE_SORT_OPTIONS} onQueryChange={setQuery} />
            <FilterBarLibDebug query={query} />
        </div>
    );
}

function AndSort() {
    const [query, setQuery] = useState<FilterBarQuery>({ orderBy: [], where: {} });

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <FilterBarLib
                sortOptions={DEMO_PEOPLE_SORT_OPTIONS}
                filterFields={DEMO_PEOPLE_FILTER_FIELDS}
                onQueryChange={setQuery}
            />
            <FilterBarLibDebug query={query} />
        </div>
    );
}

export function PeopleWithServerPaginationExample() {
    const [query, setQuery] = useState<FilterBarQuery>({ orderBy: [], where: {} });
    const [page, setPage] = useState(1);
    const pageSize = 20;

    const [items, setItems] = useState<DemoPerson[]>([]);
    const [pageCount, setPageCount] = useState(1);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(false);

    // Back to page 1 when the query changes, during render rather than in
    // an effect: https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
    const [prevQuery, setPrevQuery] = useState(query);
    if (query !== prevQuery) {
        setPrevQuery(query);
        setPage(1);
    }

    useEffect(() => {
        let cancelled = false;

        void (async () => {
            setLoading(true);
            try {
                const res = await searchDemoPeople(query, page, pageSize);
                if (!cancelled) {
                    setItems(res.items);
                    setPageCount(res.pageCount);
                    setTotal(res.total);
                }
            } finally {
                if (!cancelled) setLoading(false);
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [query, page]);

    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <FilterBarLib
                sortOptions={DEMO_PEOPLE_SORT_OPTIONS}
                filterFields={DEMO_PEOPLE_FILTER_FIELDS}
                applyMode="manual"
                onQueryChange={setQuery}
            />

            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <button type="button" disabled={page <= 1 || loading} onClick={() => setPage((p) => p - 1)}>
                    Previous
                </button>

                <div style={{ color: "var(--lana-subtitle-accent)" }}>
                    Page {page} / {pageCount} — {total} result(s) {loading ? "· loading…" : ""}
                </div>

                <button
                    type="button"
                    disabled={page >= pageCount || loading}
                    onClick={() => setPage((p) => p + 1)}
                >
                    Next
                </button>
            </div>

            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                <tr>
                    <th style={{ textAlign: "left" }}>First name</th>
                    <th style={{ textAlign: "left" }}>Last name</th>
                    <th style={{ textAlign: "left" }}>Profession</th>
                </tr>
                </thead>
                <tbody>
                {items.map((p) => (
                    <tr key={p.id}>
                        <td>{p.firstName}</td>
                        <td>{p.lastName}</td>
                        <td>{p.profession}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export const getFilterBarSections = () => [
    {
        title: "Sorts only",
        description: "`sortOptions` lists the sorts to offer. The box below shows the query you receive in `onQueryChange`.",
        code: CODE_BASIC_SORT,
        component: <BasicSort />,
    },
    {
        title: "Sorts and filters",
        description: "`filterFields` describes your fields. The `type` of a field decides which operators and which input are offered.",
        code: CODE_AND_SORT,
        component: <AndSort />,
    },
    {
        title: "With an API",
        description: "With `applyMode=\"manual\"`, the query is only sent when the user applies the filters. Send it to your API and go back to page 1 when it changes.",
        code: CODE_SERVER,
        component: <PeopleWithServerPaginationExample />,
    },
];
