// Neural Chronicle - Standard Service Worker for Background Push Alerts
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

// Listener to background push notifications simulation from the browser loop
self.addEventListener("push", (event) => {
  let title = "🚨 Neural Chronicle Alerta";
  let body = "Novidades quentes publicadas no portal. Toque para ler!";
  let icon = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=192&auto=format&fit=crop";

  if (event.data) {
    try {
      const data = event.data.json();
      title = data.title || title;
      body = data.body || body;
      icon = data.icon || icon;
    } catch (e) {
      body = event.data.text() || body;
    }
  }

  const options = {
    body,
    icon,
    vibrate: [200, 100, 200],
    badge: icon,
    tag: "neural-chronicle-news-alert",
    actions: [
      { action: "read", title: "Ler Notícia" },
      { action: "close", title: "Fechar" }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(title, options)
  );
});

// Listener for clicking notifications
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  if (event.action === "close") return;

  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((clientList) => {
      for (const client of clientList) {
        if ("focus" in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow("/");
      }
    })
  );
});
