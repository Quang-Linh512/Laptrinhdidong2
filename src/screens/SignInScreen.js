import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { InputField, LogoMark, PrimaryButton } from '../components';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

export default function SignInScreen({ navigation }) {
  const { signIn } = useApp();
  const [email, setEmail] = useState('abc@email.com');
  const [password, setPassword] = useState('123456');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);

  const onSubmit = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('EventHub', 'Vui lòng nhập email và mật khẩu.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      signIn({ email, password });
      setLoading(false);
      navigation.replace('Main');
    }, 500);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logoRow}>
          <LogoMark size={56} />
        </View>
        <Text style={styles.title}>Sign in</Text>

        <InputField
          icon="mail-outline"
          placeholder="abc@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <InputField
          icon="lock-closed-outline"
          placeholder="Your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <View style={styles.row}>
          <View style={styles.remember}>
            <Switch
              value={remember}
              onValueChange={setRemember}
              trackColor={{ true: colors.primary, false: '#ddd' }}
            />
            <Text style={styles.rememberText}>Remember Me</Text>
          </View>
          <Pressable onPress={() => navigation.navigate('ResetPassword')}>
            <Text style={styles.forgot}>Forgot Password?</Text>
          </Pressable>
        </View>

        <PrimaryButton title="SIGN IN" onPress={onSubmit} loading={loading} />

        <Text style={styles.or}>OR</Text>

        <Pressable style={styles.social} onPress={onSubmit}>
          <Text style={styles.socialText}>Login with Google</Text>
        </Pressable>
        <Pressable style={styles.social} onPress={onSubmit}>
          <Text style={styles.socialText}>Login with Facebook</Text>
        </Pressable>

        <Pressable
          style={styles.footer}
          onPress={() => navigation.navigate('SignUp')}
        >
          <Text style={styles.footerText}>
            Don’t have an account? <Text style={styles.link}>Sign up</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  container: { padding: 28, paddingTop: 20 },
  logoRow: { alignItems: 'center', marginBottom: 20 },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  remember: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rememberText: { color: colors.text, fontSize: 14 },
  forgot: { color: colors.text, fontSize: 14 },
  or: {
    textAlign: 'center',
    color: colors.textMuted,
    marginVertical: 18,
    fontSize: 15,
  },
  social: {
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  socialText: { color: colors.text, fontSize: 15, fontWeight: '500' },
  footer: { marginTop: 20, alignItems: 'center' },
  footerText: { color: colors.textSecondary, fontSize: 14 },
  link: { color: colors.primary, fontWeight: '600' },
});
