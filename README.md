# lana-ui

[![npm](https://img.shields.io/npm/v/lana-ui)](https://www.npmjs.com/package/lana-ui)
[![CI](https://github.com/Lanadk/lana-ui/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/Lanadk/lana-ui/actions/workflows/release.yml)
[![License: MIT](https://img.shields.io/npm/l/lana-ui)](https://github.com/Lanadk/lana-ui/blob/main/LICENSE)

React 19 component library for Tailwind CSS v4: atoms, molecules, organisms and page templates, light, dark and high-contrast themes through CSS variables, translatable labels, optional MUI X charts.

**[See every component, with its examples and props](https://lanadk.github.io/lana-ui/)**

[![Home page of the catalogue](https://raw.githubusercontent.com/Lanadk/lana-ui/main/.github/preview.png)](https://lanadk.github.io/lana-ui/)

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

## Contributing

Bug reports and pull requests are welcome: [CONTRIBUTING.md](https://github.com/Lanadk/lana-ui/blob/main/CONTRIBUTING.md) explains how to run the project and add a component. To report a vulnerability, see [SECURITY.md](https://github.com/Lanadk/lana-ui/blob/main/SECURITY.md).

## License

MIT
