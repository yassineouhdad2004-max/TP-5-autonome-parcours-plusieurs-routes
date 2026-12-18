
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerTintColor: '#003796',
        tabBarActiveTintColor: '#003796',
        tabBarInactiveTintColor: 'gray',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ title: 'Accueil' }}
      />

      <Tabs.Screen
        name="activites"
        options={{ title: 'Activités' }}
      />

      <Tabs.Screen
        name="infos"
        options={{ title: 'Infos' }}
      />
    </Tabs>
  );
}
