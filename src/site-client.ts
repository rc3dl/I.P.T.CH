import { supabase } from "./lib/supabase";

declare global {
  interface Window {
    iptchSupabase?: typeof supabase;
  }
}

// La portada usa scripts clásicos; se comparte la misma instancia de Supabase
// sin añadir otra inicialización ni alterar sus módulos visuales existentes.
window.iptchSupabase = supabase;
window.dispatchEvent(new CustomEvent("iptch:supabase-ready", { detail: supabase }));
