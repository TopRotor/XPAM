// ============================================================
// sw.js — Service Worker для XPAM (PWA)
// ------------------------------------------------------------
// ВАЖНО: этот файл лежит в public/ и Vite копирует его в корень dist/
// БЕЗ обработки. Пути ниже — ОТНОСИТЕЛЬНО scope.
// ============================================================

// Версия приложения (синхронизировать с package.json и public/data/updates.json).
// ВАЖНО: поднимайте APP_VERSION при каждом релизе кода (JS/CSS).
// Для обновления ТОЛЬКО JSON (без смены версии) в networkFirst добавлен cache: 'no-cache'.
const APP_VERSION = 'v0.4.0'; // Поднял версию для сброса старого кэша (на всякий случай)

const CACHE_NAME = `xpam-${APP_VERSION}`;

// Файлы, которые кладём в кэш при установке
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',

  // --- Иконки PWA и спрайты SVG ---
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/header-icons.svg',
  './assets/icons/sidebar-icons.svg',
  './assets/icons/dashboard-icons.svg',
  './assets/icons/contacts-icons.svg',

  // --- Картинки ---
  './assets/images/hram.jpg',

  // --- Данные ---
  './data/schedule.json',
  './data/about.json',
  './data/contacts.json',
  './data/updates.json'
];

const STATIC_EXT = /\.(?:png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|eot)$/i;

// ============================================================
// 1. УСТАНОВКА
// ============================================================
async function precacheBundles(cache) {
  try {
    const res = await fetch('./index.html', { cache: 'reload' });
    if (!res.ok) return;
    const html = await res.text();

    const urls = new Set();
    const re = /(?:src|href)\s*=\s*["']([^"']+)["']/g;
    let m;
    while ((m = re.exec(html)) !== null) {
      let abs;
      try {
        abs = new URL(m[1], self.registration.scope);
      } catch (err) {
        continue;
      }
      if (abs.origin !== self.location.origin) continue;
      if (!/\.(?:js|css)$/i.test(abs.pathname)) continue;
      urls.add(abs.href);
    }

    const results = await Promise.allSettled([...urls].map((url) => cache.add(url)));
    const failed = results.filter((r) => r.status === 'rejected').length;
    console.log(`[SW] Бандлы: ${urls.size - failed} из ${urls.size} закэшировано`);
  } catch (err) {
    console.warn('[SW] Не удалось закэшировать бандлы:', err);
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);

      const results = await Promise.allSettled(
        CORE_ASSETS.map((url) =>
          cache.add(url).catch((err) => {
            console.warn('[SW] Не удалось закэшировать:', url, err);
            throw err;
          })
        )
      );

      const failed = results.filter((r) => r.status === 'rejected').length;
      if (failed) {
        console.warn(`[SW] Прекеш: ${CORE_ASSETS.length - failed} ok, ${failed} с ошибкой`);
      } else {
        console.log(`[SW] Прекеш готов: ${CORE_ASSETS.length} файлов, версия ${APP_VERSION}`);
      }

      await precacheBundles(cache);
      await self.skipWaiting();
    })()
  );
});

// ============================================================
// 2. АКТИВАЦИЯ
// ============================================================
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => {
            console.log('[SW] Удаление старого кэша:', key);
            return caches.delete(key);
          })
      );

      if (self.registration.navigationPreload) {
        await self.registration.navigationPreload.enable();
      }

      await self.clients.claim();
    })()
  );
});

// ============================================================
// 3. СТРАТЕГИИ КЭШИРОВАНИЯ
// ============================================================

// Network-First с проверкой обновлений (cache: 'no-cache')
async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);

  try {
    // ВАЖНО: cache: 'no-cache' заставляет браузер проверить,
    // не изменился ли файл на сервере (через ETag).
    // Это решает проблему обновления JSON без смены APP_VERSION.
    const fresh = await fetch(request, { cache: 'no-cache' });
    
    if (fresh && fresh.ok) {
      await cache.put(request, fresh.clone()).catch(() => {});
    }
    return fresh;
  } catch (err) {
    const cached =
      (await cache.match(request, {
        ignoreSearch: request.mode === 'navigate',
        ignoreVary: true,
      })) ||
      (request.mode === 'navigate'
        ? (await cache.match('./index.html', { ignoreVary: true })) ||
          (await cache.match('./', { ignoreVary: true }))
        : undefined);

    if (cached) return cached;

    if (request.mode === 'navigate') {
      return new Response(
        '<!DOCTYPE html><meta charset="utf-8"><title>Офлайн</title>' +
          '<body style="font-family:serif;padding:2rem;text-align:center">' +
          '<h1>Нет подключения к интернету</h1>' +
          '<p>Откройте сайт один раз с интернетом — и он будет доступен офлайн.</p>',
        { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
      );
    }

    return new Response('', { status: 503, statusText: 'Offline' });
  }
}

// Cache-First для статики (картинки, иконки, шрифты)
async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request, { ignoreVary: true });
  if (cached) return cached;

  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) {
      await cache.put(request, fresh.clone()).catch(() => {});
    }
    return fresh;
  } catch (err) {
    return new Response('', { status: 504, statusText: 'Offline' });
  }
}

// ============================================================
// 4. ПЕРЕХВАТ ЗАПРОСОВ
// ============================================================
self.addEventListener('fetch', (event) => {
  const req = event.request;

  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  if (!url.protocol.startsWith('http')) return;

  // Внутренние запросы Vite (HMR) — не кэшируем
  if (
    url.pathname.startsWith('/@vite/') ||
    url.pathname.startsWith('/@fs/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.searchParams.has('import') ||
    url.searchParams.has('t')
  ) {
    return;
  }

  // Кросс-доменные запросы (Google Fonts, azbyka.ru) — не кэшируем
  if (url.origin !== self.location.origin) return;

  // Навигация — Network-First с фолбэком на index.html
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req));
    return;
  }

  // Статика — Cache-First
  if (STATIC_EXT.test(url.pathname)) {
    event.respondWith(cacheFirst(req));
    return;
  }

  // JS / CSS / JSON — Network-First
  event.respondWith(networkFirst(req));
});

// ============================================================
// 5. СООБЩЕНИЯ ОТ СТРАНИЦЫ
// ============================================================
self.addEventListener('message', (event) => {
  const data = event.data || {};

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }

  if (data.type === 'CLEAR_CACHE') {
    caches.delete(CACHE_NAME).then(() => {
      if (event.source && event.source.postMessage) {
        event.source.postMessage({ type: 'CACHE_CLEARED' });
      }
    });
  }

  if (data.type === 'GET_VERSION') {
    if (event.source && event.source.postMessage) {
      event.source.postMessage({ type: 'VERSION', version: APP_VERSION });
    }
  }
});