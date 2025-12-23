import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MaintenanceListScreen from '../../screens/Maintenance/MaintenanceListScreen';
import MaintenanceDetailScreen from '../../screens/Maintenance/MaintenanceDetailScreen';
import NewMaintenanceScreen from '../../screens/Maintenance/NewMaintenanceScreen';

const Stack = createNativeStackNavigator();

export default function MaintenanceStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Maintenance" component={MaintenanceListScreen} />
      <Stack.Screen
        name="MaintenanceDetail"
        component={MaintenanceDetailScreen}
        options={{ title: 'Request' }}
      />
      <Stack.Screen name="NewMaintenance" component={NewMaintenanceScreen} options={{ title: 'New' }} />
    </Stack.Navigator>
  );
}

