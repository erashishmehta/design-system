import 'styled-components';
import type { DesignTokens } from '@/theme/tokens';

declare module 'styled-components' {
  // Required to augment styled-components' existing theme interface.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  export interface DefaultTheme extends DesignTokens {}
}
