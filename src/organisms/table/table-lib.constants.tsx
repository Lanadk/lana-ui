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
import { TableLib, TablePaginationLib } from "lana-ui";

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
      <TableLib rows={pageRows} columns={columns} getRowKeyAction={(a) => a.id} />

      <TablePaginationLib
        page={page}
        pageCount={pageCount}
        total={people.length}
        onPrevAction={() => setPage((p) => Math.max(1, p - 1))}
        onNextAction={() => setPage((p) => Math.min(pageCount, p + 1))}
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

const CODE_WITH_FILTERS = `import { applyFilterBarQueryClient, FilterBarLib, TableLib } from "lana-ui";

const [query, setQuery] = useState({ orderBy: [], where: {} });
const filtered = useMemo(() => applyFilterBarQueryClient(people, query), [people, query]);

<FilterBarLib
  sortOptions={SORT_OPTIONS}
  filterFields={FILTER_FIELDS}
  applyMode="manual"
  onQueryChange={setQuery}
/>
<TableLib rows={filtered} columns={columns} getRowKeyAction={(a) => a.id} />
`;

const CODE_FILTERS_AND_PAGINATION = `const pageSize = 10;
const [page, setPage] = useState(1);
const [query, setQuery] = useState({ orderBy: [], where: {} });

const filtered = useMemo(() => applyFilterBarQueryClient(people, query), [people, query]);
const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
const pageRows = filtered.slice((page - 1) * pageSize, page * pageSize);

<FilterBarLib
  sortOptions={SORT_OPTIONS}
  filterFields={FILTER_FIELDS}
  applyMode="auto"
  onQueryChange={(next) => { setPage(1); setQuery(next); }}
/>
<TableLib rows={pageRows} columns={columns} getRowKeyAction={(a) => a.id} />
<TablePaginationLib
  page={page}
  pageCount={pageCount}
  total={filtered.length}
  onPrevAction={() => setPage((p) => Math.max(1, p - 1))}
  onNextAction={() => setPage((p) => Math.min(pageCount, p + 1))}
/>
`;

const CODE_EXPORT = `import { exportRows, TableExportActionsLib } from "lana-ui";

const CSV_COLUMNS = [
  { header: "firstName", value: (a) => a.firstName },
  { header: "lastName", value: (a) => a.lastName },
];

// \`filtered\`: every row that matches the filters, whatever the current page.
<TableExportActionsLib
  title="People"
  hint={\`Export: \${filtered.length} filtered result(s)\`}
  onExportAction={(format) => exportRows(filtered, format, {
    filenameBase: "people_export",
    csvColumns: CSV_COLUMNS,
    delimiter: ";",
    includeBom: true,
    addDateSuffix: true,
  })}
/>
`;

export const getTableSections = () => [
    {
        title: "Simple table",
        description: "`columns` says how to draw each cell from a row, and `getRowKeyAction` gives the unique key of a row.",
        code: CODE_NO_PAGINATION,
        component: <TableNoPaginationExample/>,
    },
    {
        title: "Striped rows",
        description: "`striped` helps the eye follow a line in a wide table.",
        code: CODE_STRIPED,
        component: <TableStripedExample/>,
    },
    {
        title: "Highlighted row",
        description: "`highlightedRowKey` points out one row, for instance the one the user came from.",
        code: CODE_HIGHLIGHT,
        component: <TableHighlightExample/>,
    },
    {
        title: "On phones",
        description: "Below 640 px, each row becomes a card. With `mobileLayout=\"scroll\"`, the table is kept and scrolls sideways. Shrink the window to compare.",
        code: CODE_MOBILE_LAYOUT,
        component: <TableMobileLayoutExample/>,
    },
    {
        title: "With pagination",
        description: "`TablePaginationLib` only draws the buttons: you keep the page number and cut the rows.",
        code: CODE_LOCAL_PAGINATION,
        component: <TableWithLocalPaginationExample/>,
    },
    {
        title: "With filters",
        description: "`applyFilterBarQueryClient` applies the query of the filter bar to rows already in the browser.",
        code: CODE_WITH_FILTERS,
        component: <TableWithFilterNoPaginationExample/>,
    },
    {
        title: "With filters and pagination",
        description: "Filter first, then cut the page. Go back to page 1 when the query changes.",
        code: CODE_FILTERS_AND_PAGINATION,
        component: <TableWithFilterAndLocalPaginationExample/>,
    },
    {
        title: "With an export",
        description: "`exportRows` downloads the rows you give it. Here, all the filtered rows, not only the current page.",
        code: CODE_EXPORT,
        component: <TableWithFilterExportAndLocalPaginationExample/>,
    },
];
