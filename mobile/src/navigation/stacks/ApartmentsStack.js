import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ApartmentsListScreen from '../../screens/Apartments/ApartmentsListScreen';
import ApartmentDetailScreen from '../../screens/Apartments/ApartmentDetailScreen';
import AddApartmentScreen from '../../screens/Apartments/AddApartmentScreen';

const Stack = createNativeStackNavigator();

export default function ApartmentsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Apartments" component={ApartmentsListScreen} />
      <Stack.Screen
        name="ApartmentDetail"
        component={ApartmentDetailScreen}
        options={{ title: 'Apartment' }}
      />
      <Stack.Screen name="AddApartment" component={AddApartmentScreen} options={{ title: 'Add' }} />
    </Stack.Navigator>
  );
}

