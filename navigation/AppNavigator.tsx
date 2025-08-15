import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import AddTodoScreen from '../screens/AddTodoScreen';
import SearchTodoScreen from '../screens/SearchTodoScreen';

export type RootTabParamList = {
  Home: undefined;
  AddTodo: undefined;
  SearchTodo: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="AddTodo" component={AddTodoScreen} />
        <Tab.Screen name="SearchTodo" component={SearchTodoScreen} options={{ title: 'Buscador' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;