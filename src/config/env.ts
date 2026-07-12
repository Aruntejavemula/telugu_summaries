import Constants from "expo-constants";

type Extra = {
  firebaseApiKey?: string;
  firebaseAuthDomain?: string;
  firebaseProjectId?: string;
  firebaseStorageBucket?: string;
  firebaseMessagingSenderId?: string;
  firebaseAppId?: string;
  supabaseUrl?: string;
  supabaseAnonKey?: string;
  revenueCatAppleApiKey?: string;
  revenueCatGoogleApiKey?: string;
  r2WorkerUrl?: string;
};

const extra = (Constants.expoConfig?.extra ?? {}) as Extra;

function required(name: keyof Extra, value: string | undefined): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}

export const env = {
  firebase: {
    apiKey: extra.firebaseApiKey ?? "",
    authDomain: extra.firebaseAuthDomain ?? "",
    projectId: extra.firebaseProjectId ?? "",
    storageBucket: extra.firebaseStorageBucket ?? "",
    messagingSenderId: extra.firebaseMessagingSenderId ?? "",
    appId: extra.firebaseAppId ?? "",
  },
  supabase: {
    url: extra.supabaseUrl ?? "",
    anonKey: extra.supabaseAnonKey ?? "",
  },
  revenueCat: {
    appleApiKey: extra.revenueCatAppleApiKey ?? "",
    googleApiKey: extra.revenueCatGoogleApiKey ?? "",
  },
  r2WorkerUrl: extra.r2WorkerUrl ?? "",
};

export function requireEnv() {
  return {
    firebase: {
      apiKey: required("firebaseApiKey", extra.firebaseApiKey),
      authDomain: required("firebaseAuthDomain", extra.firebaseAuthDomain),
      projectId: required("firebaseProjectId", extra.firebaseProjectId),
      storageBucket: required("firebaseStorageBucket", extra.firebaseStorageBucket),
      messagingSenderId: required(
        "firebaseMessagingSenderId",
        extra.firebaseMessagingSenderId,
      ),
      appId: required("firebaseAppId", extra.firebaseAppId),
    },
    supabase: {
      url: required("supabaseUrl", extra.supabaseUrl),
      anonKey: required("supabaseAnonKey", extra.supabaseAnonKey),
    },
    revenueCat: {
      appleApiKey: required("revenueCatAppleApiKey", extra.revenueCatAppleApiKey),
      googleApiKey: required(
        "revenueCatGoogleApiKey",
        extra.revenueCatGoogleApiKey,
      ),
    },
    r2WorkerUrl: required("r2WorkerUrl", extra.r2WorkerUrl),
  };
}
