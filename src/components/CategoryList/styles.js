import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 8,
    gap: 12,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 22,
    marginRight: 4,
  },
  chipInactive: {
    opacity: 0.85,
  },
  iconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default styles;
