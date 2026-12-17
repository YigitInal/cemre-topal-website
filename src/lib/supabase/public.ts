import "server-only";
import { createClient as createSupabase } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "./config";

/** Oturumsuz istemci — sitenin herkese açık sayfaları (önbellekli okuma) */
export function createPublicClient() {
  return createSupabase(SUPABASE_URL, SUPABASE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
