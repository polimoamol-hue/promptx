import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider, useTheme } from '../components/theme';
import { getDatabase } from '../database/db';

function RootStack() {
  const { colors, isDark } = useTheme();

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: colors.background },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="add" options={{ title: 'Ajouter un prompt' }} />
        <Stack.Screen name="edit/[id]" options={{ title: 'Modifier le prompt' }} />
        <Stack.Screen name="browser" options={{ title: 'Navigateur' }} />
        <Stack.Screen name="settings" options={{ title: 'Paramètres' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  useEffect(() => {
    getDatabase().catch((err) => {
      console.error('Failed to initialize database:', err);
    });
  }, []);

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <RootStack />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
