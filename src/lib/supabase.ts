import { createClient } from "@supabase/supabase-js";

// Get environment variables with fallback values
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://gqhbkgeruogilpvpcmkq.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "sb_publishable_U2eTYQ3g3dT-Pc5gHDAOMA_nKTTr0Hw";

// Ensure we have valid values (should always be true due to fallbacks)
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Supabase configuration is missing. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
