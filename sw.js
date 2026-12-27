/* Service worker solo per le notifiche push di fine recupero.
   Nessun handler fetch, nessuna cache: mostra sempre una notifica a ogni push. */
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
