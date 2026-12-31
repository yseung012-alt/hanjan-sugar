/* 「한 잔의 당」 Service Worker — 앱 셸 프리캐시 + 식약처 인덱스 런타임 캐시
   GitHub Pages 하위 경로(/hanjan-sugar/)에서도 동작하도록 전부 상대 경로(./)만 씁니다.
   데이터(mfds_index.json·drinks.js·앱 셸)를 새로 배포할 때는 아래 VERSION을 올려 주세요.
   → 새 sw.js가 설치·활성화되면서 예전 버전의 캐시가 자동 삭제됩니다. */
'use strict';

var VERSION = 'v2-5-pwa';
var SHELL_CACHE = 'hanjan-sugar-shell-' + VERSION;
var MFDS_CACHE = 'hanjan-sugar-mfds-' + VERSION;
var PREFIX = 'hanjan-sugar-';

/* 첫 화면에서 미리 받아 두는 앱 셸. data/mfds_index.json(4MB)은 절대 넣지 않습니다 —
   첫 화면 로딩 0B(lazy)를 유지하고, 첫 검색 때 내려받은 순간에만 런타임 캐시에 저장합니다. */
var PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/style.css',
  './assets/app.js',
  './assets/favicon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/fonts/NotoSansKR-subset.woff2',
  './assets/fonts/IBMPlexMono-500.woff2',
  './assets/fonts/IBMPlexMono-600.woff2',
  './assets/fonts/IBMPlexMono-700.woff2',
  './data/drinks.js',
  './data/genrank_snapshot.json'
];

var SCOPE = self.registration.scope;
var INDEX_URL = new URL('./index.html', SCOPE).href;
var MFDS_PATH = new URL('./data/mfds_index.json', SCOPE).pathname;

/* ───────────── install: 앱 셸 프리캐시 ───────────── */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(SHELL_CACHE).then(function (cache) {
      return cache.addAll(PRECACHE.map(function (u) {
        return new Request(u, { cache: 'reload' });
      }));
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

/* ───────────── activate: 옛 캐시 정리 + 바로 제어 ───────────── */
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k.indexOf(PREFIX) === 0 && k !== SHELL_CACHE && k !== MFDS_CACHE) {
          return caches.delete(k);
        }
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

/* ───────────── fetch ───────────── */
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }

  /* 외부 CDN(Tesseract.js OCR 등)은 가로채지 않습니다(network-only).
     오프라인에서 CDN 요청이 실패해도 앱은 그대로 동작합니다. */
  if (url.origin !== self.location.origin) return;

  if (url.pathname === MFDS_PATH) {
    event.respondWith(mfdsStrategy(req));
    return;
  }
  if (req.mode === 'navigate') {
    event.respondWith(navigateStrategy(req));
    return;
  }
  event.respondWith(shellStrategy(req));
});

/* 페이지 이동: 네트워크 우선, 오프라인이면 캐시된 index.html로 폴백 */
function navigateStrategy(req) {
  return fetch(req).then(function (resp) {
    if (resp && resp.ok) {
      var copy = resp.clone();
      caches.open(SHELL_CACHE).then(function (cache) { cache.put(req, copy); });
    }
    return resp;
  }).catch(function () {
    return caches.open(SHELL_CACHE).then(function (cache) {
      return cache.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || cache.match(INDEX_URL);
      });
    }).then(function (hit) {
      return hit || Response.error();
    });
  });
}

/* 앱 셸(정적 자산): 캐시 우선 + 뒤에서 조용히 최신본으로 갱신 */
function shellStrategy(req) {
  return caches.open(SHELL_CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (resp) {
        if (resp && resp.ok && resp.type === 'basic') cache.put(req, resp.clone());
        return resp;
      }).catch(function () { return null; });
      if (hit) return hit;
      return net.then(function (resp) {
        return resp || new Response('', { status: 504, statusText: 'offline' });
      });
    });
  });
}

/* 식약처 인덱스: 첫 검색 때만 내려받아 저장 → 그 뒤로는 캐시에서 즉시 반환(오프라인 검색 OK) */
function mfdsStrategy(req) {
  return caches.open(MFDS_CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (resp) {
        if (resp && resp.ok) cache.put(req, resp.clone());
        return resp;
      });
    });
  });
}
