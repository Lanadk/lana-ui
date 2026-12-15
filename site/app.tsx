import React, { Suspense, lazy } from "react";
import { ThemeSwitcherLib } from "@/molecules/theme-switcher/theme-switcher-lib";
import { SpinnerLib } from "@/molecules/spinner/spinner-lib";
import { PageStateLib } from "@/molecules/page-state/page-state-lib";
import { CATALOG_TYPES, CatalogPage, type CatalogType } from "./catalogue/catalog-page";

// Une page de démo par composant : src/<chemin>/demo.tsx, ouverte avec ?page=<chemin>.
const demoModules = import.meta.glob<{ default: React.ComponentType }>("../src/**/demo.tsx");
const demos = new Map(
    Object.entries(demoModules).map(([file, load]) => [
        file.replace("../src/", "").replace("/demo.tsx", ""),
        lazy(load),
    ]),
);

const TYPE_BY_FOLDER: Record<string, CatalogType> = { atoms: "Atoms", molecules: "Molecules", template: "Templates" };

function readRoute() {
    const params = new URLSearchParams(window.location.search);
    const page = params.get("page");
    const typeParam = params.get("type");
    const type: CatalogType = CATALOG_TYPES.find((t) => t === typeParam)
        ?? (page ? TYPE_BY_FOLDER[page.split("/")[0] ?? ""] : undefined)
        ?? "Atoms";
    return { page, type };
}

function NavLinks({ active }: { active: CatalogType }) {
    return (
        <nav className="flex gap-8">
            {CATALOG_TYPES.map((type) => (
                <a key={type} href={`?type=${type}`} className={`nav-link ${type === active ? "nav-link-active" : ""}`}>
                    {type}
                </a>
            ))}
        </nav>
    );
}

export function App() {
    const { page, type } = readRoute();
    const Demo = page ? demos.get(page) : undefined;

    return (
        <div className="min-h-screen">
            {/* z-60 : au-dessus des cartes du catalogue et de leur aperçu au survol (z-50). */}
            <header className="border-b border-main bg-main sticky top-0 z-60">
                <div className="max-w-7xl mx-auto px-8 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                        <a href="./">
                            <h1>LANA UI</h1>
                        </a>
                        <NavLinks active={type} />
                        <ThemeSwitcherLib />
                    </div>
                </div>
            </header>
            <main className="max-w-7xl mx-auto px-8 py-8">
                {page === null ? (
                    <CatalogPage type={type} />
                ) : Demo ? (
                    <Suspense fallback={<SpinnerLib />}>
                        <Demo />
                    </Suspense>
                ) : (
                    <PageStateLib title="Composant introuvable" description={`Aucune démo pour « ${page} ».`} />
                )}
            </main>
        </div>
    );
}
