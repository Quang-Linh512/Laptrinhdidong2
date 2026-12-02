import { Pressable, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import styles from './styles';

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search...',
  onFilterPress,
  onFocus,
}) {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={22} color={colors.white} />
      <View style={styles.divider} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="rgba(255,255,255,0.65)"
        style={styles.input}
        onFocus={onFocus}
      />
      <Pressable onPress={onFilterPress} style={styles.filterBtn}>
        <Ionicons name="options-outline" size={14} color={colors.white} />
        <Text style={styles.filterText}>Filters</Text>
      </Pressable>
    </View>
  );
}
