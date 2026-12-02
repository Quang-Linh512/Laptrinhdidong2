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
import { ScreenHeader } from '../components';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

export default function NotificationsScreen({ navigation }) {
  const {
    notifications,
    respondFriendRequest,
    markAllNotificationsRead,
  } = useApp();

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScreenHeader
        title="Notification"
        onBack={() => navigation.goBack()}
        rightIcon="checkmark-done-outline"
        onRightPress={markAllNotificationsRead}
      />

      {notifications.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="notifications-off-outline" size={56} color={colors.textMuted} />
          <Text style={styles.emptyTitle}>No Notification</Text>
        </View>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 20 }}
          renderItem={({ item }) => (
            <View style={[styles.card, item.unread && styles.unread]}>
              {item.avatar ? (
                <Image source={{ uri: item.avatar }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.logoAvatar]}>
                  <Ionicons name="flash" size={18} color={colors.white} />
                </View>
              )}
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.message}>{item.message}</Text>
                <Text style={styles.time}>{item.time}</Text>
                {item.type === 'friend_request' ? (
                  <View style={styles.actions}>
                    <Pressable
                      style={styles.accept}
                      onPress={() => respondFriendRequest(item.id, true)}
                    >
                      <Text style={styles.acceptText}>Accept</Text>
                    </Pressable>
                    <Pressable
                      style={styles.reject}
                      onPress={() => respondFriendRequest(item.id, false)}
                    >
                      <Text style={styles.rejectText}>Reject</Text>
                    </Pressable>
                  </View>
                ) : null}
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { marginTop: 12, fontSize: 18, fontWeight: '700', color: colors.text },
  card: {
    flexDirection: 'row',
    gap: 12,
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    backgroundColor: colors.surface,
  },
  unread: { backgroundColor: 'rgba(86,105,255,0.08)' },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  logoAvatar: {
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontWeight: '700', color: colors.text, fontSize: 15 },
  message: { color: colors.textSecondary, marginTop: 2, fontSize: 13 },
  time: { color: colors.textMuted, marginTop: 4, fontSize: 12 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 10 },
  accept: {
    backgroundColor: colors.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  acceptText: { color: colors.white, fontWeight: '600', fontSize: 13 },
  reject: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  rejectText: { color: colors.text, fontWeight: '600', fontSize: 13 },
});
