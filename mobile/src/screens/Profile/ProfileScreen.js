import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';
import { useAuth } from '../../storage/AuthContext';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  return (
    <Screen>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>Account and app settings</Text>

      <Card style={{ marginTop: 14, gap: 8 }}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user?.name || '—'}</Text>
        <View style={styles.sep} />
        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{user?.email || '—'}</Text>
        <View style={styles.sep} />
        <Text style={styles.label}>Role</Text>
        <Text style={styles.value}>{user?.role || '—'}</Text>
      </Card>

      <View style={{ marginTop: 14 }}>
        <PrimaryButton title="Sign out" onPress={signOut} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 22, fontWeight: '800' },
  subtitle: { color: colors.muted, marginTop: 6 },
  label: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  value: { color: colors.text, fontSize: 16, fontWeight: '800' },
  sep: { height: 1, backgroundColor: colors.border, marginVertical: 10 },
});

