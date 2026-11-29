import { createTheme } from '@mui/material/styles';

export const colors = {
  gold: '#D4A537',
  roseDark: '#B83A7A',
};

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#F6B3CF',
      light: '#FDE3EE',
      dark: '#E58AB3',
      contrastText: '#3B2A4A',
    },
    secondary: { main: '#7B5EA7', contrastText: '#FFFFFF' },
    background: { default: '#FFF8FB', paper: '#FFFFFF' },
    text: { primary: '#3B2A4A', secondary: '#6B5A7A' },
  },
  shape: { borderRadius: 24 },
  typography: {
    fontFamily: '"Nunito", system-ui, sans-serif',
    h1: { fontFamily: '"Great Vibes", cursive', fontWeight: 400 },
    h2: { fontFamily: '"Great Vibes", cursive', fontWeight: 400 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, paddingInline: 24, minHeight: 48 },
        containedPrimary: {
          border: '2px solid #E58AB3',
          boxShadow: '0 6px 16px rgba(229, 138, 179, 0.4)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { boxShadow: '0 8px 24px rgba(184, 58, 122, 0.10)' },
      },
    },
  },
});