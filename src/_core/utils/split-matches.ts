/** Comparison without case, accents or curly apostrophes; all blanks are equal. */
const simplify = (value: string) =>
    value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’`]/g, "'").replace(/\s/g, " ").toLowerCase();

/** Splits `text` around the parts matching `query`, to highlight them. */
export function splitMatches(text: string, query: string): { text: string; match: boolean }[] {
    const needle = simplify(query).replace(/ +/g, " ").trim();
    if (!needle) return [{ text, match: false }];

    // The simplified text has another length: each character keeps its original position.
    let simple = "";
    const starts: number[] = [];
    const ends: number[] = [];
    let index = 0;
    for (const char of text) {
        for (const c of simplify(char)) {
            if (c === " " && simple.endsWith(" ")) continue;
            simple += c;
            starts.push(index);
            ends.push(index + char.length);
        }
        index += char.length;
    }

    const parts: { text: string; match: boolean }[] = [];
    let done = 0;
    for (let found = simple.indexOf(needle); found >= 0; found = simple.indexOf(needle, found + needle.length)) {
        const start = starts[found] ?? 0;
        const end = ends[found + needle.length - 1] ?? text.length;
        if (start > done) parts.push({ text: text.slice(done, start), match: false });
        parts.push({ text: text.slice(start, end), match: true });
        done = end;
    }
    if (done < text.length) parts.push({ text: text.slice(done), match: false });
    return parts;
}
