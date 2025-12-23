import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import DashboardScreen from '../../screens/Dashboard/DashboardScreen';
import ApartmentsStack from '../stacks/ApartmentsStack';
import MaintenanceStack from '../stacks/MaintenanceStack';
import MessagesStack from '../stacks/MessagesStack';
import ProfileScreen from '../../screens/Profile/ProfileScreen';
import { colors } from '../../theme/colors';

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.muted,
      }}
    >
      <Tab.Screen name="Home" component={DashboardScreen} />
      <Tab.Screen name="ApartmentsTab" component={ApartmentsStack} options={{ title: 'Apartments' }} />
      <Tab.Screen
        name="MaintenanceTab"
        component={MaintenanceStack}
        options={{ title: 'Maintenance' }}
      />
      <Tab.Screen name="MessagesTab" component={MessagesStack} options={{ title: 'Messages' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

