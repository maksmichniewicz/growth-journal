const version='growth-3a1e19bf6a02',assets=["./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./assets/index-CdBlz7fu.js","./assets/index-CilmyNuh.css","./assets/inter-cyrillic-ext-wght-normal-BG0jYTdU.woff2","./assets/inter-cyrillic-wght-normal-D0yUc97B.woff2","./assets/inter-extra-wght-normal-DV7v7bcN.woff2","./assets/inter-greek-ext-wght-normal-C3crNfvN.woff2","./assets/inter-greek-wght-normal-BtSaepdR.woff2","./assets/inter-latin-ext-wght-normal-DZcvxkTI.woff2","./assets/inter-latin-wght-normal-CYcOjjCb.woff2","./assets/inter-vietnamese-wght-normal-BnELliOh.woff2","./assets/pdfmake-oeN6XLfc.js","./assets/source-serif-4-cyrillic-ext-wght-normal-ByzZT_QY.woff2","./assets/source-serif-4-cyrillic-wght-normal-Dj-qJqs4.woff2","./assets/source-serif-4-extra-wght-normal-BGTf_ads.woff2","./assets/source-serif-4-greek-wght-normal-gSOnaAGF.woff2","./assets/source-serif-4-latin-ext-wght-normal-DHlyzmUY.woff2","./assets/source-serif-4-latin-wght-normal-BZVtb5wv.woff2","./assets/source-serif-4-vietnamese-wght-normal-CZIfE5VU.woff2","./assets/vfs_fonts-BoSaMZIA.js"];
self.addEventListener("install", (event) =>
  event.waitUntil(caches.open(version).then((cache) => cache.addAll(assets))),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const k of await caches.keys())
        if (k.startsWith("growth-") && k !== version) await caches.delete(k);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || !req.url.startsWith(self.registration.scope))
    return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(version);
      return (
        (await cache.match(req.mode === "navigate" ? "./index.html" : req)) ||
        fetch(req)
      );
    })(),
  );
});
self.addEventListener("push", (event) => {
  if (event.data.json().expires > Date.now())
    event.waitUntil(
      self.registration.showNotification("Notatnik wzrostu", {
        body: "Masz chwilę, żeby zapisać dzisiejsze myśli?",
        icon: "./icon-192.png",
        tag: "writing",
      }),
    );
});
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(self.registration.scope + "?today"));
});
