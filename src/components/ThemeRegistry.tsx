'use client';

import { createTheme } from '@mui/material/styles';
import { Inter } from 'next/font/google';

// Fuente
const inter = Inter({ subsets: ['latin'] });

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1e3c72',
    },
    secondary: {
      main: '#2a5298',
    },
  },
  typography: {
    fontFamily: inter.style.fontFamily,
  },
});

export default theme;
