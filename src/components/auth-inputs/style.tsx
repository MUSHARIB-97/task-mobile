import { StyleSheet } from 'react-native';
import { COLORS } from '../../assets/colors';

const styles = StyleSheet.create({
  inputWrapper: {
    width: '100%',
    // marginVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingHorizontal: 8,
    position: 'relative',
  },
  errorInput: {
    borderColor: COLORS.error,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 14,
  },
  iconStart: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    marginRight: 8,
    tintColor: COLORS.primary,
  },
  iconEndWrapper: {
    position: 'absolute',
    right: 8,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    height: '100%',
  },
  iconEnd: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
    tintColor: COLORS.primary,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: COLORS.white,
  },
});

export default styles;
