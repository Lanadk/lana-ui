import { applyFilterBarQueryClient } from "@/organisms/filter-bar/filter-bar-lib.client-query";

const rows = [
    { id: 1, label: "RED-BLUE", teams: ["RED", "BLUE"], rate: 80 },
    { id: 2, label: "GREEN-PINK", teams: ["GREEN", "PINK"], rate: 79 },
    { id: 3, label: "GOLD-GREY", teams: ["GOLD", "GREY"], rate: 65 },
];

describe("applyFilterBarQueryClient", () => {
    it("keeps rows matching a scalar field", () => {
        const out = applyFilterBarQueryClient(rows, { orderBy: [], where: { label: { equals: "GREEN-PINK" } } });
        expect(out.map((r) => r.id)).toEqual([2]);
    });

    it("on an array field, keeps a row when ANY of its values matches (equals is exact, no substring match)", () => {
        expect(applyFilterBarQueryClient(rows, { orderBy: [], where: { teams: { equals: "PINK" } } }).map((r) => r.id)).toEqual([2]);
        expect(applyFilterBarQueryClient(rows, { orderBy: [], where: { teams: { equals: "GOLD" } } }).map((r) => r.id)).toEqual([3]);
    });

    it("on an array field, supports contains on any value", () => {
        const out = applyFilterBarQueryClient(rows, { orderBy: [], where: { teams: { contains: "l" } } });
        expect(out.map((r) => r.id)).toEqual([1, 3]);
    });

    it("sorts by a numeric field", () => {
        const out = applyFilterBarQueryClient(rows, { orderBy: [{ rate: "asc" }], where: {} });
        expect(out.map((r) => r.id)).toEqual([3, 2, 1]);
    });
});
