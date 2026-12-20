// Offline helper for Big Punchy. Tries the internet first, so a new version shows up on the next open; falls back to
// the saved copy when there is no connection. Every app file is saved on install, so even the first offline open has
// the fonts and the PDF reader. Punches are never stored here: they live in localStorage (and the cloud, if signed in).
// When the file list below changes, bump VERSION.
const VERSION = 'v6';
const CACHE = 'big-punchy-' + VERSION;
const APP_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './punchy-192.png',
  './punchy-512.png',
  './punchy-apple-180.png',
  './guard.js',
  './feedback.js',
  './sync.js',
  './fonts/fredoka-latin.woff2',
  './fonts/nunito-latin.woff2',
  './vendor/pdfjs/pdf.min.js',
  './vendor/pdfjs/pdf.worker.min.js'
];

// Install: save every app file up front
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(APP_FILES)).catch(() => {}).then(() => self.skipWaiting()));
});
// Activate: drop older copies of the app (Timecard Balancer's included)
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== 'guard').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Only this site's own files; sign-in and database traffic (googleapis.com, gstatic.com) always goes to the network
self.addEventListener('fetch', e => {
  const r = e.request, h = new URL(r.url).hostname;
  if (r.method !== 'GET' || h !== self.location.hostname) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const c = res.clone(); caches.open(CACHE).then(k => k.put(r, c)) } return res })
    .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('./') : undefined))));
});
