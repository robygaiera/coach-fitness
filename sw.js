/* Service worker: notifiche push di fine recupero e copia dell'app per aprirla senza rete.
   Pagina: prima la rete, così le versioni nuove arrivano subito; se non risponde entro 3 secondi, l'ultima copia salvata.
   Font, icone e manifest: prima la copia, che si rinnova in sottofondo. Tutto il resto non passa da qui. */
var CACHE = "grafit-1";
var PAGES = ["app.html", "index.html", "./"];
var FILES = ["manifest.webmanifest", "fonts/grafit.woff2", "fonts/urbanist.woff2", "icons/icon-192.png", "icons/icon-512.png"];
function abs(p) { return new URL(p, self.registration.scope).href; }
function refresh(key) {
  return fetch(key, { cache: "no-cache", credentials: "same-origin" }).then(function (res) {
    if (res.status !== 200 || res.redirected) return res;
    var copy = res.clone();
    return caches.open(CACHE).then(function (c) { return c.put(key, copy); }).then(function () { return res; }, function () { return res; });
  });
}

self.addEventListener("install", function (event) {
  self.skipWaiting();
  // Una copia mancata non deve bloccare le notifiche: si riprova alla prossima apertura
  event.waitUntil(Promise.all(PAGES.concat(FILES).map(function (p) { return refresh(abs(p)).catch(function () {}); })));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("grafit-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  var key = url.origin + url.pathname;
  var page = PAGES.map(abs).indexOf(key) !== -1;
  if (!page && FILES.map(abs).indexOf(key) === -1) return;
  var net = refresh(key);
  event.waitUntil(net.catch(function () {}));
  event.respondWith(caches.open(CACHE).then(function (c) { return c.match(key); }).catch(function () {}).then(function (saved) {
    if (!saved) return net;
    if (!page) return saved;
    var late = new Promise(function (ok) { setTimeout(function () { ok(saved); }, 3000); });
    var live = net.then(function (res) { return res.status === 200 ? res : saved; }, function () { return saved; });
    return Promise.race([live, late]);
  }));
});

self.addEventListener("push", function (event) {
  var title = "Recupero finito";
  var body = "Si riparte con la prossima serie";
  var url = "app.html";
  try {
    var data = event.data ? event.data.json() : null;
    if (data && data.notification) {
      if (data.notification.title) title = data.notification.title;
      if (data.notification.body) body = data.notification.body;
      if (data.notification.navigate) url = data.notification.navigate;
    }
  } catch (e) {
    try { var text = event.data && event.data.text(); if (text) body = text; } catch (e2) {}
  }
  event.waitUntil(self.registration.showNotification(title, {
    body: body,
    icon: "icons/icon-192.png",
    badge: "icons/icon-192.png",
    tag: "coach-recovery",
    renotify: true,
    silent: false,
    data: { url: url }
  }));
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  var url = (event.notification.data && event.notification.data.url) || "app.html";
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      var client = list[i];
      if (client.url && client.url.indexOf("app.html") !== -1 && "focus" in client) {
        return client.focus();
      }
    }
    if (clients.openWindow) return clients.openWindow(url);
  }));
});
