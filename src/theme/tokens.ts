export interface DesignTokens {
  colors: {
    primary: string;
    secondary: string;
    text: string;
    surface: string;
  };
  radii: {
    control: string;
  };
  spacing: (factor: number) => string;
}

export const styledTheme: DesignTokens = {
  colors: {
    primary: '#175cd3',
    secondary: '#7f56d9',
    text: '#101828',
    surface: '#ffffff'
  },
  radii: {
    control: '6px'
  },
  spacing: (factor) => `${factor * 8}px`
};
