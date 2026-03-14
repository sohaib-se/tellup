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
  primary: '#1f8efa',
  backgroundLight: '#f4f6f8',
  backgroundDark: '#0f1923',
  white: '#ffffff',
  slate900: '#0f172a',
  slate100: '#f1f5f9',
  slate800: '#1e293b',
  slate700: '#334155',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate200: '#e2e8f0',
  slate50: '#f8fafc',
  red500: '#ef4444',
  red100: '#fee2e2',
  primaryTint: 'rgba(31,142,250,0.10)',
  redTint: 'rgba(239,68,68,0.10)',
};

const AVATAR_URI =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBJUnagBoirMwppeA3kfGHkYzi-nKdXReWM5jnoQxcz25a-TdNclaj5wQ32SMVPfbl971advVJP8Dq2v4-FUnaSOaOsdHkTMzStdE_eFX5QogIRCYvxw05NJA0NfIdcdw9JTIHQ0jCrAkHFTdgy5keuFurEFZAELyJotD3Lqxckfe0DPUPXGoKkNLeYAD2JQBBezj5dIDiKdzb1Th3y0O4p55aFiBTOACiFnlOXXQ1vc8ODB8Ju4cZ8QTgR_XUFdcp2XBdcsBdfY_c5';

// ─── Settings Item Config ─────────────────────────────────────────────────────
type SettingItem = {
  id: string;
  label: string;
  subtitle: string;
  icon: string; // MaterialCommunityIcons name
};

const SETTINGS_ITEMS: SettingItem[] = [
  {
    id: 'account',
    label: 'Account',
    subtitle: 'Security, email, change number',
    icon: 'account-circle-outline',
  },
  {
    id: 'privacy',
    label: 'Privacy',
    subtitle: 'Blocked contacts, disappearing messages',
    icon: 'lock-outline',
  },
  {
    id: 'notifications',
    label: 'Notifications',
    subtitle: 'Message, group & call tones',
    icon: 'bell-outline',
  },
  {
    id: 'chats',
    label: 'Chats',
    subtitle: 'Theme, wallpapers, chat history',
    icon: 'chat-outline',
  },
  {
    id: 'storage',
    label: 'Storage and Data',
    subtitle: 'Network usage, auto-download',
    icon: 'database-outline',
  },
  {
    id: 'help',
    label: 'Help',
    subtitle: 'Help center, contact us, privacy policy',
    icon: 'help-circle-outline',
  },
];

// ─── Settings Row ─────────────────────────────────────────────────────────────
function SettingsRow({
  item,
  isLast,
  isDark,
}: {
  item: SettingItem;
  isLast: boolean;
  isDark: boolean;
}) {
  const textPrimary = isDark ? COLORS.slate100 : COLORS.slate900;
  const textMuted = isDark ? COLORS.slate400 : COLORS.slate500;
  const divider = isDark ? COLORS.slate800 : COLORS.slate50;

  return (
    <TouchableOpacity
      style={[
        styles.settingRow,
        !isLast && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: divider },
      ]}
      activeOpacity={0.7}
    >
      {/* Icon badge */}
      <View style={[styles.iconBadge, { backgroundColor: COLORS.primaryTint }]}>
        <MaterialCommunityIcons name={item.icon as any} size={22} color={COLORS.primary} />
      </View>

      {/* Text */}
      <View style={styles.rowText}>
        <Text style={[styles.rowLabel, { color: textPrimary }]}>{item.label}</Text>
        <Text style={[styles.rowSubtitle, { color: textMuted }]} numberOfLines={2}>
          {item.subtitle}
        </Text>
      </View>

      {/* Chevron */}
      <MaterialCommunityIcons name="chevron-right" size={22} color={COLORS.slate400} />
    </TouchableOpacity>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const bg = isDark ? COLORS.backgroundDark : COLORS.backgroundLight;
  const headerBg = isDark ? 'rgba(15,25,35,0.88)' : 'rgba(244,246,248,0.88)';
  const headerBorder = isDark ? COLORS.slate800 : COLORS.slate200;
  const textPrimary = isDark ? COLORS.slate100 : COLORS.slate900;
  const cardBg = isDark ? COLORS.slate800 : COLORS.white;
  const cardBorder = isDark ? COLORS.slate800 : COLORS.slate100;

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
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
            <Ionicons name="arrow-back" size={22} color={textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: textPrimary }]}>Settings</Text>
        </View>
        <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
          <MaterialCommunityIcons
            name="dots-vertical"
            size={24}
            color={isDark ? COLORS.slate400 : COLORS.slate700}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { backgroundColor: bg }]}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Profile Section ── */}
        <View style={styles.profileSection}>
          {/* Avatar */}
          <View style={styles.avatarWrapper}>
            <Image
              source={{ uri: AVATAR_URI }}
              style={[
                styles.avatar,
                {
                  borderColor: isDark ? COLORS.slate800 : COLORS.white,
                },
              ]}
              resizeMode="cover"
            />
            <TouchableOpacity
              style={[
                styles.editBtn,
                { borderColor: isDark ? COLORS.slate800 : COLORS.white },
              ]}
              activeOpacity={0.85}
            >
              <MaterialCommunityIcons name="pencil" size={14} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          {/* Name & title */}
          <Text style={[styles.profileName, { color: textPrimary }]}>Alex Rivera</Text>
          <Text style={[styles.profileTitle, { color: COLORS.slate500 }]}>
            Product Designer
          </Text>
        </View>

        {/* ── Settings Card ── */}
        <View style={styles.cardWrapper}>
          <View
            style={[
              styles.card,
              { backgroundColor: cardBg, borderColor: cardBorder },
            ]}
          >
            {SETTINGS_ITEMS.map((item, index) => (
              <SettingsRow
                key={item.id}
                item={item}
                isLast={index === SETTINGS_ITEMS.length - 1}
                isDark={isDark}
              />
            ))}
          </View>

          {/* Logout Card */}
          <View
            style={[
              styles.card,
              styles.cardMarginTop,
              { backgroundColor: cardBg, borderColor: cardBorder },
            ]}
          >
            <TouchableOpacity style={styles.logoutRow} activeOpacity={0.7}>
              <View
                style={[
                  styles.iconBadge,
                  { backgroundColor: isDark ? 'rgba(239,68,68,0.15)' : COLORS.red100 },
                ]}
              >
                <MaterialCommunityIcons name="logout" size={22} color={COLORS.red500} />
              </View>
              <Text style={styles.logoutLabel}>Logout</Text>
              <MaterialCommunityIcons
                name="chevron-right"
                size={22}
                color="rgba(239,68,68,0.4)"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* ── Footer ── */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: isDark ? COLORS.slate700 : COLORS.slate400 }]}>
            VozChat for iPhone
          </Text>
          <Text style={[styles.footerText, { color: isDark ? COLORS.slate700 : COLORS.slate400 }]}>
            Version 2.4.1 (2024)
          </Text>
        </View>
      </ScrollView>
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
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.4,
  },

  /* ── Scroll ── */
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 32,
  },

  /* ── Profile Section ── */
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
    gap: 6,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 8,
  },
  avatar: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 4,
  },
  editBtn: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  profileName: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  profileTitle: {
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
  },

  /* ── Card ── */
  cardWrapper: {
    paddingHorizontal: 16,
  },
  card: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    // shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  cardMarginTop: {
    marginTop: 12,
  },

  /* ── Settings Row ── */
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
  },
  iconBadge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  rowLabel: {
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  rowSubtitle: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 17,
    marginTop: 2,
  },

  /* ── Logout Row ── */
  logoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 14,
  },
  logoutLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.red500,
    letterSpacing: -0.1,
  },

  /* ── Footer ── */
  footer: {
    paddingTop: 28,
    paddingBottom: 12,
    alignItems: 'center',
    gap: 4,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '400',
  },
});