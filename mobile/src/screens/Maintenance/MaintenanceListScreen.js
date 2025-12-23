import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Screen } from '../../components/Screen';
import { Card } from '../../components/Card';
import { colors } from '../../theme/colors';
import { getApartment, listMaintenance } from '../../data/mockDb';

export default function MaintenanceListScreen({ navigation }) {
  const [items, setItems] = useState(() => listMaintenance());

  const refresh = useCallback(() => setItems(listMaintenance()), []);
  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  const counts = useMemo(() => {
    const open = items.filter((m) => m.status === 'open').length;
    const inProgress = items.filter((m) => m.status === 'in_progress').length;
    return { open, inProgress };
  }, [items]);

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Maintenance</Text>
          <Text style={styles.subtitle}>
            Open {counts.open} • In progress {counts.inProgress}
          </Text>
        </View>
        <Pressable onPress={() => navigation.navigate('NewMaintenance')} style={styles.addBtn}>
          <Text style={styles.addText}>+ New</Text>
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(x) => x.id}
        contentContainerStyle={{ gap: 12, paddingTop: 12, paddingBottom: 20 }}
        renderItem={({ item }) => {
          const apt = getApartment(item.apartmentId);
          return (
            <Card onPress={() => navigation.navigate('MaintenanceDetail', { requestId: item.id })}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.title}</Text>
                  <Text style={styles.meta}>
                    {apt ? `${apt.name} • ${apt.unit || '—'}` : 'Unknown unit'} • {item.priority}
                  </Text>
                </View>
                <Text style={[styles.badge, badgeStyle(item.status)]}>{item.status}</Text>
              </View>
            </Card>
          );
        }}
        ListEmptyComponent={<Text style={styles.empty}>No maintenance requests yet.</Text>}
      />
    </Screen>
  );
}

function badgeStyle(status) {
  if (status === 'resolved') return styles.resolved;
  if (status === 'in_progress') return styles.progress;
  return styles.open;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: colors.text, fontSize: 22, fontWeight: '800' },
  subtitle: { color: colors.muted, marginTop: 4 },
  addBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  addText: { color: colors.text, fontWeight: '800' },
  row: { flexDirection: 'row', gap: 12, alignItems: 'center' },
  name: { color: colors.text, fontSize: 16, fontWeight: '800' },
  meta: { color: colors.muted, marginTop: 4 },
  badge: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    overflow: 'hidden',
    fontWeight: '800',
    fontSize: 12,
  },
  open: { backgroundColor: 'rgba(255,92,122,0.14)', color: colors.danger },
  progress: { backgroundColor: 'rgba(255,176,32,0.14)', color: colors.warning },
  resolved: { backgroundColor: 'rgba(51,214,159,0.15)', color: colors.success },
  empty: { color: colors.muted, marginTop: 16, lineHeight: 20 },
});

