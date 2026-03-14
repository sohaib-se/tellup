import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Image,
  useColorScheme,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';

// ─── Constants ────────────────────────────────────────────────────────────────
const COLORS = {
  primary: '#1e8cfa',
  backgroundLight: '#ffffff',
  backgroundDark: '#0f1923',
  cardDark: '#1e293b',
  slate900: '#0f172a',
  slate100: '#f1f5f9',
  slate800: '#1e293b',
  slate700: '#334155',
  slate600: '#475569',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate300: '#cbd5e1',
  slate200: '#e2e8f0',
  white: '#ffffff',
};

const AVATAR_SIZE = 56;

// ─── Data ─────────────────────────────────────────────────────────────────────
const MY_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB9aOEiqgrwAtUyE1MPsM3g7QpodM6Eodwr7XKnzYXU5bJ1Z20xu0YrXUog5HtgGeXhA64RbFQ9nan4zXCN9scw7aaXQ2MroodljJbHAEP5mGb4aJAmcTdGGfb8QEIMl99k1JKwbmggJNN0ZuRLuD9znQOis1n1BTTHed7ysS6l1nSSFOOWJKjuHN3aVFTTUfmeiqUg9beSMtOlEgCH6nrnvDMrbkCZ2jYAvE0AlPQ4T8tSUCC0KjwoOYWzHkxG5Pp-ZiuJ7oiBSBwM';

const RECENT_UPDATES = [
  {
    id: '1',
    name: 'Alex Rivera',
    time: '10 minutes ago',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuApS2EsHVwYpHOR-WyJxhxeXAhHU-FldsVChQPQ0JhLNimZCCG0DgfDfhkmrALagFsPnxHEYA_euipGWExTCNRXeGsJu5W2SBO3alZBwKyyxAh5ZYpQHKjXaDxXp8agWfqTUFX2xyAok3c54ILgJQ6lqiALE5zCfoHrh1Ao4BmlXbRwPeWVOt5VgP-sYeZDJqaFAr55Sxt7_aArTDK5FpY0gtYQXLkspdQeVRR-6jL0KZ2OOQ0jw8YuIiDmmqWJl1gHTsw1pWa5GnHU',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    time: '45 minutes ago',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA2a0x_QmqqVJdJ6LlooBQUniXb0Yn9oGvEE3vMoRSgxTYyqLLWsU7IFXoKF_eFNXt7sb8ctHhT_hAVbhEAj6vpcBOqR-tZX-LHH5hbJhQ8SCLpXZs0VONqVqVLeDtP4ErmdBr0KIPfy7tMJn_ShoCTEccgEdPuejzujDOq_o-yA2ksah3A3ZK2lMgP6uh4ruWhNt-jxUhiqkuvoQbHH46yROexGdX599Y8GzUlowWRyavNzrHE2eF9vaALEU0j20Wb5AHQr17XF9MR',
  },
  {
    id: '3',
    name: 'Jordan Smith',
    time: '1 hour ago',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCG0i3sufztR6_r8ukWezvfiMgcX_E2-t6Etd2AjO2AXcE1fYSNVXi23defSoIRzza5bNMKO25z-E72jcmbFR1dPcU51FzlZI_iO3m675TKYK5y5Q-HrqZ18Q7Rov1GPZWlyBulqluObxzEmnVyL3OrJS4dNJJoW97dPnPhWuGOWhI2_U9E4k7r4eQgFGzjuQO52bPBgP1cA-JM-u23aoqamVq15feJOuEh4GBF8Fgldr0wpJzz7hWf6sq8vyrqFIeDzs0JQuirwxKa',
  },
];

const VIEWED_UPDATES = [
  {
    id: '4',
    name: 'Marcus Thorne',
    time: '3 hours ago',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBwngaQR4ohzSHJ7jV0bfxXMdRj0xp8pK5jY8inARjzi9uCL8zi59R7bQVRMpX10oDOZiRxv3ugS4DonHrKQYW_kBX1eTKw-HTK4SzDnEQDH7m0z-mVw_iZ1kCaKPYaREHir9fON3d6e_BZ4Qes3QhQr8a1ztBuY2tTDh6VzNx9vZwv8caOKTOpoDxQM73xbnqVM32ZIDbU9Ga1cDJNUpWiGe20MIH4ljiwuc3s67ac427Ls1YyENnT_krSyDj32NvZXwKtf4Dx1lsb',
  },
  {
    id: '5',
    name: 'Elena Rodriguez',
    time: 'Yesterday, 10:45 PM',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDwITAXs1KxfW6uSmVikLj5s5AyehjbZjj5co_s0Rd8FQbjP70p0qzni-Zf3eMdHXVyuv6TYikmfDuRyY_ieCpU1j50d4Z1lRTYqhHtV__W5qmtaI7eYrpFItMiQY4WmNtLZn0oWoHmG-32L8hSMPLo4ls0H8PuB-Y3t9aXo-_9HVLfyBwjmtw3ej8hl4L8QMdkW8YVHiFZK7bpNDj5ul63SYjzW6mMaWPO0XOOvbUdob7jONVUPskeStsloz6G2CVLo6gEF6h3on4U',
  },
];

// ─── Status Row ───────────────────────────────────────────────────────────────
type StatusRowProps = {
  name: string;
  time: string;
  avatar: string;
  viewed?: boolean;
  isDark: boolean;
};

function StatusRow({ name, time, avatar, viewed = false, isDark }: StatusRowProps) {
  const textPrimary = isDark ? COLORS.slate100 : COLORS.slate900;
  const textMuted = isDark ? COLORS.slate400 : COLORS.slate500;
  const ringColor = viewed
    ? isDark ? COLORS.slate600 : COLORS.slate300
    : COLORS.primary;

  return (
    <TouchableOpacity
      style={[styles.statusRow, { opacity: viewed ? 0.7 : 1 }]}
      activeOpacity={0.7}
    >
      {/* Avatar with ring */}
      <View style={[styles.avatarRing, { borderColor: ringColor }]}>
        <Image
          source={{ uri: avatar }}
          style={styles.avatarInner}
          resizeMode="cover"
        />
      </View>

      {/* Text */}
      <View style={styles.statusText}>
        <Text style={[styles.statusName, { color: textPrimary }]}>{name}</Text>
        <Text style={[styles.statusTime, { color: textMuted }]}>{time}</Text>
      </View>
    </TouchableOpacity>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function StatusScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const bg = isDark ? COLORS.backgroundDark : COLORS.backgroundLight;
  const headerBg = isDark ? 'rgba(15,25,35,0.88)' : 'rgba(255,255,255,0.88)';
  const headerBorder = isDark ? COLORS.slate800 : COLORS.slate200;
  const textPrimary = isDark ? COLORS.slate100 : COLORS.slate900;
  const textMuted = isDark ? COLORS.slate400 : COLORS.slate500;
  const sectionLabel = isDark ? COLORS.slate400 : COLORS.slate500;
  const editFabBg = isDark ? COLORS.slate800 : COLORS.slate100;
  const editFabIcon = isDark ? COLORS.slate300 : COLORS.slate600;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={headerBg}
      />

      {/* ── Header ── */}
      <View
        style={[
          styles.header,
          { backgroundColor: headerBg, borderBottomColor: headerBorder },
        ]}
      >
        <Text style={styles.headerTitle}>tellUP</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons
              name="camera-outline"
              size={24}
              color={isDark ? COLORS.slate400 : COLORS.slate600}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons
              name="magnify"
              size={24}
              color={isDark ? COLORS.slate400 : COLORS.slate600}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons
              name="dots-vertical"
              size={24}
              color={isDark ? COLORS.slate400 : COLORS.slate600}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Scrollable Content ── */}
      <ScrollView
        style={{ flex: 1, backgroundColor: bg }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* ── My Status ── */}
        <TouchableOpacity style={styles.myStatusRow} activeOpacity={0.7}>
          {/* Dashed ring avatar */}
          <View style={[styles.dashedRing, { borderColor: isDark ? COLORS.slate600 : COLORS.slate300 }]}>
            <Image
              source={{ uri: MY_AVATAR }}
              style={styles.myAvatarInner}
              resizeMode="cover"
            />
            {/* Plus badge */}
            <View
              style={[
                styles.plusBadge,
                { borderColor: isDark ? COLORS.backgroundDark : COLORS.white },
              ]}
            >
              <MaterialCommunityIcons name="plus" size={13} color={COLORS.white} />
            </View>
          </View>

          <View style={styles.statusText}>
            <Text style={[styles.statusName, { color: textPrimary }]}>My Status</Text>
            <Text style={[styles.statusTime, { color: textMuted }]}>
              Tap to add status update
            </Text>
          </View>
        </TouchableOpacity>

        {/* ── Recent Updates ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: sectionLabel }]}>
            RECENT UPDATES
          </Text>
          {RECENT_UPDATES.map((item) => (
            <StatusRow
              key={item.id}
              name={item.name}
              time={item.time}
              avatar={item.avatar}
              isDark={isDark}
            />
          ))}
        </View>

        {/* ── Viewed Updates ── */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: sectionLabel }]}>
            VIEWED UPDATES
          </Text>
          {VIEWED_UPDATES.map((item) => (
            <StatusRow
              key={item.id}
              name={item.name}
              time={item.time}
              avatar={item.avatar}
              viewed
              isDark={isDark}
            />
          ))}
        </View>

        {/* Space for FABs */}
        <View style={{ height: 140 }} />
      </ScrollView>

      {/* ── FABs ── */}
      <View style={styles.fabStack}>
        {/* Edit FAB (small) */}
        <TouchableOpacity
          style={[styles.fabSmall, { backgroundColor: editFabBg }]}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="pencil" size={20} color={editFabIcon} />
        </TouchableOpacity>

        {/* Camera FAB (large, primary) */}
        <TouchableOpacity style={styles.fabLarge} activeOpacity={0.85}>
          <MaterialCommunityIcons name="camera" size={26} color={COLORS.white} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1 },

  /* ── Header ── */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.primary,
    letterSpacing: -0.5,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 0,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── Scroll ── */
  scrollContent: {
    paddingBottom: 24,
  },

  /* ── My Status ── */
  myStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 16,
  },
  dashedRing: {
    width: AVATAR_SIZE + 6,
    height: AVATAR_SIZE + 6,
    borderRadius: (AVATAR_SIZE + 6) / 2,
    borderWidth: 2,
    borderStyle: 'dashed',
    padding: 2,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  myAvatarInner: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
  },
  plusBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },

  /* ── Section ── */
  section: {
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.2,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },

  /* ── Status Row ── */
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 16,
  },
  avatarRing: {
    width: AVATAR_SIZE + 4,
    height: AVATAR_SIZE + 4,
    borderRadius: (AVATAR_SIZE + 4) / 2,
    borderWidth: 2,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInner: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
  },
  statusText: {
    flex: 1,
    gap: 2,
  },
  statusName: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  statusTime: {
    fontSize: 13,
    fontWeight: '400',
  },

  /* ── FABs ── */
  fabStack: {
    position: 'absolute',
    right: 16,
    bottom: Platform.OS === 'ios' ? 24 : 16,
    alignItems: 'center',
    gap: 12,
  },
  fabSmall: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 4,
  },
  fabLarge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
  },
});