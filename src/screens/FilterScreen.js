import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../components';
import { categories } from '../data/events';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

const dateOptions = ['Today', 'Tomorrow', 'This week'];

export default function FilterScreen({ navigation }) {
  const { filters, setFilters } = useApp();
  const [selectedCats, setSelectedCats] = useState(filters.categories || []);
  const [date, setDate] = useState(filters.date);
  const [price, setPrice] = useState(filters.priceMax || 100);

  const toggleCat = (id) => {
    setSelectedCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const apply = () => {
    setFilters({
      categories: selectedCats,
      date,
      priceMin: 0,
      priceMax: price,
    });
    navigation.goBack();
  };

  const reset = () => {
    setSelectedCats([]);
    setDate(null);
    setPrice(200);
    setFilters({ categories: [], date: null, priceMin: 0, priceMax: 200 });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Filter</Text>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={24} color={colors.text} />
        </Pressable>
      </View>

      <Text style={styles.label}>Category</Text>
      <View style={styles.catRow}>
        {categories.map((c) => {
          const active = selectedCats.includes(c.id);
          return (
            <Pressable
              key={c.id}
              onPress={() => toggleCat(c.id)}
              style={[
                styles.cat,
                { backgroundColor: c.color, opacity: active ? 1 : 0.45 },
              ]}
            >
              <Ionicons name={c.icon} size={16} color="#fff" />
              <Text style={styles.catText}>{c.label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.label}>Time & Date</Text>
      <View style={styles.dateRow}>
        {dateOptions.map((d) => (
          <Pressable
            key={d}
            onPress={() => setDate(d)}
            style={[styles.dateChip, date === d && styles.dateChipActive]}
          >
            <Text style={[styles.dateText, date === d && styles.dateTextActive]}>
              {d}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Price range (max ${price})</Text>
      <View style={styles.priceRow}>
        {[50, 100, 150, 200].map((p) => (
          <Pressable
            key={p}
            onPress={() => setPrice(p)}
            style={[styles.priceChip, price === p && styles.dateChipActive]}
          >
            <Text style={[styles.dateText, price === p && styles.dateTextActive]}>
              ${p}
            </Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.footer}>
        <Pressable style={styles.reset} onPress={reset}>
          <Text style={styles.resetText}>RESET</Text>
        </Pressable>
        <PrimaryButton
          title="APPLY"
          onPress={apply}
          style={{ flex: 1 }}
          showArrow={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white, paddingHorizontal: 24 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  title: { fontSize: 24, fontWeight: '700', color: colors.text },
  label: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 20,
    marginBottom: 12,
  },
  catRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  cat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 22,
  },
  catText: { color: '#fff', fontWeight: '600' },
  dateRow: { flexDirection: 'row', gap: 10 },
  dateChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  dateChipActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  dateText: { color: colors.textSecondary, fontWeight: '600' },
  dateTextActive: { color: colors.white },
  priceRow: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  priceChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  footer: {
    marginTop: 'auto',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 16,
  },
  reset: {
    height: 56,
    paddingHorizontal: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetText: { color: colors.text, fontWeight: '700' },
});
