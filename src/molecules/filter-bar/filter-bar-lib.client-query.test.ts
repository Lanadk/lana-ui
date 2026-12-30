import { applyFilterBarQueryClient } from "@/molecules/filter-bar/filter-bar-lib.client-query";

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

    it.each([20, "20"])("uses numeric, inclusive bounds for a %j filter", (value) => {
        const amounts = [9, 20, 100, -4.5, 2.25].map((amount) => ({ amount }));
        expect(applyFilterBarQueryClient(amounts, { orderBy: [], where: { amount: { gte: value } } }).map((r) => r.amount)).toEqual([20, 100]);
        expect(applyFilterBarQueryClient(amounts, { orderBy: [], where: { amount: { lte: value } } }).map((r) => r.amount)).toEqual([9, 20, -4.5, 2.25]);
    });

    it("compares negative decimals and numerical equality, including array values", () => {
        const amounts = [-10, -2.5, 0, 2.5, 10].map((amount) => ({ amount }));
        expect(applyFilterBarQueryClient(amounts, { orderBy: [], where: { amount: { lte: "-2.5" } } }).map((r) => r.amount)).toEqual([-10, -2.5]);
        expect(applyFilterBarQueryClient(amounts, { orderBy: [], where: { amount: { equals: "2.50" } } }).map((r) => r.amount)).toEqual([2.5]);
        expect(applyFilterBarQueryClient([{ values: [9, 10] }, { values: [9, 100] }], { orderBy: [], where: { values: { gte: "20" } } })).toEqual([{ values: [9, 100] }]);
    });

    it.each(["no", " ", true, Infinity, NaN])("does not coerce invalid numeric bounds %j", (value) => {
        const amounts = [{ amount: 0 }, { amount: 20 }];
        expect(applyFilterBarQueryClient(amounts, { orderBy: [], where: { amount: { gte: value } } })).toEqual([]);
        expect(applyFilterBarQueryClient(amounts, { orderBy: [], where: { amount: { lte: value } } })).toEqual([]);
    });

    it("keeps text equality exact and ISO date bounds inclusive", () => {
        const dates = ["2026-01-01", "2026-01-02", "2026-01-10"].map((date) => ({ date }));
        expect(applyFilterBarQueryClient(dates, { orderBy: [], where: { date: { gte: "2026-01-02" } } }).map((r) => r.date)).toEqual(["2026-01-02", "2026-01-10"]);
        expect(applyFilterBarQueryClient(dates, { orderBy: [], where: { date: { lte: "2026-01-02" } } }).map((r) => r.date)).toEqual(["2026-01-01", "2026-01-02"]);
        expect(applyFilterBarQueryClient([{ code: "020" }, { code: "20" }], { orderBy: [], where: { code: { equals: "20" } } })).toEqual([{ code: "20" }]);
    });

    it("sorts by a numeric field", () => {
        const out = applyFilterBarQueryClient(rows, { orderBy: [{ rate: "asc" }], where: {} });
        expect(out.map((r) => r.id)).toEqual([3, 2, 1]);
    });
});
