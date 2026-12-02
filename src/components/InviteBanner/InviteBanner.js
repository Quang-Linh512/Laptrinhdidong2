import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles';

export default function InviteBanner({ onInvite }) {
  return (
    <View style={styles.container}>
      <View style={styles.textWrap}>
        <Text style={styles.title}>Invite your friends</Text>
        <Text style={styles.subtitle}>Get $20 for ticket</Text>
        <Pressable onPress={onInvite} style={styles.button}>
          <Text style={styles.buttonText}>INVITE</Text>
        </Pressable>
      </View>
      <View style={styles.artWrap}>
        <View style={styles.giftBox}>
          <Ionicons name="gift" size={42} color="#5669FF" />
        </View>
        <View style={[styles.confetti, styles.c1]} />
        <View style={[styles.confetti, styles.c2]} />
        <View style={[styles.confetti, styles.c3]} />
      </View>
    </View>
  );
}
