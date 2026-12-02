import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LogoMark } from '../components';
import { colors } from '../theme/colors';
import { useApp } from '../context/AppContext';

export default function SplashScreen({ navigation }) {
  const { user, hasOnboarded } = useApp();

  useEffect(() => {
    const t = setTimeout(() => {
      if (!hasOnboarded) navigation.replace('Onboarding');
      else if (!user) navigation.replace('SignIn');
      else navigation.replace('Main');
    }, 1600);
    return () => clearTimeout(t);
  }, [hasOnboarded, user, navigation]);

  return (
    <View style={styles.container}>
      <LogoMark size={88} />
      <Text style={styles.title}>EventHub</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 16,
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
  },
});
