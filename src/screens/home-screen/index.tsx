import { Image, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { IMAGES } from '../../assets/images/images';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProps } from '../../types/navigationTypes';
import { useAppSelector } from '../../custom-hook/redux-hook';
import styles from './styles';

const Home = () => {
  const navigation = useNavigation<DrawerNavigationProps>();
  const { currentUser } = useAppSelector(state => state.auth);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Image source={IMAGES.menu} style={styles.menuIcon} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Image source={IMAGES.userLogo} style={styles.userLogo} />
        </TouchableOpacity>
      </View>

      {/* Welcome Section */}
      <View style={styles.content}>
        <Text style={styles.welcomeText}>
          Welcome {currentUser?.name || 'Guest'} 👋
        </Text>
        <Text style={styles.subText}>
          We’re glad to have you here. Explore your dashboard and manage your
          tasks easily.
        </Text>
      </View>
    </View>
  );
};

export default Home;
