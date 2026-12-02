import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';
import { resetToSignIn } from '../navigation/navigationRef';

export default function ProfileScreen({ navigation }) {
  const { user, bookmarks, tickets, signOut } = useApp();

  if (!user) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.empty}>Chưa đăng nhập</Text>
      </SafeAreaView>
    );
  }

  const handleSignOut = () => {
    signOut();
    resetToSignIn();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.top}>
          <Text style={styles.header}>Profile</Text>
          <Pressable onPress={() => navigation.navigate('Menu')}>
            <Ionicons name="menu" size={22} color={colors.text} />
          </Pressable>
        </View>

        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.fullName}</Text>
        <Text style={styles.email}>{user.email}</Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statNum}>{user.followingCount}</Text>
            <Text style={styles.statLabel}>Following</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statNum}>{user.followersCount}</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>
        </View>

        <Pressable style={styles.editBtn}>
          <Text style={styles.editText}>Edit Profile</Text>
        </Pressable>

        <Text style={styles.section}>About Me</Text>
        <Text style={styles.about}>{user.about}</Text>

        <Text style={styles.section}>Interest</Text>
        <View style={styles.tags}>
          {user.interests.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        <View style={styles.infoCards}>
          <View style={styles.infoCard}>
            <Ionicons name="bookmark" size={18} color={colors.primary} />
            <Text style={styles.infoCardText}>{bookmarks.length} Bookmarks</Text>
          </View>
          <View style={styles.infoCard}>
            <Ionicons name="ticket" size={18} color={colors.primary} />
            <Text style={styles.infoCardText}>{tickets.length} Tickets</Text>
          </View>
        </View>

        <Pressable style={styles.signOut} onPress={handleSignOut}>
          <Text style={styles.signOutText}>Sign Out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  container: { padding: 24, paddingBottom: 120 },
  empty: { textAlign: 'center', marginTop: 40, color: colors.textSecondary },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  header: { fontSize: 24, fontWeight: '700', color: colors.text },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignSelf: 'center',
    marginBottom: 12,
  },
  name: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  email: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: 4,
    marginBottom: 18,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  stat: { alignItems: 'center', paddingHorizontal: 28 },
  statNum: { fontSize: 18, fontWeight: '700', color: colors.text },
  statLabel: { color: colors.textSecondary, marginTop: 2 },
  divider: { width: 1, height: 32, backgroundColor: colors.border },
  editBtn: {
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 22,
    paddingVertical: 10,
    marginBottom: 24,
  },
  editText: { color: colors.primary, fontWeight: '600' },
  section: {
    fontSize: 17,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    marginTop: 8,
  },
  about: { color: colors.textSecondary, lineHeight: 22, marginBottom: 12 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  tag: {
    backgroundColor: 'rgba(86,105,255,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  tagText: { color: colors.primary, fontWeight: '600', fontSize: 13 },
  infoCards: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  infoCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.surface,
    padding: 14,
    borderRadius: 12,
  },
  infoCardText: { color: colors.text, fontWeight: '600' },
  signOut: {
    height: 52,
    borderRadius: 12,
    backgroundColor: '#FFE8E8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signOutText: { color: colors.danger, fontWeight: '700' },
});
