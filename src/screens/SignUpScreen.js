import { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { InputField, PrimaryButton, ScreenHeader } from '../components';
import { colors } from '../theme/colors';

export default function SignUpScreen({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  const onSubmit = () => {
    if (!fullName || !email || !password) {
      Alert.alert('EventHub', 'Vui lòng điền đầy đủ thông tin.');
      return;
    }
    if (password !== confirm) {
      Alert.alert('EventHub', 'Mật khẩu xác nhận không khớp.');
      return;
    }
    navigation.navigate('Verification', { email, fullName, password, phone: '+1 2620 0323 7631' });
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScreenHeader title="" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Sign up</Text>
        <InputField
          icon="person-outline"
          placeholder="Full name"
          value={fullName}
          onChangeText={setFullName}
          autoCapitalize="words"
        />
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
        <InputField
          icon="lock-closed-outline"
          placeholder="Confirm password"
          value={confirm}
          onChangeText={setConfirm}
          secureTextEntry
        />
        <PrimaryButton title="SIGN UP" onPress={onSubmit} style={{ marginTop: 8 }} />
        <Text style={styles.or}>OR</Text>
        <Pressable style={styles.social}>
          <Text style={styles.socialText}>Login with Google</Text>
        </Pressable>
        <Pressable style={styles.social}>
          <Text style={styles.socialText}>Login with Facebook</Text>
        </Pressable>
        <Pressable style={styles.footer} onPress={() => navigation.goBack()}>
          <Text style={styles.footerText}>
            Already have an account? <Text style={styles.link}>Signin</Text>
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  container: { paddingHorizontal: 28, paddingBottom: 30 },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 24,
  },
  or: {
    textAlign: 'center',
    color: colors.textMuted,
    marginVertical: 18,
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
  footer: { marginTop: 16, alignItems: 'center' },
  footerText: { color: colors.textSecondary },
  link: { color: colors.primary, fontWeight: '600' },
});
