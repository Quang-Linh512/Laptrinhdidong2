import { useMemo, useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScreenHeader } from '../components';
import { allEvents } from '../data/events';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

export default function SearchScreen({ navigation }) {
  const { filters, bookmarks, toggleBookmark } = useApp();
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    return allEvents.filter((e) => {
      const qOk =
        !query ||
        e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.location.toLowerCase().includes(query.toLowerCase());
      const catOk =
        !filters.categories?.length || filters.categories.includes(e.category);
      const priceOk =
        e.price >= (filters.priceMin ?? 0) &&
        e.price <= (filters.priceMax ?? 999);
      return qOk && catOk && priceOk;
    });
  }, [query, filters]);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScreenHeader title="Search" onBack={() => navigation.goBack()} />
      <View style={styles.searchRow}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={colors.primary} />
          <TextInput
            style={styles.input}
            placeholder="Search..."
            placeholderTextColor={colors.textMuted}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
        </View>
        <Pressable
          style={styles.filterBtn}
          onPress={() => navigation.navigate('Filter')}
        >
          <Ionicons name="options-outline" size={14} color={colors.white} />
          <Text style={styles.filterText}>Filters</Text>
        </Pressable>
      </View>

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 24, paddingTop: 8 }}
        ListEmptyComponent={
          <Text style={styles.empty}>Không tìm thấy sự kiện phù hợp.</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              navigation.navigate('EventDetail', { eventId: item.id })
            }
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.content}>
              <Text style={styles.date}>{item.dateShort}</Text>
              <Text style={styles.title} numberOfLines={2}>
                {item.title}
              </Text>
              <View style={styles.locRow}>
                <Ionicons
                  name="location-outline"
                  size={13}
                  color={colors.textMuted}
                />
                <Text style={styles.loc} numberOfLines={1}>
                  {item.location}
                </Text>
              </View>
            </View>
            <Pressable onPress={() => toggleBookmark(item.id)}>
              <Ionicons
                name={
                  bookmarks.includes(item.id) ? 'bookmark' : 'bookmark-outline'
                }
                size={18}
                color={colors.bookmark}
              />
            </Pressable>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 10,
    marginBottom: 8,
  },
  searchBox: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  input: { flex: 1, color: colors.text, fontSize: 15 },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.primary,
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 30,
  },
  filterText: { color: colors.white, fontSize: 12, fontWeight: '600' },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: 40 },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 10,
    marginBottom: 14,
    shadowColor: colors.shadow,
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    alignItems: 'center',
  },
  image: { width: 79, height: 92, borderRadius: 10 },
  content: { flex: 1, marginHorizontal: 12 },
  date: { color: colors.primary, fontSize: 12, fontWeight: '600', marginBottom: 4 },
  title: { color: colors.text, fontSize: 15, fontWeight: '700', marginBottom: 6 },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  loc: { flex: 1, color: colors.textMuted, fontSize: 12 },
});
