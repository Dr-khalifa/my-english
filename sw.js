// Mode sans connexion : tout est copié sur le téléphone à la première visite.
// VERSION doit changer à chaque mise à jour des fichiers, sinon les téléphones gardent l'ancienne.
const VERSION = 'my-english-f502a8b8c4';
const FICHIERS = ['./', 'app.js', 'correcteur.js', 'cours-a1-m2.js', 'cours-a1.js', 'cours-a2-m2.js', 'cours-a2.js', 'cours-b.js', 'cours-c.js', 'cours-dev.js', 'cours-medical.js', 'cours-metiers.js', 'ecouter.js', 'icone-180.png', 'icone-192.png', 'icone-512.png', 'icone-masque-512.png', 'index.html', 'installer.js', 'manifest.webmanifest', 'natif.js', 'polices/arabic.woff2', 'polices/latin.woff2', 'situations.js', 'stats.js', 'sujets.js', 'textes.js', 'theme.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('my-english-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request).catch(() => caches.match('./'))));
});
