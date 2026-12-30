import { Suspense, lazy } from "react";
import { CATALOG, ENTRIES } from "./catalog";
import { componentHref } from "../router";

const LivePreview = lazy(() => import("./live-preview"));

export function ComponentsPage() {
    return (
        <article className="site-page site-page--wide">
            <header className="site-page__header">
                <h1>Components</h1>
                <p className="site-lead">{ENTRIES.length} pages, sorted by what you want to do. Each one says when to use the component, shows examples and lists every prop.</p>
            </header>

            {CATALOG.map((category) => (
                <section key={category.id} aria-labelledby={category.id}>
                    <h2 id={category.id} data-toc="">{category.label}</h2>
                    <p>{category.intro}</p>
                    <ul className="site-gallery">
                        {category.entries.map((entry) => (
                            <li key={entry.path}>
                                <Suspense fallback={<div className="site-preview" />}><LivePreview path={entry.path} /></Suspense>
                                <div className="site-gallery__text">
                                    <h3><a href={componentHref(entry.path)}>{entry.name}</a></h3>
                                    <p>{entry.summary}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </article>
    );
}
