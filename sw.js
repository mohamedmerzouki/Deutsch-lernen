/* Service worker — German flashcards PWA.
   Caches the app shell (including the lazy audio-data chunks) so the app works
   fully offline after the first visit, including audio.
   Audio is embedded as base64 in audio-data-a1/a2/b1.js — there are no MP3 files. */
const CACHE_NAME = 'deutsch-karten-v24';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './helpers.js',
  './apple-touch-icon.png',
  './audio-data-a1.js',
  './audio-data-a2.js',
  './audio-data-b1.js',
  './images-data.js',
  './games.js',
  './placement.js',
  './stories-data.js',
  './stories-audio.js',
  './exam-words-data.js',
  './exam-data.js',
  './exam-hoeren-data.js',
  './exam-audio.js',
  './audio-data-b1exam.js',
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
  './exam.js',
  './grammar-data-a1.js',
  './grammar-data-a2.js',
  './grammar-data-b1.js',
  './grammar.js',
  './auth.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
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
