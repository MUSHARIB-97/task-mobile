import React from 'react';
import { View, Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { IMAGES } from '../assets/images/images';
import { COLORS } from '../assets/colors';
import styles from './styles';

type AuthLayoutProps = {
  children: React.ReactNode;
  footerText: string;
  navText: string;
  onPress: () => void;
};

const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  footerText,
  navText,
  onPress,
}) => {
  return (
    <View style={styles.container}>
      <Image source={IMAGES.logo} style={styles.logo} />
      <View style={styles.inputContainer}>{children}</View>
      <View style={styles.footerContainer}>
        <Text style={styles.footerText}>{footerText}</Text>
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.signupText}>{navText}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AuthLayout;
