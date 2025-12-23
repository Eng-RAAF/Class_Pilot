import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Card } from '../../components/Card';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';
import { listApartments, listMaintenance } from '../../data/mockDb';

export default function DashboardScreen({ navigation }) {
  const stats = useMemo(() => {
    const apts = listApartments();
    const maint = listMaintenance();
    const occupied = apts.filter((a) => a.status === 'occupied').length;
    const vacant = apts.filter((a) => a.status === 'vacant').length;
    const open = maint.filter((m) => m.status === 'open').length;
    const inProgress = maint.filter((m) => m.status === 'in_progress').length;
    return { apartments: apts.length, occupied, vacant, open, inProgress };
  }, []);

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Overview of units and requests</Text>
      </View>

      <View style={styles.grid}>
        <Card style={styles.kpi}>
          <Text style={styles.kpiValue}>{stats.apartments}</Text>
          <Text style={styles.kpiLabel}>Apartments</Text>
        </Card>
        <Card style={styles.kpi}>
          <Text style={styles.kpiValue}>{stats.occupied}</Text>
          <Text style={styles.kpiLabel}>Occupied</Text>
        </Card>
        <Card style={styles.kpi}>
          <Text style={styles.kpiValue}>{stats.vacant}</Text>
          <Text style={styles.kpiLabel}>Vacant</Text>
        </Card>
        <Card style={styles.kpi}>
          <Text style={styles.kpiValue}>{stats.open + stats.inProgress}</Text>
          <Text style={styles.kpiLabel}>Maintenance</Text>
        </Card>
      </View>

      <View style={styles.actions}>
        <PrimaryButton
          title="View apartments"
          onPress={() => navigation.navigate('ApartmentsTab')}
        />
        <PrimaryButton
          title="Maintenance requests"
          onPress={() => navigation.navigate('MaintenanceTab')}
        />
        <PrimaryButton title="Messages" onPress={() => navigation.navigate('MessagesTab')} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 8, gap: 8 },
  title: { color: colors.text, fontSize: 26, fontWeight: '800' },
  subtitle: { color: colors.muted },
  grid: { marginTop: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  kpi: { width: '47%', gap: 6 },
  kpiValue: { color: colors.text, fontSize: 26, fontWeight: '800' },
  kpiLabel: { color: colors.muted, fontSize: 12, fontWeight: '700' },
  actions: { marginTop: 16, gap: 10 },
});

