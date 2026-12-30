/**
 * Selection of the series shown on a radar: a click adds or removes a
 * series. At least one series always remains (an empty radar says nothing), and
 * beyond `max` the oldest selection gives way to the new one —
 * more than 3-4 overlapping polygons become unreadable.
 */
export function toggleRadarSelection(selected: readonly string[], id: string, max: number): string[] {
    if (selected.includes(id)) {
        return selected.length > 1 ? selected.filter((s) => s !== id) : [...selected];
    }
    const next = [...selected, id];
    return next.length > Math.max(1, max) ? next.slice(next.length - Math.max(1, max)) : next;
}

/** Initial selection: the requested ids that exist, otherwise the first series. */
export function initialRadarSelection(seriesIds: readonly string[], wanted: readonly string[] | undefined, max: number): string[] {
    const valid = (wanted ?? []).filter((id) => seriesIds.includes(id)).slice(0, Math.max(1, max));
    if (valid.length > 0) return valid;
    const [firstId] = seriesIds;
    return firstId !== undefined ? [firstId] : [];
}
