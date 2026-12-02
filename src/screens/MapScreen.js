import { useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CategoryList } from '../components';
import { allEvents, categories } from '../data/events';
import { colors } from '../theme/colors';

const { width, height } = Dimensions.get('window');

export default function MapScreen({ navigation }) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedId, setSelectedId] = useState(allEvents[0]?.id);

  const events = useMemo(() => {
    return allEvents.filter((e) => {
      const catOk = !selectedCategory || e.category === selectedCategory;
      const qOk =
        !query ||
        e.title.toLowerCase().includes(query.toLowerCase()) ||
        e.mapLabel.toLowerCase().includes(query.toLowerCase());
      return catOk && qOk && e.status === 'upcoming';
    });
  }, [query, selectedCategory]);

  const selected = events.find((e) => e.id === selectedId) || events[0];

  return (
    <View style={styles.root}>
      <View style={styles.mapBg}>
        {events.map((e, i) => (
          <Pressable
            key={e.id}
            onPress={() => setSelectedId(e.id)}
            style={[
              styles.pin,
              {
                top: 140 + (i % 5) * 70,
                left: 30 + (i % 4) * (width / 4.5),
                backgroundColor:
                  categories.find((c) => c.id === e.category)?.color || colors.primary,
              },
              selected?.id === e.id && styles.pinActive,
            ]}
          >
            <Text style={styles.pinText} numberOfLines={1}>
              {e.mapLabel}
            </Text>
            <Text style={styles.pinPrice}>${e.price}</Text>
          </Pressable>
        ))}
      </View>

      <View style={[styles.top, { paddingTop: insets.top + 8 }]}>
        <View style={styles.searchRow}>
          <Pressable onPress={() => navigation.goBack()} style={styles.back}>
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </Pressable>
          <View style={styles.searchBox}>
            <Ionicons name="search" size={18} color={colors.primary} />
            <TextInput
              style={styles.input}
              placeholder="Find for food or restaurant..."
              placeholderTextColor={colors.textMuted}
              value={query}
              onChangeText={setQuery}
            />
          </View>
          <Pressable style={styles.locate}>
            <Ionicons name="navigate" size={18} color={colors.primary} />
          </Pressable>
        </View>
        <CategoryList
          categories={categories}
          selectedId={selectedCategory}
          onSelect={(id) =>
            setSelectedCategory((prev) => (prev === id ? null : id))
          }
        />
      </View>

      {selected ? (
        <Pressable
          style={[styles.card, { bottom: insets.bottom + 90 }]}
          onPress={() =>
            navigation.navigate('EventDetail', { eventId: selected.id })
          }
        >
          <Image source={{ uri: selected.image }} style={styles.cardImage} />
          <View style={{ flex: 1 }}>
            <Text style={styles.cardDate}>{selected.dateShort}</Text>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {selected.title}
            </Text>
            <View style={styles.locRow}>
              <Ionicons name="location-outline" size={12} color={colors.textMuted} />
              <Text style={styles.cardLoc} numberOfLines={1}>
                {selected.location}
              </Text>
            </View>
          </View>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#E8EEF7' },
  mapBg: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#E8EEF7',
  },
  pin: {
    position: 'absolute',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    maxWidth: 120,
  },
  pinActive: {
    transform: [{ scale: 1.08 }],
    borderWidth: 2,
    borderColor: colors.white,
  },
  pinText: { color: colors.white, fontSize: 11, fontWeight: '700' },
  pinPrice: { color: 'rgba(255,255,255,0.9)', fontSize: 10, marginTop: 2 },
  top: { position: 'absolute', left: 0, right: 0 },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 10,
  },
  back: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBox: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  input: { flex: 1, color: colors.text, fontSize: 14 },
  locate: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    position: 'absolute',
    left: 20,
    right: 20,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 10,
    flexDirection: 'row',
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  cardImage: { width: 80, height: 90, borderRadius: 10 },
  cardDate: { color: colors.primary, fontSize: 12, fontWeight: '600' },
  cardTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
    marginVertical: 4,
  },
  locRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  cardLoc: { flex: 1, color: colors.textMuted, fontSize: 12 },
});
