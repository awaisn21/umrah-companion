import { ThemeProvider, useAppTheme } from '../context/ThemeContext';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'react-native';

SplashScreen.preventAutoHideAsync().catch(() => {});

function AppLayout() {
  const { prefsLoaded, mode, theme } = useAppTheme();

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
    <>
      {/* The native project pins UIUserInterfaceStyle to Light, so the status bar
          stays dark-on-dark in the app's dark theme unless we drive it here. */}
      <StatusBar
        barStyle={mode === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.bg}
      />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: theme.bg },
        }}
      />
    </>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <AppLayout />
    </ThemeProvider>
  );
}
