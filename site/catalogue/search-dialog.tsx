import React, { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { CATALOG, matches } from "./catalog";
import { GUIDES } from "./guides";
import { componentHref, guideHref, navigate } from "../router";

type Result = { href: string; name: string; summary: string; group: string };

function search(query: string): Result[] {
    const text = query.trim();
    const words = text.toLowerCase().split(/\s+/);
    const guides = GUIDES
        .filter((guide) => words.every((word) => `${guide.title} ${guide.summary}`.toLowerCase().includes(word)))
        .map((guide) => ({ href: guideHref(guide.id), name: guide.title, summary: guide.summary, group: "Getting started" }));
    const components = CATALOG.flatMap((category) => category.entries
        .filter((entry) => !text || matches(entry, text))
        .map((entry) => ({ href: componentHref(entry.path), name: entry.name, summary: entry.summary, group: category.label })));
    // A name that starts with the query comes before a mere mention in the text.
    const rank = ({ name }: Result) => (name.toLowerCase().startsWith(text.toLowerCase()) ? 0 : name.toLowerCase().includes(text.toLowerCase()) ? 1 : 2);
    return text ? [...components, ...guides].sort((a, b) => rank(a) - rank(b)) : [...guides, ...components];
}

export function SearchDialog({ onClose }: { onClose: () => void }) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [query, setQuery] = useState("");
    const [active, setActive] = useState(0);
    const results = search(query);

    useEffect(() => {
        const element = dialog.current;
        if (!element?.open) element?.showModal();
    }, []);

    useEffect(() => {
        document.getElementById(`search-${active}`)?.scrollIntoView({ block: "nearest" });
    }, [active]);

    const open = (result: Result | undefined) => {
        if (!result) return;
        dialog.current?.close();
        navigate(result.href);
    };

    const onKeyDown = (event: React.KeyboardEvent) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
        if (step && results.length > 0) {
            event.preventDefault();
            setActive((active + step + results.length) % results.length);
        } else if (event.key === "Enter") {
            event.preventDefault();
            open(results[active]);
        }
    };

    return (
        <dialog
            ref={dialog}
            className="site-search"
            aria-label="Search"
            onClose={onClose}
            onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        >
            <div className="site-search__panel">
                <div className="site-search__field">
                    <Search aria-hidden="true" size={18} />
                    <input
                        autoFocus
                        role="combobox"
                        aria-label="Search a component or a need"
                        aria-expanded="true"
                        aria-controls="search-results"
                        aria-activedescendant={results.length > 0 ? `search-${active}` : undefined}
                        placeholder="Button, loading, choose one option…"
                        value={query}
                        onChange={(event) => { setQuery(event.target.value); setActive(0); }}
                        onKeyDown={onKeyDown}
                    />
                    <kbd>Esc</kbd>
                </div>
                <ul id="search-results" role="listbox" aria-label="Results">
                    {results.map((result, index) => (
                        <li
                            key={result.href}
                            id={`search-${index}`}
                            role="option"
                            aria-selected={index === active}
                            onMouseMove={() => setActive(index)}
                            onClick={() => open(result)}
                        >
                            <span className="site-search__name">{result.name}</span>
                            <span className="site-search__group">{result.group}</span>
                            <span className="site-search__summary">{result.summary}</span>
                        </li>
                    ))}
                </ul>
                {results.length === 0 && <p className="site-search__empty" role="status">Nothing matches “{query}”. Try another word for what you want to do.</p>}
            </div>
        </dialog>
    );
}
