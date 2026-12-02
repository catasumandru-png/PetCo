const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const file of ['index.html']) {
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}
fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true });

const url = process.env.SUPABASE_URL || '';
const anonKey = process.env.SUPABASE_ANON_KEY || '';
const config = `// Generated at build time from Vercel environment variables.
window.PETCO_SUPABASE = {
  url: ${JSON.stringify(url)},
  anonKey: ${JSON.stringify(anonKey)},
  get enabled() { return Boolean(this.url && this.anonKey); }
};
if (window.PETCO_SUPABASE.enabled && window.supabase?.createClient) {
  window.petcoSupabase = window.supabase.createClient(
    window.PETCO_SUPABASE.url,
    window.PETCO_SUPABASE.anonKey
  );
}
`;
fs.writeFileSync(path.join(out, 'supabase-config.js'), config);
console.log('Pet Co build ready' + (url && anonKey ? ' (Supabase enabled).' : ' (demo mode: Supabase env vars missing).'));
