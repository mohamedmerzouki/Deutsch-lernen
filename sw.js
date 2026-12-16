/* Service worker — German flashcards PWA.
   كيشدّ قشرة التطبيق (HTML/JS/الصور) باش يخدم أوفلاين من بعد أول زيارة.

   الصوت ماشي فالتثبيت: ملفات الصوت base64 (audio-data-a1/a2/b1.js,
   audio-data-b1exam.js, exam-audio.js, stories-audio.js) مجموعها ~15 ميغا، وكانت
   كتتحمّل كاملة فوقت تثبيت الـ service worker. دابا كتتحمّل غير ملي كيتطلبها
   التطبيق (أول تشغيل للصوت)، ومن بعد كتبقى فالكاش — يعني أوفلاين باقي خدام،
   ولكن بلا ما نجرّو 15 ميغا على كل واحد كيدخل. */
const CACHE_NAME = 'deutsch-karten-v29';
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
  'audio-words-credits.js',
  'audio-words-index.js',
  './exam.js',
  './grammar-data-a1.js',
  './grammar-data-a2.js',
  './grammar-data-b1.js',
  './grammar.js',
  './auth.js'
];

/* التثبيت كيحمّل كل أصل بوحدو: إلا طاح أصل واحد (شبكة، 404) ما كيوقفش التثبيت
   كامل بحال ما كان كيدير addAll. */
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

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  // Only handle same-origin requests; let everything else go to the network.
  if (url.origin !== self.location.origin) return;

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
