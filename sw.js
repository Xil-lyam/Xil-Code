/* Xil'code — service worker : le site fonctionne sans connexion.
   - Fichiers du site : réseau d'abord (pour avoir les mises à jour), cache si hors-ligne ou connexion lente.
   - Python (Pyodide) : mis en cache à la première utilisation, ensuite 100 % hors-ligne.
   - Tout le reste (API Groq, serveur d'exécution) : jamais en cache. */
const CACHE = 'xilcode-v37';
const RUNTIME = 'xilcode-python';
const SHELL = ['./', './index.html', './icon-180.png', './icon-192.png', './icon-512.png', './xilgpt-avatar.png', './xilgpt-logo.png',
  './langs.js', './algos.js', './algos2.js', './course.js', './runner.js', './engines.js', './figs.js', './c_story.js', './c_langx.js', './c_bdd.js', './c_sql.js', './c_web.js', './c_ia.js', './c_py2.js', './c_lang1.js', './c_lang2.js', './c_lang3.js', './ui.js', './learn.js', './sandbox.js', './merise.js'];
const PY_HOSTS = ['cdn.jsdelivr.net', 'unpkg.com', 'raw.githubusercontent.com'];

self.addEventListener('install', e => {
  // allSettled : un fichier manquant ne doit pas empêcher l'installation
  e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(SHELL.map(u => c.add(u)))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== RUNTIME).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const withTimeout = (p, ms) => new Promise((ok, ko) => { const t = setTimeout(() => ko(new Error('timeout')), ms); p.then(v => { clearTimeout(t); ok(v); }, e => { clearTimeout(t); ko(e); }); });

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Python : cache d'abord (gros fichiers), puis réseau
  if (url.origin !== location.origin) {
    if (PY_HOSTS.includes(url.hostname) && (url.pathname.startsWith('/pyodide/') || url.pathname.startsWith('/npm/') || url.hostname === 'unpkg.com' || url.hostname === 'raw.githubusercontent.com' || url.pathname.startsWith('/gh/'))) {
      e.respondWith(caches.open(RUNTIME).then(async c => {
        const hit = await c.match(req.url);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok || res.type === 'opaque') c.put(req.url, res.clone());
        return res;
      }));
    }
    return;
  }

  // Fichiers du site : réseau d'abord (3 s max), cache en secours
  e.respondWith(
    withTimeout(fetch(req), 3000).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
