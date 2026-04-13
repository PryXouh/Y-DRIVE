import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  SafeAreaView,
} from 'react-native';
import { Colors, Typography, Spacing, Radii } from '../constants/theme';
import { CURRENT_USER, EVENTS, TRIPS, STATS } from '../constants/data';
import { Avatar } from '../components/Avatar';
import { EventCard } from '../components/EventCard';
import { TripCard } from '../components/TripCard';

const FILTERS = ['Tous', 'Événements BDE', 'Rouen', 'Le Havre'];

export default function HomeScreen() {
  const [activeFilter, setActiveFilter] = useState('Tous');
  const [searchText, setSearchText] = useState('');

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.navy} />

      {/* ── HEADER ── */}
      <SafeAreaView style={styles.headerSafe}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.logoBadge}>
              <Text style={styles.logoText}>BDE</Text>
            </View>
            <View>
              <Text style={styles.appName}>YnovRide</Text>
              <Text style={styles.campus}>Campus Mont-Saint-Aignan</Text>
            </View>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.notifBtn} activeOpacity={0.7}>
              {/* Bell icon */}
              <Text style={styles.notifIcon}>🔔</Text>
              <View style={styles.notifDot} />
            </TouchableOpacity>
            <Avatar
              initials={CURRENT_USER.avatar}
              color={Colors.violet}
              size={36}
            />
          </View>
        </View>
      </SafeAreaView>

      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* ── HERO ── */}
        <View style={styles.hero}>
          <Text style={styles.heroGreeting}>Bonjour, Lucas 👋</Text>
          <Text style={styles.heroTitle}>Où allez-vous ?</Text>
          <Text style={styles.heroSub}>Partagez un trajet pour les événements BDE</Text>

          {/* Search */}
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Destination ou événement..."
              placeholderTextColor={Colors.gray600}
              value={searchText}
              onChangeText={setSearchText}
            />
          </View>

          {/* Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filtersScroll}
            contentContainerStyle={styles.filtersContent}
          >
            {FILTERS.map((f) => (
              <TouchableOpacity
                key={f}
                style={[styles.filterPill, activeFilter === f && styles.filterPillActive]}
                onPress={() => setActiveFilter(f)}
                activeOpacity={0.75}
              >
                <Text style={[styles.filterText, activeFilter === f && styles.filterTextActive]}>
                  {f}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* ── STATS ── */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{STATS.tripsAvailable}</Text>
            <Text style={styles.statLabel}>Trajets</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{STATS.activeStudents}</Text>
            <Text style={styles.statLabel}>Étudiants</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNum}>{STATS.upcomingEvents}</Text>
            <Text style={styles.statLabel}>Événements</Text>
          </View>
        </View>

        {/* ── EVENTS ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Événements BDE</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.eventsScroll}
          >
            {EVENTS.map((event) => (
              <EventCard
                key={event.id}
                {...event}
                onPress={() => {}}
              />
            ))}
          </ScrollView>
        </View>

        {/* ── TRIPS ── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Prochains trajets</Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.seeAll}>Filtrer</Text>
            </TouchableOpacity>
          </View>
          {TRIPS.map((trip) => (
            <TripCard
              key={trip.id}
              {...trip}
              onPress={() => {}}
            />
          ))}
        </View>

        {/* ── FAB AREA ── */}
        <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
          <Text style={styles.fabIcon}>＋</Text>
          <Text style={styles.fabText}>Proposer un trajet</Text>
        </TouchableOpacity>

        <View style={{ height: Spacing.xxxl }} />
      </ScrollView>

      {/* ── BOTTOM NAV ── */}
      <SafeAreaView style={styles.bottomSafe}>
        <View style={styles.bottomNav}>
          {[
            { icon: '🏠', label: 'Accueil', active: true },
            { icon: '🔍', label: 'Rechercher', active: false },
            { icon: '📅', label: 'Événements', active: false },
            { icon: '👤', label: 'Profil', active: false },
          ].map(({ icon, label, active }) => (
            <TouchableOpacity key={label} style={styles.navItem} activeOpacity={0.7}>
              <Text style={[styles.navIcon, active && styles.navIconActive]}>{icon}</Text>
              <Text style={[styles.navLabel, active && styles.navLabelActive]}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.surface1,
  },

  /* Header */
  headerSafe: {
    backgroundColor: Colors.navy,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  logoBadge: {
    width: 36,
    height: 36,
    borderRadius: Radii.md,
    backgroundColor: Colors.violet,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: Typography.sm,
    fontWeight: Typography.bold,
    color: Colors.white,
    letterSpacing: 0.5,
  },
  appName: {
    fontSize: Typography.base,
    fontWeight: Typography.bold,
    color: Colors.white,
  },
  campus: {
    fontSize: Typography.xs,
    color: Colors.gray400,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  notifBtn: {
    width: 36,
    height: 36,
    borderRadius: Radii.md,
    backgroundColor: Colors.surface3,
    borderWidth: 0.5,
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifIcon: {
    fontSize: 15,
  },
  notifDot: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: Colors.danger,
    borderWidth: 1.5,
    borderColor: Colors.surface3,
  },

  /* Scroll */
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: Spacing.base },

  /* Hero */
  hero: {
    backgroundColor: Colors.navy,
    paddingHorizontal: Spacing.base,
    paddingTop: Spacing.base,
    paddingBottom: Spacing.xl,
  },
  heroGreeting: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: Typography.xxl,
    fontWeight: Typography.extrabold,
    color: Colors.white,
    marginBottom: 4,
  },
  heroSub: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    marginBottom: Spacing.base,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.navyLight,
    borderRadius: Radii.lg,
    borderWidth: 0.5,
    borderColor: Colors.borderLight,
    paddingHorizontal: Spacing.base,
    paddingVertical: 14,
    marginBottom: Spacing.md,
  },
  searchIcon: {
    fontSize: 15,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.base,
    color: Colors.white,
  },
  filtersScroll: {
    marginHorizontal: -Spacing.base,
  },
  filtersContent: {
    paddingHorizontal: Spacing.base,
    gap: Spacing.sm,
  },
  filterPill: {
    paddingHorizontal: Spacing.base,
    paddingVertical: 7,
    borderRadius: Radii.full,
    backgroundColor: 'rgba(255,255,255,0.07)',
    borderWidth: 0.5,
    borderColor: Colors.borderLight,
  },
  filterPillActive: {
    backgroundColor: Colors.violetBg,
    borderColor: Colors.violet + '70',
  },
  filterText: {
    fontSize: Typography.sm,
    color: Colors.gray400,
    fontWeight: Typography.medium,
  },
  filterTextActive: {
    color: Colors.violetLight,
    fontWeight: Typography.semibold,
  },

  /* Stats */
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface2,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.border,
    marginBottom: Spacing.base,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.base,
    gap: 2,
  },
  statNum: {
    fontSize: Typography.xl,
    fontWeight: Typography.extrabold,
    color: Colors.white,
  },
  statLabel: {
    fontSize: Typography.xs,
    color: Colors.gray400,
  },
  statDivider: {
    width: 0.5,
    height: 32,
    backgroundColor: Colors.border,
  },

  /* Sections */
  section: {
    paddingHorizontal: Spacing.base,
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.base,
  },
  sectionTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.white,
  },
  seeAll: {
    fontSize: Typography.sm,
    color: Colors.violet,
    fontWeight: Typography.medium,
  },
  eventsScroll: {
    paddingRight: Spacing.base,
  },

  /* FAB */
  fab: {
    marginHorizontal: Spacing.base,
    backgroundColor: Colors.violet,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.base,
  },
  fabIcon: {
    fontSize: Typography.md,
    color: Colors.white,
    fontWeight: Typography.bold,
  },
  fabText: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.white,
  },

  /* Bottom Nav */
  bottomSafe: {
    backgroundColor: Colors.surface2,
  },
  bottomNav: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    borderTopColor: Colors.border,
    paddingBottom: 4,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    gap: 3,
  },
  navIcon: {
    fontSize: 20,
    opacity: 0.45,
  },
  navIconActive: {
    opacity: 1,
  },
  navLabel: {
    fontSize: 10,
    color: Colors.gray400,
    fontWeight: Typography.medium,
  },
  navLabelActive: {
    color: Colors.white,
    fontWeight: Typography.semibold,
  },
});
