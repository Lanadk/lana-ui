/** `top`: position on the screen; `line`: height a click brings that heading to. */
export type AnchorPosition = { id: string; top: number; line: number };

/** Margin below the position a click leads to. */
const TOLERANCE = 24;

/**
 * Entry of the table of contents to highlight: the last heading that reached the
 * top of the screen, `positions` being in page order. `AnchorSpacerLib` leaves enough
 * room at the bottom for the last one to get there.
 */
export function activeAnchor(positions: AnchorPosition[], current: string): string | undefined {
    const reached = positions.filter(({ top, line }) => top <= line + TOLERANCE);
    if (reached.length === 0) return positions[0]?.id;
    const lowest = Math.max(...reached.map(({ top }) => top));
    // Side by side: the already active entry stays so, otherwise the first one.
    const level = reached.filter(({ top }) => lowest - top < 2);
    return (level.find(({ id }) => id === current) ?? level[0])?.id;
}
