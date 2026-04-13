import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { Colors, Typography, Spacing, Radii } from '../constants/theme';
import { EVENTS, TRIPS } from '../constants/data';
import { TripCard } from '../components/TripCard';

export default function EventsScreen() {
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.headerSafe}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Événements BDE</Text>
          <Text style={styles.headerSub}>Ynov Rouen · 2025</Text>
        </View>
      </SafeAreaView>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {EVENTS.map((event) => {
          const relatedTrips = TRIPS.filter((t) => t.eventId === event.id);
          const fillPercent = ((event.spotsTotal - event.spotsLeft) / event.spotsTotal) * 100;

          return (
            <View key={event.id} style={styles.eventBlock}>
              {/* Event Hero Card */}
              <TouchableOpacity
                style={[styles.eventHero, { borderColor: event.color + '40' }]}
                activeOpacity={0.88}
              >
                {/* Left accent */}
                <View style={[styles.heroAccent, { backgroundColor: event.color }]} />

                <View style={styles.heroContent}>
                  <View style={styles.heroTop}>
                    <View style={[styles.heroEmoji, { backgroundColor: event.color + '20' }]}>
                      <Text style={styles.emojiText}>{event.emoji}</Text>
                    </View>
                    <View style={styles.heroInfo}>
                      <Text style={styles.heroName}>{event.name}</Text>
                      <Text style={styles.heroDate}>{event.date} · {event.time}</Text>
                      <Text style={styles.heroLocation}>{event.location}</Text>
                    </View>
                  </View>

                  {/* Progress */}
                  <View style={styles.progressRow}>
                    <View style={styles.progressBg}>
                      <View
                        style={[
                          styles.progressFill,
                          { width: `${fillPercent}%` as any, backgroundColor: event.color },
                        ]}
                      />
                    </View>
                    <Text style={[styles.progressLabel, { color: event.color }]}>
                      {event.spotsLeft} trajets dispo
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>

              {/* Related trips */}
              {relatedTrips.length > 0 ? (
                <View style={styles.tripsBlock}>
                  <Text style={styles.tripsLabel}>
                    {relatedTrips.length} trajet{relatedTrips.length > 1 ? 's' : ''} pour cet événement
                  </Text>
                  {relatedTrips.map((trip) => (
                    <TripCard key={trip.id} {...trip} onPress={() => {}} />
                  ))}
                </View>
              ) : (
                <View style={styles.emptyTrips}>
                  <Text style={styles.emptyIcon}>🚗</Text>
                  <Text style={styles.emptyText}>Aucun trajet proposé pour le moment</Text>
                  <TouchableOpacity
                    style={[styles.proposeBtn, { borderColor: event.color + '60' }]}
                    activeOpacity={0.8}
                  >
                    <Text style={[styles.proposeBtnText, { color: event.color }]}>
                      Proposer un trajet
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          );
        })}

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
  content: { padding: Spacing.base, gap: Spacing.xxl },

  eventBlock: { gap: Spacing.md },

  eventHero: {
    backgroundColor: Colors.surface2,
    borderRadius: Radii.lg,
    borderWidth: 1,
    flexDirection: 'row',
    overflow: 'hidden',
  },
  heroAccent: {
    width: 4,
  },
  heroContent: {
    flex: 1,
    padding: Spacing.base,
    gap: Spacing.md,
  },
  heroTop: {
    flexDirection: 'row',
    gap: Spacing.md,
    alignItems: 'flex-start',
  },
  heroEmoji: {
    width: 48,
    height: 48,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiText: { fontSize: 22 },
  heroInfo: { flex: 1, gap: 3 },
  heroName: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.white,
  },
  heroDate: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    fontWeight: Typography.medium,
  },
  heroLocation: {
    fontSize: Typography.sm,
    color: Colors.gray400,
  },
  progressRow: {
    gap: 6,
  },
  progressBg: {
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: 4,
    borderRadius: Radii.full,
  },
  progressLabel: {
    fontSize: Typography.xs,
    fontWeight: Typography.medium,
  },

  tripsBlock: { gap: Spacing.sm },
  tripsLabel: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    fontWeight: Typography.medium,
    marginBottom: 2,
  },

  emptyTrips: {
    backgroundColor: Colors.surface2,
    borderRadius: Radii.lg,
    borderWidth: 0.5,
    borderColor: Colors.border,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  emptyIcon: { fontSize: 28 },
  emptyText: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    textAlign: 'center',
  },
  proposeBtn: {
    marginTop: Spacing.sm,
    paddingHorizontal: Spacing.base,
    paddingVertical: 8,
    borderRadius: Radii.full,
    borderWidth: 1,
  },
  proposeBtnText: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
  },
});
