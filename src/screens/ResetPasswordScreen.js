import { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { InputField, PrimaryButton, ScreenHeader } from '../components';
import { colors } from '../theme/colors';

export default function ResetPasswordScreen({ navigation }) {
  const [email, setEmail] = useState('');

  const onSend = () => {
    if (!email.trim()) {
      Alert.alert('EventHub', 'Vui lòng nhập email.');
      return;
    }
    Alert.alert('EventHub', `Đã gửi link đặt lại mật khẩu tới ${email}`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScreenHeader title="" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.title}>Reset Password</Text>
        <Text style={styles.desc}>
          Please enter your email address to request a password reset
        </Text>
        <InputField
          icon="mail-outline"
          placeholder="abc@email.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <PrimaryButton title="SEND" onPress={onSend} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.white },
  container: { paddingHorizontal: 28, paddingTop: 8 },
  title: { fontSize: 28, fontWeight: '700', color: colors.text, marginBottom: 12 },
  desc: { color: colors.textSecondary, fontSize: 15, lineHeight: 22, marginBottom: 28 },
});
