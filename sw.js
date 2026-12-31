// Mode sans connexion et mises à jour automatiques : tout est copié sur le téléphone à la première visite.
// VERSION change toute seule à chaque nouvelle version du site : ne pas modifier à la main.
const VERSION = 'my-english-1.9-1a10090e6e';
const FICHIERS = ['./', 'app.js', 'contenu.js', 'correcteur.js', 'icone-180.png', 'icone-192.png', 'icone-512.png', 'icone-masque-512.png', 'index.html', 'installer.js', 'manifest.webmanifest', 'mots-classes.js', 'natif.js', 'polices/arabic.woff2', 'polices/latin.woff2', 'stats.js', 'theme.js'];
const frais = f => /js$|html$|manifest$|\/$/.test(f) ? new Request(f + '?v=1a10090e6e', { cache: 'no-store' }) : new Request(f, { cache: 'no-cache' }); // jamais une ancienne copie
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => Promise.all(FICHIERS.map(async f => { const r = await fetch(frais(f)); if (!r.ok) throw new Error(f); await c.put(f, r); })).then(() => c.put('complet', new Response('1')))).then(() => self.skipWaiting(), async x => { await caches.delete(VERSION); throw x; }))); // copie incomplète : on garde l'ancienne version entière
self.addEventListener('activate', e => e.waitUntil((async () => {
  const k = (await caches.keys()).filter(x => x.startsWith('my-english-') && x !== VERSION); await Promise.all(k.map(x => caches.delete(x))); await self.clients.claim();
  if (k.some(x => /^my-english-[0-9a-f]{10}$/.test(x))) (await self.clients.matchAll({ type: 'window' })).forEach(c => c.navigate(c.url).catch(() => {})); // pages d'avant la version 1.5
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request).catch(() => caches.match('./'))));
});
