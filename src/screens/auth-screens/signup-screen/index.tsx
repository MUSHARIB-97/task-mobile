import React, { useEffect, useState } from 'react';
import AuthLayout from '../../../layout/Authlayout';
import AuthInputs from '../../../components/auth-inputs';
import { IMAGES } from '../../../assets/images/images';
import AuthButton from '../../../components/common-button';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../../types/navigationTypes';
import { ErrorState, User } from '../../../types/authStypes';
import {
  useAppDispatch,
  useAppSelector,
} from '../../../custom-hook/redux-hook';
import { RootState } from '../../../redux-store/store';
import {
  signUpUser,
  clearError,
} from '../../../redux-store/features/authSlice';

const initialValue: User = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const Signup = () => {
  const navigation = useNavigation<NavigationProps>();
  const [formState, setFormState] = useState(initialValue);
  const [errors, setErrors] = useState<ErrorState>({});
  const dispatch = useAppDispatch();
  const { error } = useAppSelector((state: RootState) => state.auth);

  const handleChange = (field: keyof User, value: string) => {
    setFormState(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateAndSubmit = () => {
    const { name = '', email, password, confirmPassword } = formState;
    const newErrors: ErrorState = {};

    if (!name.trim()) newErrors.name = 'Enter your name';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) newErrors.email = 'Enter your email';
    else if (!emailRegex.test(email)) newErrors.email = 'Invalid email format';

    if (!password) newErrors.password = 'Enter password';
    else if (password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';

    if (!confirmPassword) newErrors.confirmPassword = 'Confirm your password';
    else if (password !== confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    dispatch(signUpUser({ name, email, password }));
  };

  // React to auth state changes
  useEffect(() => {
    if (error === null && formState.email) {
      setFormState(initialValue);
      navigation.navigate('login');
    }
  }, [error]);

  useEffect(() => {
    return () => {
      dispatch(clearError()); // clear error when leaving screen
    };
  }, [dispatch]);

  return (
    <AuthLayout
      footerText={'Already have an Account?'}
      navText="Login"
      onPress={() => navigation.navigate('login')}
    >
      <AuthInputs
        placeholder="Enter your name"
        keyboardType="default"
        icon={IMAGES.user}
        value={formState.name}
        onChangeText={text => handleChange('name', text)}
        error={errors.name}
      />
      <AuthInputs
        keyboardType="email-address"
        placeholder="Enter your email"
        icon={IMAGES.email}
        value={formState.email}
        onChangeText={text => handleChange('email', text)}
        error={errors.email}
      />
      <AuthInputs
        keyboardType="default"
        placeholder="Enter your password"
        icon={IMAGES.lock}
        secureTextEntry={true}
        value={formState.password}
        onChangeText={text => handleChange('password', text)}
        error={errors.password}
      />
      <AuthInputs
        keyboardType="default"
        placeholder="Confirm password"
        icon={IMAGES.lock}
        secureTextEntry={true}
        value={formState.confirmPassword}
        onChangeText={text => handleChange('confirmPassword', text)}
        error={errors.confirmPassword}
      />
      <AuthButton title="Sign Up" onPress={validateAndSubmit} />
    </AuthLayout>
  );
};

export default Signup;
