// CSV serialization for table exports.

export type CsvColumn<T> = {
    header: string;
    value: (row: T) => string | number | boolean | null | undefined;
};

function escapeCsvCell(input: string, delimiter: string) {
    // RFC4180-ish
    const mustQuote =
        input.includes('"') ||
        input.includes("\n") ||
        input.includes("\r") ||
        input.includes(delimiter);

    const escaped = input.replace(/"/g, '""');
    return mustQuote ? `"${escaped}"` : escaped;
}

/** What a spreadsheet may run as a formula, except a number such as "-5" or "+3.2 %". */
const FORMULA = /^[=+\-@\t\r]/;
const NUMBER = /^[+-]?\d[\d\s.,]*%?$/;

/** Text typed by a third party must not run when the file is opened: an apostrophe makes it plain text. */
function neutraliseFormula(text: string) {
    return FORMULA.test(text) && !NUMBER.test(text) ? `'${text}` : text;
}

export function toCsv<T>(
    rows: T[],
    columns: CsvColumn<T>[],
    opts?: { delimiter?: string; includeBom?: boolean; escapeFormulas?: boolean }
) {
    const delimiter = opts?.delimiter ?? ";";
    const includeBom = opts?.includeBom ?? true;
    const text = opts?.escapeFormulas ?? true ? neutraliseFormula : (value: string) => value;

    const headerLine = columns.map((c) => escapeCsvCell(text(String(c.header ?? "")), delimiter)).join(delimiter);

    const lines = rows.map((row) =>
        columns
            .map((c) => {
                const v = c.value(row);
                const s = v === null || v === undefined ? "" : typeof v === "string" ? text(v) : String(v);
                return escapeCsvCell(s, delimiter);
            })
            .join(delimiter)
    );

    const csv = [headerLine, ...lines].join("\n");
    // BOM needed by Excel (UTF-8)
    return includeBom ? `\uFEFF${csv}` : csv;
}