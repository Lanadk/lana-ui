/** The schemes a browser runs or renders in place of a page. The others, such as those of mobile apps, are kept. */
const BLOCKED = /^(?:javascript|data|vbscript):/i;

/**
 * `href` when it is safe to follow, otherwise `undefined`.
 * React only blocks `javascript:`, and only on its own `<a>`: a `linkAs` component receives the address as is.
 */
export function safeHref(href: string | null | undefined): string | undefined {
    // The type does not hold for data read from an API.
    if (typeof href !== "string") return undefined;
    // The browser ignores blanks and control characters in a scheme ("java\nscript:").
    return BLOCKED.test(href.replace(/[\p{Cc}\s]/gu, "")) ? undefined : href;
}
