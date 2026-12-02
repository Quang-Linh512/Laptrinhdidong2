import { useState } from 'react';
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '../components';
import { allEvents } from '../data/events';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

export default function EventsScreen({ navigation }) {
  const { tickets, bookmarks, toggleBookmark } = useApp();
  const [tab, setTab] = useState('upcoming');

  const list =
    tab === 'upcoming'
      ? allEvents.filter((e) => tickets.includes(e.id) && e.status === 'upcoming')
      : allEvents.filter((e) => tickets.includes(e.id) && e.status === 'past');

  const renderItem = ({ item }) => (
    <Pressable
      style={styles.card}
      onPress={() => navigation.navigate('EventDetail', { eventId: item.id })}
    >
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.date}>{item.dateShort}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {item.title}
        </Text>
        <View style={styles.locRow}>
          <Ionicons name="location-outline" size={13} color={colors.textMuted} />
          <Text style={styles.loc} numberOfLines={1}>
            {item.location}
          </Text>
        </View>
      </View>
      <Pressable onPress={() => toggleBookmark(item.id)}>
        <Ionicons
          name={bookmarks.includes(item.id) ? 'bookmark' : 'bookmark-outline'}
          size={18}
          color={colors.bookmark}
        />
      </Pressable>
    </Pressable>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Events</Text>
        <Pressable onPress={() => navigation.navigate('Search')}>
          <Ionicons name="ellipsis-vertical" size={20} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, tab === 'upcoming' && styles.tabActive]}
          onPress={() => setTab('upcoming')}
        >
          <Text style={[styles.tabText, tab === 'upcoming' && styles.tabTextActive]}>
            UPCOMING
          </Text>
        </Pressable>
        <Pressable
          style={[styles.tab, tab === 'past' && styles.tabActive]}
          onPress={() => setTab('past')}
        >
          <Text style={[styles.tabText, tab === 'past' && styles.tabTextActive]}>
            PAST EVENTS
          </Text>
        </Pressable>
      </View>

      {list.length === 0 ? (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Ionicons name="calendar-outline" size={64} color={colors.primary} />
          </View>
          <Text style={styles.emptyTitle}>No Upcoming Event</Text>
          <Text style={styles.emptyDesc}>
            Lorem ipsum dolor sit amet, consectetur
          </Text>
          <PrimaryButton
            title="EXPLORE EVENTS"
            onPress={() => navigation.navigate('Home')}
            style={{ marginTop: 28, width: '80%' }}
          />
        </View>
      ) : (
        <FlatList
          data={list}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 24, paddingBottom: 110 }}
          renderItem={renderItem}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: { fontSize: 24, fontWeight: '700', color: colors.text },
  tabs: {
    marginHorizontal: 24,
    backgroundColor: '#F1F1F5',
    borderRadius: 100,
    flexDirection: 'row',
    padding: 4,
    marginBottom: 8,
  },
  tab: {
    flex: 1,
    height: 40,
    borderRadius: 100,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabActive: {
    backgroundColor: colors.white,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  tabText: { color: colors.textMuted, fontWeight: '600', fontSize: 13 },
  tabTextActive: { color: colors.text },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(86,105,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyTitle: { fontSize: 22, fontWeight: '700', color: colors.text },
  emptyDesc: { color: colors.textSecondary, marginTop: 8, textAlign: 'center' },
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
