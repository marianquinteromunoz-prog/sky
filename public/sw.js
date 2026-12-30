// Service worker de Sky (PWA): permite instalar la app y mostrar
// recordatorios con la app cerrada mientras el navegador mantenga vivo
// el worker. Límite honesto: si el sistema lo mata o pasan días sin
// abrir Sky, el aviso garantizado requiere push con servidor (fase de
// publicación). Nada de esto envía datos a ningún servicio.
const CACHE = 'sky-v1';
const CORE = ['/', '/index.html', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(CORE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put('/index.html', copy));
          return response;
        })
        .catch(() => caches.match('/index.html')),
    );
    return;
  }
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});

// Recordatorios programados desde la app: temporizadores locales.
let timers = [];
self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'SCHEDULE_REMINDERS') return;
  timers.forEach((timer) => clearTimeout(timer));
  timers = [];
  const now = Date.now();
  (event.data.items || []).forEach((item) => {
    const delay = item.at - now;
    if (delay <= 0 || delay > 48 * 60 * 60 * 1000) return;
    timers.push(setTimeout(() => {
      self.registration.showNotification(item.title, {
        body: item.body || '',
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        tag: `sky-${item.title}-${item.at}`,
      });
    }, delay));
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      if (clients.length > 0) return clients[0].focus();
      return self.clients.openWindow('/');
    }),
  );
});

// Preparado para push real con servidor (al publicar): si llega un push,
// se muestra tal cual. Hoy ningún servidor envía pushes a Sky.
self.addEventListener('push', (event) => {
  let payload = { title: 'Sky 💛', body: '' };
  try { payload = { ...payload, ...event.data.json() }; } catch { /* texto plano */ }
  event.waitUntil(self.registration.showNotification(payload.title, {
    body: payload.body || '',
    icon: '/icon-192.png',
    badge: '/icon-192.png',
  }));
});
