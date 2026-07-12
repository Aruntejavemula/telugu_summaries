import { Platform } from "react-native";
import Purchases, { LOG_LEVEL } from "react-native-purchases";

import { env } from "@/config/env";

function getApiKey(): string | null {
  if (Platform.OS === "ios") {
    return env.revenueCat.appleApiKey || null;
  }
  if (Platform.OS === "android") {
    return env.revenueCat.googleApiKey || null;
  }
  return null;
}

export async function initRevenueCat(appUserId?: string): Promise<boolean> {
  const apiKey = getApiKey();
  if (!apiKey) {
    return false;
  }

  Purchases.setLogLevel(__DEV__ ? LOG_LEVEL.DEBUG : LOG_LEVEL.INFO);
  Purchases.configure({ apiKey, appUserID: appUserId });
  return true;
}

export async function hasPremiumEntitlement(
  entitlementId = "premium",
): Promise<boolean> {
  const apiKey = getApiKey();
  if (!apiKey) {
    return false;
  }

  const info = await Purchases.getCustomerInfo();
  return Boolean(info.entitlements.active[entitlementId]);
}

export { Purchases };
