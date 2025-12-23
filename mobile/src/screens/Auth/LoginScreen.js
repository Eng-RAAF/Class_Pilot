import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Field } from '../../components/Field';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';
import { useAuth } from '../../storage/AuthContext';

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('manager@example.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit() {
    try {
      setBusy(true);
      setError('');
      await signIn({ email, password });
    } catch (e) {
      setError(e?.message || 'Login failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Apartments Manager</Text>
        <Text style={styles.subtitle}>Sign in to manage apartments, tenants, and maintenance.</Text>
      </View>

      <View style={styles.form}>
        <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@company.com" />
        <Field
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton title={busy ? 'Signing in…' : 'Sign in'} onPress={onSubmit} disabled={busy} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>No account?</Text>
        <Pressable onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.link}>Create one</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 24, gap: 10 },
  title: { color: colors.text, fontSize: 28, fontWeight: '800' },
  subtitle: { color: colors.muted, fontSize: 14, lineHeight: 20 },
  form: { marginTop: 22, gap: 14 },
  error: { color: colors.danger, fontSize: 13 },
  footer: { marginTop: 18, flexDirection: 'row', gap: 8, alignItems: 'center' },
  footerText: { color: colors.muted },
  link: { color: colors.primary, fontWeight: '700' },
});

