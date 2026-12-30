import React, { Suspense, lazy } from "react";
import { ArrowRight } from "lucide-react";
import { SpinnerLib } from "@/atoms/spinner/spinner-lib";
import { BentoGridLib, BentoTileLib } from "@/molecules/bento/bento-lib";
import { DeviceFrameLib } from "@/molecules/device-frame/device-frame-lib";
import { TableLib } from "@/organisms/table/table-lib";
import { CodeSample, CopyButton } from "@/_demo/demo-page";
import { CATALOG, ENTRIES } from "../catalogue/catalog";
import { COMPONENTS_HREF, componentHref, guideHref } from "../router";

const Showcase = lazy(() => import("./showcase"));

const INSTALL = "npx lana-ui init";

const FIRST_PAGE = `import { ButtonLib, PageHeaderLib } from "lana-ui";

export function Page() {
    return (
        <>
            <PageHeaderLib title="Dashboard" />
            <ButtonLib text="New order" />
        </>
    );
}`;

const YOUR_COLORS = `:root {
    --lana-accent: #0f6e67;
}`;

const PHONE_ROWS = [
    { id: "128", customer: "Alice Martin", total: "$42.00" },
    { id: "129", customer: "Bruno Petit", total: "$18.50" },
    { id: "130", customer: "Chloe Roux", total: "$96.00" },
];

const Tile = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="landing-tile">
        <h3>{title}</h3>
        {children}
    </div>
);

export function LandingPage() {
    return (
        <div className="landing">
            <section className="landing-hero">
                <h1>From the button to the whole&nbsp;page</h1>
                <p>
                    lana-ui is an open source React library for Tailwind CSS v4: {ENTRIES.length} components, from form fields
                    to tables, charts and page layouts. Accessible, themable, ready for phones.
                </p>
                <div className="landing-actions">
                    <a href={guideHref("installation")} className="landing-button">Get started</a>
                    <a href={COMPONENTS_HREF} className="landing-button landing-button--quiet">Browse the components</a>
                </div>
                <div className="site-import">
                    <code>{INSTALL}</code>
                    <CopyButton text={INSTALL} />
                </div>
            </section>

            <section aria-label="Components in use" className="landing-stage">
                <Suspense fallback={<div className="landing-loading"><SpinnerLib /></div>}><Showcase /></Suspense>
            </section>

            <section aria-labelledby="why">
                <h2 id="why">What you no longer have to write</h2>
                <BentoGridLib columns={3} rowMinHeight={230} className="landing-bento">
                    <BentoTileLib variant="solid" rowSpan={2}>
                        <Tile title="The phone version">
                            <p>Tables become cards, filters move into a panel, tables of contents into a bar.</p>
                            <DeviceFrameLib className="landing-phone" style={{ "--device-width": "196px" } as React.CSSProperties}>
                                {/* The table changes with the width of the window: its card look is drawn here. */}
                                <div className="landing-phone__screen">
                                    <strong>Orders</strong>
                                    {PHONE_ROWS.map((row) => (
                                        <dl key={row.id}>
                                            <div><dt>Order</dt><dd>#{row.id}</dd></div>
                                            <div><dt>Customer</dt><dd>{row.customer}</dd></div>
                                            <div><dt>Total</dt><dd>{row.total}</dd></div>
                                        </dl>
                                    ))}
                                </div>
                            </DeviceFrameLib>
                        </Tile>
                    </BentoTileLib>
                    <BentoTileLib variant="solid">
                        <Tile title="The keyboard and the screen reader">
                            <p>Tabs, accordions and tooltips follow the ARIA patterns. Try it on this page.</p>
                            <p className="landing-keys"><kbd>Tab</kbd><kbd>←</kbd><kbd>→</kbd><kbd>Home</kbd><kbd>Esc</kbd></p>
                        </Tile>
                    </BentoTileLib>
                    <BentoTileLib variant="solid">
                        <Tile title="The theme">
                            <p>Light and dark are included. Your brand is a few CSS variables.</p>
                            <CodeSample language="css" code={YOUR_COLORS} />
                        </Tile>
                    </BentoTileLib>
                    <BentoTileLib variant="solid">
                        <Tile title="The states nobody draws">
                            <p>Loading, empty, failed, coming soon: each has its component, with the way out.</p>
                            <TableLib rows={[]} columns={[{ id: "order", header: "Order", cell: () => null }, { id: "total", header: "Total", cell: () => null }]} getRowKeyAction={() => ""} />
                        </Tile>
                    </BentoTileLib>
                    <BentoTileLib variant="solid">
                        <Tile title="The translation">
                            <p>English by default, French included. Dates and numbers follow. Any other language fits in one typed object.</p>
                            <a href={guideHref("labels")}>Labels and language <ArrowRight aria-hidden="true" size={15} /></a>
                        </Tile>
                    </BentoTileLib>
                </BentoGridLib>
            </section>

            <section aria-labelledby="needs">
                <h2 id="needs">Find a component by what you need</h2>
                <div className="landing-needs">
                    {CATALOG.map((category) => (
                        <div key={category.id}>
                            <h3><a href={`${COMPONENTS_HREF}#${category.id}`}>{category.label}</a></h3>
                            <p>{category.intro}</p>
                            <ul>
                                {category.entries.map((entry) => <li key={entry.path}><a href={componentHref(entry.path)}>{entry.name}</a></li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            <section aria-labelledby="start" className="landing-start">
                <div>
                    <h2 id="start">Your first page</h2>
                    <p>The command installs the package and adds the styles to your Tailwind stylesheet. Then import what you need: everything is typed.</p>
                    <p>Requires React 19 and Tailwind CSS v4. Works with the Next.js App Router. Charts are optional, in their own entry point.</p>
                    <div className="landing-actions"><a href={guideHref("installation")} className="landing-button">Read the installation guide</a></div>
                </div>
                <div>
                    <CodeSample language="bash" code={INSTALL} />
                    <CodeSample code={FIRST_PAGE} />
                </div>
            </section>
        </div>
    );
}
