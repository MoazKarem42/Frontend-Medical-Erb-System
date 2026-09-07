export const THEMES = {
  Ocean: {
    name: 'Ocean',
    light: {
      background_color: '#FFFFFF',
      primary_color: '#2E37A4',
    },
    dark: {
      background_color: '#1A1A1A',
      primary_color: '#6068C3',
    },
  },
  Aqua: {
    name: 'Aqua',
    light: {
      background_color: '#E9F5F4',
      primary_color: '#0E9384',
    },
    dark: {
      background_color: '#1B3230',
      primary_color: '#6AE1D3',
    },
  },
  Mint: {
    name: 'Mint',
    light: {
      background_color: '#E9F8FB',
      primary_color: '#06AED4',
    },
    dark: {
      background_color: '#103138',
      primary_color: '#39C4E3',
    },
  },
  Violet: {
    name: 'Violet',
    light: {
      background_color: '#F9F2F9',
      primary_color: '#800080',
    },
    dark: {
      background_color: '#2B172B',
      primary_color: '#F075F0',
    },
  },
  Amber: {
    name: 'Amber',
    light: {
      background_color: '#FEFBF5',
      primary_color: '#E2B93B',
    },
    dark: {
      background_color: '#31240A',
      primary_color: '#B8962F',
    },
  },
  Coral: {
    name: 'Coral',
    light: {
      background_color: '#FDF6F3',
      primary_color: '#E04F16',
    },
    dark: {
      background_color: '#31180D',
      primary_color: '#D46032',
    },
  },
};

export const DEFAULT_THEME = 'Ocean';

export const getThemeColors = (themeName, themeMode) => {
  const theme = THEMES[themeName] || THEMES[DEFAULT_THEME];
  const mode = themeMode === 'dark' ? 'dark' : 'light';
  return theme[mode];
};

