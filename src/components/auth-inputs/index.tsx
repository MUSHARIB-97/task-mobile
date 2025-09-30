import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useState } from 'react';
import { IMAGES } from '../../assets/images/images';
import { COLORS } from '../../assets/colors';
import styles from './style';

interface InputProps {
  placeholder: string;
  keyboardType: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  value?: string;
  onChangeText?: (text: string) => void;
  secureTextEntry?: boolean;
  icon?: ImageSourcePropType;
  error?: string;
}

const AuthInputs: React.FC<InputProps> = ({
  placeholder,
  keyboardType,
  onChangeText,
  secureTextEntry,
  value,
  icon,
  error,
}) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const isPassword = !!secureTextEntry;

  return (
    <View style={{ gap: 4, marginBottom: 8 }}>
      <View style={[styles.inputWrapper, error && styles.errorInput]}>
        {icon && <Image source={icon} style={styles.iconStart} />}
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          keyboardType={keyboardType}
          secureTextEntry={isPassword && !showPassword}
          placeholderTextColor={COLORS.grey}
          autoCapitalize="none"
          value={value}
          onChangeText={onChangeText}
        />
        {isPassword && (
          <TouchableOpacity
            style={styles.iconEndWrapper}
            onPress={() => setShowPassword(prev => !prev)}
          >
            <Image
              source={showPassword ? IMAGES.visibilityOn : IMAGES.visiilityOff}
              style={styles.iconEnd}
            />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export default AuthInputs;
