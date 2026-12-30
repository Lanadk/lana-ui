import { toCsv } from "@/_core/export/csv";

type Row = { name: string; value: string | number | null };

const columns = [
    { header: "name", value: (r: Row) => r.name },
    { header: "value", value: (r: Row) => r.value },
];

describe("toCsv", () => {
    it("joins header + rows with the delimiter and prefixes a BOM by default", () => {
        const csv = toCsv<Row>([{ name: "a", value: 1 }], columns);
        expect(csv).toBe("﻿name;value\na;1");
    });

    it("uses a custom delimiter when provided", () => {
        const csv = toCsv<Row>([{ name: "a", value: 1 }], columns, { delimiter: "," });
        expect(csv).toBe("﻿name,value\na,1");
    });

    it("omits the BOM when includeBom is false", () => {
        const csv = toCsv<Row>([{ name: "a", value: 1 }], columns, { includeBom: false });
        expect(csv.startsWith("﻿")).toBe(false);
    });

    it("quotes a cell that contains the delimiter", () => {
        const csv = toCsv<Row>([{ name: "a;b", value: 1 }], columns);
        expect(csv).toContain('"a;b";1');
    });

    it("quotes and escapes a cell that contains double quotes", () => {
        const csv = toCsv<Row>([{ name: 'say "hi"', value: 1 }], columns);
        expect(csv).toContain('"say ""hi"""');
    });

    it("quotes a cell that contains a newline", () => {
        const csv = toCsv<Row>([{ name: "line1\nline2", value: 1 }], columns);
        expect(csv).toContain('"line1\nline2"');
    });

    it("does not quote a cell with no special characters", () => {
        const csv = toCsv<Row>([{ name: "plain", value: 1 }], columns);
        expect(csv).toContain("plain;1");
        expect(csv).not.toContain('"plain"');
    });

    it("renders null/undefined cell values as an empty string", () => {
        const csv = toCsv<Row>([{ name: "a", value: null }], columns);
        expect(csv).toBe("﻿name;value\na;");
    });

    it("produces just the header line for an empty row list", () => {
        const csv = toCsv<Row>([], columns);
        expect(csv).toBe("﻿name;value");
    });

    it("neutralises the texts a spreadsheet would run as a formula", () => {
        const cells = (names: string[], options = {}) => toCsv<Row>(names.map((name) => ({ name, value: -1 })), columns, { includeBom: false, delimiter: ",", ...options })
            .split("\n").slice(1).map((line) => line.replace(/,-1$/, ""));
        const formulas = ["=1+1", "+cmd", "-cmd", "@SUM(A1)", "\tx"];
        expect(cells(formulas)).toEqual(formulas.map((formula) => `'${formula}`));
        expect(cells(formulas, { escapeFormulas: false })).toEqual(formulas);
        expect(cells(["-5", "+3.2 %", "-1 234,5", "a=b"], { delimiter: ";" }).map((line) => line.replace(/;-1$/, ""))).toEqual(["-5", "+3.2 %", "-1 234,5", "a=b"]);
    });

    it("neutralises a formula after a character where another spreadsheet starts a cell", () => {
        const cell = (name: unknown) => toCsv([{ name }], [{ header: "name", value: (r) => r.name as string }], { includeBom: false }).slice("name\n".length);
        expect(cell("x,=1+1")).toBe("x,'=1+1");
        expect(cell("x\t@SUM(A1)")).toBe("x\t'@SUM(A1)");
        expect(cell("x\n-1+cmd")).toBe('"x\n\'-1+cmd"');
        expect(cell("-5,=1+1")).toBe("'-5,'=1+1");
        // Ordinary texts do not change.
        expect(cell("a, b=c,-5")).toBe("a, b=c,-5");
        expect(cell("List:\n- one\n- two")).toBe('"List:\n- one\n- two"');
    });

    it("neutralises full-width signs, and a value that is not a text", () => {
        const cell = (name: unknown) => toCsv([{ name }], [{ header: "name", value: (r) => r.name as string }], { includeBom: false }).slice("name\n".length);
        expect(cell("\uFF1D1+1")).toBe("'\uFF1D1+1");
        expect(cell(["=1+1"])).toBe("'=1+1");
    });
});
