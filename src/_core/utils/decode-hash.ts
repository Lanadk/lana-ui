/** Id targeted by `location.hash`. The browser encodes accents in the address; a malformed hash is read as is. */
export function decodeHash(hash: string): string {
    const id = hash.slice(1);
    try {
        return decodeURIComponent(id);
    } catch {
        return id;
    }
}
