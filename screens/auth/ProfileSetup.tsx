import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  useColorScheme,
  Image,
} from 'react-native';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { AuthStackParamList, RootStackParamList } from '../../types/navigation.types';

type ProfileSetupNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<AuthStackParamList, 'ProfileSetup'>,
  NativeStackNavigationProp<RootStackParamList>
>;

const COLORS = {
  primary: '#1e8cfa',
  backgroundLight: '#f5f7f8',
  backgroundDark: '#0f1923',
  slate900: '#0f172a',
  slate100: '#f1f5f9',
  slate700: '#334155',
  slate300: '#cbd5e1',
  slate600: '#475569',
  slate400: '#94a3b8',
  slate500: '#64748b',
  slate200: '#e2e8f0',
  slate800: '#1e293b',
  white: '#ffffff',
  primaryTint5: 'rgba(30,140,250,0.05)',
  primaryTint10: 'rgba(30,140,250,0.10)',
  primaryTint20: 'rgba(30,140,250,0.20)',
  primaryTint30: 'rgba(30,140,250,0.30)',
};

const PLACEHOLDER_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBc3-cMzc1DsGqRWkm23joi-gT-Xb7jMQlQjyk92r9p6RYcM3gTkDOseECGJ-2r6vuFoYd5ncEK2Nwyggrss9owajGzs-L2ZZKCN6V2cmviU6KG80upbdyntPaZZjtRWUQLYG3o6C3cClzjAKEGLdF8UeeyWGqpLZUP76gebXo7-X2zqd2LH-iXZ6xYB4OGZ0MSxGozHomyjs3oXJYLCM-LirH_BIFyEuH2EoQ3NXWl_6THGK1hCiIJzVFbN0yW7N3dqeUSbHWmxYn7';

export default function ProfileSetup() {
  const navigation = useNavigation<ProfileSetupNavigationProp>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [avatarUri, setAvatarUri] = useState<string | null>(null);

  const bg = isDark ? COLORS.backgroundDark : COLORS.backgroundLight;
  const textPrimary = isDark ? COLORS.slate100 : COLORS.slate900;
  const textSecondary = isDark ? COLORS.slate400 : COLORS.slate500;
  const labelColor = isDark ? COLORS.slate300 : COLORS.slate700;
  const inputBg = isDark ? COLORS.slate800 : COLORS.white;
  const inputBorder = isDark ? COLORS.slate800 : COLORS.primaryTint20;
  const isNameValid = fullName.trim().length > 0;

  const handlePickImage = () => {
    // Integrate with expo-image-picker or react-native-image-picker
  };

  const handleContinue = () => {
    if (!isNameValid) {
      return;
    }

    const rootNavigation = navigation.getParent<NativeStackNavigationProp<RootStackParamList>>();
    rootNavigation?.replace('Main');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={bg}
      />

      {/* ── Top App Bar ── */}
      <View style={[styles.appBar, { backgroundColor: bg }]}>
        <TouchableOpacity
          style={styles.backBtn}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color={textPrimary} />
        </TouchableOpacity>
        <Text style={[styles.appBarTitle, { color: textPrimary }]}>
          Set Up Profile
        </Text>
        {/* Spacer */}
        <View style={styles.backBtn} />
      </View>

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { backgroundColor: bg }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Profile Picture Section ── */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrapper}>
            {/* Avatar circle */}
            <View
              style={[
                styles.avatarCircle,
                {
                  backgroundColor: COLORS.primaryTint10,
                  borderColor: COLORS.primaryTint30,
                },
              ]}
            >
              <Image
                source={{ uri: avatarUri ?? PLACEHOLDER_AVATAR }}
                style={styles.avatarImage}
                resizeMode="cover"
              />
            </View>

            {/* Edit button */}
            <TouchableOpacity
              style={[
                styles.editBtn,
                { borderColor: bg },
              ]}
              activeOpacity={0.85}
              onPress={handlePickImage}
            >
              <MaterialIcons name="edit" size={16} color={COLORS.white} />
            </TouchableOpacity>
          </View>

          <View style={styles.avatarTextBlock}>
            <Text style={[styles.addPhotoTitle, { color: textPrimary }]}>
              Add Photo
            </Text>
            <Text style={[styles.addPhotoSubtitle, { color: textSecondary }]}>
              Help friends recognize you
            </Text>
          </View>
        </View>

        {/* ── Form ── */}
        <View style={styles.form}>
          {/* Full Name */}
          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: labelColor }]}>
              Full Name
            </Text>
            <View
              style={[
                styles.inputRow,
                { backgroundColor: inputBg, borderColor: inputBorder },
              ]}
            >
              <MaterialCommunityIcons
                name="account"
                size={22}
                color={COLORS.slate400}
                style={styles.inputIcon}
              />
              <TextInput
                style={[styles.textInput, { color: textPrimary }]}
                value={fullName}
                onChangeText={setFullName}
                placeholder="Enter your name"
                placeholderTextColor={COLORS.slate400}
                returnKeyType="next"
                autoCapitalize="words"
              />
            </View>
          </View>

          {/* Bio / About */}
          <View style={styles.fieldGroup}>
            <Text style={[styles.fieldLabel, { color: labelColor }]}>
              Bio / About
            </Text>
            <View
              style={[
                styles.textareaContainer,
                { backgroundColor: inputBg, borderColor: inputBorder },
              ]}
            >
              <TextInput
                style={[styles.textarea, { color: textPrimary }]}
                value={bio}
                onChangeText={setBio}
                placeholder="Tell the world a bit about yourself..."
                placeholderTextColor={COLORS.slate400}
                multiline
                textAlignVertical="top"
                returnKeyType="done"
              />
              <Text style={styles.optionalBadge}>OPTIONAL</Text>
            </View>
          </View>
        </View>

        {/* Continue button in normal flow (not fixed) */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.continueBtn, !isNameValid && styles.continueBtnDisabled]}
            activeOpacity={0.88}
            onPress={handleContinue}
            disabled={!isNameValid}
          >
            <Text style={styles.continueBtnText}>Continue</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  /* ── App Bar ── */
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appBarTitle: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.4,
    textAlign: 'center',
    flex: 1,
  },

  /* ── Scroll Content ── */
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },

  /* ── Avatar Section ── */
  avatarSection: {
    alignItems: 'center',
    paddingVertical: 32,
    gap: 16,
  },
  avatarWrapper: {
    position: 'relative',
    width: 128,
    height: 128,
  },
  avatarCircle: {
    width: 128,
    height: 128,
    borderRadius: 64,
    borderWidth: 2,
    borderStyle: 'dashed',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  editBtn: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.18,
    shadowRadius: 4,
    elevation: 4,
  },
  avatarTextBlock: {
    alignItems: 'center',
    gap: 4,
  },
  addPhotoTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  addPhotoSubtitle: {
    fontSize: 14,
    fontWeight: '400',
  },

  /* ── Form ── */
  form: {
    gap: 24,
    marginTop: 8,
  },
  fieldGroup: {
    gap: 8,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },

  /* Name input row */
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1,
    height: 56,
    paddingHorizontal: 16,
    gap: 12,
  },
  inputIcon: {
    // fixed size already set on component
  },
  textInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '400',
    paddingVertical: 0, // removes Android extra padding
  },

  /* Textarea */
  textareaContainer: {
    borderRadius: 12,
    borderWidth: 1,
    minHeight: 140,
    padding: 16,
  },
  textarea: {
    fontSize: 15,
    fontWeight: '400',
    minHeight: 100,
    paddingTop: 0,
  },
  optionalBadge: {
    alignSelf: 'flex-end',
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.slate400,
    letterSpacing: 0.8,
    marginTop: 8,
  },

  /* Continue button section */
  footer: {
    paddingTop: 16,
    paddingBottom: 24,
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    height: 56,
    gap: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  continueBtnDisabled: {
    opacity: 0.55,
  },
  continueBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
});