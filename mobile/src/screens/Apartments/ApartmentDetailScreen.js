import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';
import { getApartment, listMaintenance, listTenantsByApartment } from '../../data/mockDb';

export default function ApartmentDetailScreen({ route, navigation }) {
  const { apartmentId } = route.params;

  const data = useMemo(() => {
    const apt = getApartment(apartmentId);
    const tenants = listTenantsByApartment(apartmentId);
    const openReqs = listMaintenance().filter((m) => m.apartmentId === apartmentId && m.status !== 'resolved');
    return { apt, tenants, openReqs };
  }, [apartmentId]);

  if (!data.apt) {
    return (
      <Screen>
        <Text style={styles.title}>Apartment not found.</Text>
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>{data.apt.name}</Text>
        <Text style={styles.subtitle}>
          Unit {data.apt.unit || '—'} • {data.apt.bedrooms} BR • ${data.apt.rent}/mo • {data.apt.status}
        </Text>

        <Card style={{ marginTop: 14 }}>
          <Text style={styles.sectionTitle}>Tenants</Text>
          {data.tenants.length ? (
            data.tenants.map((t) => (
              <View key={t.id} style={styles.row}>
                <Text style={styles.rowMain}>{t.name}</Text>
                <Text style={styles.rowMeta}>{t.phone}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.empty}>No tenants assigned yet.</Text>
          )}
        </Card>

        <Card style={{ marginTop: 12 }}>
          <Text style={styles.sectionTitle}>Open maintenance</Text>
          {data.openReqs.length ? (
            data.openReqs.slice(0, 3).map((m) => (
              <View key={m.id} style={styles.row}>
                <Text style={styles.rowMain}>{m.title}</Text>
                <Text style={styles.rowMeta}>
                  {m.priority} • {m.status}
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.empty}>No open requests.</Text>
          )}
        </Card>

        <View style={{ marginTop: 14, gap: 10 }}>
          <PrimaryButton
            title="Create maintenance request"
            onPress={() =>
              navigation.navigate('MaintenanceTab', {
                screen: 'NewMaintenance',
                params: { apartmentId },
              })
            }
          />
          <PrimaryButton title="Message tenant" onPress={() => navigation.navigate('MessagesTab')} />
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 20 },
  title: { color: colors.text, fontSize: 24, fontWeight: '900' },
  subtitle: { color: colors.muted, marginTop: 6, lineHeight: 20 },
  sectionTitle: { color: colors.text, fontWeight: '800', marginBottom: 10 },
  row: { gap: 4, paddingVertical: 8, borderTopWidth: 1, borderTopColor: colors.border },
  rowMain: { color: colors.text, fontWeight: '800' },
  rowMeta: { color: colors.muted, fontSize: 12 },
  empty: { color: colors.muted, lineHeight: 20 },
});

