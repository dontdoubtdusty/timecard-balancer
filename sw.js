// Offline helper for Big Punchy. Tries the internet first, so a new version shows up on the next open; after 1.5
// seconds with no answer (weak signal) or with no connection it shows the saved copy (net.js). Every app file is saved on install, so even the first offline open has
// the fonts and the PDF reader. Punches are never stored here: they live in localStorage (and the cloud, if signed in).
// A PDF shared from another app's Share menu arrives here as a POST (manifest share_target): it is kept in the
// 'punchy-share' cache and the app opens with ?shared=1 to load it (index.html sharedPdf).
// When the file list below changes, bump VERSION. The PDF reader (1.4 MB) lives in its own cache, which only changes
// when pdf.js does: bump PDF_CACHE then, so an app update does not download it again.
importScripts('net.js');
const VERSION = 'v9';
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
  './net.js',
  './csv.js',
  './fonts/fredoka-latin.woff2',
  './fonts/nunito-latin.woff2'
];
const PDF_CACHE = 'punchy-pdfjs-1';
const PDF_FILES = ['./vendor/pdfjs/pdf.min.js', './vendor/pdfjs/pdf.worker.min.js'];

// Install: save every app file up front, and the PDF reader only if this phone does not have it yet
const keepPdf = () => caches.open(PDF_CACHE).then(c => Promise.all(PDF_FILES.map(u => c.match(u).then(m => m || c.add(u)))));
self.addEventListener('install', e => {
  e.waitUntil(Promise.all([caches.open(CACHE).then(c => c.addAll(APP_FILES)), keepPdf()]).catch(() => {}).then(() => self.skipWaiting()));
});
// Activate: drop older copies of the app (Timecard Balancer's included)
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== PDF_CACHE && k !== 'guard' && k !== 'punchy-share').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
// Only this site's own files; sign-in and database traffic (googleapis.com, gstatic.com) always goes to the network
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url), h = u.hostname;
  if (r.method === 'POST' && h === self.location.hostname && u.searchParams.has('share-target')) { e.respondWith(takeShare(r)); return; }
  if (r.method !== 'GET' || h !== self.location.hostname) return;
  if (u.pathname.includes('/vendor/pdfjs/')) { e.respondWith(pdfFirst(e)); return; }
  e.respondWith(netFirst(e, CACHE, { ignoreSearch: true }));
});

// The PDF reader never changes within one PDF_CACHE, so the saved copy is used first; the internet only if it is missing
function pdfFirst(e) {
  return caches.open(PDF_CACHE).then(c => c.match(e.request, { ignoreSearch: true }).then(m => m || netFirst(e, PDF_CACHE, { ignoreSearch: true })));
}

// Keeps the shared PDF and sends the app to ./?shared=1 (a 303 turns the POST into a normal page open)
async function takeShare(r) {
  try {
    const f = (await r.formData()).get('pdf');
    if (f && typeof f !== 'string') {
      const c = await caches.open('punchy-share');
      await c.put('shared-pdf', new Response(f, { headers: { 'content-type': f.type || 'application/pdf', 'x-name': encodeURIComponent(f.name || 'shared.pdf') } }));
    }
  } catch (err) {}
  return Response.redirect('./?shared=1', 303);
}
