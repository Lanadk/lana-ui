const DAY_MS = 86_400_000;
const toTime = (date: string) => Date.parse(`${date.slice(0, 10)}T00:00:00Z`);
const toIso = (time: number) => new Date(time).toISOString().slice(0, 10);

export type ActivityUnit = "day" | "week" | "month";

/** Beyond these numbers of days, bars of one day, then of one week, would be too thin to see. */
const MAX_DAYS = 62;
const MAX_WEEKS_DAYS = 430;

export function activityUnit(start: string, end: string): ActivityUnit {
    const days = (toTime(end) - toTime(start)) / DAY_MS;
    if (days <= MAX_DAYS) return "day";
    return days <= MAX_WEEKS_DAYS ? "week" : "month";
}

/** First day of the unit that holds `date` (weeks start on Monday); `undefined` when the date is not valid. */
export function bucketStart(date: string, unit: ActivityUnit): string | undefined {
    const time = toTime(date);
    if (Number.isNaN(time)) return undefined;
    if (unit === "day") return toIso(time);
    if (unit === "month") return `${toIso(time).slice(0, 7)}-01`;
    return toIso(time - ((new Date(time).getUTCDay() + 6) % 7) * DAY_MS);
}

/** Every unit from `start` to `end`, empty ones included: the gaps are part of the picture. */
export function activityBuckets(start: string, end: string, unit: ActivityUnit): string[] {
    const last = bucketStart(end, unit);
    const buckets: string[] = [];
    let current = bucketStart(start, unit);
    // 600 months are fifty years: an "endless" date does not freeze the page.
    while (current && last && current <= last && buckets.length < 600) {
        buckets.push(current);
        const time = toTime(current);
        current = unit === "month"
            ? toIso(Date.UTC(new Date(time).getUTCFullYear(), new Date(time).getUTCMonth() + 1, 1))
            : toIso(time + (unit === "week" ? 7 : 1) * DAY_MS);
    }
    return buckets;
}
