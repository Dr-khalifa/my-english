// Pont avec l'application Android (APK). Ne fait rien dans un navigateur ordinaire.
(() => {
  const N = window.AndroidME; if (!N) return;
  const S = window.__me = { recs: {}, dits: {}, n: 0 };
  document.documentElement.classList.add('apk');
  // ouverte comme une vraie application : on cache la proposition d'installation
  const mm = window.matchMedia.bind(window); window.matchMedia = q => { const r = mm(q); return /display-mode:\s*standalone/.test(q) ? { matches: true, media: q, addEventListener() {}, removeEventListener() {} } : r; };
  // ---------- micro ----------
  class Reco {
    constructor() { this.lang = 'en-US'; this.maxAlternatives = 1; }
    start() { this.id = String(++S.n); S.recs[this.id] = this; N.ecoute(this.id, this.lang || 'en-US', Math.max(1, this.maxAlternatives | 0)); }
    stop() { if (this.id) N.ecouteStop(this.id); }
    abort() { if (this.id) { const i = this.id; delete S.recs[i]; N.ecouteAnnule(i); } }
    addEventListener(n, f) { this['on' + n] = f; }
  }
  window.SpeechRecognition = window.webkitSpeechRecognition = Reco;
  S.rec = (id, type, d) => {
    const r = S.recs[id]; if (!r) return;
    if (type === 'resultat') { const a = d.map((x, i) => ({ transcript: x, confidence: i ? .5 : .9 })); a.isFinal = true; a.item = i => a[i]; const L = [a]; L.item = i => L[i]; r.onresult?.({ results: L, resultIndex: 0 }); }
    else if (type === 'erreur') r.onerror?.({ error: d });
    else if (type === 'debut') r.onstart?.({});
    else if (type === 'fin') { delete S.recs[id]; r.onend?.({}); }
  };
  // ---------- voix ----------
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t || ''; this.lang = 'en-US'; this.rate = 1; this.pitch = 1; } };
  const synth = {
    speak(u) { const id = String(++S.n); S.dits[id] = u; N.parle(id, String(u.text), u.lang || 'en-US', +u.rate || 1, +u.pitch || 1); },
    cancel() { const L = Object.values(S.dits); S.dits = {}; N.parleStop(); L.forEach(u => u.onerror?.({ error: 'canceled' })); },
    getVoices: () => [], pause() {}, resume() {}, addEventListener() {}, removeEventListener() {}
  };
  try { Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true }); } catch {}
  S.dit = (id, type) => { const u = S.dits[id]; if (!u) return; if (type === 'debut') return u.onstart?.({}); delete S.dits[id]; type === 'fin' ? u.onend?.({}) : u.onerror?.({ error: 'synthesis-failed' }); };
  // ---------- enregistrer et partager ----------
  const b64 = b => new Promise((k, r) => { const f = new FileReader(); f.onload = () => k(String(f.result).split(',')[1] || ''); f.onerror = r; f.readAsDataURL(b); });
  const blobs = new Map(), cu = URL.createObjectURL.bind(URL), ru = URL.revokeObjectURL.bind(URL);
  URL.createObjectURL = o => { const u = cu(o); if (o instanceof Blob) blobs.set(u, o); return u; }; URL.revokeObjectURL = u => { blobs.delete(u); ru(u); };
  const clic = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { const b = this.download && blobs.get(this.href); if (!b) return clic.call(this); b64(b).then(d => N.enregistre(this.download, b.type || 'application/octet-stream', d)); };
  if (N.peutPartager()) {
    const def = (k, v) => { try { Object.defineProperty(navigator, k, { value: v, configurable: true }); } catch {} };
    def('canShare', d => !!d?.files?.length || !!d?.text);
    def('share', async d => { const f = d.files?.[0]; N.partage(f ? f.name : '', f ? f.type : 'text/plain', f ? await b64(f) : '', d.text || d.url || ''); });
  }
  // ---------- couleur de la barre d'état ----------
  const coul = () => { const m = document.querySelector('meta[name=theme-color]')?.content; if (/^#[0-9a-f]{6}$/i.test(m || '')) N.couleur(m); };
  addEventListener('DOMContentLoaded', () => { coul(); const m = document.querySelector('meta[name=theme-color]'); if (m) new MutationObserver(coul).observe(m, { attributes: true }); });
  // ---------- bouton retour du téléphone : vrai si l'application a fait quelque chose ----------
  S.retour = () => {
    const b = [...document.querySelectorAll('.top button')].filter(x => !x.matches('.logo,.pal,[data-a=langue]')).pop() || document.querySelector('.fxh button'); if (b) { b.click(); return true; }
    const n = document.querySelector('.nav button'); if (n && n.getAttribute('aria-current') == null) { n.click(); return true; } 
    const l = !n && document.querySelector('.top .logo[data-a=accueil]'); if (l) { l.click(); return true; } return false;
  };
})();
