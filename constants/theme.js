export const lightTheme = {
  bg: '#F3E9DA',
  card: '#FFF4E6',
  text: '#3F2C1A',
  accent: '#E0C170',
  chapter: '#8B1A1A',
  muted: '#9C7A5A',
  border: '#D4B896',
  arabic: '#3F2C1A',
  mutedTranslation: '#6B4C2A',
};

export const darkTheme = {
  bg: '#2C2C2C',
  card: '#3A3A3A',
  text: '#F3E9DA',
  accent: '#E0C170',
  chapter: '#D4A0A0',
  muted: '#A89070',
  border: '#555555',
  arabic: '#F3E9DA',
  mutedTranslation: '#C4B49A',
};

export function getTheme(mode) {
  return mode === 'dark' ? darkTheme : lightTheme;
}
