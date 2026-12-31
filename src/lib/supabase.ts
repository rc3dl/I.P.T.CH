import { createClient } from "@supabase/supabase-js";

const DEFAULT_SUPABASE_URL = "https://dizsatxbchtouuznmeik.supabase.co";
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_o6dVfFgpTpUwgTB3opISRw_eU7aWNqE";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL;
const supabasePublishableKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() || DEFAULT_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    "Falta la configuración pública de Supabase. Revisa VITE_SUPABASE_URL y VITE_SUPABASE_PUBLISHABLE_KEY."
  );
}

/**
 * Cliente único del proyecto I.P.T.CH.
 * Solo utiliza una publishable key; nunca introducir service_role/secret keys aquí.
 */
export const supabase = createClient(supabaseUrl, supabasePublishableKey, {
  auth: {
    flowType: "pkce",
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true,
  },
});
