// SCENA — conturi utilizatori (Supabase)
const SCENA_SUPABASE_URL = "https://kpqzywabfzzvxftivhry.supabase.co";
const SCENA_SUPABASE_KEY = "sb_publishable__gkuiR1zDH1rABxOOtRfdw_oJ0dBRKV";
let scenaClient = null;
function scenaSupabase() {
  if (!scenaClient && window.supabase) {
    scenaClient = window.supabase.createClient(SCENA_SUPABASE_URL, SCENA_SUPABASE_KEY);
  }
  return scenaClient;
}
async function scenaUser() {
  const sb = scenaSupabase();
  if (!sb) return null;
  const { data } = await sb.auth.getSession();
  return data && data.session ? data.session.user : null;
}
async function scenaProfile() {
  const sb = scenaSupabase();
  const user = await scenaUser();
  if (!sb || !user) return null;
  let { data } = await sb.from("profiles").select("*").eq("id", user.id).single();
  if (!data) {
    await sb.from("profiles").insert({ id: user.id, email: user.email });
    ({ data } = await sb.from("profiles").select("*").eq("id", user.id).single());
  }
  return data;
}
async function scenaUpdateHeader() {
  const el = document.getElementById("accountLink");
  if (!el) return;
  const user = await scenaUser();
  if (!user) { el.textContent = "CONECTARE"; return; }
  const profile = await scenaProfile();
  el.textContent = profile && profile.username ? profile.username.toUpperCase() : "CONTUL MEU";
}
document.addEventListener("DOMContentLoaded", scenaUpdateHeader);
