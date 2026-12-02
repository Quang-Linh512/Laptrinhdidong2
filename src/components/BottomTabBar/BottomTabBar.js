import { Pressable, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import styles from './styles';

const tabs = [
  { id: 'explore', label: 'Explore', icon: 'compass', iconOutline: 'compass-outline' },
  { id: 'events', label: 'Events', icon: 'calendar', iconOutline: 'calendar-outline' },
  { id: 'add', label: '', icon: 'add', center: true },
  { id: 'map', label: 'Map', icon: 'location', iconOutline: 'location-outline' },
  { id: 'profile', label: 'Profile', icon: 'person', iconOutline: 'person-outline' },
];

export default function BottomTabBar({ active = 'explore', onChange }) {
  const normalized = String(active || 'explore').toLowerCase();

  return (
    <View style={styles.wrapper}>
      <View style={styles.bar}>
        {tabs.map((tab) => {
          if (tab.center) {
            return (
              <Pressable
                key={tab.id}
                onPress={() => onChange?.(tab.id)}
                style={styles.centerBtn}
              >
                <Ionicons name="add" size={30} color={colors.white} />
              </Pressable>
            );
          }

          const isActive = normalized === tab.id;
          return (
            <Pressable
              key={tab.id}
              onPress={() => onChange?.(tab.id)}
              style={styles.tab}
            >
              <Ionicons
                name={isActive ? tab.icon : tab.iconOutline}
                size={22}
                color={isActive ? colors.primary : colors.textMuted}
              />
              <Text style={[styles.label, isActive && styles.labelActive]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
