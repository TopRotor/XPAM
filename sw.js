// ============================================================
// sw.js — Service Worker для XPAM (PWA)
// ============================================================
// Файл находится в public/.
// Vite копирует его в корень dist/ без обработки.
// Все пути относительно каталога сайта.
// ============================================================

// Версия приложения
const APP_VERSION = 'v2.0.5-bell';

// Имя кэша
const CACHE_NAME = `xpam-${APP_VERSION}`;

// ============================================================
// ОСНОВНЫЕ РЕСУРСЫ
// ============================================================

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',

  // Favicon
  './favicon.ico?v=2',

  // Иконки PWA
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/contacts-icons.svg',
  './assets/icons/chram.png',

  // Изображения
  './images/common/hero.jpg',
  './images/about/exterior/church.jpg',

  // Данные
  './data/schedule/2026/12.json',
  './data/about.json',
  './data/contacts.json',
  './data/updates.json',

  // Генерируется при сборке Vite
  './data/gallery.json',

  './data/history.json',
  './data/announcements.json',
  './images/announcements/christmas-2027.webp',
  './data/clergy.json',
  './data/patron.json',
  './data/hierarchy.json',
  './data/news/2026/index.json',
  ...['utrennie','na-son','ko-prichashcheniyu','blagodarstvennye',...Array.from({length:20},(_,i)=>'psaltir-kafizma-'+(i+1))].map(k=>'./data/liturgical/prayers/'+k+'.json')
];

// Статические ресурсы
const STATIC_EXT =
  /\.(?:png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|eot)$/i;

// ============================================================
// 1. ПРЕДВАРИТЕЛЬНОЕ КЭШИРОВАНИЕ JS И CSS
// ============================================================

// Vite генерирует хешированные имена файлов.
// Получаем актуальные пути из собранного index.html.

async function precacheBundles(cache) {
  try {
    const res = await fetch('./index.html', {
      cache: 'reload'
    });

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

      // Только ресурсы своего сайта
      if (abs.origin !== self.location.origin) continue;

      // Только JS и CSS
      if (!/\.(?:js|css)$/i.test(abs.pathname)) continue;

      urls.add(abs.href);
    }

    const results = await Promise.allSettled(
      [...urls].map((url) => cache.add(url))
    );

    const failed = results.filter(
      (r) => r.status === 'rejected'
    ).length;

    console.log(
      `[SW] Бандлы: ${urls.size - failed} из ${urls.size} закэшировано`
    );

  } catch (err) {
    console.warn(
      '[SW] Не удалось закэшировать бандлы:',
      err
    );
  }
}

// ============================================================
// 2. УСТАНОВКА SERVICE WORKER
// ============================================================

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {

      const cache = await caches.open(CACHE_NAME);

      // Каждый ресурс кэшируем отдельно.
      // Если один файл отсутствует, установка продолжится.

      const results = await Promise.allSettled(
        CORE_ASSETS.map((url) =>
          cache.add(url).catch((err) => {

            console.warn(
              '[SW] Не удалось закэшировать:',
              url,
              err
            );

            throw err;
          })
        )
      );

      const failed = results.filter(
        (r) => r.status === 'rejected'
      ).length;

      if (failed) {
        console.warn(
          `[SW] Прекеш: ${CORE_ASSETS.length - failed} ok, ${failed} с ошибкой`
        );
      } else {
        console.log(
          `[SW] Прекеш готов: ${CORE_ASSETS.length} файлов, версия ${APP_VERSION}`
        );
      }

      // Кэшируем актуальные JS и CSS
      await precacheBundles(cache);

      // Сразу активируем новую версию
      await self.skipWaiting();

    })()
  );
});

// ============================================================
// 3. АКТИВАЦИЯ
// ============================================================

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {

      const keys = await caches.keys();

      // Удаляем предыдущие версии кэша XPAM

      await Promise.all(
        keys
          .filter(
            (key) =>
              key.startsWith('xpam-') &&
              key !== CACHE_NAME
          )
          .map((key) => {

            console.log(
              '[SW] Удаление старого кэша:',
              key
            );

            return caches.delete(key);
          })
      );

      // Предварительная загрузка навигационных запросов

      if (self.registration.navigationPreload) {
        await self.registration.navigationPreload.enable();
      }

      // Управление уже открытыми вкладками

      await self.clients.claim();

      console.log(
        `[SW] Активирована версия ${APP_VERSION}`
      );

    })()
  );
});

// ============================================================
// 4. NETWORK FIRST
// ============================================================

// Сначала запрашиваем актуальную версию из сети.
// При отсутствии интернета используем кэш.

async function networkFirst(request) {

  const cache = await caches.open(CACHE_NAME);

  try {

    const fresh = await fetch(request);

    if (fresh && fresh.ok) {
      await cache.put(
        request,
        fresh.clone()
      ).catch(() => {});
    }

    return fresh;

  } catch (err) {

    const cached =
      (await cache.match(request, {
        ignoreSearch: request.mode === 'navigate',
        ignoreVary: true
      })) ||

      (request.mode === 'navigate'
        ? (await cache.match('./index.html', {
            ignoreVary: true
          })) ||

          (await cache.match('./', {
            ignoreVary: true
          }))

        : undefined);

    if (cached) return cached;

    // Резервная страница при отсутствии интернета

    if (request.mode === 'navigate') {

      return new Response(
        '<!DOCTYPE html>' +
        '<meta charset="utf-8">' +
        '<title>Офлайн</title>' +
        '<body style="font-family:serif;padding:2rem;text-align:center">' +
        '<h1>Нет подключения к интернету</h1>' +
        '<p>Откройте сайт один раз с интернетом — и он будет доступен офлайн.</p>' +
        '</body>',
        {
          status: 503,
          headers: {
            'Content-Type': 'text/html; charset=utf-8'
          }
        }
      );
    }

    return new Response('', {
      status: 503,
      statusText: 'Offline'
    });
  }
}

// ============================================================
// 5. CACHE FIRST
// ============================================================

// Сначала проверяем кэш.
// При отсутствии ресурса загружаем его из сети.

async function cacheFirst(request) {

  const cache = await caches.open(CACHE_NAME);

  const cached = await cache.match(request, {
    ignoreVary: true
  });

  if (cached) return cached;

  try {

    const fresh = await fetch(request);

    if (fresh && fresh.ok) {
      await cache.put(
        request,
        fresh.clone()
      ).catch(() => {});
    }

    return fresh;

  } catch (err) {

    return new Response('', {
      status: 504,
      statusText: 'Offline'
    });
  }
}

// ============================================================
// 6. ПЕРЕХВАТ ЗАПРОСОВ
// ============================================================

self.addEventListener('fetch', (event) => {

  const req = event.request;

  // Обрабатываем только GET

  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Только HTTP и HTTPS

  if (!url.protocol.startsWith('http')) return;

  // Исключаем внутренние запросы Vite

  if (
    url.pathname.startsWith('/@vite/') ||
    url.pathname.startsWith('/@fs/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.searchParams.has('import') ||
    url.searchParams.has('t')
  ) {
    return;
  }

  // Не перехватываем внешние ресурсы

  if (url.origin !== self.location.origin) return;

  // Навигация

  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req));
    return;
  }

  // Статика — изображения, иконки, шрифты

  if (STATIC_EXT.test(url.pathname)) {
    event.respondWith(cacheFirst(req));
    return;
  }

  // JS, CSS, JSON

  event.respondWith(networkFirst(req));
});

// ============================================================
// 7. СООБЩЕНИЯ ОТ СТРАНИЦЫ
// ============================================================

self.addEventListener('message', (event) => {

  const data = event.data || {};

  // Принудительная активация

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }

  // Очистка кэша

  if (data.type === 'CLEAR_CACHE') {

    event.waitUntil(
      caches.delete(CACHE_NAME).then(() => {

        if (event.source && event.source.postMessage) {

          event.source.postMessage({
            type: 'CACHE_CLEARED'
          });
        }
      })
    );
  }

  // Получение версии сайта

  if (data.type === 'GET_VERSION') {

    if (event.source && event.source.postMessage) {

      event.source.postMessage({
        type: 'VERSION',
        version: APP_VERSION
      });
    }
  }
});