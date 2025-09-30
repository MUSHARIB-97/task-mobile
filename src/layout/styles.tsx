import { StyleSheet } from 'react-native';
import { COLORS } from '../assets/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  inputContainer: {
    width: '100%',
    paddingHorizontal: 16,
    gap: 16,
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 24,
    gap: 4,
  },
  footerText: {
    color: COLORS.white,
    fontSize: 18,
  },
  signupText: {
    color: COLORS.primary,
    fontSize: 18,
    textDecorationLine: 'underline',
    fontWeight: 'bold',
  },
});

export default styles;
