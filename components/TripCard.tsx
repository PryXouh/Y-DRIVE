import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Typography, Spacing, Radii } from '../constants/theme';
import { Avatar } from './Avatar';

interface TripCardProps {
  driverName: string;
  driverPromo: string;
  driverRating: number;
  driverAvatar: string;
  driverAvatarColor: string;
  from: string;
  fromTime: string;
  to: string;
  toTime: string;
  price: number;
  seats: number;
  seatsLeft: number;
  eventName?: string | null;
  eventColor?: string | null;
  onPress?: () => void;
}

export function TripCard({
  driverName, driverPromo, driverRating,
  driverAvatar, driverAvatarColor,
  from, fromTime, to, toTime,
  price, seats, seatsLeft,
  eventName, eventColor,
  onPress,
}: TripCardProps) {
  const seatsTaken = seats - seatsLeft;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.88}
    >
      {/* Header: conducteur + prix */}
      <View style={styles.header}>
        <View style={styles.driverRow}>
          <Avatar initials={driverAvatar} color={driverAvatarColor} size={42} />
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>{driverName}</Text>
            <View style={styles.driverMeta}>
              <Text style={styles.promoText}>{driverPromo}</Text>
              <View style={styles.dot} />
              <Text style={styles.ratingText}>★ {driverRating}</Text>
            </View>
          </View>
        </View>
        <View style={styles.priceBlock}>
          <Text style={styles.priceAmount}>
            {price === 0 ? 'Gratuit' : `${price}€`}
          </Text>
          {price > 0 && <Text style={styles.priceLabel}>/ pers.</Text>}
        </View>
      </View>

      {/* Séparateur */}
      <View style={styles.divider} />

      {/* Route */}
      <View style={styles.route}>
        <View style={styles.routeTimeline}>
          <View style={styles.routeDotFrom} />
          <View style={styles.routeLine} />
          <View style={styles.routeDotTo} />
        </View>
        <View style={styles.routePoints}>
          <View style={styles.routePoint}>
            <Text style={styles.routeTime}>{fromTime}</Text>
            <Text style={styles.routePlace} numberOfLines={1}>{from}</Text>
          </View>
          <View style={styles.routePoint}>
            <Text style={styles.routeTime}>{toTime}</Text>
            <Text style={styles.routePlace} numberOfLines={1}>{to}</Text>
          </View>
        </View>
      </View>

      {/* Footer: places + event tag */}
      <View style={styles.footer}>
        <View style={styles.seatsRow}>
          {Array.from({ length: seats }).map((_, i) => (
            <View
              key={i}
              style={[
                styles.seatIcon,
                i < seatsTaken
                  ? styles.seatTaken
                  : styles.seatFree,
              ]}
            >
              <View style={[
                styles.seatHead,
                i < seatsTaken ? styles.seatHeadTaken : styles.seatHeadFree,
              ]} />
            </View>
          ))}
          <Text style={styles.seatsText}>
            {seatsLeft}/{seats} libre{seatsLeft > 1 ? 's' : ''}
          </Text>
        </View>

        {eventName ? (
          <View style={[styles.eventTag, { backgroundColor: (eventColor ?? Colors.violet) + '20', borderColor: (eventColor ?? Colors.violet) + '50' }]}>
            <Text style={[styles.eventTagText, { color: eventColor ?? Colors.violet }]}>
              {eventName}
            </Text>
          </View>
        ) : (
          <View style={styles.regularTag}>
            <Text style={styles.regularTagText}>Trajet régulier</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface2,
    borderRadius: Radii.lg,
    borderWidth: 0.5,
    borderColor: Colors.border,
    padding: Spacing.base,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  driverRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    flex: 1,
  },
  driverInfo: {
    flex: 1,
    gap: 3,
  },
  driverName: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.white,
  },
  driverMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  promoText: {
    fontSize: Typography.sm,
    color: Colors.gray400,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.gray600,
  },
  ratingText: {
    fontSize: Typography.sm,
    color: Colors.warning,
    fontWeight: Typography.medium,
  },
  priceBlock: {
    alignItems: 'flex-end',
  },
  priceAmount: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.white,
  },
  priceLabel: {
    fontSize: Typography.xs,
    color: Colors.gray400,
  },
  divider: {
    height: 0.5,
    backgroundColor: Colors.border,
    marginBottom: Spacing.md,
  },
  route: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.md,
  },
  routeTimeline: {
    alignItems: 'center',
    paddingTop: 4,
    width: 12,
  },
  routeDotFrom: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.info,
  },
  routeLine: {
    width: 1.5,
    flex: 1,
    backgroundColor: Colors.border,
    marginVertical: 3,
    minHeight: 20,
  },
  routeDotTo: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.danger,
  },
  routePoints: {
    flex: 1,
    gap: 14,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: Spacing.md,
  },
  routeTime: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.white,
    minWidth: 48,
  },
  routePlace: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.md,
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
  },
  seatsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  seatIcon: {
    width: 18,
    height: 18,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
  },
  seatTaken: {
    backgroundColor: Colors.surface3,
    borderColor: Colors.borderLight,
  },
  seatFree: {
    backgroundColor: 'transparent',
    borderColor: Colors.border,
  },
  seatHead: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  seatHeadTaken: {
    backgroundColor: Colors.gray400,
  },
  seatHeadFree: {
    backgroundColor: Colors.border,
  },
  seatsText: {
    fontSize: Typography.xs,
    color: Colors.gray400,
    marginLeft: 4,
    fontWeight: Typography.medium,
  },
  eventTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    borderWidth: 0.5,
  },
  eventTagText: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
  },
  regularTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.full,
    backgroundColor: Colors.surface3,
    borderWidth: 0.5,
    borderColor: Colors.border,
  },
  regularTagText: {
    fontSize: Typography.xs,
    color: Colors.gray400,
    fontWeight: Typography.medium,
  },
});
