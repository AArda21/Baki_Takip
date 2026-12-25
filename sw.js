// Önce internetten yenisini al, internet yoksa son kaydedileni göster.
const AD = "baki-1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin || u.pathname.includes("/claude/")) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(AD).then(c => c.put(e.request, k))); }
    return r;
  }).catch(async () => (await caches.match(e.request)) || Response.error()));
});
// Bildirim geldi. Uygulama o an açıksa düşürme. iPhone göstermeyi şart koştuğu için orada gösterip hemen kapatır.
self.addEventListener("push", e => e.waitUntil((async () => {
  let d = {}; try { d = e.data.json(); } catch {}
  const acik = (await clients.matchAll({ type: "window", includeUncontrolled: true })).some(c => c.visibilityState === "visible");
  if (acik && !d.deneme && !/iPhone|iPad|Macintosh/.test(navigator.userAgent)) return;
  await self.registration.showNotification(d.b || "BAKİ", { body: d.m || "Yeni bir şey var", icon: d.k === 1 ? "simge-akif2-192.png" : "simge-192.png", tag: d.t || "baki", renotify: true, data: { g: d.g || "" } });
  if (acik && !d.deneme) (await self.registration.getNotifications()).forEach(n => n.close());
})()));
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const g = e.notification.data?.g || "";
  e.waitUntil((async () => {
    const c = (await clients.matchAll({ type: "window", includeUncontrolled: true }))[0];
    if (c) { try { await c.focus(); c.postMessage({ git: g }); return; } catch {} }
    await clients.openWindow(self.registration.scope + (g ? "#git=" + g : ""));
  })());
});
