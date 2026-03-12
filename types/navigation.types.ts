export type AuthStackParamList = {
  Login: undefined;
  OTP: {
    phoneNumber: string;
  };
  ProfileSetup: undefined;
};

export type MainTabParamList = {
  Chats: undefined;
  Status: undefined;
  Calls: undefined;
  Settings: undefined;
};

export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Chat: undefined;
  MediaViewer: undefined;
  CreateGroup: undefined;
  GroupInfo: undefined;
  VoiceCall: undefined;
  VideoCall: undefined;
  Privacy: undefined;
  Profile: undefined;
};
