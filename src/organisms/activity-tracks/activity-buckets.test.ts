import { activityBuckets, activityUnit, bucketStart } from "@/organisms/activity-tracks/activity-buckets";

describe("activity buckets", () => {
    it("picks a unit that keeps the bars visible", () => {
        expect(activityUnit("2026-10-13", "2026-11-26")).toBe("day");
        expect(activityUnit("2026-01-01", "2026-11-26")).toBe("week");
        expect(activityUnit("2024-01-01", "2026-11-26")).toBe("month");
    });

    it("finds the Monday of a week, and the first of a month", () => {
        expect(bucketStart("2026-11-26", "week")).toBe("2026-11-23");
        expect(bucketStart("2026-11-23", "week")).toBe("2026-11-23");
        expect(bucketStart("2026-11-26", "month")).toBe("2026-11-01");
        expect(bucketStart("soon", "day")).toBeUndefined();
    });

    it("keeps the empty units", () => {
        expect(activityBuckets("2026-02-27", "2026-03-02", "day")).toEqual(["2026-02-27", "2026-02-28", "2026-03-01", "2026-03-02"]);
        expect(activityBuckets("2026-11-15", "2027-01-02", "month")).toEqual(["2026-11-01", "2026-12-01", "2027-01-01"]);
        expect(activityBuckets("2026-03-02", "soon", "day")).toEqual([]);
        expect(activityBuckets("2000-01-01", "9999-12-31", "month")).toHaveLength(600);
    });
});
