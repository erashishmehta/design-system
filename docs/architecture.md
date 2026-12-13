# Architecture and contributor guide

## Component layers

Components follow a one-way atomic-design dependency graph:

```text
atoms → molecules → organisms
```

An atom is independently reusable and cannot import a molecule or organism.
A molecule can compose atoms but cannot import an organism. An organism can
compose molecules and atoms. Shared theme/provider infrastructure is separate
from these layers and must not import components. ESLint checks these rules
with `eslint-plugin-boundaries`.

Add a component in the matching `src/<layer>/<ComponentName>/` directory.
Export public components through `src/index.ts`; keep implementation details
private unless consumers need them.
Use the `@/*` import alias for source modules (for example,
`@/theme/theme`) instead of long relative paths. The alias is configured for
TypeScript, Vite, Jest, and Storybook.

Use arrow functions for components and functions. Put styled-components
definitions in a colocated `<Component>.styled.ts` file, and put helper
functions in a colocated `utils.ts` file when needed. Molecules should compose
design-system atoms rather than importing equivalent MUI components directly.

## Theme

`src/theme/theme.ts` defines `styledTheme`, the source of truth for shared
design tokens. `muiTheme` is created from those tokens with MUI's `createTheme`.
`DesignSystemProvider` installs both themes so styled-components and MUI
components receive consistent values.

MUI's default styling engine is Emotion. Applications using this package must
alias `@mui/styled-engine` to `@mui/styled-engine-sc` in their bundler. The
repository's Vite and Storybook configs demonstrate this setup; a consuming
application must configure it for its own build as well.

## Build and verification

Vite library mode builds ESM and CommonJS bundles, while TypeScript emits
declarations. React, MUI, and styled-components remain peer dependencies so
applications share a single copy of each runtime.

Use Storybook as the component catalog and visual development environment.
Use Jest with Testing Library for behavior and accessibility-oriented tests.
Before publishing, run:

```sh
npm test
npm run lint
npm run typecheck
npm run build
```

## Versioning and releases

Use Conventional Commit messages for package changes: `fix:` creates a patch
release, `feat:` creates a minor release, and `!` or a `BREAKING CHANGE:`
footer creates a major release. After releasable commits reach `main` and CI
passes, Release Please creates or updates a release PR. Merge that PR to update
`package.json`, `package-lock.json`, and `CHANGELOG.md`, then create the
`v<version>` tag and GitHub Release. This workflow does not publish to npm.

Configure the `RELEASE_TOKEN` repository secret with Contents, Issues, and Pull
requests read/write access so release PRs trigger normal CI checks.

## Useful next steps

- Add visual regression testing when the component catalog and CI are stable.
- Add accessibility checks (for example, Storybook's accessibility addon) and
  test keyboard interaction for interactive components.
- Add design tokens for spacing, breakpoints, and component states as product
  requirements emerge; avoid adding unused token categories preemptively.
