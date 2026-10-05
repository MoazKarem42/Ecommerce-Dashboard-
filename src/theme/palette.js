import { alpha } from '@mui/material/styles';

// ----------------------------------------------------------------------
// GREY PALETTES
// ----------------------------------------------------------------------

const greyLight = {
  400: '#858D9C',
  500: '#6C7688', // secondary
  600: '#545F74',
  700: '#3B4961',
  800: '#23324D',
  900: '#0A1B39',
  950: '#091833',
  
};

const greyDark = {
  400: '#686F7B', // light
  500: '#79818F', // secondary
  600: '#8891A3',
  700: '#96A3B8',
  800: '#A4B3CE',
  900: '#ADC3E8',
  950: '#B2C6E9',
};

// ----------------------------------------------------------------------
// SYSTEM COLORS
// ----------------------------------------------------------------------

const systemColorsLight = {
  cyan: '#06AED4',
  cyanLight: '#E9F8FB',
  blue: '#3538CD',
  blueLight: '#EDEDFB',
  orange: '#E04F16',
  orangeLight: '#FDF6F3',
  pink: '#DD2590',
  pinkLight: '#FDF4F9',
  purple: '#800080',
  purpleLight: '#F9F2F9',
  teal: '#0E9384',
  greyLight: '#E7E8EB',
  greenLight: '#E9F5F4',
};

const systemColorsDark = {
  cyan: '#39C4E3',
  cyanLight: '#103138',
  blue: '#4144BB',
  blueLight: '#111134',
  orange: '#D46032',
  orangeLight: '#31180D',
  pink: '#C8358A',
  pinkLight: '#300E21',
  purple: '#F075F0',
  purpleLight: '#2B172B',
  teal: '#6AE1D3',
  greyLight: '#282A2E',
  greenLight: '#1B3230',
};

// ----------------------------------------------------------------------
// PALETTE FUNCTION
// ----------------------------------------------------------------------

export function palette(mode) {
  const isDark = mode === 'dark';

  const grey = {
    0: '#FFFFFF',
    100: '#F9FAFB',
    200: '#F4F6F8',
    300: '#F0ECF1',
    ...(isDark ? greyDark : greyLight),
  };

  const base = {
    common: { black: '#000000', white: '#FFFFFF' },
    action: {
      hover: alpha(grey[500], 0.08),
      selected: alpha(grey[500], 0.16),
      disabled: alpha(grey[500], 0.8),
      disabledBackground: alpha(grey[500], 0.24),
      focus: alpha(grey[500], 0.24),
      hoverOpacity: 0.08,
      disabledOpacity: 0.48,
    },
  };
  
  const light = {
    ...base,
    mode: 'light',
    grey,
    divider: systemColorsLight.greyLight,
    secondary: {
      main: '#00D3C7',
      light: '#E8FBFA',
      dark: '#5119B7',
      darker: '#27097A',
      lighter: '#EFD6FF',
      contrastText: '#FFFFFF',
    },
    primary: {
      main: '#ed1d24',
      dark: '#d0181e',
      light: 'rgba(237, 29, 36, 0.15)',
      lighter: 'rgba(237, 29, 36, 0.08)',
      lighter100: '#FFD5D8',
      darker: '#b31419',
      contrastText: '#FFFFFF',
    },
    info: {
      main: '#2F80ED',
      light: '#F4F9FE',
      dark: '#006C9C',
      darker: '#003768',
      lighter: '#D6F2F6',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#27AE60',
      light: '#F4FBF7',
      dark: '#118D57',
      darker: '#065E49',
      lighter: '#D3FCD2',
      contrastText: '#FFFFFF',
      mint: '#9FBF5B',
      mintLight: '#E7F0D8',
    },
    warning: {
      main: '#E2B93B',
      light: '#FEFBF5',
      dark: '#B76E00',
      darker: '#7A4100',
      lighter: '#FFFAEB',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#EF1E1E',
      light: '#FEF4F4',
      dark: '#B71D18',
      darker: '#7A0916',
      lighter: '#FFE9D5',
      contrastText: '#FFFFFF',
    },
    system: systemColorsLight,
    text: {
      primary: grey[900],
      secondary: grey[500],
      disabled: grey[600],
      light: grey[400],
    },
    background: {
      paper: '#FFFFFF',
      default: '#F5F6F8',
      neutral: alpha(grey[300], 0.47),
    },
    action: { ...base.action, active: grey[600] },
  };

  const dark = {
    ...base,
    mode: 'dark',
    grey,
    divider: 'rgba(255, 255, 255, 0.10)',

    primary: {
      main: '#ed1d24',
      dark: '#d0181e',
      light: 'rgba(237, 29, 36, 0.15)',
      lighter: 'rgba(237, 29, 36, 0.08)',
      lighter100: 'rgba(237, 29, 36, 0.25)',
      darker: '#b31419',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#39E9DF',
      light: '#103937',
      dark: '#5119B7',
      darker: '#27097A',
      lighter: '#EFD6FF',
      contrastText: '#FFFFFF',
    },
    info: {
      main: '#2668C2',
      light: '#0A1E33',
      dark: '#006C9C',
      darker: '#003768',
      lighter: '#D6F2F6',
      contrastText: '#FFFFFF',
    },
    success: {
      main: '#58C888',
      light: '#142B1E',
      dark: '#118D57',
      darker: '#065E49',
      lighter: '#D3FCD2',
      contrastText: '#FFFFFF',
      mint: '#9FBF5B',
      mintLight: '#E7F0D8',
    },
    warning: {
      main: '#B8962F',
      light: '#31240A',
      dark: '#B76E00',
      darker: '#7A4100',
      lighter: '#FFFAEB',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#CE2525',
      light: '#330A0A',
      dark: '#B71D18',
      darker: '#7A0916',
      lighter: '#FFE9D5',
      contrastText: '#FFFFFF',
    },
    system: systemColorsDark,
    text: {
      primary: '#ffffff',
      secondary: '#a9afc3',
      disabled: '#707688',
      light: '#4e5462',
    },
    background: {
      paper: '#161819',
      default: '#0e0e10',
      neutral: 'rgba(255, 255, 255, 0.08)',
    },
    action: { ...base.action, active: grey[500] },
  };

  return isDark ? dark : light;
}

