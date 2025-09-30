import React from 'react';
import {
  createDrawerNavigator,
  DrawerNavigationProp,
} from '@react-navigation/drawer';
import { RootDrawerParamList } from '../../types/navigationTypes';
import Home from '../../screens/home-screen';
import DrawerStyle from './drawerStyle';

const Drawer = createDrawerNavigator<RootDrawerParamList>();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
      }}
      drawerContent={props => <DrawerStyle {...props} />}
    >
      <Drawer.Screen name="home" component={Home} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;
