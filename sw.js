/* رجب — عمل بلا إنترنت. عند تحديث أي ملف: غيّر رقم الإصدار هنا. */
const VERSION = 'rajab-v6';
const ASSETS = [
  './',
  'index.html',
  'styles.css',
  'data.js',
  'app.js',
  'manifest.webmanifest',
  'fonts/cairo-400-arabic.woff2',
  'fonts/cairo-400-latin.woff2',
  'fonts/cairo-600-arabic.woff2',
  'fonts/cairo-600-latin.woff2',
  'fonts/cairo-700-arabic.woff2',
  'fonts/cairo-700-latin.woff2',
  'fonts/amiri-700-arabic.woff2',
  'fonts/amiri-700-latin.woff2',
  'img/shears.webp',
  'img/snips.webp',
  'img/tape.webp',
  'img/chalk.webp',
  'img/pins.webp',
  'img/needles.webp',
  'img/thread.webp',
  'img/thimble.webp',
  'img/ripper.webp',
  'img/iron.webp',
  'img/ruler.webp',
  'img/paper.webp',
  'icons/favicon.png',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(VERSION)
      .then((c) => c.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  if (req.mode === 'navigate') {
    e.respondWith(
      caches.match('index.html').then((hit) => hit || fetch(req).catch(() => caches.match('./')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(VERSION).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => hit);
    })
  );
});
