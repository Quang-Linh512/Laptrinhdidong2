import { StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 24,
    height: 51,
    borderRadius: 50,
    backgroundColor: '#4A5FFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 14,
    paddingRight: 6,
  },
  divider: {
    width: 1,
    height: 20,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginHorizontal: 10,
  },
  input: {
    flex: 1,
    color: colors.white,
    fontSize: 18,
    fontWeight: '400',
    paddingVertical: 0,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 30,
    backgroundColor: '#5D6EFF',
  },
  filterText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '500',
  },
});

export default styles;
