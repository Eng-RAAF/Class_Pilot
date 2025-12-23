import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { Field } from '../../components/Field';
import { PrimaryButton } from '../../components/PrimaryButton';
import { colors } from '../../theme/colors';
import { addApartment } from '../../data/mockDb';

export default function AddApartmentScreen({ navigation }) {
  const [name, setName] = useState('');
  const [unit, setUnit] = useState('');
  const [bedrooms, setBedrooms] = useState('2');
  const [rent, setRent] = useState('1200');
  const [status, setStatus] = useState('vacant');

  function save() {
    const apt = addApartment({ name, unit, bedrooms, rent, status });
    navigation.replace('ApartmentDetail', { apartmentId: apt.id });
  }

  return (
    <Screen>
      <View style={{ gap: 14 }}>
        <Field label="Building / Apartment name" value={name} onChangeText={setName} placeholder="e.g., Sunset Apartments" autoCapitalize="words" />
        <Field label="Unit" value={unit} onChangeText={setUnit} placeholder="e.g., A-12" autoCapitalize="characters" />
        <Field label="Bedrooms" value={bedrooms} onChangeText={setBedrooms} placeholder="2" keyboardType="number-pad" />
        <Field label="Monthly rent" value={rent} onChangeText={setRent} placeholder="1200" keyboardType="number-pad" />

        <View style={{ gap: 8 }}>
          <Text style={styles.label}>Status</Text>
          <View style={styles.pills}>
            <Pill title="vacant" active={status === 'vacant'} onPress={() => setStatus('vacant')} />
            <Pill
              title="occupied"
              active={status === 'occupied'}
              onPress={() => setStatus('occupied')}
            />
          </View>
        </View>

        <PrimaryButton title="Save apartment" onPress={save} />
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
});

