import React from 'react';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ProgressProvider, ThemeProvider, useTheme } from '../stores';
import { AppNavigator } from './AppNavigator';

function ThemedShell() {
  const { isDark, colors } = useTheme();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.background,
      card: colors.surface,
      text: colors.textPrimary,
      border: colors.border,
      primary: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <AppNavigator />
    </NavigationContainer>
  );
}

export function RootApp() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ProgressProvider>
          <ThemedShell />
        </ProgressProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
