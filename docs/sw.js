// Garde le jeu sur l'ordinateur : la dernière version si le réseau répond, sinon celle qu'on a déjà.
const VERSION = '0.15.0', CACHE = `nef-${VERSION}`, JEU = new URL('jouer/', self.registration.scope).href, SOCLE = [JEU, 'manifest.webmanifest', 'img/icone-192.png', 'img/icone-512.png'].map((u) => new URL(u, self.registration.scope).href);
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SOCLE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('nef-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url); u.search = ''; u.hash = ''; if (e.request.method !== 'GET' || !SOCLE.includes(u.href)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), had = await c.match(u.href);
    const net = fetch(u.href, { cache: 'no-cache' }).then(async (r) => { if (r.ok && !r.redirected) await c.put(u.href, r.clone()); return r; }); if (!had) return net;
    // Quatre secondes de patience : au-delà, on joue avec la version gardée et la nouvelle finit d'arriver derrière.
    e.waitUntil(net.catch(() => {})); const late = new Promise((r) => setTimeout(r, 4000, had)); return Promise.race([net.then((r) => (r.ok ? r : had), () => had), late]);
  })());
});
