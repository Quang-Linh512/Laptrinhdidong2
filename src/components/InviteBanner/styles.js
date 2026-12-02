import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 24,
    marginTop: 8,
    marginBottom: 22,
    backgroundColor: '#D6FEFF',
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
    minHeight: 110,
  },
  textWrap: {
    flex: 1,
    zIndex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    color: '#06B1B8',
    fontSize: 13,
    marginBottom: 12,
  },
  button: {
    alignSelf: 'flex-start',
    backgroundColor: '#00F8FF',
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 6,
  },
  buttonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  artWrap: {
    width: 90,
    height: 90,
    alignItems: 'center',
    justifyContent: 'center',
  },
  giftBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: 'rgba(86,105,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  confetti: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 2,
  },
  c1: { top: 10, right: 12, backgroundColor: '#F0635A' },
  c2: { bottom: 18, left: 8, backgroundColor: '#F59762' },
  c3: { top: 22, left: 4, backgroundColor: '#29D697' },
});

export default styles;
