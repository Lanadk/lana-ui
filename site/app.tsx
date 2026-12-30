import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Menu, Search, X } from "lucide-react";
import { FaGithub, FaNpm } from "react-icons/fa";
import { ThemeSwitcherLib } from "@/molecules/theme-switcher/theme-switcher-lib";
import { PageStateLib } from "@/organisms/page-state/page-state-lib";
import { version } from "../package.json";
import { findEntry } from "./catalogue/catalog";
import { ComponentPage } from "./catalogue/component-page";
import { ComponentsPage } from "./catalogue/components-page";
import { SearchDialog } from "./catalogue/search-dialog";
import { SiteNav } from "./catalogue/site-nav";
import { TableOfContents } from "./catalogue/table-of-contents";
import { GUIDES, GuidePage } from "./catalogue/guides";
import { LandingPage } from "./landing/landing-page";
import { COMPONENTS_HREF, guideHref, interceptLinks, useRoute, type Route } from "./router";

const REPOSITORY = "https://github.com/Lanadk/lana-ui";

// One demo page per component: src/<path>/demo.tsx, opened with ?page=<path>.
const demoModules = import.meta.glob<{ default: React.ComponentType }>("../src/**/demo.tsx");
const demos = new Map(
    Object.entries(demoModules).map(([file, load]) => [file.replace("../src/", "").replace("/demo.tsx", ""), lazy(load)]),
);

function describe(route: Route): { title: string; content: React.ReactNode } {
    if (route.kind === "home") return { title: "React components for Tailwind CSS", content: <LandingPage /> };
    if (route.kind === "components") return { title: "Components", content: <ComponentsPage /> };
    if (route.kind === "guide") {
        const guide = GUIDES.find(({ id }) => id === route.id);
        if (guide) return { title: guide.title, content: <GuidePage guide={guide} /> };
    } else {
        const entry = findEntry(route.path);
        const Demo = demos.get(route.path);
        if (entry && Demo) return { title: entry.name, content: <ComponentPage key={entry.path} entry={entry} demo={<Demo />} /> };
    }
    return {
        title: "Page not found",
        content: <PageStateLib code="404" title="Page not found" description="This component or guide does not exist, or was renamed."><a href={COMPONENTS_HREF}>See all components</a></PageStateLib>,
    };
}

export function App() {
    const route = useRoute();
    const { title, content } = describe(route);
    const [searching, setSearching] = useState(false);
    const menu = useRef<HTMLDialogElement>(null);
    const address = route.kind === "home" || route.kind === "components" ? route.kind : route.kind === "guide" ? route.id : route.path;

    useEffect(interceptLinks, []);

    useEffect(() => {
        document.title = `${title} · lana-ui`;
        menu.current?.close();
    }, [title]);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent) => {
            const typing = (event.target as Element).matches?.("input, textarea, select, [contenteditable]");
            if ((event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) || (event.key === "/" && !typing)) {
                event.preventDefault();
                setSearching(true);
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, []);

    return (
        <>
            <a href="#content" className="site-skip">Skip to content</a>
            <header className="site-header">
                <button type="button" className="site-icon-button site-header__menu" aria-label="Open the menu" onClick={() => menu.current?.showModal()}>
                    <Menu aria-hidden="true" size={20} />
                </button>
                <a href="./" className="site-brand">
                    <img src="./favicon.svg" alt="" width={26} height={26} />
                    <span>lana-ui</span>
                    <span className="site-brand__version">{version}</span>
                </a>
                <nav className="site-header__pages" aria-label="Main">
                    <a href={guideHref("installation")} aria-current={route.kind === "guide" ? "true" : undefined}>Guides</a>
                    <a href={COMPONENTS_HREF} aria-current={route.kind === "components" || route.kind === "component" ? "true" : undefined}>Components</a>
                </nav>
                <button type="button" className="site-search-button" onClick={() => setSearching(true)}>
                    <Search aria-hidden="true" size={16} />
                    <span>Search<span className="site-search-button__more"> a component or a need</span></span>
                    <kbd>Ctrl K</kbd>
                </button>
                <div className="site-header__links">
                    <a href={REPOSITORY} className="site-icon-button" aria-label="GitHub repository"><FaGithub aria-hidden="true" size={20} /></a>
                    <a href="https://www.npmjs.com/package/lana-ui" className="site-icon-button" aria-label="npm package"><FaNpm aria-hidden="true" size={24} /></a>
                    <ThemeSwitcherLib />
                </div>
            </header>

            {route.kind === "home" ? (
                <main id="content" tabIndex={-1}>{content}</main>
            ) : (
                <div className="site-body">
                    <aside className="site-sidebar"><SiteNav current={address} /></aside>
                    <main id="content" tabIndex={-1} className="site-main">
                        <Suspense>{content}</Suspense>
                    </main>
                    <TableOfContents page={address} />
                </div>
            )}

            <footer className="site-footer">
                <p>lana-ui {version}, MIT license</p>
                <ul>
                    <li><a href={REPOSITORY}>GitHub</a></li>
                    <li><a href="https://www.npmjs.com/package/lana-ui">npm</a></li>
                    <li><a href={`${REPOSITORY}/blob/main/CHANGELOG.md`}>Changelog</a></li>
                    <li><a href={`${REPOSITORY}/issues`}>Report a problem</a></li>
                </ul>
            </footer>

            <dialog
                ref={menu}
                className="site-drawer"
                aria-label="Menu"
                // The dialog itself is only clicked on its backdrop: its content covers the rest.
                onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
            >
                <div className="site-drawer__panel">
                    <button type="button" className="site-icon-button" aria-label="Close the menu" onClick={() => menu.current?.close()}>
                        <X aria-hidden="true" size={20} />
                    </button>
                    <SiteNav current={address} />
                </div>
            </dialog>
            {searching && <SearchDialog onClose={() => setSearching(false)} />}
        </>
    );
}
