import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AppNavigator from './AppNavigator';
import TodoDetailScreen from '../screens/TodoDetailScreen';

export type RootStackParamList = {
  Tabs: undefined; 
  TodoDetail: { id: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Tabs"
        component={AppNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="TodoDetail"
        component={TodoDetailScreen}
        options={{ title: 'Detalle de Tarea' }}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;