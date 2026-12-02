import { Pressable, ScrollView, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles';

export default function CategoryList({ categories, selectedId, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
    >
      {categories.map((item) => (
        <Pressable
          key={item.id}
          onPress={() => onSelect?.(item.id)}
          style={[
            styles.chip,
            { backgroundColor: item.color },
            selectedId !== item.id && styles.chipInactive,
          ]}
        >
          <View style={styles.iconCircle}>
            <Ionicons name={item.icon} size={16} color="#FFFFFF" />
          </View>
          <Text style={styles.label}>{item.label}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}
