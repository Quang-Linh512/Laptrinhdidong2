import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PrimaryButton } from '../components';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

export default function EventDetailScreen({ navigation, route }) {
  const { eventId } = route.params;
  const insets = useSafeAreaInsets();
  const {
    getEventById,
    toggleBookmark,
    bookmarks,
    buyTicket,
    tickets,
    toggleFollow,
    following,
  } = useApp();

  const event = getEventById(eventId);
  if (!event) {
    return (
      <View style={styles.center}>
        <Text>Event not found</Text>
      </View>
    );
  }

  const bookmarked = bookmarks.includes(event.id);
  const owned = tickets.includes(event.id);
  const followed = following.includes(event.organizer.id);

  return (
    <View style={styles.root}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Image source={{ uri: event.image }} style={styles.heroImage} />
          <View style={[styles.heroTop, { paddingTop: insets.top + 8 }]}>
            <Pressable onPress={() => navigation.goBack()} style={styles.iconBtn}>
              <Ionicons name="arrow-back" size={22} color={colors.white} />
            </Pressable>
            <Text style={styles.heroTitle}>Event Details</Text>
            <Pressable
              onPress={() => toggleBookmark(event.id)}
              style={styles.iconBtn}
            >
              <Ionicons
                name={bookmarked ? 'bookmark' : 'bookmark-outline'}
                size={20}
                color={colors.white}
              />
            </Pressable>
          </View>

          <View style={styles.goingCard}>
            <View style={styles.avatars}>
              {event.avatars.slice(0, 3).map((uri, i) => (
                <Image
                  key={i}
                  source={{ uri }}
                  style={[styles.avatar, { marginLeft: i === 0 ? 0 : -10 }]}
                />
              ))}
            </View>
            <Text style={styles.goingText}>+{event.going} Going</Text>
            <Pressable
              style={styles.inviteBtn}
              onPress={() => navigation.navigate('InviteFriends', { eventId: event.id })}
            >
              <Text style={styles.inviteText}>Invite</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.body}>
          <Text style={styles.title}>{event.title}</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="calendar" size={20} color={colors.primary} />
            </View>
            <View>
              <Text style={styles.infoTitle}>{event.dateLabel}</Text>
              <Text style={styles.infoSub}>{event.timeLabel}</Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <View style={styles.infoIcon}>
              <Ionicons name="location" size={20} color={colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.infoTitle}>{event.venue}</Text>
              <Text style={styles.infoSub}>{event.location}</Text>
            </View>
          </View>

          <View style={styles.orgRow}>
            <Image source={{ uri: event.organizer.avatar }} style={styles.orgAvatar} />
            <View style={{ flex: 1 }}>
              <Text style={styles.orgName}>{event.organizer.name}</Text>
              <Text style={styles.orgRole}>{event.organizer.role}</Text>
            </View>
            <Pressable
              style={[styles.followBtn, followed && styles.followBtnActive]}
              onPress={() => toggleFollow(event.organizer.id)}
            >
              <Text style={[styles.followText, followed && { color: colors.white }]}>
                {followed ? 'Following' : 'Follow'}
              </Text>
            </Pressable>
          </View>

          <Text style={styles.aboutTitle}>About Event</Text>
          <Text style={styles.about}>{event.about}</Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: insets.bottom + 12 }]}>
        <PrimaryButton
          title={owned ? 'TICKET OWNED' : `BUY TICKET $${event.price}`}
          onPress={() => {
            if (buyTicket(event.id)) {
              navigation.navigate('Events');
            }
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.white },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hero: { height: 280 },
  heroImage: { width: '100%', height: '100%' },
  heroTop: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroTitle: {
    flex: 1,
    textAlign: 'center',
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  goingCard: {
    position: 'absolute',
    left: 24,
    right: 24,
    bottom: -24,
    backgroundColor: colors.white,
    borderRadius: 30,
    height: 54,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
  avatars: { flexDirection: 'row', marginRight: 8 },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.white,
  },
  goingText: { flex: 1, color: colors.primary, fontWeight: '600', fontSize: 13 },
  inviteBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
  },
  inviteText: { color: colors.white, fontWeight: '600', fontSize: 13 },
  body: { paddingHorizontal: 24, paddingTop: 40, paddingBottom: 120 },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 22,
    lineHeight: 34,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 18, gap: 14 },
  infoIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: 'rgba(86,105,255,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTitle: { color: colors.text, fontSize: 16, fontWeight: '600' },
  infoSub: { color: colors.textSecondary, fontSize: 13, marginTop: 2 },
  orgRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 24,
    gap: 12,
  },
  orgAvatar: { width: 48, height: 48, borderRadius: 12 },
  orgName: { color: colors.text, fontSize: 16, fontWeight: '600' },
  orgRole: { color: colors.textSecondary, fontSize: 13 },
  followBtn: {
    backgroundColor: 'rgba(86,105,255,0.12)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  followBtnActive: { backgroundColor: colors.primary },
  followText: { color: colors.primary, fontWeight: '600' },
  aboutTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 10,
  },
  about: { color: colors.textSecondary, fontSize: 15, lineHeight: 24 },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 24,
    paddingTop: 12,
    backgroundColor: colors.white,
  },
});
