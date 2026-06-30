import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet, Platform } from 'react-native';
import { AppNavigator } from './navigation/AppNavigator';
import { USE_MOCK_DATA } from './config';

const REVENUECAT_API_KEY_IOS = 'YOUR_REVENUECAT_IOS_KEY';
const REVENUECAT_API_KEY_ANDROID = 'YOUR_REVENUECAT_ANDROID_KEY';

export default function App() {
  useEffect(() => {
    if (USE_MOCK_DATA) return;

    async function initPurchases() {
      try {
        const Purchases = (await import('react-native-purchases')).default;
        const apiKey =
          Platform.OS === 'ios'
            ? REVENUECAT_API_KEY_IOS
            : REVENUECAT_API_KEY_ANDROID;
        Purchases.configure({ apiKey });
      } catch {
        // RevenueCat not available
      }
    }
    initPurchases();
  }, []);

  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar style="auto" />
      <AppNavigator />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
