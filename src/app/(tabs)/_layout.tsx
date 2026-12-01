import { Tabs } from 'expo-router';

// Bottom tabs: Home and Explore
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#12343b',
        tabBarInactiveTintColor: '#7a8a99',
        // Text-only tabs: hide the default icon
        tabBarIconStyle: { display: 'none' },
        tabBarLabelStyle: { fontSize: 14, fontWeight: '700', paddingVertical: 10 },
        tabBarStyle: { backgroundColor: '#f6f1e7' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />
    </Tabs>
  );
}
