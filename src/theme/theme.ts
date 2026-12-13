import { createTheme } from '@mui/material/styles';
import { styledTheme } from '@/theme/tokens';

export { styledTheme } from '@/theme/tokens';

export const muiTheme = createTheme({
  palette: {
    primary: { main: styledTheme.colors.primary },
    secondary: { main: styledTheme.colors.secondary },
    text: { primary: styledTheme.colors.text },
    background: { default: styledTheme.colors.surface }
  },
  shape: {
    borderRadius: Number.parseInt(styledTheme.radii.control, 10)
  },
  spacing: (factor: number) => styledTheme.spacing(factor)
});
