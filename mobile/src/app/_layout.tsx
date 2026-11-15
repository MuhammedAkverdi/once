import * as SplashScreen from 'expo-splash-screen';
import { DarkTheme, Slot, ThemeProvider } from 'expo-router';
import { useEffect } from 'react';

import { theme } from '@/constants/theme';

SplashScreen.preventAutoHideAsync();

/** React Navigation teması — Once paletine sabitlenmiş karanlık tema. */
const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: theme.accent,
    background: theme.bg,
    card: theme.surface,
    text: theme.text,
    border: theme.line,
    notification: theme.low,
  },
};

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <ThemeProvider value={navTheme}>
      <Slot />
    </ThemeProvider>
  );
}