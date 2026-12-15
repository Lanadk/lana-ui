# lana-ui

Bibliothèque de composants React 19 pour Tailwind CSS v4 : atomes, molécules et gabarits de page, thème clair/sombre par variables CSS, libellés traduisibles, graphiques MUI X optionnels.

Catalogue des composants : https://lanadk.github.io/lana-ui/

## Installation

```bash
npx lana-ui init
```

La commande :

- installe `lana-ui` s'il manque ;
- demande s'il faut ajouter les graphiques (`@mui/x-charts`, `@mui/material`, `@emotion/react`, `@emotion/styled`) ;
- ajoute à la feuille CSS Tailwind du projet (celle qui contient `@import "tailwindcss"`) :

```css
@import "tailwindcss";
@import "lana-ui/styles.css";
@source "../node_modules/lana-ui/dist";
```

`@source` permet à Tailwind de générer les classes utilisées par les composants. Options : `--css <fichier>`, `--charts`, `--no-charts`, `--yes`.

Installation manuelle : `npm i lana-ui`, puis les deux lignes CSS ci-dessus.

Prérequis : React 19, Tailwind CSS v4.

## Utilisation

```tsx
import { ButtonLib, PageHeaderLib } from "lana-ui";

export function Page() {
    return (
        <>
            <PageHeaderLib title="Tableau de bord" />
            <ButtonLib>Valider</ButtonLib>
        </>
    );
}
```

Les modules sont marqués `"use client"` : ils s'importent aussi depuis un Server Component (Next.js App Router).

### Graphiques

Les graphiques ont leur propre entrée, pour que `lana-ui` seul n'embarque pas MUI :

```tsx
import { BarChartLib, LazyBarChartLib } from "lana-ui/charts";
```

Les variantes `Lazy*` ne téléchargent le code des graphiques qu'à leur premier affichage.

## Thème

Les couleurs passent par des variables `--lana-*`, définies pour `:root` (clair) et `.dark` (sombre). Pour appliquer votre charte, redéfinissez-les après l'import :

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

Le thème sombre s'active avec la classe `dark` sur un ancêtre (par exemple `<html class="dark">`, ou `next-themes` avec `attribute="class"`).

Chaque composant accepte `className`, fusionné avec ses classes (les vôtres l'emportent).

## Libellés et locale

Les textes des composants sont en français par défaut, les nombres et dates formatés en `fr-FR`. Pour changer de langue ou remplacer quelques libellés :

```tsx
import { LanaUIProvider, LANA_LABELS_EN } from "lana-ui";

<LanaUIProvider base={LANA_LABELS_EN} locale="en-US" labels={{ common: { noData: "Nothing yet" } }}>
    <App />
</LanaUIProvider>
```

Le provider est facultatif. Les props de texte d'un composant restent prioritaires sur les libellés.

## Images (Next.js)

`AvatarLib` affiche une balise `<img>`. Pour passer par `next/image`, fournissez un composant :

```tsx
import Image from "next/image";
import { AvatarLib, type AvatarImageProps } from "lana-ui";

const NextAvatarImage = (props: AvatarImageProps) => <Image {...props} unoptimized={props.src.endsWith(".svg")} />;

<AvatarLib src="/photo.jpg" alt="" imageComponent={NextAvatarImage} />;
```

## Développement

```bash
npm install
npm run site             # catalogue local (site/), http://localhost:5173
npm test                 # jest
npm run typecheck
npm run build            # dist/ (ESM + .d.ts) et contrôle que lana-ui n'importe pas MUI
```

Les points d'entrée `src/index.ts` et `src/charts.ts` sont générés (`npm run barrels`) : tout module de `src/` hors démos, tests et constantes est exporté ; ceux de `molecules/chart/` vont dans `lana-ui/charts`.

Chaque composant a sa démo `demo.tsx`, ouverte par le catalogue (`?page=<dossier>`). Un nouveau composant s'ajoute aussi à la grille (`site/catalogue/catalog-page.tsx`) et à ses aperçus (`component-previews.tsx`).

## Publication

Mettre à jour `version` dans `package.json`, puis pousser un tag `v<version>` : le workflow `release.yml` teste, construit et publie sur npm (secret `NPM_TOKEN`).

## Licence

MIT
