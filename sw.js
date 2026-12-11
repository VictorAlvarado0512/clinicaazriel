// Service worker mínimo: permite instalar la app. No guarda datos en caché
// porque el sistema necesita información en vivo de la base de datos.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
