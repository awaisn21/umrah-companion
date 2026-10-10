import { ThemeProvider, useAppTheme } from '../context/ThemeContext';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync().catch(() => {});

function AppLayout() {
  const { prefsLoaded } = useAppTheme();

  const [fontsLoaded, fontError] = useFonts({
    'Poppins-Bold': require('../assets/fonts/Poppins-Bold.ttf'),
    'Poppins-Medium': require('../assets/fonts/Poppins-Medium.ttf'),
    'Poppins-Regular': require('../assets/fonts/Poppins-Regular.ttf'),
    'Lora-Medium': require('../assets/fonts/Lora-Medium.ttf'),
    NotoNaskh: require('../assets/fonts/NotoNaskhArabic-Regular.ttf'),
    NotoNaskhBold: require('../assets/fonts/NotoNaskhArabic-Bold.ttf'),
    NastaliqRegular: require('../assets/fonts/NotoNastaliqUrdu-Regular.ttf'),
    NastaliqBold: require('../assets/fonts/NotoNastaliqUrdu-Bold.ttf'),
  });

  // Never block the app on a font failure — fall back to system fonts instead
  // of leaving the user on a permanently blank screen.
  const ready = (fontsLoaded || !!fontError) && prefsLoaded;

  useEffect(() => {
    if (ready) {
      SplashScreen.hideAsync().catch(() => {});
    }
  }, [ready]);

  if (!ready) return null;

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    />
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppLayout />
    </ThemeProvider>
  );
}
