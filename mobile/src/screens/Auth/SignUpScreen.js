import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Field } from '../../components/Field';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';
import { useAuth } from '../../storage/AuthContext';

export default function SignUpScreen({ navigation }) {
  const { signUp } = useAuth();
  const [name, setName] = useState('Property Manager');
  const [email, setEmail] = useState('manager@example.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit() {
    try {
      setBusy(true);
      setError('');
      await signUp({ name, email, password });
    } catch (e) {
      setError(e?.message || 'Signup failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Create account</Text>
        <Text style={styles.subtitle}>Start tracking units, tenants, maintenance, and messages.</Text>
      </View>

      <View style={styles.form}>
        <Field label="Full name" value={name} onChangeText={setName} placeholder="Your name" autoCapitalize="words" />
        <Field label="Email" value={email} onChangeText={setEmail} placeholder="you@company.com" />
        <Field
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••"
          secureTextEntry
        />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <PrimaryButton title={busy ? 'Creating…' : 'Create account'} onPress={onSubmit} disabled={busy} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account?</Text>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.link}>Sign in</Text>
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

