import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { Colors, Typography, Spacing, Radii } from '../constants/theme';
import { EVENTS } from '../constants/data';

export default function NewTripScreen() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [time, setTime] = useState('');
  const [seats, setSeats] = useState(3);
  const [price, setPrice] = useState('0');
  const [selectedEvent, setSelectedEvent] = useState<string | null>(null);

  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.headerSafe}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Nouveau trajet</Text>
          <Text style={styles.headerSub}>Partagez votre véhicule avec vos camarades</Text>
        </View>
      </SafeAreaView>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        {/* Route */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>📍 Itinéraire</Text>

          <View style={styles.routeInputBlock}>
            <View style={styles.routeTimeline}>
              <View style={styles.dotFrom} />
              <View style={styles.routeLine} />
              <View style={styles.dotTo} />
            </View>
            <View style={styles.routeInputs}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Départ</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: Campus Ynov, MSA"
                  placeholderTextColor={Colors.gray600}
                  value={from}
                  onChangeText={setFrom}
                />
              </View>
              <View style={styles.inputSep} />
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Arrivée</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Ex: Rouen centre"
                  placeholderTextColor={Colors.gray600}
                  value={to}
                  onChangeText={setTo}
                />
              </View>
            </View>
          </View>
        </View>

        {/* Date & heure */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🕐 Date & heure</Text>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Heure de départ</Text>
            <TextInput
              style={styles.input}
              placeholder="Ex: 18h30"
              placeholderTextColor={Colors.gray600}
              value={time}
              onChangeText={setTime}
            />
          </View>
        </View>

        {/* Sièges */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>💺 Places disponibles</Text>
          <View style={styles.seatsRow}>
            <TouchableOpacity
              style={styles.seatBtn}
              onPress={() => setSeats(Math.max(1, seats - 1))}
              activeOpacity={0.75}
            >
              <Text style={styles.seatBtnText}>−</Text>
            </TouchableOpacity>
            <View style={styles.seatsDisplay}>
              <Text style={styles.seatsNum}>{seats}</Text>
              <Text style={styles.seatsLabel}>place{seats > 1 ? 's' : ''}</Text>
            </View>
            <TouchableOpacity
              style={styles.seatBtn}
              onPress={() => setSeats(Math.min(7, seats + 1))}
              activeOpacity={0.75}
            >
              <Text style={styles.seatBtnText}>＋</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Prix */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>💶 Participation aux frais</Text>
          <Text style={styles.cardSub}>
            Le covoiturage entre particuliers est limité au partage des frais réels.
          </Text>
          <View style={styles.priceRow}>
            {['0', '1', '1.5', '2', '3'].map((p) => (
              <TouchableOpacity
                key={p}
                style={[styles.priceOption, price === p && styles.priceOptionActive]}
                onPress={() => setPrice(p)}
                activeOpacity={0.8}
              >
                <Text style={[styles.priceOptionText, price === p && styles.priceOptionTextActive]}>
                  {p === '0' ? 'Gratuit' : `${p}€`}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Lier à un événement */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>🎉 Lier à un événement BDE</Text>
          <Text style={styles.cardSub}>Optionnel — aide les passagers à trouver le bon trajet</Text>
          <View style={styles.eventsGrid}>
            <TouchableOpacity
              style={[styles.eventOption, selectedEvent === null && styles.eventOptionActive]}
              onPress={() => setSelectedEvent(null)}
              activeOpacity={0.8}
            >
              <Text style={[styles.eventOptionText, selectedEvent === null && styles.eventOptionTextActive]}>
                Aucun
              </Text>
            </TouchableOpacity>
            {EVENTS.map((ev) => (
              <TouchableOpacity
                key={ev.id}
                style={[
                  styles.eventOption,
                  selectedEvent === ev.id && {
                    backgroundColor: ev.color + '20',
                    borderColor: ev.color + '60',
                  },
                ]}
                onPress={() => setSelectedEvent(ev.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.eventOptionEmoji}>{ev.emoji}</Text>
                <Text style={[
                  styles.eventOptionText,
                  selectedEvent === ev.id && { color: ev.color, fontWeight: Typography.semibold },
                ]}>
                  {ev.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Submit */}
        <TouchableOpacity style={styles.submitBtn} activeOpacity={0.85}>
          <Text style={styles.submitText}>Publier le trajet</Text>
        </TouchableOpacity>

        <View style={{ height: Spacing.xxxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surface1 },
  headerSafe: { backgroundColor: Colors.navy },
  header: {
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.base,
    paddingBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: Typography.xxl,
    fontWeight: Typography.extrabold,
    color: Colors.white,
  },
  headerSub: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    marginTop: 2,
  },
  scroll: { flex: 1 },
  content: { padding: Spacing.base, gap: Spacing.md },

  card: {
    backgroundColor: Colors.surface2,
    borderRadius: Radii.lg,
    borderWidth: 0.5,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: Spacing.md,
  },
  cardTitle: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.white,
  },
  cardSub: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    marginTop: -Spacing.sm,
  },

  routeInputBlock: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'stretch',
  },
  routeTimeline: {
    alignItems: 'center',
    paddingTop: 28,
    width: 14,
  },
  dotFrom: {
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: Colors.info,
  },
  routeLine: {
    width: 1.5, flex: 1,
    backgroundColor: Colors.border,
    marginVertical: 4,
    minHeight: 24,
  },
  dotTo: {
    width: 10, height: 10, borderRadius: 5,
    backgroundColor: Colors.danger,
  },
  routeInputs: { flex: 1, gap: 0 },
  inputSep: {
    height: 0.5,
    backgroundColor: Colors.border,
    marginVertical: Spacing.sm,
  },

  inputGroup: { gap: 5 },
  inputLabel: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    color: Colors.gray400,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    fontSize: Typography.base,
    color: Colors.white,
    paddingVertical: 8,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.surface3,
    borderRadius: Radii.md,
    borderWidth: 0.5,
    borderColor: Colors.border,
  },

  seatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xl,
  },
  seatBtn: {
    width: 44, height: 44,
    borderRadius: Radii.md,
    backgroundColor: Colors.surface3,
    borderWidth: 0.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  seatBtnText: {
    fontSize: Typography.xl,
    color: Colors.white,
    fontWeight: Typography.bold,
  },
  seatsDisplay: { alignItems: 'center' },
  seatsNum: {
    fontSize: Typography.xxxl,
    fontWeight: Typography.extrabold,
    color: Colors.white,
  },
  seatsLabel: {
    fontSize: Typography.sm,
    color: Colors.gray400,
  },

  priceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  priceOption: {
    paddingHorizontal: Spacing.base,
    paddingVertical: 8,
    borderRadius: Radii.full,
    backgroundColor: Colors.surface3,
    borderWidth: 0.5,
    borderColor: Colors.border,
  },
  priceOptionActive: {
    backgroundColor: Colors.violetBg,
    borderColor: Colors.violet + '70',
  },
  priceOptionText: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    fontWeight: Typography.medium,
  },
  priceOptionTextActive: {
    color: Colors.violetLight,
    fontWeight: Typography.semibold,
  },

  eventsGrid: { gap: Spacing.sm },
  eventOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.base,
    paddingVertical: 10,
    borderRadius: Radii.md,
    backgroundColor: Colors.surface3,
    borderWidth: 0.5,
    borderColor: Colors.border,
  },
  eventOptionActive: {
    backgroundColor: Colors.violetBg,
    borderColor: Colors.violet + '60',
  },
  eventOptionEmoji: { fontSize: 16 },
  eventOptionText: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    fontWeight: Typography.medium,
  },
  eventOptionTextActive: {
    color: Colors.violetLight,
    fontWeight: Typography.semibold,
  },

  submitBtn: {
    backgroundColor: Colors.violet,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.base,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  submitText: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.white,
    letterSpacing: 0.2,
  },
});
