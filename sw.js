// SCENA — service worker: cache pentru paginile statice (fără videoclipuri)
const CACHE = "scena-v15";
const CORE = [
  "./",
  "index.html",
  "serial.html",
  "watch.html",
  "vip.html",
  "cont.html",
  "admin.html",
  "premii.html",
  "termeni.html",
  "confidentialitate.html",
  "reguli-roata.html",
  "contact.html",
  "data.js?v=9",
  "rewards.js?v=1",
  "auth.js?v=5",
  "manifest.webmanifest",
  "favicon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => Promise.allSettled(CORE.map((u) => cache.add(u)))).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Doar resurse proprii; niciodată videoclipuri sau apeluri către Supabase/CDN
  if (url.origin !== self.location.origin) return;
  if (/\.(mp4|webm|mov|m4v)$/i.test(url.pathname)) return;
  if (url.pathname.includes("/videos/")) return;

  if (req.mode === "navigate") {
    // Pagini: rețea întâi, cache ca rezervă offline
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match("index.html")))
    );
    return;
  }

  // Resurse statice: cache întâi, apoi rețea (și actualizăm cache-ul)
  event.respondWith(
    caches.match(req).then((hit) => {
      const network = fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => hit);
      return hit || network;
    })
  );
});
