import { useEffect, useRef } from "react";
import { CATALOG } from "./catalog";
import { GUIDES } from "./guides";
import { COMPONENTS_HREF, componentHref, guideHref } from "../router";

export function SiteNav({ current }: { current: string }) {
    const nav = useRef<HTMLElement>(null);

    // Opened by its address, the current page may be far down the list.
    useEffect(() => {
        const link = nav.current?.querySelector<HTMLElement>("[aria-current]");
        const scroller = nav.current?.parentElement;
        if (!link || !scroller) return;
        const { top, bottom } = link.getBoundingClientRect();
        const area = scroller.getBoundingClientRect();
        if (top < area.top || bottom > area.bottom) scroller.scrollTop += top - area.top - area.height / 3;
    }, [current]);

    const link = (id: string, href: string, label: string) => (
        <li key={id}><a href={href} aria-current={id === current ? "page" : undefined}>{label}</a></li>
    );
    return (
        <nav ref={nav} className="site-nav" aria-label="Pages">
            <h2>Getting started</h2>
            <ul>
                {GUIDES.map((guide) => link(guide.id, guideHref(guide.id), guide.title))}
                {link("components", COMPONENTS_HREF, "All components")}
            </ul>
            {CATALOG.map((category) => (
                <div key={category.id}>
                    <h2>{category.label}</h2>
                    <ul>{category.entries.map((entry) => link(entry.path, componentHref(entry.path), entry.name))}</ul>
                </div>
            ))}
        </nav>
    );
}
