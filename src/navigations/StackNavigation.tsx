import React from 'react';
import {
  StackNavigationProp,
  createStackNavigator,
} from '@react-navigation/stack';
import { RootStackParamList } from '../types/navigationTypes';
import Login from '../screens/auth-screens/login-screen';
import Signup from '../screens/auth-screens/signup-screen';
import DrawerNavigator from './drawer-navigations';

const Stack = createStackNavigator<RootStackParamList>();

const StackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" component={Login} />
      <Stack.Screen name="signup" component={Signup} />
      <Stack.Screen name="drawer" component={DrawerNavigator} />
    </Stack.Navigator>
  );
};

export default StackNavigator;
