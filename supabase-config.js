window.PETCO_SUPABASE = {
  url: '', // URL du projet Supabase
  anonKey: '', // clé anon / publishable uniquement
  get enabled() { return Boolean(this.url && this.anonKey); }
};
if (window.PETCO_SUPABASE.enabled && window.supabase?.createClient) {
  window.petcoSupabase = window.supabase.createClient(window.PETCO_SUPABASE.url, window.PETCO_SUPABASE.anonKey);
}
