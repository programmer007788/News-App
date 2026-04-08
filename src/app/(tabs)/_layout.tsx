import { Tabs } from 'expo-router';
import { MaterialCommunityIcons, Entypo } from '@expo/vector-icons';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name='index'
        options={{
          title: 'Today',
          tabBarIcon: ({ color }) => <Entypo name="news" size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name='explore'  // renamed to explore
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="compass-outline" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name='sports'
        options={{
          title: 'Sports',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="soccer-field" size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name='audio'
        options={{
          title: 'Following',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="account-multiple" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name='profile'
        options={{
          title: 'Account',
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="account-circle" size={24} color={color} />
          ),
        }}
      />
      
    </Tabs>
  )
}