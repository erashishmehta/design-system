import type { ReactNode } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { muiTheme, styledTheme } from '@/theme/theme';

export interface DesignSystemProviderProps {
  children: ReactNode;
}

export const DesignSystemProvider = ({
  children
}: DesignSystemProviderProps) => {
  return (
    <StyledThemeProvider theme={styledTheme}>
      <MuiThemeProvider theme={muiTheme}>{children}</MuiThemeProvider>
    </StyledThemeProvider>
  );
};
