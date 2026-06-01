import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

// Export supabase client if keys are present, otherwise return null for offline fallback
export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

if (supabase) {
  console.log("🔌 Supabase dynamic database sync initialized.");
} else {
  console.log("📴 Supabase keys missing. Running in local fallback mode (localStorage enabled).");
}
