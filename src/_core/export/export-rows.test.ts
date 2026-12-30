import { exportRows } from "@/_core/export/export-rows";

type Row = { name: string; age: number };
const rows: Row[] = [{ name: "Alex", age: 30 }, { name: "Sam", age: 40 }];
const csvColumns = [
    { header: "Name", value: (r: Row) => r.name },
    { header: "Age", value: (r: Row) => r.age },
];

// jsdom's Blob has no text(): the content given to the constructor is recorded.
class RecordedBlob extends Blob {
    readonly content: string;
    constructor(parts?: BlobPart[], options?: BlobPropertyBag) {
        super(parts, options);
        this.content = (parts ?? []).join("");
    }
}
const OriginalBlob = global.Blob;

describe("exportRows", () => {
    let blobs: RecordedBlob[];
    let downloads: string[];

    beforeEach(() => {
        blobs = [];
        downloads = [];
        global.Blob = RecordedBlob;
        URL.createObjectURL = jest.fn((blob: Blob) => {
            blobs.push(blob as RecordedBlob);
            return "blob:file";
        });
        URL.revokeObjectURL = jest.fn();
        jest.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
            downloads.push(this.download);
        });
        jest.useFakeTimers().setSystemTime(new Date("2026-03-04T10:00:00Z"));
    });

    afterEach(() => {
        global.Blob = OriginalBlob;
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    it("JSON indented by default, suffixed with the date, link removed and URL released", () => {
        exportRows(rows, "json", { filenameBase: "list" });

        expect(downloads).toEqual(["list_2026-03-04.json"]);
        expect(blobs[0]!.type).toBe("application/json;charset=utf-8");
        expect(blobs[0]!.content).toBe(JSON.stringify(rows, null, 2));
        expect(document.querySelector("a")).toBeNull();
        expect(URL.revokeObjectURL).toHaveBeenCalledWith("blob:file");
    });

    it("compact JSON, without the date", () => {
        exportRows(rows, "json", { filenameBase: "list", jsonPretty: false, addDateSuffix: false });

        expect(downloads).toEqual(["list.json"]);
        expect(blobs[0]!.content).toBe(JSON.stringify(rows));
    });

    it("CSV: “;” and BOM by default, or the given separator without BOM", () => {
        exportRows(rows, "csv", { filenameBase: "list", csvColumns, addDateSuffix: false });
        expect(downloads).toEqual(["list.csv"]);
        expect(blobs[0]!.type).toBe("text/csv;charset=utf-8");
        expect(blobs[0]!.content.startsWith("\uFEFFName;Age")).toBe(true);

        exportRows(rows, "csv", { filenameBase: "list", csvColumns, delimiter: ",", includeBom: false });
        expect(downloads[1]).toBe("list_2026-03-04.csv");
        expect(blobs[1]!.content.startsWith("Name,Age")).toBe(true);
    });

    it("CSV without columns: error", () => {
        expect(() => exportRows(rows, "csv", { filenameBase: "list" })).toThrow('"csvColumns" is required');
        expect(() => exportRows(rows, "csv", { filenameBase: "list", csvColumns: [] })).toThrow('"csvColumns" is required');
        expect(downloads).toEqual([]);
    });

    it("JSON: only the fields asked for", () => {
        exportRows(rows, "json", { filenameBase: "list", jsonPretty: false, jsonFields: ["name"] });
        expect(blobs[0]!.content).toBe('[{"name":"Alex"},{"name":"Sam"}]');
    });
});
