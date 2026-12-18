// Mis permisos DIMAO: guarda las pantallas para que la app abra rápido y se pueda instalar.
// Los datos no pasan por aquí: se piden a Google cada vez (otra dirección).
const CACHE = 'mis-permisos-v3';
const ARCHIVOS = ['./', './index.html', './manifest.webmanifest', './icono-192.png', './icono-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  // La página de traslados (carpeta traslados/) es otra aplicación: no pasa por aquí
  if (u.pathname.includes('/traslados/')) return;
  // Primero internet, preguntando siempre si hay una versión nueva (sin usar copias viejas del navegador);
  // sin conexión, lo guardado
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
