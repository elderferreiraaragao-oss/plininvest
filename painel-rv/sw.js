// Guarda só a "casca" do Painel RV (tela de abertura e ícones). Os dados nunca ficam no celular.
const CACHE = 'plininvest-painel-rv-v3';
const ARQUIVOS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png?v=3', 'icon-512.png?v=3'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.indexOf('plininvest-painel-rv') === 0 && k !== CACHE).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // Google (dados) sempre direto da rede
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
