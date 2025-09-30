import { DrawerNavigationProp } from '@react-navigation/drawer';
import { StackNavigationProp } from '@react-navigation/stack';

export type RootStackParamList = {
  login: undefined;
  signup: undefined;
  drawer: undefined;
};

export type RootDrawerParamList = {
  home: undefined;
};

export type NavigationProps = StackNavigationProp<RootStackParamList>;

export type DrawerNavigationProps = DrawerNavigationProp<RootDrawerParamList>;
