import { Stack } from 'expo-router';

// Root layout: one Stack, no default header (the Home screen draws its own)
export default function RootLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
