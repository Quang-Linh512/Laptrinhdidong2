import { useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  CategoryList,
  EventCard,
  HomeHeader,
  InviteBanner,
  NearbyCard,
  SearchBar,
  SectionHeader,
} from '../components';
import { categories, nearbyEvents, upcomingEvents } from '../data/events';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const { toggleBookmark, bookmarks, unreadCount } = useApp();
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('sports');

  const filteredUpcoming = upcomingEvents.filter((e) => {
    const matchCat = !selectedCategory || e.category === selectedCategory;
    const matchQ =
      !query ||
      e.title.toLowerCase().includes(query.toLowerCase()) ||
      e.location.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <SafeAreaView edges={['top']} style={styles.topSafe}>
        <View style={styles.headerBlock}>
          <HomeHeader
            notificationCount={unreadCount}
            onMenuPress={() => navigation.navigate('Menu')}
            onLocationPress={() => navigation.navigate('Map')}
            onNotificationPress={() => navigation.navigate('Notifications')}
          />
          <SearchBar
            value={query}
            onChangeText={setQuery}
            onFilterPress={() => navigation.navigate('Filter')}
            onFocus={() => navigation.navigate('Search')}
          />
        </View>
      </SafeAreaView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <CategoryList
          categories={categories}
          selectedId={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <SectionHeader
          title="Upcoming Events"
          onSeeAll={() => navigation.navigate('Events')}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.upcomingList}
        >
          {(filteredUpcoming.length ? filteredUpcoming : upcomingEvents).map(
            (event) => (
              <EventCard
                key={event.id}
                event={event}
                bookmarked={bookmarks.includes(event.id)}
                onPress={() =>
                  navigation.navigate('EventDetail', { eventId: event.id })
                }
                onBookmark={() => toggleBookmark(event.id)}
              />
            ),
          )}
        </ScrollView>

        <InviteBanner onInvite={() => navigation.navigate('InviteFriends')} />

        <SectionHeader
          title="Nearby You"
          onSeeAll={() => navigation.navigate('Map')}
        />
        <View style={styles.nearbyList}>
          {nearbyEvents.map((event) => (
            <NearbyCard
              key={event.id}
              event={event}
              bookmarked={bookmarks.includes(event.id)}
              onPress={() =>
                navigation.navigate('EventDetail', { eventId: event.id })
              }
              onBookmark={() => toggleBookmark(event.id)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  topSafe: { backgroundColor: colors.primary },
  headerBlock: {
    backgroundColor: colors.primary,
    borderBottomLeftRadius: 33,
    borderBottomRightRadius: 33,
    paddingBottom: 22,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 110 },
  upcomingList: { paddingLeft: 24, paddingRight: 8, paddingBottom: 8 },
  nearbyList: { paddingHorizontal: 24 },
});
