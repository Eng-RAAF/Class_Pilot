import React, { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';
import { getApartment, getMaintenance, setMaintenanceStatus } from '../../data/mockDb';

export default function MaintenanceDetailScreen({ route, navigation }) {
  const { requestId } = route.params;
  const [status, setStatus] = useState(null);

  const m = useMemo(() => getMaintenance(requestId), [requestId]);
  const apt = useMemo(() => (m ? getApartment(m.apartmentId) : null), [m]);

  if (!m) {
    return (
      <Screen>
        <Text style={styles.title}>Request not found.</Text>
      </Screen>
    );
  }

  const currentStatus = status || m.status;

  return (
    <Screen>
      <Text style={styles.title}>{m.title}</Text>
      <Text style={styles.subtitle}>
        {apt ? `${apt.name} • Unit ${apt.unit || '—'}` : 'Unknown unit'} • {m.priority} • {currentStatus}
      </Text>

      <Card style={{ marginTop: 14 }}>
        <Text style={styles.sectionTitle}>Notes</Text>
        <Text style={styles.body}>{m.notes || '—'}</Text>
      </Card>

      <View style={{ marginTop: 14, gap: 10 }}>
        {currentStatus !== 'resolved' ? (
          <>
            <PrimaryButton
              title="Mark in progress"
              onPress={() => {
                setMaintenanceStatus(requestId, 'in_progress');
                setStatus('in_progress');
              }}
            />
            <PrimaryButton
              title="Mark resolved"
              onPress={() => {
                setMaintenanceStatus(requestId, 'resolved');
                setStatus('resolved');
                navigation.goBack();
              }}
            />
          </>
        ) : (
          <PrimaryButton title="Back" onPress={() => navigation.goBack()} />
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 24, fontWeight: '900' },
  subtitle: { color: colors.muted, marginTop: 6, lineHeight: 20 },
  sectionTitle: { color: colors.text, fontWeight: '800', marginBottom: 8 },
  body: { color: colors.muted, lineHeight: 20 },
});

