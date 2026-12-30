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

/** What a spreadsheet may run as a formula, full-width signs included, except a number such as "-5" or "+3.2 %". */
const FORMULA = /^[=+\-@\t\r\uFF1D\uFF0B\uFF0D\uFF20]/;
/**
 * The same, after a character where a spreadsheet may start a new cell: one set to "," cuts a file made with ";".
 * A dash followed by a space is left alone: it starts the items of a list.
 */
const INNER_FORMULA = /([,;\t\r\n])((?:[=+@\uFF1D\uFF0B\uFF0D\uFF20]|-(?! ))[^,;\t\r\n]*)/g;
const NUMBER = /^[+-]?\d[\d\s.,]*%?$/;

/** Text typed by a third party must not run when the file is opened: an apostrophe makes it plain text. */
function neutraliseFormula(text: string) {
    if (NUMBER.test(text)) return text;
    const inner = text.replace(INNER_FORMULA, (all: string, separator: string, cell: string) => (NUMBER.test(cell) ? all : `${separator}'${cell}`));
    return FORMULA.test(text) ? `'${inner}` : inner;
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
                const s = v === null || v === undefined ? "" : typeof v === "number" || typeof v === "boolean" ? String(v) : text(String(v));
                return escapeCsvCell(s, delimiter);
            })
            .join(delimiter)
    );

    const csv = [headerLine, ...lines].join("\n");
    // BOM needed by Excel (UTF-8)
    return includeBom ? `\uFEFF${csv}` : csv;
}