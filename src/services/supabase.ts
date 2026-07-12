import { createClient, SupabaseClient } from "@supabase/supabase-js";

import { env } from "@/config/env";

let client: SupabaseClient | null = null;

function hasSupabaseConfig(): boolean {
  return Boolean(env.supabase.url && env.supabase.anonKey);
}

export function initSupabase(): boolean {
  if (!hasSupabaseConfig()) {
    return false;
  }

  client = createClient(env.supabase.url, env.supabase.anonKey);
  return true;
}

export function getSupabase(): SupabaseClient {
  if (!client) {
    throw new Error("Supabase is not initialized. Call initSupabase() first.");
  }
  return client;
}
