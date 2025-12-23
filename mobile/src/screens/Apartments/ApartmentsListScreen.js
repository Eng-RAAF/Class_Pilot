import React, { useCallback, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Screen } from '../../components/Screen';
import { Card } from '../../components/Card';
import { colors } from '../../theme/colors';
import { listApartments } from '../../data/mockDb';

export default function ApartmentsListScreen({ navigation }) {
  const [items, setItems] = useState(() => listApartments());

  const refresh = useCallback(() => setItems(listApartments()), []);

  useFocusEffect(
    useCallback(() => {
      refresh();
    }, [refresh])
  );

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Apartments</Text>
        <Pressable onPress={() => navigation.navigate('AddApartment')} style={styles.addBtn}>
          <Text style={styles.addText}>+ Add</Text>
        </Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={(x) => x.id}
        contentContainerStyle={{ gap: 12, paddingTop: 12, paddingBottom: 20 }}
        renderItem={({ item }) => (
          <Card onPress={() => navigation.navigate('ApartmentDetail', { apartmentId: item.id })}>
            <View style={styles.row}>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.meta}>
                  Unit {item.unit || '—'} • {item.bedrooms} BR • ${item.rent}/mo
                </Text>
              </View>
              <Text style={[styles.badge, item.status === 'occupied' ? styles.occupied : styles.vacant]}>
                {item.status}
              </Text>
            </View>
          </Card>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No apartments yet. Tap “Add” to create your first unit.</Text>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { color: colors.text, fontSize: 22, fontWeight: '800' },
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
  occupied: { backgroundColor: 'rgba(51,214,159,0.15)', color: colors.success },
  vacant: { backgroundColor: 'rgba(255,176,32,0.14)', color: colors.warning },
  empty: { color: colors.muted, marginTop: 16, lineHeight: 20 },
});

