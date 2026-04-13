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
import { CURRENT_USER, TRIPS } from '../constants/data';
import { Avatar } from '../components/Avatar';

const MY_TRIPS = TRIPS.slice(0, 2);

const MENU_ITEMS = [
  { icon: '🚗', label: 'Mes trajets proposés', count: 4 },
  { icon: '🎟️', label: 'Mes réservations', count: 2 },
  { icon: '⭐', label: 'Mes avis', count: 7 },
  { icon: '🔔', label: 'Notifications', count: 3 },
  { icon: '⚙️', label: 'Paramètres', count: 0 },
  { icon: '📄', label: 'Conditions d\'utilisation', count: 0 },
];

export default function ProfileScreen() {
  return (
    <View style={styles.root}>
      <SafeAreaView style={styles.headerSafe}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Mon profil</Text>
          <TouchableOpacity style={styles.editBtn} activeOpacity={0.75}>
            <Text style={styles.editBtnText}>Modifier</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Profile card */}
        <View style={styles.profileCard}>
          <View style={styles.profileTop}>
            <Avatar initials={CURRENT_USER.avatar} color={Colors.violet} size={72} />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName}>{CURRENT_USER.name}</Text>
              <Text style={styles.profilePromo}>{CURRENT_USER.promo}</Text>
              <View style={styles.ratingRow}>
                <Text style={styles.star}>★</Text>
                <Text style={styles.ratingNum}>{CURRENT_USER.rating}</Text>
                <Text style={styles.ratingTotal}>· {CURRENT_USER.tripsCount} trajets</Text>
              </View>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNum}>12</Text>
              <Text style={styles.statLabel}>Trajets</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>48</Text>
              <Text style={styles.statLabel}>Passagers</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNum}>4.9</Text>
              <Text style={styles.statLabel}>Note moy.</Text>
            </View>
          </View>

          {/* Badge vérifié */}
          <View style={styles.verifiedBadge}>
            <Text style={styles.verifiedIcon}>✓</Text>
            <Text style={styles.verifiedText}>Étudiant Ynov vérifié · @ynov.com</Text>
          </View>
        </View>

        {/* Menu */}
        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, i) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuItem,
                i === MENU_ITEMS.length - 1 && styles.menuItemLast,
              ]}
              activeOpacity={0.75}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
              <View style={styles.menuRight}>
                {item.count > 0 && (
                  <View style={styles.menuBadge}>
                    <Text style={styles.menuBadgeText}>{item.count}</Text>
                  </View>
                )}
                <Text style={styles.menuArrow}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Sign out */}
        <TouchableOpacity style={styles.signOutBtn} activeOpacity={0.8}>
          <Text style={styles.signOutText}>Se déconnecter</Text>
        </TouchableOpacity>

        <View style={{ height: Spacing.xxxl }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Colors.surface1 },
  headerSafe: { backgroundColor: Colors.navy },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.base,
    paddingBottom: Spacing.lg,
  },
  headerTitle: {
    fontSize: Typography.xxl,
    fontWeight: Typography.extrabold,
    color: Colors.white,
  },
  editBtn: {
    paddingHorizontal: Spacing.base,
    paddingVertical: 6,
    borderRadius: Radii.full,
    borderWidth: 0.5,
    borderColor: Colors.violet + '70',
    backgroundColor: Colors.violetBg,
  },
  editBtnText: {
    fontSize: Typography.sm,
    color: Colors.violetLight,
    fontWeight: Typography.medium,
  },
  scroll: { flex: 1 },
  content: { padding: Spacing.base, gap: Spacing.md },

  profileCard: {
    backgroundColor: Colors.surface2,
    borderRadius: Radii.lg,
    borderWidth: 0.5,
    borderColor: Colors.border,
    padding: Spacing.base,
    gap: Spacing.base,
  },
  profileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.base,
  },
  profileInfo: { flex: 1, gap: 4 },
  profileName: {
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
    color: Colors.white,
  },
  profilePromo: {
    fontSize: Typography.sm,
    color: Colors.gray400,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  star: { fontSize: Typography.sm, color: Colors.warning },
  ratingNum: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.white,
  },
  ratingTotal: {
    fontSize: Typography.sm,
    color: Colors.gray400,
  },

  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface3,
    borderRadius: Radii.md,
    borderWidth: 0.5,
    borderColor: Colors.border,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    gap: 2,
  },
  statNum: {
    fontSize: Typography.lg,
    fontWeight: Typography.extrabold,
    color: Colors.white,
  },
  statLabel: {
    fontSize: Typography.xs,
    color: Colors.gray400,
  },
  statDivider: {
    width: 0.5,
    height: 28,
    backgroundColor: Colors.border,
  },

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    backgroundColor: Colors.successBg,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderWidth: 0.5,
    borderColor: Colors.success + '40',
  },
  verifiedIcon: {
    fontSize: Typography.sm,
    color: Colors.success,
    fontWeight: Typography.bold,
  },
  verifiedText: {
    fontSize: Typography.sm,
    color: Colors.success,
    fontWeight: Typography.medium,
  },

  menuCard: {
    backgroundColor: Colors.surface2,
    borderRadius: Radii.lg,
    borderWidth: 0.5,
    borderColor: Colors.border,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
  },
  menuItemLast: { borderBottomWidth: 0 },
  menuIcon: { fontSize: 18, width: 26, textAlign: 'center' },
  menuLabel: {
    flex: 1,
    fontSize: Typography.base,
    color: Colors.white,
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  menuBadge: {
    backgroundColor: Colors.violet,
    borderRadius: Radii.full,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  menuBadgeText: {
    fontSize: Typography.xs,
    color: Colors.white,
    fontWeight: Typography.bold,
  },
  menuArrow: {
    fontSize: Typography.lg,
    color: Colors.gray600,
  },

  signOutBtn: {
    backgroundColor: Colors.dangerBg,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.base,
    alignItems: 'center',
    borderWidth: 0.5,
    borderColor: Colors.danger + '40',
  },
  signOutText: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.danger,
  },
});
