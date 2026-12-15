import { MIN_FLEX_COLUMN_WIDTH, tableMinWidth } from "@/molecules/table/table-lib";

describe("tableMinWidth", () => {
    it("adds the fixed widths and the floor of each free column", () => {
        expect(tableMinWidth([{ width: 64 }, {}, { width: "80px" }, {}])).toBe(64 + 80 + 2 * MIN_FLEX_COLUMN_WIDTH);
    });

    it("counts a width in another unit as a free column", () => {
        expect(tableMinWidth([{ width: "20%" }, { width: "10rem" }])).toBe(2 * MIN_FLEX_COLUMN_WIDTH);
    });
});
