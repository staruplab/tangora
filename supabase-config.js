// I_HAVE_MONEY Supabase client configuration
// Publishable key is intended for browser use. Never place a secret/service_role key here.
window.I_HAVE_MONEY_SUPABASE_URL = "https://anwbakzwaqrzlzmqcgrs.supabase.co";
window.I_HAVE_MONEY_SUPABASE_ANON_KEY = "sb_publishable_y7Tsids08Q-wzLkJ6TmmgA_QXtds7Sk";

if (window.supabase && window.I_HAVE_MONEY_SUPABASE_URL.startsWith("https://") &&
    window.I_HAVE_MONEY_SUPABASE_ANON_KEY.startsWith("sb_publishable_")) {
  window.supabaseClient = window.supabase.createClient(
    window.I_HAVE_MONEY_SUPABASE_URL,
    window.I_HAVE_MONEY_SUPABASE_ANON_KEY
  );
}
