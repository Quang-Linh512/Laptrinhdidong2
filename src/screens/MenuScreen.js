import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';
import { resetToSignIn } from '../navigation/navigationRef';

const menuItems = [
  { id: 'profile', label: 'My Profile', icon: 'person-outline', target: 'tab', screen: 'Profile' },
  { id: 'message', label: 'Message', icon: 'chatbubble-outline', target: 'stack', screen: 'Notifications' },
  { id: 'calendar', label: 'Calendar', icon: 'calendar-outline', target: 'tab', screen: 'Events' },
  { id: 'bookmark', label: 'Bookmark', icon: 'bookmark-outline', target: 'tab', screen: 'Events' },
  { id: 'contact', label: 'Contact Us', icon: 'mail-outline', target: null },
  { id: 'settings', label: 'Settings', icon: 'settings-outline', target: 'tab', screen: 'Profile' },
  { id: 'help', label: 'Helps & FAQs', icon: 'help-circle-outline', target: null },
  { id: 'signout', label: 'Sign Out', icon: 'log-out-outline', target: 'signout' },
];

export default function MenuScreen({ navigation }) {
  const { user, signOut } = useApp();

  const onPress = (item) => {
    if (item.target === 'signout') {
      signOut();
      resetToSignIn();
      return;
    }
    if (item.target === 'tab') {
      navigation.navigate('MainTabs', { screen: item.screen });
      return;
    }
    if (item.target === 'stack') {
      navigation.navigate(item.screen);
      return;
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Image
          source={{ uri: user?.avatar || 'https://i.pravatar.cc/150?img=12' }}
          style={styles.avatar}
        />
        <Text style={styles.name}>{user?.fullName || 'Guest'}</Text>
        <Pressable onPress={() => navigation.goBack()} style={styles.close}>
          <Ionicons name="close" size={22} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.list}>
        {menuItems.map((item) => (
          <Pressable key={item.id} style={styles.row} onPress={() => onPress(item)}>
            <Ionicons name={item.icon} size={22} color={colors.text} />
            <Text style={styles.label}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable style={styles.pro}>
        <Ionicons name="sparkles" size={18} color={colors.primary} />
        <Text style={styles.proText}>Upgrade Pro</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white, paddingHorizontal: 24 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    gap: 12,
  },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  name: { flex: 1, fontSize: 18, fontWeight: '700', color: colors.text },
  close: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: { marginTop: 12, gap: 4 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 14,
  },
  label: { fontSize: 16, color: colors.text, fontWeight: '500' },
  pro: {
    marginTop: 'auto',
    marginBottom: 20,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(86,105,255,0.12)',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
  },
  proText: { color: colors.primary, fontWeight: '700' },
});
