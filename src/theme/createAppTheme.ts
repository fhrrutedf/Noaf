import {createTheme, type PaletteMode} from '@mui/material/styles';

type CreateAppThemeOptions = {
  mode: PaletteMode;
  direction: 'rtl' | 'ltr';
};

export function createAppTheme({mode, direction}: CreateAppThemeOptions) {
  return createTheme({
    direction,
    shape: {
      borderRadius: 12,
    },
    palette: {
      mode,
      primary: {
        main: mode === 'dark' ? '#6aa3ff' : '#1e66ff',
      },
      secondary: {
        main: mode === 'dark' ? '#41c7b9' : '#0aa39a',
      },
      background: {
        default: mode === 'dark' ? '#0b1220' : '#f6f8fb',
        paper: mode === 'dark' ? '#0f1a2e' : '#ffffff',
      },
      divider: mode === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)',
    },
    typography: {
      fontFamily:
        'var(--font-ar), var(--font-en), system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial',
      h4: {
        fontWeight: 700,
      },
      h5: {
        fontWeight: 700,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },
    components: {
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
    },
  });
}
