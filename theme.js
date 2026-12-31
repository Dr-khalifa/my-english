// Applique le thème avant l'affichage, pour éviter un éclair de couleur.
window.THEMES = {"cristal": {"clair": 1, "haut": "#081239"}, "aube": {"clair": 1, "haut": "#2b0f0b"}, "papier": {"clair": 1, "haut": "#291c11"}, "menthe": {"clair": 1, "haut": "#041f17"}, "ciel": {"clair": 1, "haut": "#061f3d"}, "lavande": {"clair": 1, "haut": "#190e3b"}, "nuit": {"clair": 0, "haut": "#0c1643"}, "encre": {"clair": 0, "haut": "#0c0e14"}};
window.poseTheme = t => {
  const r = document.documentElement, m = window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches;
  const sombre = r.dataset.theme ? r.dataset.theme === 'dark' : m, k = THEMES[t] ? t : sombre ? 'nuit' : 'cristal';
  if (r.dataset.t !== k) { r.dataset.t = k; r.classList.toggle('clair', !!THEMES[k].clair); }
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', THEMES[k].haut);
};
try { poseTheme(JSON.parse(localStorage.getItem('sahel-english') || '{}').theme); } catch { poseTheme(); }
