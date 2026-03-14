import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  Image,
  useColorScheme,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// ─── Constants ────────────────────────────────────────────────────────────────
const COLORS = {
  primary: '#1e8cfa',
  backgroundLight: '#ffffff',
  backgroundDark: '#0f1923',
  slate900: '#0f172a',
  slate100: '#f1f5f9',
  slate800: '#1e293b',
  slate700: '#334155',
  slate600: '#475569',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate200: '#e2e8f0',
  slate50: '#f8fafc',
  white: '#ffffff',
  red500: '#ef4444',
  green500: '#22c55e',
};

type CallType = 'incoming' | 'outgoing' | 'missed';
type CallAction = 'audio' | 'video';

type CallItem = {
  id: string;
  name: string;
  time: string;
  type: CallType;
  action: CallAction;
  avatar: string;
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const ALL_CALLS: CallItem[] = [
  {
    id: '1',
    name: 'John Cooper',
    time: 'Today, 10:45 AM',
    type: 'incoming',
    action: 'audio',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxrefO4rkZ9RanmozG2OEcvQi5Ytqubbum94sampdnONrD0SV87ls7dbngL66ayJ64skhLBIEi03QvfHMun8LFbvviSzm70Xgw6_oy7ddjw1ho4f_rC6EF7wLc7kmyUEb2BpT-fvMQIW3aAO7GRALunwH-OXJQppfy2VnvoxOLNCV2dcCWy6JtxxQvFk33rGUVnpHSDLzYlxVi4ezYGtVMkY-3L284WXkivmbhlCwQ9_Dj0PayrSoA148B8FPzotyPMLocF4eHyAsv',
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    time: 'Today, 9:20 AM',
    type: 'missed',
    action: 'video',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKVBCxKmSl2zPV1BJq1ydR1TZyOMdbbMOwYlxeGoOXxCOiD1y4uMG8rfKNsGzbaU3j2G7eB9G3QWrVV95PRVTfPyDxGUvnvIk85Bgw8sFo3wfmjjHaGwYsR95bn5WsNgA7nvC-1Pr1cWbjxkoCKyUcAieCvtrsJOQVgXBu_7tco6oPe049Rb68cBl-8cE_LN0fbMB6dzmf40rKqR8-zKUPKMM16da7cb7lwITxx0DWU3hKkKHJ8s2upyu7XpV7HL_OV5KnzRn8_NDh',
  },
  {
    id: '3',
    name: 'David Miller',
    time: 'Yesterday, 4:15 PM',
    type: 'outgoing',
    action: 'audio',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBN41ybP4wX7k-wCpcRwtxyMwChU8EmMsTPwlptm5Ts2dBlrT87r8s7YY1VDCmaGgHnbAejWMcsqcUIsWPpTOKiTpxgrxm9LtF63QQ4sr9neXFfYjR6y4GW6RbbcPL9LnFmzId13Gj6JTNIPg-8nStPje76bc5yfMBw9TINx90U-cJ8ptN6t46Y8tlQAQeyEBZzAjkiBW63q2m1Rt6jsPI6MjrMeOcyYOemCks2mnEBH0B-JLCuV76DyfcnDOED96Mw0UpkXbhIH7jS',
  },
  {
    id: '4',
    name: 'Emily Blunt',
    time: 'Yesterday, 11:30 AM',
    type: 'incoming',
    action: 'video',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYr6W4Rm9_I_4XHtmuH3crV-k6T0l9hgP_oQEzHseZ9VIDsCAh9AcNZS_b4oiamalAmqyV2-Jxfksgy22vCeohTyFW_ZHN2VGZcmcG_1GzcTY7S7VjwKZsT_sm4ddqpTvv2wM-TZ0d9JucrCDVVV8pkZv5P0ui1e_Td9KVd2hVjOIF-rHShtd7BrFMwcofkGzHbbNg3HrLbeBGrzJsHbwZjewNYunkjUfd3J28sSd16x66tsEZG_gdf0ZkN0Q1TBDDAoYCRBhZn-Mz',
  },
  {
    id: '5',
    name: 'Robert Fox',
    time: 'Monday, 6:02 PM',
    type: 'outgoing',
    action: 'audio',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQkOVH8Im0XvqvOfiiZJZbuwabkt9A83IToUwKh1kNjNesY1yPCP0rmh5faDgczDngDbiWJaIxhlu3EgsXqtF65vLAQwE-NcOg_r-MCk7W39NhbxHVArsA92DZP_I3jtHVk3PIXDaFFmbflWi4xxsTr7MLNtlMHe5_LlXbmZvOrdc7PDZEJjzQvox1yBz3UuOyJzJqT2vklC4nqWhuSQFeexkrgUx_8ZiNiryppq92iluC_5G3VqITOHtHUlWo67JJBxBlDJFABcYb',
  },
  {
    id: '6',
    name: 'Lily Evans',
    time: 'May 12, 12:45 PM',
    type: 'missed',
    action: 'video',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC4_2VyNojbOHQPlRkonq6QX7yMNQD7WjrAEh1SIfPD2bJS9J1QEGhVmGbS_11MsCGx17j4Rk1PgZ4P2KmOil8hR9rrxlwEknpOoI2cIIuulvfR-TEm0PEXOtlZdEqcizprqQ4_EB6mGKugttt0rdE53OMzRg-FRHGi77DjMrTauQXGleJsok340XRs516DyMGIKLNKc8URkexwZfP0UVgH95OaaY87W0wNKg5n4UYI3FnHK0PfXL0e0XskNF-0ty1EuxZXxxkD4OoA',
  },
];

// ─── Call Type Config ─────────────────────────────────────────────────────────
const CALL_TYPE_CONFIG: Record<
  CallType,
  { icon: string; color: string }
> = {
  incoming: { icon: 'phone-incoming', color: COLORS.green500 },
  outgoing: { icon: 'phone-outgoing', color: COLORS.primary },
  missed:   { icon: 'phone-missed',   color: COLORS.red500   },
};

// ─── Call Row ─────────────────────────────────────────────────────────────────
function CallRow({
  item,
  isDark,
}: {
  item: CallItem;
  isDark: boolean;
}) {
  const cfg = CALL_TYPE_CONFIG[item.type];
  const isMissed = item.type === 'missed';
  const nameColor = isMissed
    ? COLORS.red500
    : isDark
    ? COLORS.slate100
    : COLORS.slate900;
  const dividerColor = isDark ? 'rgba(30,41,59,0.3)' : COLORS.slate50;

  return (
    <TouchableOpacity
      style={[styles.callRow, { borderBottomColor: dividerColor }]}
      activeOpacity={0.7}
    >
      {/* Avatar */}
      <Image
        source={{ uri: item.avatar }}
        style={styles.avatar}
        resizeMode="cover"
      />

      {/* Info */}
      <View style={styles.callInfo}>
        <Text style={[styles.callName, { color: nameColor }]} numberOfLines={1}>
          {item.name}
        </Text>
        <View style={styles.callMeta}>
          <MaterialCommunityIcons
            name={cfg.icon as any}
            size={14}
            color={cfg.color}
          />
          <Text style={[styles.callTime, { color: isDark ? COLORS.slate400 : COLORS.slate500 }]}>
            {item.time}
          </Text>
        </View>
      </View>

      {/* Action Button */}
      <TouchableOpacity style={styles.actionBtn} activeOpacity={0.7}>
        <MaterialCommunityIcons
          name={item.action === 'video' ? 'video' : 'phone'}
          size={22}
          color={COLORS.primary}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function CallsScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [activeTab, setActiveTab] = useState<'all' | 'missed'>('all');

  const bg = isDark ? COLORS.backgroundDark : COLORS.backgroundLight;
  const headerBorder = isDark ? COLORS.slate800 : COLORS.slate200;
  const tabBorder = isDark ? COLORS.slate800 : COLORS.slate100;
  const textPrimary = isDark ? COLORS.slate100 : COLORS.slate900;

  const displayedCalls =
    activeTab === 'missed'
      ? ALL_CALLS.filter((c) => c.type === 'missed')
      : ALL_CALLS;

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={bg}
      />

      {/* ── Header ── */}
      <View style={[styles.header, { backgroundColor: bg, borderBottomColor: headerBorder }]}>
        <Text style={[styles.headerTitle, { color: textPrimary }]}>VozChat</Text>
        <View style={styles.headerActions}>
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

      {/* ── Sub-Tabs: All / Missed ── */}
      <View style={[styles.tabBar, { backgroundColor: bg, borderBottomColor: tabBorder }]}>
        {(['all', 'missed'] as const).map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tabItem,
                isActive && { borderBottomColor: COLORS.primary, borderBottomWidth: 2 },
              ]}
              activeOpacity={0.7}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                style={[
                  styles.tabLabel,
                  {
                    color: isActive
                      ? COLORS.primary
                      : isDark
                      ? COLORS.slate400
                      : COLORS.slate500,
                    fontWeight: isActive ? '700' : '600',
                  },
                ]}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ── Call List ── */}
      <FlatList
        data={displayedCalls}
        keyExtractor={(item) => item.id}
        style={{ backgroundColor: bg }}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <CallRow item={item} isDark={isDark} />}
      />

      {/* ── FAB ── */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
        <MaterialCommunityIcons name="phone-plus" size={26} color={COLORS.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1 },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* Sub-tabs */
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabLabel: {
    fontSize: 14,
  },

  /* Call Row */
  callRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#e2e8f0',
    flexShrink: 0,
  },
  callInfo: {
    flex: 1,
    gap: 3,
  },
  callName: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.1,
  },
  callMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  callTime: {
    fontSize: 12,
    fontWeight: '400',
  },
  actionBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },

  /* FAB */
  fab: {
    position: 'absolute',
    right: 24,
    bottom: Platform.OS === 'ios' ? 24 : 16,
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
    zIndex: 20,
  },
});