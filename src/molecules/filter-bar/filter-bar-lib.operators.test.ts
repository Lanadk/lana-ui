import { operatorsFor } from "@/molecules/filter-bar/filter-bar-lib.operators";
import { LANA_LABELS_FR } from "@/_core/i18n/lana-labels";

describe("operatorsFor", () => {
    it("English labels by default, values sent to the filter", () => {
        expect(operatorsFor("string")).toEqual([
            { value: "contains", label: "contains" },
            { value: "startsWith", label: "starts with" },
            { value: "endsWith", label: "ends with" },
            { value: "equals", label: "equals" },
        ]);
        expect(operatorsFor("date")).toEqual([
            { value: "equals", label: "equals" },
            { value: "gte", label: "after" },
            { value: "lte", label: "before" },
        ]);
        expect(operatorsFor("number")).toEqual([
            { value: "equals", label: "equals" },
            { value: "gte", label: "greater than" },
            { value: "lte", label: "less than" },
        ]);
        expect(operatorsFor("enum")).toEqual([{ value: "equals", label: "equals" }]);
        expect(operatorsFor("select")).toEqual([{ value: "equals", label: "equals" }]);
    });

    it("given labels", () => {
        expect(operatorsFor("number", LANA_LABELS_FR.filterBar.operators).map((o) => o.label))
            .toEqual(["égal à", "supérieur à", "inférieur à"]);
    });
});
