import { initFirebase } from "@/services/firebase";
import { initPushNotifications } from "@/services/notifications";
import { initRevenueCat } from "@/services/revenuecat";
import { initSupabase } from "@/services/supabase";

export type ServiceStatus = {
  firebase: boolean;
  supabase: boolean;
  revenueCat: boolean;
  pushToken: string | null;
};

export async function initServices(): Promise<ServiceStatus> {
  const firebase = initFirebase();
  const supabase = initSupabase();
  const revenueCat = await initRevenueCat();
  const pushToken = await initPushNotifications();

  return { firebase, supabase, revenueCat, pushToken };
}
