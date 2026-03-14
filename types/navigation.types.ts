import { NavigatorScreenParams } from '@react-navigation/native';

// ─── Auth Stack ───────────────────────────────────────────────────────────────
export type AuthStackParamList = {
  Login: undefined;
  OTP: { phoneNumber: string; countryCode: string };
  ProfileSetup: undefined;
};

// ─── Main Tab ─────────────────────────────────────────────────────────────────
export type MainTabParamList = {
  Chats: undefined;
  Status: undefined;
  Calls: undefined;
  Settings: undefined;
};

// ─── Root Stack ───────────────────────────────────────────────────────────────
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
  Chat: {
    name: string;
    avatarUri?: string;
    online?: boolean;
  };
  MediaViewer: {
    uri: string;
    type?: 'image' | 'video';
  };
  CreateGroup: undefined;
  GroupInfo: {
    groupId: string;
  };
  VoiceCall: {
    name: string;
    avatarUri?: string;
  };
  VideoCall: {
    name: string;
    avatarUri?: string;
  };
  Privacy: undefined;
  Profile: undefined;
};