// Applique le thème avant l'affichage, pour éviter un éclair de couleur.
window.THEMES = {"cristal": {"clair": 1, "haut": "#e2eaff"}, "aube": {"clair": 1, "haut": "#ffe9df"}, "papier": {"clair": 1, "haut": "#eee3cd"}, "menthe": {"clair": 1, "haut": "#d9f1e6"}, "ciel": {"clair": 1, "haut": "#dce9fc"}, "lavande": {"clair": 1, "haut": "#e8e0fa"}, "nuit": {"clair": 0, "haut": "#111c47"}, "encre": {"clair": 0, "haut": "#0d0f14"}};
window.poseTheme = t => {
  const r = document.documentElement, m = window.matchMedia && matchMedia('(prefers-color-scheme:dark)').matches;
  const sombre = r.dataset.theme ? r.dataset.theme === 'dark' : m, k = THEMES[t] ? t : sombre ? 'nuit' : 'cristal';
  if (r.dataset.t !== k) { r.dataset.t = k; r.classList.toggle('clair', !!THEMES[k].clair); }
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', THEMES[k].haut);
};
try { poseTheme(JSON.parse(localStorage.getItem('sahel-english') || '{}').theme); } catch { poseTheme(); }
