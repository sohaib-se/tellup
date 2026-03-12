import React, { useMemo, useRef, useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { countryCodes } from 'react-native-country-codes-picker';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  useColorScheme,
  Linking,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation.types';

const COLORS = {
  primary: '#1F8EFA',
  backgroundLight: '#FFFFFF',
  backgroundDark: '#0B1219',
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
  green500: '#22c55e',
  primaryBg: 'rgba(31,142,250,0.10)',
  primaryBgDark: 'rgba(31,142,250,0.20)',
};

export default function LoginScreen() {
  const DROPDOWN_HEIGHT = 260;
  const DROPDOWN_WIDTH = 300;

  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [countryCode, setCountryCode] = useState('+1');
  const [countryFlag, setCountryFlag] = useState('🇺🇸');
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 12,
    width: DROPDOWN_WIDTH,
  });
  const [phoneNumber, setPhoneNumber] = useState('');
  const codeWrapperRef = useRef<View>(null);
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList, 'Login'>>();

  const bg = isDark ? COLORS.backgroundDark : COLORS.backgroundLight;
  const textPrimary = isDark ? COLORS.slate100 : COLORS.slate900;
  const textSecondary = isDark ? COLORS.slate400 : COLORS.slate600;
  const labelColor = isDark ? COLORS.slate300 : COLORS.slate700;
  const inputBg = isDark ? 'rgba(15,23,42,0.5)' : COLORS.white;
  const inputBorder = isDark ? COLORS.slate800 : COLORS.slate200;

  const countryCodeItems = useMemo(() => {
    const items = [...countryCodes];
    items.sort((a, b) => {
      const aName = a?.name?.en ?? '';
      const bName = b?.name?.en ?? '';
      return aName.localeCompare(bName);
    });
    return items;
  }, []);

  const openCountryDropdown = () => {
    const screen = Dimensions.get('window');
    codeWrapperRef.current?.measureInWindow((x, y, width, height) => {
      const spaceBelow = screen.height - (y + height) - 12;
      const openAbove = spaceBelow < DROPDOWN_HEIGHT && y > DROPDOWN_HEIGHT;
      const left = Math.max(12, Math.min(x, screen.width - DROPDOWN_WIDTH - 12));
      const top = openAbove
        ? Math.max(12, y - DROPDOWN_HEIGHT - 8)
        : y + height + 8;

      setDropdownPosition({ top, left, width: DROPDOWN_WIDTH });
      setShowCountryPicker(true);
    });
  };

  const handleContinue = () => {
    const cleanedPhone = phoneNumber.replace(/\D/g, '');
    const isValidPhone = cleanedPhone.length >= 7 && cleanedPhone.length <= 15;

    if (!isValidPhone) {
      Alert.alert('Invalid phone number', 'Please enter a valid phone number to continue.');
      return;
    }

    navigation.navigate('OTP', {
      phoneNumber: `${countryCode} ${cleanedPhone}`,
    });
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: bg }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={bg}
      />
      <ScrollView
        contentContainerStyle={[styles.container, { backgroundColor: bg }]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* ── Top App Bar ── */}
        <View style={styles.appBar}>
          <View style={styles.brandRow}>
            <View style={styles.logoBox}>
              <MaterialCommunityIcons name="chart-bubble" size={22} color={COLORS.white} />
            </View>
            <Text style={[styles.brandName, { color: textPrimary }]}>tellUP</Text>
          </View>
        </View>

        {/* ── Hero / Branding Section ── */}
        <View style={styles.heroSection}>
          {/* Shield Icon Badge */}
          <View
            style={[
              styles.shieldBadge,
              { backgroundColor: isDark ? COLORS.primaryBgDark : COLORS.primaryBg },
            ]}
          >
            <MaterialCommunityIcons
              name="shield-check"
              size={52}
              color={COLORS.primary}
            />
          </View>

          <Text style={[styles.welcomeTitle, { color: textPrimary }]}>
            Welcome to tellUP
          </Text>
          <Text style={[styles.welcomeSubtitle, { color: textSecondary }]}>
            The premium standard for secure messaging. Enter your phone number to
            start chatting.
          </Text>
        </View>

        {/* ── Input Section ── */}
        <View style={styles.inputSection}>
          <View style={styles.phoneRow}>
            {/* Country Code */}
            <View ref={codeWrapperRef} style={styles.codeWrapper}>
              <Text style={[styles.inputLabel, { color: labelColor }]}>Code</Text>
              <TouchableOpacity
                style={[
                  styles.codeSelector,
                  { backgroundColor: inputBg, borderColor: inputBorder },
                ]}
                activeOpacity={0.8}
                onPress={openCountryDropdown}
              >
                <Text style={styles.codeFlag}>{countryFlag}</Text>
                <Text style={[styles.codeValue, { color: textPrimary }]}>
                  {countryCode}
                </Text>
                <Ionicons name="chevron-down" size={16} color={COLORS.slate400} />
              </TouchableOpacity>
            </View>

            {/* Phone Number */}
            <View style={styles.phoneWrapper}>
              <Text style={[styles.inputLabel, { color: labelColor }]}>
                Phone Number
              </Text>
              <TextInput
                style={[
                  styles.phoneInput,
                  {
                    backgroundColor: inputBg,
                    borderColor: inputBorder,
                    color: textPrimary,
                  },
                ]}
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                placeholder="555 000-0000"
                placeholderTextColor={COLORS.slate400}
              />
            </View>
          </View>

          {/* Continue Button */}
          <TouchableOpacity
            style={styles.continueBtn}
            activeOpacity={0.88}
            onPress={handleContinue}
          >
            <Text style={styles.continueBtnText}>Continue</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
          </TouchableOpacity>

          {/* Terms */}
          <Text style={[styles.terms, { color: COLORS.slate400 }]}>
            By continuing, you acknowledge that you have read and agree to our{' '}
            <Text style={styles.link} onPress={() => Linking.openURL('#')}>
              Terms of Service
            </Text>{' '}
            and{' '}
            <Text style={styles.link} onPress={() => Linking.openURL('#')}>
              Privacy Policy
            </Text>
            .
          </Text>
        </View>

        {/* ── Footer — End-to-End Encrypted badge ── */}
        <View style={styles.footer}>
          <View
            style={[
              styles.encryptedBadge,
              {
                borderColor: isDark ? COLORS.slate800 : COLORS.slate200,
                backgroundColor: isDark
                  ? 'rgba(15,23,42,0.30)'
                  : 'rgba(255,255,255,0.50)',
              },
            ]}
          >
            <View style={styles.greenDot} />
            <Text style={[styles.encryptedText, { color: COLORS.slate400 }]}>
              END-TO-END ENCRYPTED
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* ── Country Picker Modal (unchanged logic) ── */}
      <Modal
        visible={showCountryPicker}
        transparent
        animationType="none"
        onRequestClose={() => setShowCountryPicker(false)}
      >
        <Pressable
          style={styles.dropdownBackdrop}
          onPress={() => setShowCountryPicker(false)}
        >
          <Pressable
            style={[
              styles.codeDropdown,
              {
                top: dropdownPosition.top,
                left: dropdownPosition.left,
                width: dropdownPosition.width,
                backgroundColor: isDark ? COLORS.slate800 : COLORS.white,
                borderColor: inputBorder,
              },
            ]}
            onPress={() => {}}
          >
            <FlatList
              data={countryCodeItems}
              keyExtractor={(item, index) => `${item.code}-${item.dial_code}-${index}`}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.codeOption}
                  onPress={() => {
                    setCountryCode(item.dial_code);
                    setCountryFlag(item.flag);
                    setShowCountryPicker(false);
                  }}
                >
                  <Text style={styles.codeFlag}>{item.flag}</Text>
                  <Text style={[styles.codeValue, { color: textPrimary }]}>
                    {item.dial_code}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={[styles.countryName, { color: textPrimary }]}
                  >
                    {item?.name?.en ?? item.code}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingTop: 16,
  },

  /* ── App Bar ── */
  appBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoBox: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  brandName: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },

  /* ── Hero Section ── */
  heroSection: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 8,
  },
  shieldBadge: {
    width: 100,
    height: 100,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  welcomeTitle: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.6,
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 12,
  },
  welcomeSubtitle: {
    fontSize: 15,
    fontWeight: '500',
    lineHeight: 24,
    textAlign: 'center',
    maxWidth: 320,
    paddingHorizontal: 16,
  },

  /* ── Input Section ── */
  inputSection: {
    maxWidth: 480,
    alignSelf: 'center',
    width: '100%',
    paddingHorizontal: 24,
    paddingTop: 36,
    paddingBottom: 8,
  },
  phoneRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },

  /* Country Code */
  codeWrapper: { width: 112 },
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    marginBottom: 8,
    marginLeft: 4,
  },
  codeSelector: {
    height: 64,
    borderRadius: 16,
    borderWidth: 1.5,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  codeFlag: { fontSize: 18 },
  codeValue: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginLeft: 2,
  },

  /* Phone Number */
  phoneWrapper: { flex: 1 },
  phoneInput: {
    height: 64,
    borderRadius: 16,
    borderWidth: 1.5,
    paddingHorizontal: 20,
    fontSize: 16,
    fontWeight: '600',
  },

  /* Continue Button */
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    height: 64,
    paddingHorizontal: 20,
    gap: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.30,
    shadowRadius: 16,
    elevation: 8,
  },
  continueBtnText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.3,
  },

  /* Terms */
  terms: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 32,
    marginTop: 20,
    lineHeight: 20,
  },
  link: {
    color: COLORS.primary,
    fontWeight: '700',
  },

  /* ── Footer ── */
  footer: {
    paddingVertical: 28,
    alignItems: 'center',
  },
  encryptedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  greenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.green500,
  },
  encryptedText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
  },

  /* ── Country Picker Dropdown ── */
  codeDropdown: {
    position: 'absolute',
    height: 260,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
    zIndex: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 12,
  },
  dropdownBackdrop: { flex: 1 },
  codeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  countryName: {
    flex: 1,
    fontSize: 14,
  },
});