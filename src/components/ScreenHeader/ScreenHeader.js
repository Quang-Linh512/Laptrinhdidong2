import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../theme/colors';

export default function ScreenHeader({
  title,
  onBack,
  rightIcon,
  onRightPress,
  light = false,
}) {
  const insets = useSafeAreaInsets();
  const tint = light ? colors.white : colors.text;

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 8 }]}>
      <Pressable onPress={onBack} style={styles.btn} hitSlop={8}>
        <Ionicons name="arrow-back" size={22} color={tint} />
      </Pressable>
      <Text style={[styles.title, light && { color: colors.white }]} numberOfLines={1}>
        {title}
      </Text>
      {rightIcon ? (
        <Pressable onPress={onRightPress} style={styles.btn} hitSlop={8}>
          <Ionicons name={rightIcon} size={22} color={tint} />
        </Pressable>
      ) : (
        <View style={styles.btn} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  btn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
});
