import {CsvColumn, toCsv} from "@/_core/export/csv";
import {ExportFormat} from "@/_core/export/export.types";

type ExportOptions<T> = {
    /** base name without extension (e.g. "items_export") */
    filenameBase: string;

    /** csv: columns (order + format). Required when format="csv" */
    csvColumns?: CsvColumn<T>[];

    /** csv options */
    delimiter?: string;   // default ";"
    includeBom?: boolean; // default true
    /**
     * Writes an apostrophe before a text a spreadsheet would run as a formula (`=`, `+`, `-`, `@`…); numbers are left alone.
     * Default true; `false` for a file read by a program.
     */
    escapeFormulas?: boolean;

    /** when true, appends _YYYY-MM-DD to the filename */
    addDateSuffix?: boolean; // default true

    /** json: pretty print */
    jsonPretty?: boolean; // default true
    /** json: fields to write. Without it, the file holds every field of the rows, even those the page does not show. */
    jsonFields?: (keyof T)[];
};

export function exportRows<T>(
    rows: T[],
    format: ExportFormat,
    opts: ExportOptions<T>
) {
    const addDateSuffix = opts.addDateSuffix ?? true;
    const dateSuffix = addDateSuffix ? `_${new Date().toISOString().slice(0, 10)}` : "";
    const base = `${opts.filenameBase}${dateSuffix}`;

    if (format === "json") {
        const { jsonFields } = opts;
        const content = jsonFields ? rows.map((row) => Object.fromEntries(jsonFields.map((field) => [field, row[field]]))) : rows;
        const json = opts.jsonPretty ?? true
            ? JSON.stringify(content, null, 2)
            : JSON.stringify(content);

        downloadTextFile(json, `${base}.json`, "application/json;charset=utf-8");
        return;
    }

    // csv
    const cols = opts.csvColumns;
    if (!cols || cols.length === 0) {
        throw new Error('exportRows: "csvColumns" is required when format="csv"');
    }

    const csv = toCsv(rows, cols, {
        delimiter: opts.delimiter ?? ";",
        includeBom: opts.includeBom ?? true,
        escapeFormulas: opts.escapeFormulas ?? true,
    });

    downloadTextFile(csv, `${base}.csv`, "text/csv;charset=utf-8");
}

function downloadTextFile(content: string, filename: string, mime: string) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
}