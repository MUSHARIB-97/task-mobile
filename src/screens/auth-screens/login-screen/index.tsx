import React, { useEffect, useState } from 'react';
import { IMAGES } from '../../../assets/images/images';
import AuthInputs from '../../../components/auth-inputs';
import AuthButton from '../../../components/common-button';
import AuthLayout from '../../../layout/Authlayout';
import { useNavigation } from '@react-navigation/native';
import { NavigationProps } from '../../../types/navigationTypes';
import { ErrorState, User } from '../../../types/authStypes';
import {
  useAppDispatch,
  useAppSelector,
} from '../../../custom-hook/redux-hook';
import { RootState } from '../../../redux-store/store';
import { login, clearError } from '../../../redux-store/features/authSlice';

const initialValue: User = {
  email: '',
  password: '',
};

const Login = () => {
  const navigation = useNavigation<NavigationProps>();
  const [formState, setFormState] = useState(initialValue);
  const [errors, setErrors] = useState<ErrorState>({});
  const dispatch = useAppDispatch();
  const { error, isLoggedIn } = useAppSelector(
    (state: RootState) => state.auth,
  );

  const handleChange = (field: keyof User, value: string) => {
    setFormState(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const onSubmit = () => {
    const { email, password } = formState;
    const newErrors: ErrorState = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) newErrors.email = 'Enter your email';
    else if (!emailRegex.test(email)) newErrors.email = 'Invalid email format';

    if (!password) newErrors.password = 'Enter password';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    dispatch(login({ email, password }));
  };

  // React to auth state changes
  useEffect(() => {
    if (isLoggedIn) {
      navigation.navigate('drawer');
    } else if (error) {
      setErrors(prev => ({ ...prev, password: error }));
    }
  }, [isLoggedIn, error]);

  useEffect(() => {
    return () => {
      dispatch(clearError()); // clear error when leaving screen
    };
  }, [dispatch]);

  return (
    <AuthLayout
      footerText={"Don't have an Account?"}
      navText="Signup"
      onPress={() => navigation.navigate('signup')}
    >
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
      <AuthButton title="Login" onPress={onSubmit} />
    </AuthLayout>
  );
};

export default Login;
