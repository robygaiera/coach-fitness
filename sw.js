/* Service worker: copia dell'app per aprirla senza rete.
   Pagina: prima la rete, così le versioni nuove arrivano subito; se non risponde entro 3 secondi, l'ultima copia salvata.
   Font, icone e manifest: prima la copia, che si rinnova in sottofondo. Tutto il resto non passa da qui. */
var CACHE = "grafit-3";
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
  // Una copia mancata non deve bloccare le altre: si riprova alla prossima apertura
  event.waitUntil(Promise.all(PAGES.concat(FILES).map(function (p) { return refresh(abs(p)).catch(function () {}); })));
});

self.addEventListener("activate", function (event) {
  event.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf("grafit-") === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
  // Fino alla 0.315 c'erano le notifiche di fine recupero: chi le aveva attive viene disiscritto
  if (self.registration.pushManager) self.registration.pushManager.getSubscription().then(function (s) { return s && s.unsubscribe(); }).catch(function () {});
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
