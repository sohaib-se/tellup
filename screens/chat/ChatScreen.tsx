import React, { useRef, useState } from 'react';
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
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation.types';

// ─── Screen Props (typed against RootStackParamList) ─────────────────────────
type Props = NativeStackScreenProps<RootStackParamList, 'Chat'>;

// ─── Constants ────────────────────────────────────────────────────────────────
const COLORS = {
  primary: '#1e8cfa',
  bubbleReceiver: '#F4F6F8',
  white: '#ffffff',
  slate900: '#0f172a',
  slate800: '#1e293b',
  slate600: '#475569',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate200: '#e2e8f0',
  slate100: '#f1f5f9',
  green500: '#22c55e',
};

// ─── Types ────────────────────────────────────────────────────────────────────
type MessageKind = 'received' | 'sent';

type Message = {
  id: string;
  kind: MessageKind;
  text?: string;
  imageUri?: string;
  imageCaption?: string;
  time: string;
  isRead?: boolean;
  isDateSep?: boolean;
  dateLabel?: string;
};

// ─── Mock Messages ────────────────────────────────────────────────────────────
const INITIAL_MESSAGES: Message[] = [
  { id: 'sep1', kind: 'received', isDateSep: true, dateLabel: 'TODAY', time: '' },
  {
    id: '1',
    kind: 'received',
    text: "Hey! Are we still on for the voice call later? I have some updates on the design project.",
    time: '10:30 AM',
  },
  {
    id: '2',
    kind: 'sent',
    text: "Yes, absolutely! I'll be ready in 10 minutes. Just finishing a quick sync with the team.",
    time: '10:32 AM',
    isRead: true,
  },
  {
    id: '3',
    kind: 'received',
    text: 'Perfect, see you then! 🚀',
    time: '10:33 AM',
  },
  {
    id: '4',
    kind: 'sent',
    imageUri:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBxwKQS6dpU-fkKI_l_mew2j_AgG6DXdNza8C-ib5DzJhH9d289mKsI2rN-whKUs78-XaTHPBfYfzshkO6mqWNOlumKSgLAN8sjhF5F3GFVJJxgCjzEiJ_2-dyWwETMwYOEcpyqcKzg6CsC46I1sD4tSs-iHMT1l9XMJe9arMRY9DIf8pPtywObq_2fCxPmCO42fre_ARdTB6HVKWQXIgA0U2FY1CkrdVRBkXSCKKUC_1KXpr7W2CMtFi7gu4VHCfzvhm7Eyo-qlfHh',
    imageCaption: 'Sent you a sneak peek of the new dark mode dashboard!',
    time: '10:35 AM',
    isRead: true,
  },
];

// ─── Date Separator ───────────────────────────────────────────────────────────
function DateSep({ label }: { label: string }) {
  return (
    <View style={styles.dateSepWrap}>
      <View style={styles.dateSepPill}>
        <Text style={styles.dateSepText}>{label}</Text>
      </View>
    </View>
  );
}

// ─── Message Bubble ───────────────────────────────────────────────────────────
function Bubble({
  msg,
  isDark,
  avatarUri,
}: {
  msg: Message;
  isDark: boolean;
  avatarUri?: string;
}) {
  if (msg.isDateSep) return <DateSep label={msg.dateLabel ?? ''} />;

  const isSent = msg.kind === 'sent';
  const receiverBg = isDark ? COLORS.slate800 : COLORS.bubbleReceiver;
  const receiverText = isDark ? '#f1f5f9' : COLORS.slate900;

  // Received
  if (!isSent) {
    return (
      <View style={styles.receivedRow}>
        <Image source={{ uri: avatarUri }} style={styles.bubbleAvatar} resizeMode="cover" />
        <View style={styles.receivedCol}>
          <View style={[styles.receivedBubble, { backgroundColor: receiverBg }]}>
            <Text style={[styles.bubbleText, { color: receiverText }]}>{msg.text}</Text>
          </View>
          <Text style={styles.timeText}>{msg.time}</Text>
        </View>
      </View>
    );
  }

  // Sent — image
  if (msg.imageUri) {
    return (
      <View style={styles.sentCol}>
        <View style={styles.sentImgBubble}>
          <Image source={{ uri: msg.imageUri }} style={styles.bubbleImg} resizeMode="cover" />
          {msg.imageCaption ? (
            <View style={styles.captionWrap}>
              <Text style={styles.captionText}>{msg.imageCaption}</Text>
            </View>
          ) : null}
        </View>
        <View style={styles.sentMeta}>
          <Text style={styles.timeText}>{msg.time}</Text>
          {msg.isRead && <MaterialCommunityIcons name="check-all" size={14} color={COLORS.primary} />}
        </View>
      </View>
    );
  }

  // Sent — text
  return (
    <View style={styles.sentCol}>
      <View style={styles.sentBubble}>
        <Text style={styles.sentText}>{msg.text}</Text>
      </View>
      <View style={styles.sentMeta}>
        <Text style={styles.timeText}>{msg.time}</Text>
        {msg.isRead && <MaterialCommunityIcons name="check-all" size={14} color={COLORS.primary} />}
      </View>
    </View>
  );
}

// ─── Screen ───────────────────────────────────────────────────────────────────
export default function ChatScreen({ route, navigation }: Props) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  // Params passed from ChatListScreen via navigation.navigate('Chat', {...})
  const { name, avatarUri, online } = route.params;

  const defaultAvatar =
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDvho8HJGK7FHC1Pm5MDKguKfViimUc9F3g3nBRkibgKmEijVADzyoPOf01XvTfUwQcv5zRwwj6gPpN-K8fwqs5oBd1xHyekVRY-Gd1Vuyw2_MUIW4nOWxvQUIEUdRiBLHTbu8hZYDZKafAhGFtysG7p5yZspUOXYRm6af__2iJFOFwKnwRfO-Hq42Yv7ICIDpSoqoGoymh-__4uIFchDWqlMOu5fn0hh860wR-XpsFuwQjuWXbbM7_i4O6_oOlNeX-79irfIyHurEj';
  const resolvedAvatar = avatarUri ?? defaultAvatar;

  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const listRef = useRef<FlatList>(null);

  const headerBg = isDark ? COLORS.slate800 : COLORS.white;
  const msgBg = isDark ? '#0f1923' : '#f5f7f8';
  const inputAreaBg = isDark ? COLORS.slate800 : COLORS.white;
  const inputBarBg = isDark ? '#1e293b' : COLORS.slate100;
  const borderColor = isDark ? COLORS.slate800 : COLORS.slate100;

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    const msg: Message = {
      id: Date.now().toString(),
      kind: 'sent',
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isRead: false,
    };
    setMessages((prev) => [...prev, msg]);
    setInputText('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 80);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: headerBg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={headerBg}
      />

      {/* ── Header ── */}
      <View style={[styles.header, { backgroundColor: headerBg, borderBottomColor: borderColor }]}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.7} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color={isDark ? COLORS.slate400 : COLORS.slate600} />
          </TouchableOpacity>

          <View style={styles.headerAvatarWrap}>
            <Image source={{ uri: resolvedAvatar }} style={styles.headerAvatar} resizeMode="cover" />
            {online && (
              <View style={[styles.onlineDot, { borderColor: isDark ? COLORS.slate800 : COLORS.white }]} />
            )}
          </View>

          <View>
            <Text style={[styles.headerName, { color: isDark ? '#f1f5f9' : COLORS.slate900 }]}>
              {name}
            </Text>
            {online && <Text style={styles.onlineLabel}>Online</Text>}
          </View>
        </View>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerActionBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons name="phone" size={22} color={COLORS.primary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerActionBtn} activeOpacity={0.7}>
            <MaterialCommunityIcons name="video" size={24} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* ── Messages + Input ── */}
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(m) => m.id}
          style={{ backgroundColor: msgBg }}
          contentContainerStyle={styles.msgList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
          renderItem={({ item }) => (
            <Bubble msg={item} isDark={isDark} avatarUri={resolvedAvatar} />
          )}
        />

        {/* Input bar */}
        <View style={[styles.inputArea, { backgroundColor: inputAreaBg, borderTopColor: borderColor }]}>
          <View style={[styles.inputBar, { backgroundColor: inputBarBg }]}>
            <TouchableOpacity style={styles.inputIconBtn}>
              <MaterialCommunityIcons name="emoticon-happy-outline" size={24} color={COLORS.slate500} />
            </TouchableOpacity>
            <TextInput
              style={[styles.textInput, { color: isDark ? '#f1f5f9' : COLORS.slate900 }]}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Type a message..."
              placeholderTextColor={COLORS.slate400}
              multiline
              returnKeyType="default"
            />
            <TouchableOpacity style={styles.inputIconBtn}>
              <MaterialCommunityIcons name="paperclip" size={22} color={COLORS.slate500} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={[styles.actionBtn, { backgroundColor: inputBarBg }]}>
            <MaterialCommunityIcons name="microphone" size={22} color={COLORS.slate500} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.sendBtn} activeOpacity={0.85} onPress={handleSend}>
            <MaterialCommunityIcons name="send" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safe: { flex: 1 },

  /* Header */
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: StyleSheet.hairlineWidth },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  backBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  headerAvatarWrap: { position: 'relative', width: 40, height: 40 },
  headerAvatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: COLORS.slate200 },
  onlineDot: { position: 'absolute', bottom: 0, right: 0, width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.green500, borderWidth: 2 },
  headerName: { fontSize: 15, fontWeight: '700', letterSpacing: -0.2 },
  onlineLabel: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  headerActionBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },

  /* Messages */
  msgList: { paddingHorizontal: 16, paddingVertical: 16, gap: 20, flexGrow: 1 },

  /* Date separator */
  dateSepWrap: { alignItems: 'center', marginVertical: 4 },
  dateSepPill: { backgroundColor: 'rgba(148,163,184,0.25)', borderRadius: 999, paddingHorizontal: 14, paddingVertical: 5 },
  dateSepText: { fontSize: 11, fontWeight: '600', color: COLORS.slate500, letterSpacing: 0.8 },

  /* Received */
  receivedRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, maxWidth: '85%' },
  bubbleAvatar: { width: 32, height: 32, borderRadius: 16, backgroundColor: COLORS.slate200, marginBottom: 18 },
  receivedCol: { flexDirection: 'column', gap: 3 },
  receivedBubble: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18, borderBottomLeftRadius: 4 },

  /* Sent */
  sentCol: { alignSelf: 'flex-end', alignItems: 'flex-end', gap: 3, maxWidth: '85%' },
  sentBubble: { backgroundColor: COLORS.primary, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18, borderBottomRightRadius: 4 },
  sentText: { fontSize: 14, color: COLORS.white, lineHeight: 20 },
  sentMeta: { flexDirection: 'row', alignItems: 'center', gap: 3, marginRight: 2 },

  /* Image bubble */
  sentImgBubble: { backgroundColor: COLORS.primary, borderRadius: 18, borderBottomRightRadius: 4, overflow: 'hidden', padding: 4 },
  bubbleImg: { width: 240, height: 160, borderRadius: 14, marginBottom: 2 },
  captionWrap: { paddingHorizontal: 10, paddingBottom: 8, paddingTop: 4 },
  captionText: { fontSize: 14, color: COLORS.white, lineHeight: 20 },

  /* Shared */
  bubbleText: { fontSize: 14, lineHeight: 20 },
  timeText: { fontSize: 10, color: COLORS.slate400 },

  /* Input */
  inputArea: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 12, paddingVertical: 10, gap: 8, borderTopWidth: StyleSheet.hairlineWidth },
  inputBar: { flex: 1, flexDirection: 'row', alignItems: 'center', borderRadius: 24, paddingHorizontal: 8, paddingVertical: Platform.OS === 'ios' ? 6 : 2, minHeight: 44 },
  inputIconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  textInput: { flex: 1, fontSize: 14, maxHeight: 100, paddingHorizontal: 4, paddingVertical: 0 },
  actionBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  sendBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center', shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8, elevation: 6 },
});