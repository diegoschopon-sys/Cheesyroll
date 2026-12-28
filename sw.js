/* Speichert das Spiel auf dem Gerät: startet schnell und läuft auch ohne Internet.
   __VERSION__ und __DATEIEN__ setzt build-seite.mjs ein, dadurch bekommt jeder die neue Fassung beim nächsten Öffnen. */
const CACHE = 'cheesyroll-94c2e1c96c', FILES = ["./","style.css?v=94c2e1c96c","heim.js?v=94c2e1c96c","cheesyroll.js?v=94c2e1c96c","manifest.webmanifest","icon-180.png","icon-512.png"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('cheesyroll-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

/** Seite selbst: zuerst das Netz, damit neue Fassungen ankommen. Antwortet es nicht schnell genug, die gespeicherte. */
async function page(request) {
  const saved = await caches.match('./', { cacheName: CACHE });
  const fresh = fetch(request, { cache: 'no-cache' }).then((r) => { if (!r.ok) throw new Error(r.status); return r; });
  if (!saved) return fresh;
  return Promise.race([fresh, new Promise((_, stop) => setTimeout(stop, 2500))]).catch(() => saved);
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') e.respondWith(page(e.request));
  else e.respondWith(caches.match(e.request, { cacheName: CACHE }).then((hit) => hit || fetch(e.request)));
});
