import React, { Suspense, lazy } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SpinnerLib } from "@/atoms/spinner/spinner-lib";
import { CopyButton, InlineCode } from "@/_demo/demo-page";
import { ENTRIES, categoryOf, findEntry, type CatalogEntry } from "./catalog";
import { componentHref } from "../router";

const ApiReference = lazy(() => import("./api-reference"));

const LEVELS: Record<string, string> = { atoms: "Atom", molecules: "Molecule", organisms: "Organism", template: "Template" };

function Neighbour({ entry, direction }: { entry?: CatalogEntry; direction: "Previous" | "Next" }) {
    if (!entry) return <span />;
    return (
        <a href={componentHref(entry.path)} className={`site-pager__link site-pager__link--${direction.toLowerCase()}`}>
            {direction === "Previous" && <ArrowLeft aria-hidden="true" size={18} />}
            <span><small>{direction}</small>{entry.name}</span>
            {direction === "Next" && <ArrowRight aria-hidden="true" size={18} />}
        </a>
    );
}

export function ComponentPage({ entry, demo }: { entry: CatalogEntry; demo: React.ReactNode }) {
    const names = entry.imports ?? [`${entry.name}Lib`];
    const importLine = `import { ${names.join(", ")} } from "${entry.path === "organisms/chart" ? "lana-ui/charts" : "lana-ui"}";`;
    const position = ENTRIES.indexOf(entry);

    return (
        <article className="site-page">
            <header className="site-page__header">
                <p className="site-page__category">{categoryOf(entry.path)?.label}</p>
                <h1>{entry.name}</h1>
                <p className="site-lead">{entry.summary}</p>
                <div className="site-import">
                    <code>{importLine}</code>
                    <CopyButton text={importLine} />
                </div>
                <p className="site-page__meta">
                    {LEVELS[entry.path.split("/")[0]!]} · <a href={`https://github.com/Lanadk/lana-ui/tree/main/src/${entry.path}`}>Source on GitHub</a>
                </p>
            </header>

            <div className="site-usage">
                <section aria-labelledby="when-to-use">
                    <h2 id="when-to-use" data-toc="">When to use it</h2>
                    <ul>{entry.when.map((text) => <li key={text}><InlineCode>{text}</InlineCode></li>)}</ul>
                </section>
                {entry.instead && (
                    <section aria-labelledby="prefer">
                        <h2 id="prefer">When to use something else</h2>
                        <ul>
                            {entry.instead.map(({ need, use }) => (
                                <li key={use}><InlineCode>{need}</InlineCode>: <a href={componentHref(use)}>{findEntry(use)?.name}</a></li>
                            ))}
                        </ul>
                    </section>
                )}
            </div>

            <section aria-labelledby="examples">
                <h2 id="examples" data-toc="">Examples</h2>
                <Suspense fallback={<SpinnerLib />}>{demo}</Suspense>
            </section>

            <section aria-labelledby="props">
                <h2 id="props" data-toc="">Props</h2>
                <Suspense fallback={<SpinnerLib />}><ApiReference path={entry.path} /></Suspense>
            </section>

            <nav className="site-pager" aria-label="Other components">
                <Neighbour entry={ENTRIES[position - 1]} direction="Previous" />
                <Neighbour entry={ENTRIES[position + 1]} direction="Next" />
            </nav>
        </article>
    );
}
