import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import styles from './styles';

export default function NearbyCard({ event, onPress, onBookmark, bookmarked }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: event.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.date}>{event.date || event.dateShort}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {event.title}
        </Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={13} color={colors.textMuted} />
          <Text style={styles.location} numberOfLines={1}>
            {event.location}
          </Text>
        </View>
      </View>
      <Pressable onPress={onBookmark} style={styles.bookmark}>
        <Ionicons
          name={bookmarked ? 'bookmark' : 'bookmark-outline'}
          size={18}
          color={bookmarked ? colors.bookmark : colors.primary}
        />
      </Pressable>
    </Pressable>
  );
}
