# Contributing

A question or an idea? [Open an issue](https://github.com/Lanadk/lana-ui/issues) before a large change, so that we agree on it first.

## Run the project

Node 20 or later.

```bash
npm install
npm run site             # local catalogue (site/), http://localhost:5173
npm test                 # jest
npm run lint
npm run typecheck
npm run check:levels     # no component imports a higher level
npm run check:readme     # the examples of README.md compile
npm run build            # dist/ (ESM + .d.ts) and a check that lana-ui does not import MUI
```

## Add a component

Components are sorted by level, one folder each in `src/`:

| Level | Folder | What goes there | Examples |
|---|---|---|---|
| Atom | `atoms/` | a single element | `ButtonLib`, `CheckboxLib`, `SpinnerLib` |
| Molecule | `molecules/` | a small assembly with one purpose, even if it holds some state | `InputLib`, `AccordionLib`, `TooltipLib` |
| Organism | `organisms/` | a self-contained block with its own data or several areas | `FilterBarLib`, charts, `PageHeaderLib` |
| Template | `template/` | the layout of a page, without content | `BaseLayoutLib`, `AnchorLayoutLib` |

A component only imports from its own level or a lower one, `_core/` being the lowest. When in doubt between two levels, choose the lower one.

Names: every visual component ends in `Lib`. Its file has the same name in kebab-case (`AnchorSpacerLib` in `anchor-spacer-lib.tsx`), with `.css` for its styles, `.test` and `.constants` for its tests and demos, and its folder drops the suffix (`avatar/` for `AvatarLib`); components of one family share a folder. Providers, hooks and functions have no suffix (`LanaUIProvider`, `useBreakpoint`, `gridColsClass`). A renamed component keeps its old name as a `@deprecated` alias until the next major version.

The public API is written by hand in `src/index.ts` and, for charts, `src/charts.ts`: what is not listed there stays internal. List a new component with the types of its props, but not its helpers; a component that only serves another one goes in an `_internal/` folder. A test fails when a component is forgotten. Removing or renaming a listed name needs a major version.

Each component has its `demo.tsx`, opened by the catalogue (`?page=<folder>`). To document a new component:

1. write its examples in `<name>-lib.constants.tsx`: a title, a `description` that says what the example shows, the code and the component;
2. add its page to `site/catalogue/catalog.ts`: a summary, when to use it, what to use instead;
3. add a preview to `site/catalogue/component-previews.tsx`.

Then add its styles, if Tailwind classes are not enough, in `<name>-lib.css`, and import that file in `src/styles.css`. Texts, corners and layers use the `--text-*`, `--radius-*` and `--lana-z-*` variables.

Tests check that nothing is missing, that each demo passes axe, and that no React error reaches the console. The table of props is read from the types: a comment above each prop is enough.

## Open a pull request

One subject per pull request, titled `<type>(<scope>): <result>`, for example `fix(table): the header stays visible`. Add `!` before the colon when an application has to change something. Describe the change under `Unreleased` in [CHANGELOG.md](CHANGELOG.md), from the point of view of the application.

The code, its comments and the documentation are in English.

## Publish (maintainers)

In `CHANGELOG.md`, give `Unreleased` its version and date, update `version` in `package.json`, then push a `v<version>` tag: the `release.yml` workflow tests, builds and publishes to npm. The same workflow checks pull requests and, on `main`, deploys the catalogue.

No token is stored: npm trusts the workflow itself ([trusted publishing](https://docs.npmjs.com/trusted-publishers)). On npmjs.com, the settings of the package name `Lanadk`, `lana-ui` and `release.yml`, and allow `npm publish`. Renaming the workflow or the repository means creating this connection again; npm drops a new one that has not published within two days.
