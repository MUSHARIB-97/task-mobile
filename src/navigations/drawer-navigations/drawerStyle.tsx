import React from 'react';
import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { Image, StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useAppSelector, useAppDispatch } from '../../custom-hook/redux-hook';
import { RootState } from '../../redux-store/store';
import { logout } from '../../redux-store/features/authSlice';
import { COLORS } from '../../assets/colors';
import { IMAGES } from '../../assets/images/images';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../types/navigationTypes';

const DrawerStyle: React.FC<DrawerContentComponentProps> = props => {
  const dispatch = useAppDispatch();
  const { currentUser } = useAppSelector((state: RootState) => state.auth);
  const navigation = useNavigation<NavigationProps>();

  const handleLogout = () => {
    dispatch(logout());
    navigation.replace('login');
  };

  return (
    <View style={styles.container}>
      {/* 🔹 User Profile Header */}
      <View style={styles.profileSection}>
        <Image source={IMAGES.userLogo} style={styles.avatar} />
        <View>
          <Text style={styles.name}>{currentUser?.name || 'Guest User'}</Text>
          <Text style={styles.email}>
            {currentUser?.email || 'guest@email.com'}
          </Text>
        </View>
      </View>

      {/* 🔹 Drawer Items */}
      <View style={styles.menuContainer}>
        <DrawerItemList {...props} />
      </View>

      {/* 🔹 Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DrawerStyle;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.grey,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.white,
  },
  email: {
    fontSize: 14,
    color: COLORS.grey,
  },
  menuContainer: {
    flex: 1,
    paddingTop: 10,
  },
  logoutBtn: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: COLORS.grey,
  },
  logoutText: {
    color: COLORS.error,
    fontSize: 16,
    fontWeight: '600',
  },
});
