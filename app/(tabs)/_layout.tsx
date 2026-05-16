import React from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';
import { useEternity } from '@/hooks/useEternity';
import { ContextRefreshButton } from '@/components/eternity/ContextRefreshButton';
import { EternityColors } from '@/constants/Colors';
import { useClientOnlyValue } from '@/components/useClientOnlyValue';

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={22} style={{ marginBottom: -3 }} {...props} />;
}

function ChatHeaderRight() {
  const { isContextReady, isStreaming, refreshContext } = useEternity();
  return (
    <ContextRefreshButton
      onRefresh={refreshContext}
      isLoading={!isContextReady || isStreaming}
    />
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: EternityColors.accent,
        tabBarInactiveTintColor: EternityColors.textMuted,
        tabBarStyle: {
          backgroundColor: EternityColors.tabBar,
          borderTopColor: EternityColors.tabBarBorder,
        },
        tabBarLabelStyle: {
          fontSize: 10,
        },
        headerStyle: {
          backgroundColor: EternityColors.surface,
        },
        headerTintColor: EternityColors.text,
        headerTitleStyle: {
          fontFamily: 'SpaceMono',
          fontSize: 15,
        },
        headerShown: useClientOnlyValue(false, true),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Eternity',
          tabBarIcon: ({ color }) => <TabBarIcon name="comment" color={color} />,
          headerRight: () => <ChatHeaderRight />,
        }}
      />
      <Tabs.Screen
        name="crafting"
        options={{
          title: 'Crafting',
          tabBarIcon: ({ color }) => <TabBarIcon name="flask" color={color} />,
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          title: 'Journal',
          tabBarIcon: ({ color }) => <TabBarIcon name="book" color={color} />,
        }}
      />
      <Tabs.Screen
        name="fleet"
        options={{
          title: 'Pre-Flight',
          tabBarIcon: ({ color }) => <TabBarIcon name="check-square-o" color={color} />,
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          title: 'Events',
          tabBarIcon: ({ color }) => <TabBarIcon name="calendar" color={color} />,
        }}
      />
    </Tabs>
  );
}
