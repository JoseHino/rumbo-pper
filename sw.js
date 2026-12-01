/* La app se ha mudado a rumboalexamen.es: este service worker borra la copia guardada y se da de baja. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://rumboalexamen.es/');
  })());
});
