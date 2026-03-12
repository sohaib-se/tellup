import React, { useRef, useState } from 'react';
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
  Linking,
  NativeSyntheticEvent,
  TextInputKeyPressEventData,
} from 'react-native';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation.types';

const COLORS = {
  primary: '#1e8cfa',
  backgroundLight: '#f5f7f8',
  backgroundDark: '#0f1923',
  slate900: '#0f172a',
  slate100: '#f1f5f9',
  slate600: '#475569',
  slate500: '#64748b',
  slate400: '#94a3b8',
  slate200: '#e2e8f0',
  slate700: '#334155',
  slate800: '#1e293b',
  white: '#ffffff',
};

const OTP_LENGTH = 5;

export default function OTPScreen() {
  const route = useRoute<RouteProp<AuthStackParamList, 'OTP'>>();
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList, 'OTP'>>();
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const bg = isDark ? COLORS.backgroundDark : COLORS.backgroundLight;
  const textPrimary = isDark ? COLORS.slate100 : COLORS.slate900;
  const textSecondary = isDark ? COLORS.slate400 : COLORS.slate600;
  const inputBg = isDark ? COLORS.slate800 : COLORS.white;
  const inputBorder = isDark ? COLORS.slate700 : COLORS.slate200;
  const targetPhoneNumber = route.params?.phoneNumber ?? '+1 5550001234';

  const handleChange = (text: string, index: number) => {
    // Accept only digits
    const digit = text.replace(/[^0-9]/g, '').slice(-1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);

    // Auto-advance to next field
    if (digit && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (
    e: NativeSyntheticEvent<TextInputKeyPressEventData>,
    index: number
  ) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setOtp(Array(OTP_LENGTH).fill(''));
    inputRefs.current[0]?.focus();
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length === OTP_LENGTH) {
      navigation.navigate('ProfileSetup');
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={bg}
      />

      {/* Background glow decorations */}
      <View
        style={[
          styles.glowTopRight,
          { opacity: isDark ? 0.20 : 0.10 },
        ]}
        pointerEvents="none"
      />
      <View
        style={[
          styles.glowBottomLeft,
          { opacity: isDark ? 0.20 : 0.10 },
        ]}
        pointerEvents="none"
      />

      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Top Navigation ── */}
        <View style={styles.appBar}>
          <TouchableOpacity style={styles.backBtn} activeOpacity={0.7} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={22} color={textPrimary} />
          </TouchableOpacity>
          <Text style={[styles.appBarTitle, { color: textPrimary }]}>
            OTP Verification
          </Text>
          {/* Spacer balances the back button */}
          <View style={styles.backBtn} />
        </View>

        {/* ── Main Content ── */}
        <View style={styles.content}>
          {/* Chat bubble icon badge */}
          <View
            style={[
              styles.iconBadge,
              { backgroundColor: isDark ? 'rgba(30,140,250,0.20)' : 'rgba(30,140,250,0.10)' },
            ]}
          >
            <MaterialCommunityIcons
              name="chat"
              size={48}
              color={COLORS.primary}
            />
          </View>

          {/* Title */}
          <Text style={[styles.title, { color: textPrimary }]}>
            Enter Verification Code
          </Text>

          {/* Subtitle */}
          <Text style={[styles.subtitle, { color: textSecondary }]}>
            We've sent a 5-digit code to{' '}
            <Text style={[styles.phoneHighlight, { color: textPrimary }]}>
              {targetPhoneNumber}
            </Text>
            . Please enter it below to verify your account.
          </Text>

          {/* ── OTP Input Fields ── */}
          <View style={styles.otpRow}>
            {Array.from({ length: OTP_LENGTH }).map((_, index) => (
              <TextInput
                key={index}
                ref={(ref) => { inputRefs.current[index] = ref; }}
                style={[
                  styles.otpInput,
                  {
                    backgroundColor: inputBg,
                    borderColor:
                      focusedIndex === index
                        ? COLORS.primary
                        : inputBorder,
                    color: textPrimary,
                    borderWidth: focusedIndex === index ? 2 : 2,
                  },
                ]}
                value={otp[index]}
                onChangeText={(text) => handleChange(text, index)}
                onKeyPress={(e) => handleKeyPress(e, index)}
                onFocus={() => setFocusedIndex(index)}
                onBlur={() => setFocusedIndex(null)}
                keyboardType="number-pad"
                maxLength={1}
                textAlign="center"
                selectTextOnFocus
              />
            ))}
          </View>

          {/* ── Resend Section ── */}
          <View style={styles.resendSection}>
            <Text style={[styles.resendHint, { color: COLORS.slate500 }]}>
              Didn't receive the code?
            </Text>
            <TouchableOpacity
              style={styles.resendBtn}
              activeOpacity={0.7}
              onPress={handleResend}
            >
              <Ionicons name="refresh" size={15} color={COLORS.primary} />
              <Text style={styles.resendText}>Resend OTP</Text>
            </TouchableOpacity>
          </View>

          {/* ── Verify Button ── */}
          <View style={styles.bottomSection}>
            <TouchableOpacity
              style={[
                styles.verifyBtn,
                otp.join('').length < OTP_LENGTH && styles.verifyBtnDisabled,
              ]}
              activeOpacity={0.88}
              onPress={handleVerify}
              disabled={otp.join('').length < OTP_LENGTH}
            >
              <Text style={styles.verifyBtnText}>Verify and Proceed</Text>
            </TouchableOpacity>

            <Text style={[styles.termsText, { color: isDark ? COLORS.slate600 : COLORS.slate400 }]}>
              By proceeding, you agree to tellUP's{' '}
              <Text
                style={{ color: COLORS.slate400 }}
                onPress={() => Linking.openURL('#')}
              >
                Terms of Service
              </Text>{' '}
              and{' '}
              <Text
                style={{ color: COLORS.slate400 }}
                onPress={() => Linking.openURL('#')}
              >
                Privacy Policy
              </Text>
              .
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },

  /* Background glow blobs */
  glowTopRight: {
    position: 'absolute',
    top: -192,
    right: -192,
    width: 384,
    height: 384,
    borderRadius: 192,
    backgroundColor: COLORS.primary,
    // React Native doesn't support CSS blur — use a large shadow as approximation
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 100,
  },
  glowBottomLeft: {
    position: 'absolute',
    bottom: -192,
    left: -192,
    width: 384,
    height: 384,
    borderRadius: 192,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 100,
  },

  container: {
    flexGrow: 1,
    paddingTop: 1,
  },

  /* ── App Bar ── */
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  appBarTitle: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
    textAlign: 'center',
    flex: 1,
  },

  /* ── Content ── */
  content: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 32,
    justifyContent: 'center',
    maxWidth: 480,
    alignSelf: 'center',
    width: '100%',
  },

  /* Icon Badge */
  iconBadge: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
    marginTop: 16,
  },

  /* Title */
  title: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.5,
    textAlign: 'center',
    lineHeight: 34,
    marginBottom: 12,
  },

  /* Subtitle */
  subtitle: {
    fontSize: 15,
    fontWeight: '400',
    lineHeight: 24,
    textAlign: 'center',
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  phoneHighlight: {
    fontWeight: '600',
  },

  /* ── OTP Row ── */
  otpRow: {
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginBottom: 28,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderRadius: 12,
    borderWidth: 2,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },

  /* ── Resend ── */
  resendSection: {
    alignItems: 'center',
    gap: 6,
    marginBottom: 36,
  },
  resendHint: {
    fontSize: 14,
    fontWeight: '400',
  },
  resendBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  resendText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '600',
  },

  /* ── Bottom Section ── */
  bottomSection: {
    width: '100%',
    gap: 12,
  },
  verifyBtn: {
    width: '100%',
    height: 56,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  verifyBtnDisabled: {
    opacity: 0.55,
  },
  verifyBtnText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  termsText: {
    fontSize: 12,
    textAlign: 'center',
    paddingHorizontal: 32,
    lineHeight: 18,
  },
});