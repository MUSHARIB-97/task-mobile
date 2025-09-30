import { StyleSheet } from 'react-native';
import { COLORS } from '../../assets/colors';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.secondary,
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuIcon: {
    width: 28,
    height: 28,
    tintColor: COLORS.primary,
  },
  userLogo: {
    width: 35,
    height: 35,
    borderRadius: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.primary,
    marginBottom: 10,
  },
  subText: {
    fontSize: 16,
    color: COLORS.grey,
    textAlign: 'center',
    paddingHorizontal: 30,
    lineHeight: 22,
  },
});

export default styles;
