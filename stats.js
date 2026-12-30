// Statistiques d'usage anonymes (Umami Cloud). Rien n'est envoyé tant que ID est vide, ni si la personne a refusé.
// Ce qui part : écran ouvert, type d'ouverture, langue, taille d'écran. Aucun numéro ne suit la personne. Jamais de prénom, de texte écrit ni de voix.
window.STATS = (() => {
  const ID = '5ed6bc35-fe72-4716-a0f8-6a2c2975b98e', HOTE = 'dr-khalifa.github.io', URL_ = 'https://gateway.umami.is/api/send', REFUS = 'sahel-stats', NUM = 'sahel-inst';
  const lire = k => { try { return localStorage.getItem(k); } catch { return null; } }, poser = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const actif = /^[0-9a-f-]{36}$/i.test(ID) && location.hostname === HOTE && self === top && !window.claude;
  const mode = window.AndroidME ? 'application Android' : matchMedia('(display-mode:standalone)').matches || navigator.standalone ? 'installée' : 'navigateur';
  let cache = '', dernier = '', n = 0;
  const oui = () => actif && lire(REFUS) !== '0' && navigator.globalPrivacyControl !== true;
  const envoie = (url, plus) => {
    if (!oui() || navigator.onLine === false || ++n > 300) return Promise.resolve();
    return fetch(URL_, { method: 'POST', keepalive: true, credentials: 'omit', headers: { 'Content-Type': 'application/json', 'x-umami-website-id': ID, 'x-umami-hostname': HOTE, ...(cache ? { 'x-umami-cache': cache } : {}) }, body: JSON.stringify({ type: 'event', payload: { website: ID, hostname: HOTE, url, title: 'My English', language: navigator.language, screen: screen.width + 'x' + screen.height, referrer: '', tag: mode, ...plus } }) }).then(r => r.json()).then(d => { if (d && typeof d.cache === 'string') cache = d.cache; }).catch(() => {});
  };
  let file = Promise.resolve(); const suite = (u, p) => { file = file.then(() => envoie(u, p)); };
  const page = nom => { const u = '/' + nom; if (u === dernier) return; dernier = u; suite(u); };
  if (actif) {
    setTimeout(() => {
      if (!oui()) return; suite(dernier || '/', { name: 'ouverture', data: { mode } });
      if (mode !== 'navigateur' && !lire(NUM + '-' + mode)) { poser(NUM + '-' + mode, '1'); suite(dernier || '/', { name: 'installation', data: { mode } }); }
    }, 1500);
    addEventListener('online', () => { const u = dernier; if (u) suite(u); });
  }
  return { actif, page, oui, choix(v) { poser(REFUS, v ? '1' : '0'); } };
})();
