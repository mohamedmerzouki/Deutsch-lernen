/* Service worker — German flashcards PWA.
   يخزّن قشرة التطبيق (HTML/JS/الصور) ليعمل دون إنترنت بعد أول زيارة.

   الصوت ليس في التثبيت: ملفات الصوت base64 (audio-data-a1/a2/b1.js,
   audio-data-b1exam.js, exam-audio.js, stories-audio.js) مجموعها ~15 ميغا، وكانت
   تُحمَّل كاملة وقت تثبيت الـ service worker. الآن تُحمَّل فقط عندما يطلبها
   التطبيق (أول تشغيل للصوت)، ثم تبقى في الكاش — أي أن العمل دون إنترنت يبقى
   ممكناً، لكن دون تحميل 15 ميغا على كل من يدخل. */
const CACHE_NAME = 'deutsch-karten-v44';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './helpers.js',
  './apple-touch-icon.png',
  
  
  
  './images-data.js',
  './games.js',
  './placement.js',
  './stories-data.js',
  
  './exam-words-data.js',
  './exam-data.js',
  './exam-hoeren-data.js',
  
  
  './exam-lesen-full-data.js',
  './exam-hoeren-tts-data.js',
  './scenarios-b1/scenarios-b1-data.js',
  './scenarios.js',
  'srs.js',
  'skills.js',
  'dashboard.js',
  'vocab-b1-01.js',
  'vocab-b1-02.js',
  'vocab-b1-03.js',
  'vocab-b1-04.js',
  'vocab-b1-05.js',
  'vocab-b1-06.js',
  'vocab-b1-07.js',
  'vocab-b1-08.js',
  'vocab-b1-09.js',
  'vocab-b1-10.js',
  'vocab-b1-11.js',
  'vocab-b1-12.js',
  'vocab-b1-13.js',
  'vocab-b1-14.js',
  'vocab-b1-15.js',
  'vocab-supplement.js',
  'vocab-a1-01.js',
  'vocab-a2-01.js',
  'audio-words-index.js',
  './exam.js',
  './grammar-data-a1.js',
  './grammar-data-a2.js',
  './grammar-data-b1.js',
  './grammar.js',
  './auth.js'
];

/* التثبيت يحمّل كل أصل على حدة: إذا فشل أصل واحد (شبكة، 404) لا يتوقف التثبيت
   كله كما كان يفعل addAll. */
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.all(ASSETS.map((url) => cache.add(url).catch(() => null)));
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

/* رسالة من الصفحة: امسح من الكاش هذه الملفات (يستعملها حارس تحميل الكلمات
   عندما يفشل تحميل ملف كلمات من الكاش). */
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type !== 'purge' || !Array.isArray(data.urls)) return;
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(data.urls.map((u) => cache.delete(new URL(u, self.location.origin).href)))
    ).catch(() => null)
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // Only handle same-origin requests; let everything else go to the network.
  if (url.origin !== self.location.origin) return;
  /* ?swbypass=1: الطلب يمر مباشرة إلى الشبكة بلا كاش (إعادة تحميل ملفات الكلمات). */
  if (url.searchParams.has('swbypass')) return;

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return response;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
