"use client";

import React, {useMemo, useState} from "react";
import type {ColumnDef} from "@/organisms/table/table-lib";
import {TableLib} from "@/organisms/table/table-lib";
import {TablePaginationLib} from "@/organisms/table/components/table-pagination-lib";
import {FilterBarLib} from "@/organisms/filter-bar/filter-bar-lib";
import {DEMO_PEOPLE_FILTER_FIELDS, DEMO_PEOPLE_SORT_OPTIONS, DemoPerson, makeDemoPeople} from "@/_demo/people.fixtures";
import {FilterBarQuery} from "@/_core/filtering/filter-bar.types";
import {applyFilterBarQueryClient} from "@/organisms/filter-bar/filter-bar-lib.client-query";
import {TableExportActionsLib} from "@/organisms/table/components/table-export-actions-lib";
import {exportRows} from "@/_core/export/export-rows";
import {CsvColumn} from "@/_core/export/csv";

const columns: ColumnDef<DemoPerson>[] = [
    {
        id: "firstName",
        header: "First name",
        cell: (a) => a.firstName,
    },
    {
        id: "lastName",
        header: "Last name",
        cell: (a) => a.lastName,
    },
    {
        id: "profession",
        header: "Profession",
        cell: (a) => a.profession,
    },
    {
        id: "birthDate",
        header: "Date of birth",
        cell: (a) => a.birthDate,
    },
];

const CODE_NO_PAGINATION = `import { TableLib } from "lana-ui";

const columns = [
  { id: "firstName", header: "First name", cell: (a) => a.firstName },
  { id: "lastName", header: "Last name", cell: (a) => a.lastName },
  { id: "profession", header: "Profession", cell: (a) => a.profession },
  { id: "birthDate", header: "Date of birth", cell: (a) => a.birthDate },
];

<TableLib
  rows={people}
  columns={columns}
  getRowKeyAction={(a) => a.id}
/>
`;

const CODE_LOCAL_PAGINATION = `import { useMemo, useState } from "react";
import { TableLib } from "lana-ui";
import { TablePaginationLib } from "lana-ui";

function Example({ people }) {
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const pageCount = Math.max(1, Math.ceil(people.length / pageSize));

  const pageRows = useMemo(() => {
    const start = (page - 1) * pageSize;
    return people.slice(start, start + pageSize);
  }, [people, page, pageSize]);

  return (
    <>
      <TableLib rows={pageRows} columns={columns} getRowKey={(a) => a.id} />

      <TablePaginationLib
        page={page}
        pageCount={pageCount}
        total={people.length}
        onPrev={() => setPage((p) => Math.max(1, p - 1))}
        onNext={() => setPage((p) => Math.min(pageCount, p + 1))}
        onFirstAction={() => setPage(1)}
        onLastAction={() => setPage(pageCount)}
      />
    </>
  );
}
`;

function TableNoPaginationExample() {
    const people = useMemo(() => makeDemoPeople(12), []);

    return (
        <TableLib
            rows={people}
            columns={columns}
            getRowKeyAction={(a) => a.id}
            emptyLabel="Nobody"
        />
    );
}

const CODE_STRIPED = `<TableLib
  rows={people}
  columns={columns}
  getRowKeyAction={(a) => a.id}
  striped
/>
`;

function TableStripedExample() {
    const people = useMemo(() => makeDemoPeople(12), []);

    return (
        <TableLib
            rows={people}
            columns={columns}
            getRowKeyAction={(a) => a.id}
            emptyLabel="Nobody"
            striped
        />
    );
}

const CODE_HIGHLIGHT = `<TableLib
  rows={people}
  columns={columns}
  getRowKeyAction={(a) => a.id}
  striped
  highlightedRowKey="1003" // e.g. the row the user came from
/>
`;

function TableHighlightExample() {
    const people = useMemo(() => makeDemoPeople(6), []);

    return (
        <TableLib
            rows={people}
            columns={columns}
            getRowKeyAction={(a) => a.id}
            striped
            highlightedRowKey="1003"
        />
    );
}

const CODE_MOBILE_LAYOUT = `// Below 640px, by default (mobileLayout="cards") each row becomes a
// “label | value” card: long text wraps, without horizontal scrolling.
<TableLib rows={people} columns={columns} getRowKeyAction={(a) => a.id} />

// To keep the table and scroll it horizontally:
<TableLib rows={people} columns={columns} getRowKeyAction={(a) => a.id} mobileLayout="scroll" />
`;

const LONG_TEXT_COLUMNS: ColumnDef<DemoPerson>[] = [
    ...columns,
    {
        id: "note",
        header: "Note",
        align: "left",
        cell: (a) => `${a.firstName} ${a.lastName} works as a ${a.profession.toLowerCase()} and left a deliberately long comment to show how the text wraps.`,
    },
];

function TableMobileLayoutExample() {
    const people = useMemo(() => makeDemoPeople(3), []);

    return (
        <div style={{display: "flex", flexDirection: "column", gap: 16}}>
            <TableLib rows={people} columns={LONG_TEXT_COLUMNS} getRowKeyAction={(a) => a.id} striped/>
            <TableLib rows={people} columns={LONG_TEXT_COLUMNS} getRowKeyAction={(a) => a.id} mobileLayout="scroll"/>
        </div>
    );
}

function TableWithLocalPaginationExample() {
    const people = useMemo(() => makeDemoPeople(67), []);
    const [page, setPage] = useState(1);
    const pageSize = 10;
    const pageCount = Math.max(1, Math.ceil(people.length / pageSize));

    const pageRows = useMemo(() => {
        const start = (page - 1) * pageSize;
        return people.slice(start, start + pageSize);
    }, [people, page, pageSize]);

    return (
        <div style={{display: "flex", flexDirection: "column", gap: 10}}>
            <TableLib
                rows={pageRows}
                columns={columns}
                getRowKeyAction={(a) => a.id}
                emptyLabel="Nobody"
            />

            <TablePaginationLib
                page={page}
                pageCount={pageCount}
                total={people.length}
                onPrevAction={() => setPage((p) => Math.max(1, p - 1))}
                onNextAction={() => setPage((p) => Math.min(pageCount, p + 1))}
                onFirstAction={() => setPage(1)}
                onLastAction={() => setPage(pageCount)}
            />
        </div>
    );
}

function TableWithFilterNoPaginationExample() {
    const all = useMemo(() => makeDemoPeople(60), []);
    const [query, setQuery] = useState<FilterBarQuery>({orderBy: [], where: {}});

    const filtered = useMemo(() => applyFilterBarQueryClient(all, query), [all, query]);

    return (
        <div style={{display: "flex", flexDirection: "column", gap: 16}}>
            <FilterBarLib
                sortOptions={DEMO_PEOPLE_SORT_OPTIONS}
                filterFields={DEMO_PEOPLE_FILTER_FIELDS}
                applyMode="manual"
                onQueryChange={setQuery}
            />

            <TableLib
                rows={filtered}
                columns={columns}
                getRowKeyAction={(a) => a.id}
                emptyLabel="Nobody"
            />
        </div>
    );
}

function TableWithFilterAndLocalPaginationExample() {
    const all = useMemo(() => makeDemoPeople(200), []);
    const [query, setQuery] = useState<FilterBarQuery>({orderBy: [], where: {}});
    const [page, setPage] = useState(1);
    const pageSize = 10;

    const filtered = useMemo(() => applyFilterBarQueryClient(all, query), [all, query]);

    const handleQueryChange = (q: FilterBarQuery) => {
        setPage(1);
        setQuery(q);
    };

    const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));

    const pageRows = useMemo(() => {
        const start = (page - 1) * pageSize;
        return filtered.slice(start, start + pageSize);
    }, [filtered, page, pageSize]);

    return (
        <div style={{display: "flex", flexDirection: "column", gap: 16}}>
            <FilterBarLib
                sortOptions={DEMO_PEOPLE_SORT_OPTIONS}
                filterFields={DEMO_PEOPLE_FILTER_FIELDS}
                applyMode="auto"
                onQueryChange={handleQueryChange}
            />

            <TableLib rows={pageRows} columns={columns} getRowKeyAction={(a) => a.id} emptyLabel="Nobody"/>

            <TablePaginationLib
                page={page}
                pageCount={pageCount}
                total={filtered.length}
                onPrevAction={() => setPage((p) => Math.max(1, p - 1))}
                onNextAction={() => setPage((p) => Math.min(pageCount, p + 1))}
            />
        </div>
    );
}


function TableWithFilterExportAndLocalPaginationExample() {
    const all = useMemo(() => makeDemoPeople(200), []);

    const [query, setQuery] = useState<FilterBarQuery>({
        orderBy: [],
        where: {},
    });

    const [page, setPage] = useState(1);
    const pageSize = 10;

    const filtered = useMemo(
        () => applyFilterBarQueryClient(all, query),
        [all, query]
    );

    const handleQueryChange = (q: FilterBarQuery) => {
        setPage(1);
        setQuery(q);
    };

    const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));

    const pageRows = useMemo(() => {
        const start = (page - 1) * pageSize;
        return filtered.slice(start, start + pageSize);
    }, [filtered, page, pageSize]);

    const PEOPLE_CSV_COLUMNS: CsvColumn<DemoPerson>[] = [
        {header: "id", value: (a) => a.id},
        {header: "firstName", value: (a) => a.firstName},
        {header: "lastName", value: (a) => a.lastName},
        {header: "profession", value: (a) => a.profession},
        {header: "birthDate", value: (a) => a.birthDate},
    ];

    return (
        <div style={{display: "flex", flexDirection: "column", gap: 16}}>
            <FilterBarLib
                sortOptions={DEMO_PEOPLE_SORT_OPTIONS}
                filterFields={DEMO_PEOPLE_FILTER_FIELDS}
                applyMode="auto"
                onQueryChange={handleQueryChange}
            />

            <TableExportActionsLib
                title="People"
                hint={`Export: ${filtered.length} filtered result(s)`}
                onExportAction={(format) => exportRows(filtered, format, {
                        filenameBase: "people_export",
                        csvColumns: PEOPLE_CSV_COLUMNS,
                        delimiter: ";",
                        includeBom: true,
                        addDateSuffix: true,
                    }
                )}
            />

            <TableLib
                rows={pageRows}
                columns={columns}
                getRowKeyAction={(a) => a.id}
                emptyLabel="Nobody"
            />

            <TablePaginationLib
                page={page}
                pageCount={pageCount}
                total={filtered.length}
                onPrevAction={() => setPage((p) => Math.max(1, p - 1))}
                onNextAction={() => setPage((p) => Math.min(pageCount, p + 1))}
            />
        </div>
    );
}


export const getTableSections = () => [
    {
        title: "Table — no pagination (short list)",
        code: CODE_NO_PAGINATION,
        component: <TableNoPaginationExample/>,
    },
    {
        title: "Table — striped rows",
        code: CODE_STRIPED,
        component: <TableStripedExample/>,
    },
    {
        title: "Table — highlighted row (highlightedRowKey)",
        code: CODE_HIGHLIGHT,
        component: <TableHighlightExample/>,
    },
    {
        title: "Table — mobile display (mobileLayout: cards / scroll)",
        code: CODE_MOBILE_LAYOUT,
        component: <TableMobileLayoutExample/>,
    },
    {
        title: "Table — local pagination (client-side)",
        code: CODE_LOCAL_PAGINATION,
        component: <TableWithLocalPaginationExample/>,
    },
    {
        title: "Table + FilterBar (client-side) — no pagination",
        code: "// See the implementation in table-lib.constants.tsx",
        component: <TableWithFilterNoPaginationExample/>,
    },
    {
        title: "Table + FilterBar (client-side) — local pagination",
        code: "// See the implementation in table-lib.constants.tsx",
        component: <TableWithFilterAndLocalPaginationExample/>,
    },
    {
        title: "Table + FilterBar + Export (CSV / JSON)",
        code: "// Export based on the filtered results (not the pagination)",
        component: <TableWithFilterExportAndLocalPaginationExample/>,
    },
];
