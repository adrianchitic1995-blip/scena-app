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

// ── Lista mea (favorite) ──────────────────────────────────────────────
async function scenaFavoriteIds() {
  const sb = scenaSupabase();
  const user = await scenaUser();
  if (!sb || !user) return null;
  const { data, error } = await sb.from("favorites").select("show_id").eq("user_id", user.id);
  if (error || !data) return [];
  return data.map((r) => r.show_id);
}
function scenaPaintHeart(btn, active) {
  btn.textContent = active ? "♥" : "♡";
  btn.classList.toggle("fav-on", !!active);
  btn.setAttribute("aria-pressed", active ? "true" : "false");
  btn.title = active ? "Scoate din Lista mea" : "Adaugă în Lista mea";
}
async function scenaToggleFavorite(showId) {
  const sb = scenaSupabase();
  const user = await scenaUser();
  if (!sb || !user) return "login";
  const { data } = await sb.from("favorites").select("show_id")
    .eq("user_id", user.id).eq("show_id", showId).maybeSingle();
  if (data) {
    const { error } = await sb.from("favorites").delete()
      .eq("user_id", user.id).eq("show_id", showId);
    return error ? "error" : "removed";
  }
  const { error } = await sb.from("favorites").insert({ user_id: user.id, show_id: showId });
  return error ? "error" : "added";
}
// Leagă toate butoanele .fav-btn[data-show] din pagină de starea contului.
async function scenaInitHearts(onChange) {
  const btns = [...document.querySelectorAll(".fav-btn[data-show]")];
  if (!btns.length) return;
  const favs = await scenaFavoriteIds();
  btns.forEach((btn) => {
    scenaPaintHeart(btn, favs !== null && favs.includes(btn.dataset.show));
    if (btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", async (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      btn.disabled = true;
      const result = await scenaToggleFavorite(btn.dataset.show);
      btn.disabled = false;
      if (result === "login") { location.href = "cont.html"; return; }
      if (result === "added" || result === "removed") {
        document.querySelectorAll('.fav-btn[data-show="' + btn.dataset.show + '"]')
          .forEach((b) => scenaPaintHeart(b, result === "added"));
        if (onChange) onChange(btn.dataset.show, result);
      }
    });
  });
}

// ── Continuă vizionarea (progres sincronizat pe cont) ─────────────────
// Tabelul public.progress poate lipsi încă (SQL nerulat în dashboard):
// toate funcțiile de mai jos eșuează grațios (null/false), fără erori
// vizibile, iar paginile rămân pe fallback-ul localStorage.
function scenaLocalProgress() {
  try {
    const p = JSON.parse(localStorage.getItem("scena-progress") || "null");
    return p && p.id && p.ep ? p : null;
  } catch (e) { return null; }
}
function scenaSaveLocalProgress(id, ep, time) {
  try {
    localStorage.setItem("scena-progress", JSON.stringify({
      id: id, ep: ep, time: Math.floor(time) || 0, updatedAt: Date.now()
    }));
  } catch (e) {}
}
// Toate rândurile de progres ale contului, cel mai recent primul.
// null = neconectat sau tabel indisponibil (folosește localStorage).
async function scenaProgressAll() {
  try {
    const sb = scenaSupabase();
    const user = await scenaUser();
    if (!sb || !user) return null;
    const { data, error } = await sb.from("progress")
      .select("show_id,episode,position,updated_at")
      .eq("user_id", user.id)
      .order("updated_at", { ascending: false });
    if (error || !data) return null;
    return data;
  } catch (e) { return null; }
}
async function scenaProgressFor(showId) {
  try {
    const sb = scenaSupabase();
    const user = await scenaUser();
    if (!sb || !user) return null;
    const { data, error } = await sb.from("progress")
      .select("show_id,episode,position,updated_at")
      .eq("user_id", user.id).eq("show_id", showId).maybeSingle();
    if (error || !data) return null;
    return data;
  } catch (e) { return null; }
}
async function scenaSaveProgress(showId, episode, position) {
  try {
    const sb = scenaSupabase();
    const user = await scenaUser();
    if (!sb || !user) return false;
    const { error } = await sb.from("progress").upsert({
      user_id: user.id,
      show_id: showId,
      episode: episode,
      position: Math.max(0, Math.floor(position) || 0),
      updated_at: new Date().toISOString()
    }, { onConflict: "user_id,show_id" });
    return !error;
  } catch (e) { return false; }
}

// ── Distribuire ───────────────────────────────────────────────────────
function scenaShareBox(el, opts) {
  if (!el) return;
  const url = opts.url || location.href;
  const text = opts.text || opts.title;
  // Un singur buton: deschide meniul de distribuire al telefonului,
  // unde utilizatorul alege aplicația (WhatsApp, Messenger, Snapchat etc.)
  el.innerHTML = '<button type="button" class="share-btn share-main">↗ DISTRIBUIE</button>' +
    '<span class="share-msg" aria-live="polite"></span>';
  el.querySelector(".share-main").addEventListener("click", async () => {
    if (navigator.share) {
      try { await navigator.share({ title: opts.title, text: text, url: url }); } catch (e) {}
      return;
    }
    // Fallback pentru browsere fără meniu de distribuire: copiază linkul
    const msg = el.querySelector(".share-msg");
    try {
      await navigator.clipboard.writeText(url);
      msg.textContent = "Link copiat!";
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      msg.textContent = "Link copiat!";
    }
    setTimeout(() => { msg.textContent = ""; }, 2500);
  });
}

// Mută o singură dată premiile câștigate înainte de conectare (salvate în
// browser) pe contul utilizatorului, ca să nu se piardă nimic.
async function scenaMigrateWheel() {
  try {
    const user = await scenaUser();
    if (!user) return false;
    const flag = "scena-wheel-migrated-" + user.id;
    if (localStorage.getItem(flag)) return false;
    const raw = localStorage.getItem("scena-wheel");
    if (!raw) { localStorage.setItem(flag, "1"); return false; }
    const local = JSON.parse(raw);
    const coins = local.coins || 0;
    const freeEps = local.freeEpisodes || 0;
    const spins = local.extraSpins || 0;
    const vipActive = local.vipUntil && local.vipUntil > Date.now();
    if (!coins && !freeEps && !spins && !vipActive) {
      localStorage.setItem(flag, "1");
      return false;
    }
    const profile = await scenaProfile();
    if (!profile) return false;
    const upd = {
      coins: profile.coins + coins,
      free_episodes: profile.free_episodes + freeEps,
      extra_spins: profile.extra_spins + spins
    };
    if (vipActive) {
      const base = profile.vip_until && new Date(profile.vip_until) > new Date()
        ? new Date(profile.vip_until).getTime() : Date.now();
      upd.vip_until = new Date(base + (local.vipUntil - Date.now())).toISOString();
    }
    const { error } = await scenaSupabase().from("profiles").update(upd).eq("id", user.id);
    if (error) return false;
    localStorage.setItem(flag, "1");
    localStorage.setItem("scena-wheel", JSON.stringify({
      coins: 0, vipUntil: 0, freeEpisodes: 0, extraSpins: 0,
      lastSpin: local.lastSpin || null
    }));
    return true;
  } catch (e) { return false; }
}

// Buton „Instalează aplicația SCENA" (PWA, direct din site, fără magazin).
(function () {
  let deferred = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    showBtn();
  });
  window.addEventListener("appinstalled", () => {
    const b = document.getElementById("scena-install");
    if (b) b.remove();
  });
  function showBtn() {
    if (document.getElementById("scena-install")) return;
    if (window.matchMedia("(display-mode: standalone)").matches) return;
    const btn = document.createElement("button");
    btn.id = "scena-install";
    btn.type = "button";
    btn.textContent = "⬇ INSTALEAZĂ APLICAȚIA SCENA";
    btn.style.cssText = "position:fixed;left:16px;right:16px;bottom:84px;z-index:60;" +
      "background:linear-gradient(135deg,#e8c476,#b98a2f);color:#171106;border:none;" +
      "border-radius:14px;padding:15px;font-weight:800;letter-spacing:.08em;" +
      "font-size:14px;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.5);";
    btn.onclick = async () => {
      if (!deferred) return;
      deferred.prompt();
      const choice = await deferred.userChoice;
      deferred = null;
      if (choice && choice.outcome === "accepted") btn.remove();
      else btn.style.display = "none";
    };
    document.body.appendChild(btn);
  }
})();
