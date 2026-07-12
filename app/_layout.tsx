import "../global.css";

import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect, useState } from "react";
import "react-native-reanimated";

import { AppProviders } from "@/providers/AppProviders";
import { initServices, ServiceStatus } from "@/services";

export { ErrorBoundary } from "expo-router";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    initServices()
      .catch((error) => {
        console.warn("Service initialization failed:", error);
      })
      .finally(() => {
        if (mounted) {
          setReady(true);
          SplashScreen.hideAsync();
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  if (!ready) {
    return null;
  }

  return (
    <AppProviders>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
      </Stack>
    </AppProviders>
  );
}

// Exported for future debugging screens.
export type { ServiceStatus };
