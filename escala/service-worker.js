/* Service Worker de DESATIVAÇÃO — portal AMT (desativado em 03/12/2026).
   Apaga o app guardado nos aparelhos (caches do portal), sai do controle das
   páginas e se desregistra, para que o app não abra mais nem sem internet.
   NÃO apaga dados (localStorage/IndexedDB/Firestore).
   Código original: commit 4b773d4 (histórico do git). */
const MEUS_CACHES = ['amt-', 'portal-amt-', 'vulcaescala-amt-', 'emenda-amt-'];

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('message', (e) => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => MEUS_CACHES.some((p) => k.startsWith(p))).map((k) => caches.delete(k)));
    await self.clients.claim();
    const janelas = await self.clients.matchAll({ type: 'window' });
    await self.registration.unregister();
    janelas.forEach((c) => { try { c.navigate(c.url); } catch (_) {} });
  })());
});
// Sem handler de fetch: nada é servido do cache.
