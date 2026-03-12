import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AuthNavigator from '@navigation/AuthNavigator';
import TabNavigator from '@navigation/TabNavigator';
import ChatScreen from '@screens/chat/ChatScreen';
import MediaViewer from '@screens/chat/MediaViewer';
import CreateGroup from '@screens/group/CreateGroup';
import GroupInfo from '@screens/group/GroupInfo';
import VoiceCall from '@screens/call/VoiceCall';
import VideoCall from '@screens/call/VideoCall';
import PrivacyScreen from '@screens/settings/PrivacyScreen';
import ProfileScreen from '@screens/settings/ProfileScreen';
import { RootStackParamList } from '../types/navigation.types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        presentation: 'card',
        gestureEnabled: true,
        fullScreenGestureEnabled: true,
        animation: 'slide_from_right',
        animationTypeForReplace: 'push',
      }}
    >
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="MediaViewer" component={MediaViewer} />
      <Stack.Screen name="CreateGroup" component={CreateGroup} />
      <Stack.Screen name="GroupInfo" component={GroupInfo} />
      <Stack.Screen name="VoiceCall" component={VoiceCall} />
      <Stack.Screen name="VideoCall" component={VideoCall} />
      <Stack.Screen name="Privacy" component={PrivacyScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
    </Stack.Navigator>
  );
}
