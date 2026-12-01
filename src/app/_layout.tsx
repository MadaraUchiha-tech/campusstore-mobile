import { Stack } from 'expo-router';

// Root layout: a Stack that holds the tabs and the category detail screen
export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#12343b' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      {/* Tabs draw their own header, so hide the stack header here */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* category/[id] uses the stack header with a back button */}
      <Stack.Screen name="category/[id]" options={{ title: 'Category' }} />
    </Stack>
  );
}
