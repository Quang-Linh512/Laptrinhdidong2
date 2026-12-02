import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import styles from './styles';

export default function HomeHeader({
  location = 'New York, USA',
  notificationCount = 1,
  onMenuPress,
  onLocationPress,
  onNotificationPress,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Pressable onPress={onMenuPress} hitSlop={10} style={styles.iconBtn}>
          <Ionicons name="menu-outline" size={26} color="#FFFFFF" />
        </Pressable>

        <Pressable onPress={onLocationPress} style={styles.locationWrap}>
          <Text style={styles.locationLabel}>Current Location</Text>
          <View style={styles.locationRow}>
            <Text style={styles.locationValue}>{location}</Text>
            <Ionicons name="chevron-down" size={14} color="#FFFFFF" />
          </View>
        </Pressable>

        <Pressable onPress={onNotificationPress} style={styles.bellWrap}>
          <Ionicons name="notifications-outline" size={22} color="#FFFFFF" />
          {notificationCount > 0 && <View style={styles.badge} />}
        </Pressable>
      </View>
    </View>
  );
}
