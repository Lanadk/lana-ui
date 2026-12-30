# lana-ui

React 19 component library for Tailwind CSS v4: atoms, molecules, organisms and page templates, light/dark theme through CSS variables, translatable labels, optional MUI X charts.

Component catalogue: https://lanadk.github.io/lana-ui/

## Installation

```bash
npx lana-ui init
```

The command:

- installs `lana-ui` if it is missing;
- asks whether to add the charts (`@mui/x-charts`, `@mui/material`, `@emotion/react`, `@emotion/styled`);
- adds to the project's Tailwind stylesheet (the one containing `@import "tailwindcss"`):

```css
@import "tailwindcss";
@import "lana-ui/styles.css";
@source "../node_modules/lana-ui/dist";
```

`@source` lets Tailwind generate the classes used by the components. Options: `--css <file>`, `--charts`, `--no-charts`, `--yes`.

Manual installation: `npm i lana-ui`, then the two CSS lines above.

Requirements: React 19, Tailwind CSS v4.

## Usage

```tsx
import { ButtonLib, PageHeaderLib } from "lana-ui";

export function Page() {
    return (
        <>
            <PageHeaderLib title="Dashboard" />
            <ButtonLib text="Submit" />
        </>
    );
}
```

### Charts

Charts have their own entry point, so that `lana-ui` alone does not bundle MUI:

```tsx
import { BarChartLib, LazyBarChartLib } from "lana-ui/charts";
```

The `Lazy*` variants only download the chart code when they are first shown.

## Theme

Colors go through `--lana-*` variables, defined for `:root` (light) and `.dark` (dark). To apply your own palette, redefine them after the import:

```css
:root {
    --lana-accent: #0f766e;
    --lana-background: #ffffff;
    --lana-foreground: #111827;
}
.dark {
    --lana-accent: #2dd4bf;
}
```

The dark theme is enabled by the `dark` class on an ancestor (for example `<html class="dark">`, or `next-themes` with `attribute="class"`).

`ThemeSwitcherLib` lets the reader choose between light, dark and a high-contrast theme (`accessible` class). It needs the provider of `next-themes`, once at the top of the app (on `<html>`, add `suppressHydrationWarning`: the class is set before React starts):

```tsx
import { ThemeProvider } from "next-themes";
import { ThemeSwitcherLib } from "lana-ui";

<ThemeProvider attribute="class" themes={["light", "dark", "accessible"]} defaultTheme="light" enableSystem={false}>
    <ThemeSwitcherLib />
</ThemeProvider>
```

Every component accepts `className`, merged with its own classes (yours win).

## Server Components

With Next.js, components are used as is in a Server Component: those that need the browser carry `"use client"`. The others (`BadgeLib`, `KpiCardLib`, `AnchorSectionBlockLib`…) are rendered on the server and send no JavaScript.

The helpers can be called on the server too: `cn`, `getInitials`, `splitMatches`, `applyFilterBarQueryClient`, `tabPanelProps`, `gridColsClass`, and the default heights of the charts. The labels (`LANA_LABELS_FR`) can be given to `LanaUIProvider` from the server, but not read there.

## Labels and locale

Component texts are in English by default, numbers and dates formatted in `en-US`. To switch language or override a few labels:

```tsx
import { LanaUIProvider, LANA_LABELS_FR } from "lana-ui";

<LanaUIProvider base={LANA_LABELS_FR} locale="fr-FR" labels={{ common: { noData: "Rien pour l'instant" } }}>
    <App />
</LanaUIProvider>
```

The provider is optional. A component's text props take precedence over the labels.

## Images (Next.js)

Avatars render an `<img>` tag. To go through `next/image` everywhere (org chart, people, conversations…), give a component to the provider:

```tsx
import Image from "next/image";
import { LanaUIProvider, type AvatarImageProps } from "lana-ui";

const NextAvatarImage = (props: AvatarImageProps) => <Image {...props} unoptimized={props.src.endsWith(".svg")} />;

<LanaUIProvider imageComponent={NextAvatarImage}>
    <App />
</LanaUIProvider>;
```

A single `AvatarLib` can also take its own `imageComponent`.

## Development

```bash
npm install
npm run site             # local catalogue (site/), http://localhost:5173
npm test                 # jest
npm run typecheck
npm run check:levels     # no component imports a higher level
npm run check:readme     # the examples of this file compile
npm run build            # dist/ (ESM + .d.ts) and a check that lana-ui does not import MUI
```

Components are sorted by level, one folder each in `src/`:

| Level | Folder | What goes there | Examples |
|---|---|---|---|
| Atom | `atoms/` | a single element | `ButtonLib`, `CheckboxLib`, `SpinnerLib` |
| Molecule | `molecules/` | a small assembly with one purpose, even if it holds some state | `InputLib`, `AccordionLib`, `TooltipLib` |
| Organism | `organisms/` | a self-contained block with its own data or several areas | `FilterBarLib`, charts, `PageHeaderLib` |
| Template | `template/` | the layout of a page, without content | `BaseLayoutLib`, `AnchorLayoutLib` |

A component only imports from its own level or a lower one, `_core/` being the lowest. When in doubt between two levels, choose the lower one.

Names: every visual component ends in `Lib`. Its file has the same name in kebab-case (`AnchorSpacerLib` in `anchor-spacer-lib.tsx`), with `.test` and `.constants` for its tests and demos, and its folder drops the suffix (`avatar/` for `AvatarLib`); components of one family share a folder. Providers, hooks and functions have no suffix (`LanaUIProvider`, `useBreakpoint`, `gridColsClass`). A renamed component keeps its old name as a `@deprecated` alias until the next major version.

The public API is written by hand in `src/index.ts` and, for charts, `src/charts.ts`: what is not listed there stays internal. List a new component with the types of its props, but not its helpers; a component that only serves another one goes in an `_internal/` folder. A test fails when a component is forgotten. Removing or renaming a listed name needs a major version.

Each component has its `demo.tsx`, opened by the catalogue (`?page=<folder>`). To document a new component:

1. write its examples in `<name>-lib.constants.tsx`: a title, a `description` that says what the example shows, the code and the component;
2. add its page to `site/catalogue/catalog.ts`: a summary, when to use it, what to use instead;
3. add a preview to `site/catalogue/component-previews.tsx`.

A test checks that nothing is missing. The table of props is read from the types: a comment above each prop is enough.

## Publishing

Describe each change under `Unreleased` in [CHANGELOG.md](https://github.com/Lanadk/lana-ui/blob/main/CHANGELOG.md), in the pull request that makes it. To publish, give that section its version and date, update `version` in `package.json`, then push a `v<version>` tag: the `release.yml` workflow tests, builds and publishes to npm (`NPM_TOKEN` secret).

## License

MIT
