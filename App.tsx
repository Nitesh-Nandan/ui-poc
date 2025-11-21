import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppState, AppStateStatus } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';
import { ReminderProvider } from './src/contexts';
import { AppContent } from './src/AppContent';
import { registerForPushNotificationsAsync } from './src/utils';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),

});

export default function App() {
  useEffect(() => {
    registerForPushNotificationsAsync();

    // Listen for app state changes
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (nextAppState === 'active') {
        console.log('[App] App came to foreground - cleanup will be triggered by ReminderContext');
      }
    });

    return () => subscription.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <ReminderProvider>
        <StatusBar style="auto" />
        <AppContent />
      </ReminderProvider>
    </SafeAreaProvider>
  );
}


