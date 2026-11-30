// Kisan Voice Offline-First PWA Service Worker
// Separates app shell cache (kisan-voice-v5) from persistent offline Whisper model cache (kisan-voice-asr-models-v1)
const CACHE_NAME = 'kisan-voice-v5';
const MODEL_CACHE_NAME = 'kisan-voice-asr-models-v1';

const APP_SHELL_ASSETS = [
  '/manifest.json',
  '/favicon.svg',
  '/images/hero-farm.webp',
  '/ort/ort-wasm-simd-threaded.asyncify.mjs',
  '/ort/ort-wasm-simd-threaded.asyncify.wasm',
  '/ort/ort-wasm-simd-threaded.jsep.mjs',
  '/ort/ort-wasm-simd-threaded.jsep.wasm',
  '/ort/ort-wasm-simd-threaded.mjs',
  '/ort/ort-wasm-simd-threaded.wasm'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(APP_SHELL_ASSETS).catch((err) => {
        console.warn('[SW] App shell pre-cache notice:', err);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      // Delete ONLY stale app-shell caches (`kisan-voice-v*`); NEVER delete persistent Whisper model cache or IndexedDB!
      return Promise.all(
        keys
          .filter((key) => /^kisan-voice-v\d+$/.test(key) && key !== CACHE_NAME && key !== MODEL_CACHE_NAME)
          .map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  if (event.data?.type === 'GET_SW_VERSION') {
    event.ports?.[0]?.postMessage({ cacheVersion: CACHE_NAME, modelCacheVersion: MODEL_CACHE_NAME });
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Never serve stale or fake responses for live API calls
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(event.request, { cache: 'no-store' }).catch(() => {
        return new Response(
          JSON.stringify({
            offline: true,
            available: false,
            error: 'Offline mode active. Live server API unavailable; using local IndexedDB / offline resources.'
          }),
          { status: 503, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }
        );
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Network-first for HTML navigation & SW script so deployments never serve mismatched bundles
  if (
    event.request.mode === 'navigate' ||
    url.pathname === '/' ||
    url.pathname === '/index.html' ||
    url.pathname === '/sw.js'
  ) {
    event.respondWith(
      fetch(event.request, { cache: 'no-cache' })
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic' && url.pathname !== '/sw.js') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', clone));
          }
          return response;
        })
        .catch(() => caches.match('/index.html'))
    );
    return;
  }

  // Cache-first for hashed Vite assets (/assets/*), local ORT WASM runtimes (/ort/*), and icons
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        const cachedCt = cachedResponse.headers.get('content-type') || '';
        const isScriptOrWasm = /\.(js|mjs|wasm)$/i.test(url.pathname);
        if (!isScriptOrWasm || !cachedCt.includes('text/html')) {
          return cachedResponse;
        }
      }
      return fetch(event.request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const ct = response.headers.get('content-type') || '';
          const isScriptOrWasm = /\.(js|mjs|wasm|css|webp|png|jpg|svg)$/i.test(url.pathname);
          if (!isScriptOrWasm || !ct.includes('text/html')) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
        }
        return response;
      });
    })
  );
});
