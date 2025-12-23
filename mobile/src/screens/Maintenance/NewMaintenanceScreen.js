import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Field } from '../../components/Field';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';
import { addMaintenance, getApartment, listApartments } from '../../data/mockDb';

export default function NewMaintenanceScreen({ route, navigation }) {
  const apartmentIdFromRoute = route?.params?.apartmentId;
  const apartments = useMemo(() => listApartments(), []);
  const [apartmentId, setApartmentId] = useState(apartmentIdFromRoute || apartments[0]?.id);
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState('medium');

  const apt = apartmentId ? getApartment(apartmentId) : null;

  function save() {
    const req = addMaintenance({ apartmentId, title, notes, priority });
    navigation.replace('MaintenanceDetail', { requestId: req.id });
  }

  return (
    <Screen>
      <View style={{ gap: 14 }}>
        <View style={{ gap: 8 }}>
          <Text style={styles.label}>Apartment</Text>
          <View style={styles.selectWrap}>
            {apartments.map((a) => (
              <Pressable
                key={a.id}
                onPress={() => setApartmentId(a.id)}
                style={[styles.selectItem, apartmentId === a.id ? styles.selectActive : null]}
              >
                <Text style={[styles.selectText, apartmentId === a.id ? styles.selectTextActive : null]}>
                  {a.name} • {a.unit || '—'}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <Field label="Title" value={title} onChangeText={setTitle} placeholder="e.g., Water heater issue" autoCapitalize="sentences" />
        <Field label="Notes" value={notes} onChangeText={setNotes} placeholder="Extra details…" autoCapitalize="sentences" />

        <View style={{ gap: 8 }}>
          <Text style={styles.label}>Priority</Text>
          <View style={styles.pills}>
            <Pill title="low" active={priority === 'low'} onPress={() => setPriority('low')} />
            <Pill title="medium" active={priority === 'medium'} onPress={() => setPriority('medium')} />
            <Pill title="high" active={priority === 'high'} onPress={() => setPriority('high')} />
          </View>
        </View>

        <Text style={styles.hint}>
          Creating for: <Text style={{ color: colors.text, fontWeight: '800' }}>{apt ? `${apt.name} (${apt.unit || '—'})` : '—'}</Text>
        </Text>
        <PrimaryButton title="Create request" onPress={save} />
      </View>
    </Screen>
  );
}

function Pill({ title, active, onPress }) {
  return (
    <Pressable onPress={onPress} style={[styles.pill, active ? styles.pillActive : null]}>
      <Text style={[styles.pillText, active ? styles.pillTextActive : null]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  label: { color: colors.muted, fontSize: 12, fontWeight: '600' },
  hint: { color: colors.muted, fontSize: 12, lineHeight: 18 },
  pills: { flexDirection: 'row', gap: 10 },
  pill: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface2,
    alignItems: 'center',
  },
  pillActive: { backgroundColor: 'rgba(109,140,255,0.18)', borderColor: 'rgba(109,140,255,0.55)' },
  pillText: { color: colors.muted, fontWeight: '800' },
  pillTextActive: { color: colors.text },
  selectWrap: { gap: 8 },
  selectItem: {
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface2,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  selectActive: { borderColor: 'rgba(109,140,255,0.55)', backgroundColor: 'rgba(109,140,255,0.14)' },
  selectText: { color: colors.muted, fontWeight: '700' },
  selectTextActive: { color: colors.text },
});

