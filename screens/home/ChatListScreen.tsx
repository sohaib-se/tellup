import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  FlatList,
  Image,
  useColorScheme,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation.types';

// ─── Navigation type ──────────────────────────────────────────────────────────
// ChatListScreen lives inside the Tab navigator, but Chat lives on the root
// stack — so we type the nav prop against RootStackParamList and use
// useNavigation() instead of accepting navigation as a prop. This lets us
// call navigation.navigate('Chat', ...) from inside a tab screen.
type Nav = NativeStackNavigationProp<RootStackParamList>;

// ─── Colors ───────────────────────────────────────────────────────────────────
const COLORS = {
  primary: '#1e8cfa',
  backgroundLight: '#f5f7f8',
  backgroundDark: '#0f1923',
  white: '#ffffff',
  slate900: '#0f172a',
  slate800: '#1e293b',
  slate600: '#475569',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate200: '#e2e8f0',
  slate100: '#f1f5f9',
  slateDark800: '#1e293b',
  green500: '#22c55e',
};

// ─── Types ────────────────────────────────────────────────────────────────────
type ChatItem = {
  id: string;
  name: string;
  message: string;
  time: string;
  avatarUri?: string;
  isGroup?: boolean;
  unread?: number;
  online?: boolean;
  isRead?: boolean;
  isVoice?: boolean;
  senderName?: string;
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const CHATS: ChatItem[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    message: "Hey, did you check the new design files I sent over?",
    time: '10:45 AM',
    avatarUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCExJ6x9o9tnV0NGKxBadc17I1yqTkFnv7yZ6QH034_o4wrSHYLASZ15OXaXzX3d8Gie2In1_BVkPcKdnUTnoyCswpfp1_55bYSeds7KHwLbGAyc7CgnTYUTk9q8OkumD_ySaa3b_jg5kXqbwpVAcJvmBV0i8HJQoTmMw9B-ES5ZtsKtosr_z77VqH83ABu-4QLErUacTpbZESnUU8cIUViHtw5SW_ph0mvcrAoRgy9Fc2Kyi8VWhdtTk894fZVZo51w_KiVtlrj0sY',
    unread: 2,
    online: true,
  },
  {
    id: '2',
    name: 'Sarah Chen',
    message: 'The meeting is scheduled for Monday at 10 AM.',
    time: 'Yesterday',
    avatarUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuArxsh014QFk9disIG9qgSBLiawUWbdJyvFmFaaa06ITyCXXK7G1u41VmCYQiShKCnfD3EJiQxdAMoEIbMXgd5g_iVybpoZ8XeujgjxNYfozJnkATpJXs32GZP7YFJ5Rll27__Ff9AOvtjQQkOGR-OG36pShaifx-YrlQoXi1XbL4ohmWvDw7IwM4Uongmpk6eD5Dnd1pAK0XL7sfT5C7kwCe8JaQsdTclpETnbMk6a00U__AT0G52pxs9BHbFl-2Mlbdra72oTd5iP',
    isRead: true,
  },
  {
    id: '3',
    name: 'Product Launch Team',
    message: "Let's wrap up the copy by EOD.",
    time: 'Wednesday',
    isGroup: true,
    unread: 15,
    senderName: 'Jordan',
  },
  {
    id: '4',
    name: 'David Kim',
    message: 'Voice message (0:45)',
    time: 'Aug 12',
    avatarUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAujnbovH9WEeYyMbCf9WGq9ssKKTHsBFx5WD1r0i3v3DSWfrR4SnHbEJ1NMwRu-C14mUcmg2w8Wqc3yjg8n0HLMLUAUq3hc-kUR2G0LTaz9GQT8kLvuPKBDnizi0wzP41SwsS2dJPemaAPsQf9m5xHTwCvaQuZuIUZCXvG0egqI5JX9FgfnT83AW-UmCJ_7E5d8mz5txS_Dwyj7E-ZhfRGQB3-V2UQFj2iSSlHb7_pjPsDL7qZNVSKyoja3igItfDMMbjpJ01ZgRDM',
    isVoice: true,
  },
  {
    id: '5',
    name: 'Maria Garcia',
    message: 'See you at the conference!',
    time: 'Aug 11',
    avatarUri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfPXZDven7i7ZxYZzeGqZ-XGRPovpjtoAgmR2h-DdWjblQhgFHKSnxvqVGyOomnL0MeljCmRtv503weOnruVjnO73y0rJILalAw3SLadk5XU_U1v9qxaftX8pMJUacYnFJ78a66cZzxXNPjCgieoKY7tjwyFeXrx937hLmoM-CMZl0sYPPcDxqVldIcwNUydVaANUP6v_oRMRjliLKBelYJtvBsGLvWPQg9R8bteiUd4VqvgHu4uP828D99onZPNW7IPnYNqZ4LExv',
  },
];

// ─── Chat Row ─────────────────────────────────────────────────────────────────
function ChatRow({
  item,
  isDark,
  isLast,
  onPress,
}: {
  item: ChatItem;
  isDark: boolean;
  isLast: boolean;
  onPress: () => void;
}) {
  const textPrimary = isDark ? '#f1f5f9' : COLORS.slate900;
  const textMuted = COLORS.slate500;
  const textSub = isDark ? COLORS.slate400 : COLORS.slate600;
  const divider = isDark ? 'rgba(30,41,59,0.5)' : COLORS.slate100;

  return (
    <TouchableOpacity style={styles.chatRow} activeOpacity={0.7} onPress={onPress}>
      {/* Avatar */}
      <View style={styles.avatarContainer}>
        {item.isGroup ? (
          <View style={[styles.avatar, { backgroundColor: 'rgba(30,140,250,0.10)' }]}>
            <MaterialCommunityIcons name="account-group" size={28} color={COLORS.primary} />
          </View>
        ) : (
          <Image source={{ uri: item.avatarUri }} style={styles.avatar} resizeMode="cover" />
        )}
        {item.online && (
          <View
            style={[
              styles.onlineDot,
              { borderColor: isDark ? COLORS.backgroundDark : COLORS.white },
            ]}
          />
        )}
      </View>

      {/* Content */}
      <View
        style={[
          styles.chatContent,
          !isLast && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: divider },
        ]}
      >
        <View style={styles.chatRow1}>
          <Text style={[styles.chatName, { color: textPrimary }]} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={[styles.chatTime, { color: item.unread ? COLORS.primary : textMuted }]}>
            {item.time}
          </Text>
        </View>

        <View style={styles.chatRow2}>
          <View style={styles.messagePreview}>
            {item.isRead && (
              <MaterialCommunityIcons name="check-all" size={15} color={COLORS.slate400} style={{ marginRight: 3 }} />
            )}
            {item.isVoice && (
              <MaterialCommunityIcons name="microphone" size={14} color={COLORS.slate400} style={{ marginRight: 3 }} />
            )}
            {item.senderName ? (
              <Text style={[styles.chatMessage, { color: textSub }]} numberOfLines={1}>
                <Text style={{ fontWeight: '600', color: isDark ? '#e2e8f0' : COLORS.slate800 }}>
                  {item.senderName}:{' '}
                </Text>
                {item.message}
              </Text>
            ) : (
              <Text
                style={[styles.chatMessage, { color: item.unread ? textSub : textMuted }]}
                numberOfLines={1}
              >
                {item.message}
              </Text>
            )}
          </View>
          {!!item.unread && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.unread > 99 ? '99+' : item.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function ChatListScreen() {
  const navigation = useNavigation<Nav>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const [search, setSearch] = useState('');

  const bg = isDark ? COLORS.backgroundDark : COLORS.backgroundLight;
  const headerBg = isDark ? 'rgba(15,25,35,0.85)' : 'rgba(255,255,255,0.85)';
  const headerBorder = isDark ? COLORS.slateDark800 : '#e2e8f0';
  const searchBg = isDark ? COLORS.slateDark800 : COLORS.slate100;
  const textPrimary = isDark ? '#f1f5f9' : COLORS.slate900;

  const filtered = CHATS.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.message.toLowerCase().includes(search.toLowerCase())
  );

  const handleChatPress = (item: ChatItem) => {
    navigation.navigate('Chat', {
      name: item.name,
      avatarUri: item.avatarUri,
      online: item.online ?? false,
    });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={headerBg} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: headerBg, borderBottomColor: headerBorder }]}>
        <Text style={styles.headerTitle}>VozChat</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons name="magnify" size={24} color={isDark ? COLORS.slate400 : COLORS.slate600} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons name="message-plus-outline" size={24} color={isDark ? COLORS.slate400 : COLORS.slate600} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <View style={[styles.searchWrapper, { backgroundColor: bg }]}>
        <View style={[styles.searchBar, { backgroundColor: searchBg }]}>
          <MaterialCommunityIcons name="magnify" size={20} color={COLORS.slate400} style={styles.searchIcon} />
          <TextInput
            style={[styles.searchInput, { color: textPrimary }]}
            value={search}
            onChangeText={setSearch}
            placeholder="Search messages..."
            placeholderTextColor={COLORS.slate400}
            returnKeyType="search"
          />
        </View>
      </View>

      {/* List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { backgroundColor: bg }]}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <ChatRow
            item={item}
            isDark={isDark}
            isLast={index === filtered.length - 1}
            onPress={() => handleChatPress(item)}
          />
        )}
      />

      {/* FAB */}
      <TouchableOpacity style={styles.fab} activeOpacity={0.85}>
        <MaterialCommunityIcons name="message-text" size={26} color={COLORS.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const AVATAR_SIZE = 56;
const TAB_BAR_HEIGHT = 64;

const styles = StyleSheet.create({
  safe: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: StyleSheet.hairlineWidth },
  headerTitle: { fontSize: 24, fontWeight: '700', color: COLORS.primary, letterSpacing: -0.5 },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  headerBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  searchWrapper: { paddingHorizontal: 16, paddingVertical: 10 },
  searchBar: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, paddingHorizontal: 12, height: 42 },
  searchIcon: { marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, fontWeight: '400', paddingVertical: 0 },
  listContent: { flexGrow: 1, paddingBottom: TAB_BAR_HEIGHT + 84 },
  chatRow: { flexDirection: 'row', alignItems: 'center', paddingLeft: 16, gap: 16 },
  avatarContainer: { position: 'relative', flexShrink: 0, width: AVATAR_SIZE, height: AVATAR_SIZE },
  avatar: { width: AVATAR_SIZE, height: AVATAR_SIZE, borderRadius: AVATAR_SIZE / 2, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.slate200 },
  onlineDot: { position: 'absolute', bottom: 1, right: 1, width: 14, height: 14, borderRadius: 7, backgroundColor: COLORS.green500, borderWidth: 2 },
  chatContent: { flex: 1, paddingRight: 16, paddingVertical: 14 },
  chatRow1: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 3 },
  chatName: { fontSize: 15, fontWeight: '700', flex: 1, marginRight: 8, letterSpacing: -0.1 },
  chatTime: { fontSize: 12, fontWeight: '500', flexShrink: 0 },
  chatRow2: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  messagePreview: { flex: 1, flexDirection: 'row', alignItems: 'center' },
  chatMessage: { fontSize: 14, fontWeight: '400', flex: 1 },
  badge: { backgroundColor: COLORS.primary, borderRadius: 999, minWidth: 20, height: 20, paddingHorizontal: 5, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  badgeText: { color: COLORS.white, fontSize: 10, fontWeight: '700', lineHeight: 13 },
  fab: { position: 'absolute', right: 24, bottom: TAB_BAR_HEIGHT + 16, width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 8, zIndex: 30 },
});