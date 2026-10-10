import * as Font from 'expo-font';

export const loadFonts = () => {
  return Font.loadAsync({
    'NotoNaskhArabic': require('../assets/fonts/NotoNaskhArabic-Regular.ttf'),
    'Poppins': require('../assets/fonts/Poppins-Regular.ttf'),
  });
};
