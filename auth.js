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

// ── Distribuire ───────────────────────────────────────────────────────
function scenaShareBox(el, opts) {
  if (!el) return;
  const url = opts.url || location.href;
  const text = opts.text || opts.title;
  const enc = encodeURIComponent;
  let html = '<span class="share-label">DISTRIBUIE</span>';
  if (navigator.share) {
    html += '<button type="button" class="share-btn share-native">↗ Distribuie</button>';
  }
  html += '<a class="share-btn" target="_blank" rel="noopener" href="https://wa.me/?text=' +
    enc(text + " " + url) + '">WhatsApp</a>';
  html += '<a class="share-btn" target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' +
    enc(url) + '">Facebook</a>';
  html += '<a class="share-btn" target="_blank" rel="noopener" href="https://t.me/share/url?url=' +
    enc(url) + "&text=" + enc(text) + '">Telegram</a>';
  html += '<button type="button" class="share-btn share-copy">Copiază linkul</button>';
  el.innerHTML = html;
  const native = el.querySelector(".share-native");
  if (native) native.addEventListener("click", () => {
    navigator.share({ title: opts.title, text: text, url: url }).catch(() => {});
  });
  const copy = el.querySelector(".share-copy");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = url;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    copy.textContent = "Link copiat ✓";
    setTimeout(() => { copy.textContent = "Copiază linkul"; }, 2000);
  });
}
