import '../global.css';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="notifications" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="explore-all" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="popular-subjects" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="recommended-tutors" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="tutor-details" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="booking" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="settings" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="personal-info" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="password-security" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="help-center" options={{ headerShown: false, animation: 'slide_from_right' }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
