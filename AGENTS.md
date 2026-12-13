# Repository guidance

- This repository is a React + TypeScript design-system package. Keep public
  exports in `src/index.ts`.
- Components belong in `src/atoms`, `src/molecules`, or `src/organisms`.
- Follow the one-way dependency hierarchy: atoms do not import molecules or
  organisms; molecules may import atoms but not organisms; organisms may import
  molecules and atoms. The ESLint boundaries rule enforces these restrictions.
- Shared theme and provider code belongs in `src/theme` and `src/providers`;
  shared infrastructure must not depend on component layers.
- Use `styled-components` for custom component styling and derive MUI theme
  values from `styledTheme` in `src/theme/theme.ts`.
- Write components and functions as arrow functions. Put component styles in a
  colocated `<Component>.styled.ts` file and helper functions in a colocated
  `utils.ts` file when needed.
- Molecules must use the design-system atoms instead of importing equivalent
  MUI components directly.
- Add or update a focused Jest test and a Storybook story for new public
  components.
- Run `npm test`, `npm run lint`, `npm run typecheck`, and `npm run build`
  before considering a change complete.
- Keep `README.md` and `docs/architecture.md` aligned with changes to package
  usage or architecture.
