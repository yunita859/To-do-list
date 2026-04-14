import { Tabs } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { ListTodo, Timer, Archive, User } from 'lucide-react-native';
import { HapticTab } from '@/components/haptic-tab';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#6366F1',
        tabBarInactiveTintColor: '#9CA3AF',
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: {
          height: 70,
          paddingBottom: 12,
          paddingTop: 12,
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '800',
          letterSpacing: 1,
          marginTop: 4,
          textTransform: 'uppercase',
        },
      }}>
      
      <Tabs.Screen
        name="dashboard"
        options={{
          title: 'TASKS',
          tabBarIcon: ({ color }) => <ListTodo size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="focus"
        options={{
          title: 'FOCUS',
          tabBarIcon: ({ color }) => <Timer size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="completed"
        options={{
          title: 'ARCHIVE',
          tabBarIcon: ({ color }) => <Archive size={24} color={color} />,
        }}
      />

      <Tabs.Screen
        name="Profile"
        options={{
          title: 'PROFILE',
          tabBarIcon: ({ color }) => <User size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}