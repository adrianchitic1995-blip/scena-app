// SCENA — Premii: revendicări de coins (check-in, misiuni, bonusuri).
// Soldul stă pe cont (profiles.coins) când utilizatorul e conectat; neconectat,
// coins se adună local (scena-wheel) și migrează pe cont la conectare, ca la roată.
// Unicitatea revendicărilor: dacă tabelul public.rewards_claims există
// (vezi scena-conturi/rewards.sql), insert-ul cu cheie unică decide pe server;
// până atunci se folosește marcajul local. La lansare, acordarea trece pe RPC.
(function () {
  var KEY = "scena-rewards";
  function state() {
    try {
      return Object.assign(
        { claims: {}, streak: 0, lastCheckin: "", watched: {}, shareDate: "", watchDate: "" },
        JSON.parse(localStorage.getItem(KEY) || "{}")
      );
    } catch (e) {
      return { claims: {}, streak: 0, lastCheckin: "", watched: {}, shareDate: "", watchDate: "" };
    }
  }
  function save(st) { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  // Data curentă în Europe/Bucharest, format YYYY-MM-DD.
  function todayKey(offsetDays) {
    var d = new Date(Date.now() + (offsetDays || 0) * 86400000);
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Bucharest" }).format(d);
  }
  function bucharestHour() {
    return Number(new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Bucharest", hour: "numeric", hourCycle: "h23"
    }).format(new Date()));
  }

  function claimedLocal(key) { return !!state().claims[key]; }

  // Încearcă marcarea revendicării pe server; întoarce:
  // "ok" (marcată), "already" (revendicată deja pe cont), "local" (fără tabel/cont).
  async function markOnServer(key, coins) {
    try {
      var user = await scenaUser();
      if (!user) return "local";
      var res = await scenaSupabase().from("rewards_claims")
        .insert({ user_id: user.id, claim_key: key, coins: coins });
      if (!res.error) return "ok";
      if (res.error.code === "23505") return "already";
      return "local"; // tabelul nu există încă — fallback local
    } catch (e) { return "local"; }
  }

  async function grantCoins(amount) {
    var user = null;
    try { user = await scenaUser(); } catch (e) {}
    if (user) {
      var profile = await scenaProfile();
      if (profile) {
        var res = await scenaSupabase().from("profiles")
          .update({ coins: (profile.coins || 0) + amount }).eq("id", user.id);
        if (!res.error) return "account";
      }
    }
    // Neconectat: coins locali, migrați pe cont la conectare (scenaMigrateWheel).
    try {
      var wheel = Object.assign({ coins: 0, vipUntil: 0, freeEpisodes: 0, extraSpins: 0, lastSpin: "" },
        JSON.parse(localStorage.getItem("scena-wheel") || "{}"));
      wheel.coins = (wheel.coins || 0) + amount;
      localStorage.setItem("scena-wheel", JSON.stringify(wheel));
    } catch (e) {}
    return "local";
  }

  // Revendică o singură dată cheia dată. Întoarce true dacă coins au fost acordați acum.
  async function claimOnce(key, coins) {
    if (claimedLocal(key)) return false;
    var server = await markOnServer(key, coins);
    if (server === "already") {
      var st = state(); st.claims[key] = todayKey(); save(st);
      return false;
    }
    var st2 = state(); st2.claims[key] = todayKey(); save(st2);
    await grantCoins(coins);
    return true;
  }

  window.scenaRewards = {
    state: state,
    save: save,
    todayKey: todayKey,
    bucharestHour: bucharestHour,
    claimed: claimedLocal,
    claimOnce: claimOnce,
    grantCoins: grantCoins,
    CHECKIN: [5, 5, 10, 10, 15, 15, 30],
    // Marchează episodul ca vizionat până la capăt; întoarce lista de episoade ale serialului.
    markWatched: function (showId, ep) {
      var st = state();
      st.watched[showId] = st.watched[showId] || [];
      if (!st.watched[showId].includes(ep)) st.watched[showId].push(ep);
      st.watchDate = todayKey();
      save(st);
      return st.watched[showId];
    },
    markShared: function () {
      var st = state(); st.shareDate = todayKey(); save(st);
    }
  };
})();
