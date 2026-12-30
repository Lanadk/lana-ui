import React from "react";
import { CodeSample, InlineCode } from "@/_demo/demo-page";
import { componentHref } from "../router";

export type Guide = { id: string; title: string; summary: string; content: React.ReactNode };

const TOKENS = [
    ["--lana-background", "Page background"],
    ["--lana-bg-card", "Cards and panels"],
    ["--lana-foreground", "Text"],
    ["--lana-subtitle-accent", "Secondary text"],
    ["--lana-accent", "Links, active items, focus"],
    ["--lana-accent-warm", "Second accent"],
    ["--lana-highlight", "Highlighted passages"],
    ["--lana-border-main", "Borders and separators"],
    ["--lana-btn-primary-bg", "Main button"],
    ["--lana-ui-success", "Success"],
    ["--lana-ui-warning", "Warning"],
    ["--lana-ui-danger", "Error"],
] as const;

const Text = ({ children }: { children: string }) => <p><InlineCode>{children}</InlineCode></p>;

export const GUIDES: Guide[] = [
    {
        id: "installation",
        title: "Installation",
        summary: "One command, or two lines of CSS by hand.",
        content: (
            <>
                <h2 id="command" data-toc="">With the command</h2>
                <Text>Run it at the root of a project that already uses React 19 and Tailwind CSS v4.</Text>
                <CodeSample language="bash" code="npx lana-ui init" />
                <Text>It installs the package, asks whether you want the charts, and adds the styles to your Tailwind stylesheet. Options: `--css` followed by a file, `--charts`, `--no-charts` and `--yes`.</Text>

                <h2 id="by-hand" data-toc="">By hand</h2>
                <CodeSample language="bash" code="npm install lana-ui" />
                <Text>Then, in the stylesheet that imports Tailwind:</Text>
                <CodeSample language="css" code={`@import "tailwindcss";\n@import "lana-ui/styles.css";\n@source "../node_modules/lana-ui/dist";`} />
                <Text>`@source` tells Tailwind to generate the classes used by the components. Its path is relative to the stylesheet. Components that show up without any spacing are the sign that it is missing or wrong.</Text>

                <h2 id="first-component" data-toc="">First component</h2>
                <CodeSample code={`import { ButtonLib } from "lana-ui";\n\n<ButtonLib text="Save" onClick={save} />`} />
                <Text>Every component ends in `Lib`, so that it never clashes with yours. All of them accept `className`: your Tailwind classes win over the built-in ones.</Text>

                <h2 id="nextjs" data-toc="">With Next.js</h2>
                <Text>Modules are marked `"use client"`: you can import them from a Server Component. A prop that is a function, such as `onClick`, still requires your own component to be a Client Component.</Text>
                <Text>To send the avatars through `next/image`, give the component to the provider once:</Text>
                <CodeSample code={`"use client";\n\nimport Image from "next/image";\nimport { LanaUIProvider, type AvatarImageProps } from "lana-ui";\n\nconst AvatarImage = (props: AvatarImageProps) => <Image {...props} />;\n\nexport function Providers({ children }: { children: React.ReactNode }) {\n    return <LanaUIProvider imageComponent={AvatarImage}>{children}</LanaUIProvider>;\n}`} />

                <h2 id="charts" data-toc="">Charts</h2>
                <p>
                    The charts are drawn by MUI X, and have their own entry point: an application without charts does not download them.
                    See the <a href={componentHref("organisms/chart")}>Charts</a> page.
                </p>
                <CodeSample language="bash" code="npm install @mui/x-charts @mui/material @emotion/react @emotion/styled" />
                <CodeSample code={`import { LazyBarChartLib } from "lana-ui/charts";`} />
            </>
        ),
    },
    {
        id: "theming",
        title: "Theming",
        summary: "Your colors, a dark theme, and more if needed.",
        content: (
            <>
                <h2 id="your-colors" data-toc="">Your colors</h2>
                <Text>Components only read `--lana-*` variables. Redefine the ones you want after the import, the others keep their value.</Text>
                <CodeSample language="css" code={`:root {\n    --lana-accent: #0f766e;\n    --lana-background: #ffffff;\n    --lana-foreground: #111827;\n}\n.dark {\n    --lana-accent: #2dd4bf;\n}`} />

                <h2 id="main-variables" data-toc="">Main variables</h2>
                <Text>The colors below are those of the current theme: change it at the top of the page to compare.</Text>
                <ul className="site-tokens">
                    {TOKENS.map(([name, role]) => (
                        <li key={name}>
                            <span aria-hidden="true" style={{ background: `var(${name})` }} />
                            <code>{name}</code>
                            <small>{role}</small>
                        </li>
                    ))}
                </ul>
                <p>
                    Charts take their colors from <code className="site-code">--lana-chart-1</code> to <code className="site-code">--lana-chart-8</code>. The full list is
                    in <a href="https://github.com/Lanadk/lana-ui/blob/main/src/_core/styles/lana-ui.css">the stylesheet of the library</a>.
                </p>

                <h2 id="dark-theme" data-toc="">Dark theme</h2>
                <Text>It applies under a `dark` class, on the `html` element for instance. With `next-themes`, the library offers a ready-made switcher.</Text>
                <CodeSample code={`import { ThemeProvider } from "next-themes";\nimport { ThemeSwitcherLib } from "lana-ui";\n\n<ThemeProvider attribute="class" themes={["light", "dark", "accessible"]} defaultTheme="light" enableSystem={false}>\n    <ThemeSwitcherLib />\n</ThemeProvider>`} />

                <h2 id="accessible-theme" data-toc="">Accessible theme</h2>
                <Text>The switcher also offers “Accessible”: black on white with darker borders, under an `accessible` class. As with the other themes, your variables win over the ones of the library.</Text>
                <CodeSample language="css" code={`.accessible {\n    --lana-accent: #00309c;\n}`} />
                <Text>To offer other themes, give the same list to the provider and to the switcher:</Text>
                <CodeSample code={`<ThemeProvider attribute="class" themes={["light", "dark"]} defaultTheme="light" enableSystem={false}>\n    <ThemeSwitcherLib themes={["light", "dark"]} />\n</ThemeProvider>`} />
            </>
        ),
    },
    {
        id: "labels",
        title: "Labels and language",
        summary: "English by default, French included, any other possible.",
        content: (
            <>
                <h2 id="language" data-toc="">Change the language</h2>
                <Text>The words written by the components (“Retry”, “No results”…) are in English, numbers and dates in `en-US`. The provider changes both. French is included:</Text>
                <CodeSample code={`import { LanaUIProvider, LANA_LABELS_FR } from "lana-ui";\n\n<LanaUIProvider base={LANA_LABELS_FR} locale="fr-FR">\n    <App />\n</LanaUIProvider>`} />

                <h2 id="some-labels" data-toc="">Change a few words</h2>
                <Text>`labels` replaces only what you give, on top of the chosen language.</Text>
                <CodeSample code={`<LanaUIProvider labels={{ common: { noData: "Nothing yet" }, errorState: { retry: "Try again" } }}>\n    <App />\n</LanaUIProvider>`} />
                <Text>For a single component, use its own prop: `retryLabel`, `emptyLabel`… It always wins over the provider.</Text>

                <h2 id="another-language" data-toc="">Add another language</h2>
                <Text>Write an object of type `LanaLabels` and give it as `base`. TypeScript tells you which words are missing.</Text>
                <CodeSample code={`import type { LanaLabels } from "lana-ui";\n\nexport const LABELS_ES: LanaLabels = {\n    // …\n};`} />
            </>
        ),
    },
];

export function GuidePage({ guide }: { guide: Guide }) {
    return (
        <article className="site-page site-guide">
            <header className="site-page__header">
                <p className="site-page__category">Getting started</p>
                <h1>{guide.title}</h1>
                <p className="site-lead">{guide.summary}</p>
            </header>
            {guide.content}
        </article>
    );
}
