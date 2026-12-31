export const DEFAULT_LOCALE = "en-US";

/**
 * Number formatted for `locale`, with between `min` and `max` decimals
 * — e.g. `formatNumber(57, { min: 1, max: 1 })` → "57.0" in en-US.
 */
export function formatNumber(
    value: number,
    { min = 0, max, locale = DEFAULT_LOCALE }: { min?: number; max: number; locale?: string },
): string {
    return value.toLocaleString(locale, { minimumFractionDigits: min, maximumFractionDigits: max });
}

/** UTC midnight of the day of an ISO date ("2024-07-18" or "2024-07-18T00:00:00.000Z"). */
const utcDay = (iso: string) => new Date(`${iso.slice(0, 10)}T00:00:00Z`);

/** A day (ISO date) in the short format of `locale` ("7/18/2024" in en-US), without shifting with the reader's time zone. */
export function formatDay(iso: string, locale: string = DEFAULT_LOCALE): string {
    return utcDay(iso).toLocaleDateString(locale, { timeZone: "UTC" });
}

/** Day, month in full and year of an ISO date, each written on its own; empty when the date is not valid. */
export function dayParts(iso: string, locale: string = DEFAULT_LOCALE): { day: string; month: string; year: string } {
    const date = utcDay(iso);
    if (Number.isNaN(date.getTime())) return { day: "", month: "", year: "" };
    const write = (options: Intl.DateTimeFormatOptions) => date.toLocaleDateString(locale, { ...options, timeZone: "UTC" });
    return { day: write({ day: "numeric" }), month: write({ month: "long" }), year: write({ year: "numeric" }) };
}

/**
 * A person's initials, to stand in for a missing photo: first letter of the
 * first and last words ("Paul Bernard" → "PB", "Zoé Martin-Dubois" → "ZM"),
 * the first two letters of a single-word name.
 */
export function getInitials(fullName: string, locale: string = DEFAULT_LOCALE): string {
    const words = fullName.trim().split(/\s+/).filter(Boolean);
    const [first] = words;
    const last = words.at(-1);
    if (first === undefined || last === undefined) return "";
    const letters = words.length === 1 ? first.slice(0, 2) : first.charAt(0) + last.charAt(0);
    return letters.toLocaleUpperCase(locale);
}
