const CACHE_NAME = 'pymaster-31747920';
const PRECACHE_URLS = ["./", "./index.html", "./manifest.json", "./icon-192.png", "./icon-512.png", "./assets/pyodide/pyodide.asm.wasm", "./assets/pyodide/pyodide-lock.json", "./assets/pyodide/segno-1.6.6-py3-none-any.whl", "./assets/pyodide/python_stdlib.zip", "./assets/pyodide/sqlite3-1.0.0.zip", "./assets/pyodide/pyodide.asm.js", "./assets/pyodide/Pillow-10.0.0-cp311-cp311-emscripten_3_1_45_wasm32.whl", "./assets/pyodide/pyodide.js", "./assets/fonts/f0.ttf", "./assets/fonts/fonts.css", "./assets/fonts/f3.ttf", "./assets/fonts/f2.ttf", "./assets/fonts/f1.ttf", "./assets/fonts/f5.ttf", "./assets/fonts/f4.ttf", "./assets/cm/material-darker.min.css", "./assets/cm/codemirror.min.css", "./assets/cm/closebrackets.min.js", "./assets/cm/codemirror.min.js", "./assets/cm/python.min.js", "./assets/cm/matchbrackets.min.js", "./assets/cm/confetti.min.js"];
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(PRECACHE_URLS)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;   // network features (APIs) go straight to the network
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((cached) => cached || fetch(e.request).then((res) => {
    if (res && res.status === 200) { const cl = res.clone(); caches.open(CACHE_NAME).then((c) => c.put(e.request, cl)); }
    return res;
  }).catch(() => (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined))));
});
