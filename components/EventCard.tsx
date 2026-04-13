import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography, Spacing, Radii } from '../constants/theme';

interface EventCardProps {
  name: string;
  date: string;
  time: string;
  location: string;
  spotsLeft: number;
  spotsTotal: number;
  color: string;
  emoji: string;
  onPress?: () => void;
}

export function EventCard({
  name, date, time, location,
  spotsLeft, spotsTotal, color, emoji, onPress,
}: EventCardProps) {
  const fillPercent = ((spotsTotal - spotsLeft) / spotsTotal) * 100;
  const isAlmostFull = spotsLeft <= 5;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {/* Accent top border */}
      <View style={[styles.topBar, { backgroundColor: color }]} />

      <View style={styles.inner}>
        {/* Emoji badge */}
        <View style={[styles.emojiBadge, { backgroundColor: color + '20' }]}>
          <Text style={styles.emoji}>{emoji}</Text>
        </View>

        {/* Date badge */}
        <View style={[styles.dateBadge, { backgroundColor: color + '18', borderColor: color + '40' }]}>
          <Text style={[styles.dateText, { color }]}>{date}</Text>
        </View>

        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        <Text style={styles.time}>{time}</Text>
        <Text style={styles.location} numberOfLines={1}>{location}</Text>

        {/* Progress bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${fillPercent}%` as any, backgroundColor: color }]} />
          </View>
          <Text style={[styles.spotsText, isAlmostFull && { color: Colors.warning }]}>
            {spotsLeft} place{spotsLeft > 1 ? 's' : ''}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 175,
    backgroundColor: Colors.surface2,
    borderRadius: Radii.lg,
    borderWidth: 0.5,
    borderColor: Colors.border,
    overflow: 'hidden',
    marginRight: Spacing.md,
  },
  topBar: {
    height: 3,
    width: '100%',
  },
  inner: {
    padding: Spacing.base,
    gap: 6,
  },
  emojiBadge: {
    width: 36,
    height: 36,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  emoji: {
    fontSize: 18,
  },
  dateBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radii.full,
    borderWidth: 0.5,
  },
  dateText: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    letterSpacing: 0.2,
  },
  name: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.white,
    marginTop: 2,
  },
  time: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    fontWeight: Typography.medium,
  },
  location: {
    fontSize: Typography.sm,
    color: Colors.gray400,
  },
  progressSection: {
    marginTop: 6,
    gap: 5,
  },
  progressBg: {
    height: 3,
    backgroundColor: Colors.border,
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  progressFill: {
    height: 3,
    borderRadius: Radii.full,
  },
  spotsText: {
    fontSize: Typography.xs,
    color: Colors.gray400,
    fontWeight: Typography.medium,
  },
});
