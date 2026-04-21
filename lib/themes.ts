export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    text: {
      primary: string;
      secondary: string;
      light: string;
    };
    border: string;
    background: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
}

export const blueTheme: Theme = {
  name: 'Niebieski',
  colors: {
    primary: '#003D7A', // Ciemny niebieski (jak nagłówki na CV)
    secondary: '#1E5BA8', // Średni niebieski
    accent: '#2E7CB8', // Jasny niebieski (dla akcentów)
    text: {
      primary: '#003D7A', // Ciemny niebieski dla głównego tekstu
      secondary: '#555555', // Szary dla tekstu drugiego planu
      light: '#999999', // Jasny szary
    },
    border: '#E0E0E0', // Jasna szara linia
    background: '#FFFFFF', // Biały
  },
  fonts: {
    heading: 'system-ui, -apple-system, sans-serif',
    body: 'system-ui, -apple-system, sans-serif',
  },
};

export const themes = {
  blue: blueTheme,
};

export type ThemeName = keyof typeof themes;
