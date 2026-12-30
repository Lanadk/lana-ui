/** No `;`, `:`, quote, brace or backslash: nothing that ends the declaration or hides a function name. */
const CHARACTERS = /^[\p{L}\p{N}\s#%.,()+*/_-]+$/u;

/** Functions a color is made of. `url()` and `image-set()` are left out: they would call another server. */
const FUNCTIONS = new Set([
    "rgb", "rgba", "hsl", "hsla", "hwb", "lab", "lch", "oklab", "oklch", "color", "color-mix", "light-dark", "contrast-color",
    "var", "calc", "min", "max", "clamp",
    // Plain parentheses inside `calc()`.
    "",
]);

/**
 * `color` when it can only be a color, otherwise `undefined`: the component then keeps its default color.
 * React escapes the HTML of a style but not its CSS: rendered on the server, `red;position:fixed`
 * would add a declaration to the element.
 */
export function safeColor(color: string | null | undefined): string | undefined {
    // The type does not hold for data read from an API.
    if (typeof color !== "string" || !CHARACTERS.test(color)) return undefined;
    const functions = [...color.matchAll(/([\p{L}\p{N}_-]*)\(/gu)];
    return functions.every(([, name = ""]) => FUNCTIONS.has(name.toLowerCase())) ? color : undefined;
}
