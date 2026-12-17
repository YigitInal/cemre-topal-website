"use client";
import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_KEY, SUPABASE_URL } from "./config";

/** Tarayıcı istemcisi — panelde kapak görseli yüklemek için */
export function createClient() {
  return createBrowserClient(SUPABASE_URL, SUPABASE_KEY);
}
