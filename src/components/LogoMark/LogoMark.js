import { View, StyleSheet, Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';

export default function LogoMark({ size = 72 }) {
  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: size / 2 }]}>
      <Ionicons name="flash" size={size * 0.45} color={colors.white} />
      <Text style={[styles.e, { fontSize: size * 0.28 }]}>e</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  e: {
    position: 'absolute',
    color: colors.white,
    fontWeight: '800',
    bottom: '22%',
  },
});
