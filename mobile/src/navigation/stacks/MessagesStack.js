import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MessagesListScreen from '../../screens/Messages/MessagesListScreen';
import ChatScreen from '../../screens/Messages/ChatScreen';

const Stack = createNativeStackNavigator();

export default function MessagesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Messages" component={MessagesListScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} options={{ title: 'Chat' }} />
    </Stack.Navigator>
  );
}

