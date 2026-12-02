import { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton, ScreenHeader } from '../components';
import { useApp } from '../context/AppContext';
import { colors } from '../theme/colors';

export default function VerificationScreen({ navigation, route }) {
  const { email, fullName, password, phone } = route.params || {};
  const { signIn } = useApp();
  const [code, setCode] = useState(['', '', '', '']);
  const [seconds, setSeconds] = useState(20);
  const refs = [useRef(null), useRef(null), useRef(null), useRef(null)];

  useEffect(() => {
    if (seconds <= 0) return undefined;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  const onChange = (text, i) => {
    const digit = text.replace(/\D/g, '').slice(-1);
    const next = [...code];
    next[i] = digit;
    setCode(next);
    if (digit && i < 3) refs[i + 1].current?.focus();
  };

  const onContinue = () => {
    signIn({ email, password, fullName });
    navigation.replace('Main');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScreenHeader title="" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.title}>Verification</Text>
        <Text style={styles.desc}>
          We’ve send you the verification code on {phone || email}
        </Text>
        <View style={styles.codeRow}>
          {code.map((c, i) => (
            <TextInput
              key={i}
              ref={refs[i]}
              style={[styles.box, c && styles.boxFilled]}
              value={c}
              onChangeText={(t) => onChange(t, i)}
              keyboardType="number-pad"
              maxLength={1}
            />
          ))}
        </View>
        <PrimaryButton title="CONTINUE" onPress={onContinue} style={{ marginTop: 24 }} />
        <Pressable
          style={styles.resend}
          disabled={seconds > 0}
          onPress={() => setSeconds(20)}
        >
          <Text style={styles.resendText}>
            {seconds > 0 ? `Re-send code in 0:${String(seconds).padStart(2, '0')}` : 'Re-send code'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  container: { paddingHorizontal: 28, paddingTop: 8 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: 12 },
  desc: { color: colors.textSecondary, fontSize: 15, lineHeight: 22, marginBottom: 28 },
  codeRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  box: {
    flex: 1,
    height: 56,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
  },
  boxFilled: { borderColor: colors.primary },
  resend: { marginTop: 24, alignItems: 'center' },
  resendText: { color: colors.textSecondary, fontSize: 14 },
});
