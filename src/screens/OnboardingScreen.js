import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { onboardingSlides } from '../data/events';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

const { width } = Dimensions.get('window');

const images = [
  'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80',
  'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80',
  'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80',
];

export default function OnboardingScreen({ navigation }) {
  const [index, setIndex] = useState(0);
  const listRef = useRef(null);
  const insets = useSafeAreaInsets();
  const { setHasOnboarded } = useApp();

  const finish = () => {
    setHasOnboarded(true);
    navigation.replace('SignIn');
  };

  const next = () => {
    if (index >= onboardingSlides.length - 1) {
      finish();
      return;
    }
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    setIndex((i) => i + 1);
  };

  return (
    <View style={styles.root}>
      <FlatList
        ref={listRef}
        data={onboardingSlides}
        keyExtractor={(item) => String(item.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(e) => {
          const i = Math.round(e.nativeEvent.contentOffset.x / width);
          setIndex(i);
        }}
        renderItem={({ item, index: i }) => (
          <View style={{ width, flex: 1 }}>
            <Image source={{ uri: images[i] }} style={styles.image} />
            <View style={[styles.card, { paddingBottom: insets.bottom + 20 }]}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.desc}>{item.description}</Text>
              <View style={styles.navRow}>
                <Pressable onPress={finish}>
                  <Text style={styles.skip}>Skip</Text>
                </Pressable>
                <View style={styles.dots}>
                  {onboardingSlides.map((_, d) => (
                    <View
                      key={d}
                      style={[styles.dot, d === index && styles.dotActive]}
                    />
                  ))}
                </View>
                <Pressable onPress={next}>
                  <Text style={styles.next}>Next</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.primary },
  image: {
    width: width * 0.78,
    height: width * 1.15,
    alignSelf: 'center',
    marginTop: 60,
    borderRadius: 24,
  },
  card: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.primary,
    borderTopLeftRadius: 48,
    borderTopRightRadius: 48,
    paddingHorizontal: 36,
    paddingTop: 36,
  },
  title: {
    color: colors.white,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 14,
  },
  desc: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 15,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 28,
  },
  navRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  skip: { color: 'rgba(255,255,255,0.55)', fontSize: 16 },
  next: { color: colors.white, fontSize: 16, fontWeight: '600' },
  dots: { flexDirection: 'row', gap: 6 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.35)',
  },
  dotActive: { backgroundColor: colors.white, width: 10 },
});
