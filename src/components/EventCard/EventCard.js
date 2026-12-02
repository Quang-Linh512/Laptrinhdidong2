import { Image, Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import styles from './styles';

export default function EventCard({ event, onPress, onBookmark, bookmarked }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: event.image }} style={styles.image} />
        <View style={styles.dateBadge}>
          <Text style={styles.day}>{event.day}</Text>
          <Text style={styles.month}>{event.month}</Text>
        </View>
        <Pressable onPress={onBookmark} style={styles.bookmark}>
          <Ionicons
            name={bookmarked ? 'bookmark' : 'bookmark-outline'}
            size={14}
            color={colors.bookmark}
          />
        </Pressable>
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {event.title}
      </Text>

      <View style={styles.metaRow}>
        <View style={styles.avatars}>
          {event.avatars?.slice(0, 3).map((uri, index) => (
            <Image
              key={`${event.id}-a-${index}`}
              source={{ uri }}
              style={[styles.avatar, { marginLeft: index === 0 ? 0 : -8 }]}
            />
          ))}
        </View>
        <Text style={styles.going}>+{event.going} Going</Text>
      </View>

      <View style={styles.locationRow}>
        <Ionicons name="location-outline" size={14} color={colors.textMuted} />
        <Text style={styles.location} numberOfLines={1}>
          {event.location}
        </Text>
      </View>
    </Pressable>
  );
}
