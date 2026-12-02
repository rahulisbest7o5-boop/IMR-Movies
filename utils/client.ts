import { createBrowserClient } from "@supabase/ssr";

export function getSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!url || !key) {
    throw new Error("Check your Supabase URL and publishable key in .env.local.");
  }

  return createBrowserClient(url, key, { isSingleton: true });
}