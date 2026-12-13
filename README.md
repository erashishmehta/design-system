# @erashishmehta/design-system

A React + TypeScript component library built with MUI and styled-components.

## Install

Install this package alongside its peer dependencies: `react`, `react-dom`,
`@mui/material`, `@mui/styled-engine-sc`, and `styled-components`.

MUI normally resolves its styling engine to Emotion. To use styled-components
instead, configure your bundler to alias `@mui/styled-engine` to
`@mui/styled-engine-sc` (the included Vite and Storybook configurations show
the alias). Keep the MUI and `@mui/styled-engine-sc` major versions aligned.

## Use

```tsx
import { Button, DesignSystemProvider, SearchField } from '@erashishmehta/design-system';

export function App() {
  return (
    <DesignSystemProvider>
      <Button variant="contained">Save</Button>
      <SearchField onSearch={(query) => console.log(query)} />
    </DesignSystemProvider>
  );
}
```

`styledTheme` in `src/theme/theme.ts` is the design-token source of truth.
`muiTheme` is created from those tokens; `DesignSystemProvider` supplies each
theme to its corresponding styling provider.

## Import aliases

Source files use the `@/*` alias for imports from `src`. For example,
`import { Button } from '@/atoms/Button/Button'`.

The alias is configured in TypeScript, Vite, Jest, and Storybook.

## Development

- `npm run storybook` starts the component workbench.
- `npm test` runs Jest and Testing Library.
- `npm run lint` checks code and component-layer dependencies.
- `npm run build` emits ESM, CommonJS, and TypeScript declarations in `dist/`.
- `npm run typecheck` checks the source without emitting files.

Vite library mode is the build choice here: it produces compact ESM/CommonJS
outputs and declaration generation stays under TypeScript's control. Keep
React, MUI, and styled-components external so consuming applications can share
their runtime instances.

See [docs/architecture.md](docs/architecture.md) for the layer rules and
extension guidance.
