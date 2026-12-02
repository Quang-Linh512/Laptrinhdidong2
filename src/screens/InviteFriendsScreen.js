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
import { friends } from '../data/events';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

export default function InviteFriendsScreen({ navigation }) {
  const { invitedFriends, inviteFriend } = useApp();
  const [query, setQuery] = useState('');

  const list = useMemo(
    () =>
      friends.filter((f) =>
        f.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  );

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScreenHeader title="Invite Friends" onBack={() => navigation.goBack()} />
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={colors.textMuted} />
        <TextInput
          style={styles.input}
          placeholder="Search"
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
        />
      </View>
      <FlatList
        data={list}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 20 }}
        renderItem={({ item }) => {
          const invited = invitedFriends.includes(item.id);
          return (
            <View style={styles.row}>
              <Image source={{ uri: item.avatar }} style={styles.avatar} />
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.phone}>{item.phone}</Text>
              </View>
              <Pressable
                style={[styles.btn, invited && styles.btnDone]}
                onPress={() => inviteFriend(item.id)}
                disabled={invited}
              >
                <Text style={[styles.btnText, invited && styles.btnTextDone]}>
                  {invited ? 'Invited' : 'Invite'}
                </Text>
              </Pressable>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  searchBox: {
    marginHorizontal: 20,
    marginBottom: 12,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  input: { flex: 1, color: colors.text },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    gap: 12,
  },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  name: { fontWeight: '700', color: colors.text, fontSize: 15 },
  phone: { color: colors.textSecondary, fontSize: 13, marginTop: 2 },
  btn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  btnDone: { backgroundColor: 'rgba(86,105,255,0.12)' },
  btnText: { color: colors.white, fontWeight: '600', fontSize: 13 },
  btnTextDone: { color: colors.primary },
});
