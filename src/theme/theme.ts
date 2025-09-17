// src/theme/theme.ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    fontFamily: 'Poppins, sans-serif',
  },
  palette: {
    primary: {
      main: '#4F46E5',
    },
    secondary: {
      main: '#64748B',
    },
  },
});

export default theme;
