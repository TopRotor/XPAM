// ============================================================
// sw.js — Service Worker для XPAM (PWA)
// ------------------------------------------------------------
// ВАЖНО: этот файл лежит в public/ и Vite копирует его в корень dist/
// БЕЗ обработки (не бандлит и не хеширует имя). Поэтому:
//   • он всегда доступен по адресу <scope>sw.js;
//   • его scope совпадает с каталогом сайта (работает и в подпапке
//     https://user.github.io/<repo>/, и в корне обычного хостинга);
//   • пути ниже — ОТНОСИТЕЛЬНО scope, а не относительно src/.
// В списке кэша только то, что реально существует в dist/.
// Хешированные бандлы (assets/index-*.js / *.css) в CORE_ASSETS не перечислить —
// их имена меняются при каждой сборке. Поэтому при установке SW вычитывает
// их из собранного index.html (функция precacheBundles ниже).
// ============================================================

// Версия приложения (синхронизировать с package.json и public/data/updates.json).
// ВАЖНО: поднимайте APP_VERSION при каждом релизе — это меняет CACHE_NAME
// и заставляет браузер скачать новую версию вместо старого кэша.
// Это же значение читает подвал сайта (src/components/Footer/footer.js).
const APP_VERSION = 'v0.9.0';

// Имя кэша
const CACHE_NAME = `xpam-${APP_VERSION}`;

// Файлы, которые кладём в кэш при установке (все существуют в dist/)
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',

  // --- Иконки PWA и спрайты SVG ---
  // header/dashboard-спрайты удалены (шапка и нижняя навигация рисуют
  // инлайн-SVG), sidebar-спрайт не прекешируем — компонент Sidebar не подключён.
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/contacts-icons.svg',
  './assets/icons/chram.png',

  // --- Картинки (public/images/...) ---
  './images/common/hero.jpg',
  './images/about/exterior/church.jpg',

  // --- Данные (fetch из src/app.js и компонентов) ---
  './data/schedule/2026/12.json',
  './data/about.json',
  './data/contacts.json',
  './data/updates.json',
  // gallery.json генерирует Vite-плагин scripts/galleryManifest.js при сборке
  './data/gallery.json',
  './data/history.json',
  './data/announcements.json',
  './data/clergy.json',
  './data/patron.json',
  './data/hierarchy.json',
  './data/news/2026/index.json'
];

// Расширения, которые отдаём по стратегии Cache-First
const STATIC_EXT = /\.(?:png|jpe?g|webp|avif|gif|svg|ico|woff2?|ttf|otf|eot)$/i;

// ============================================================
// 1. УСТАНОВКА
// ============================================================

// Имена JS/CSS-бандлов хешируются при каждой сборке (index-XXXX.js),
// поэтому их нельзя перечислить в CORE_ASSETS. Читаем собранный
// index.html и кэшируем все найденные скрипты и стили — иначе после
// первого визита офлайн-страница откроется без разметки и стилей
// (SW получает контроль уже после загрузки этих файлов).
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
      // Только свой origin и только js/css (шрифты грузятся с Google Fonts)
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

      // Кэшируем по одному файлу: если один файл отсутствует (404),
      // установка SW всё равно завершится успешно (addAll упал бы целиком).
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

      // Хешированные JS/CSS-бандлы: читаем их из собранного index.html
      await precacheBundles(cache);

      // Новый SW вступает в силу сразу (без ожидания закрытия вкладок)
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
      // Удаляем все кэши прошлых версий
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => {
            console.log('[SW] Удаление старого кэша:', key);
            return caches.delete(key);
          })
      );

      // Навигационные запросы отдаём сразу из сети (если есть), не ждём SW
      if (self.registration.navigationPreload) {
        await self.registration.navigationPreload.enable();
      }

      // Начинаем управлять уже открытыми вкладками
      await self.clients.claim();
    })()
  );
});

// ============================================================
// 3. СТРАТЕГИИ КЭШИРОВАНИЯ
// ============================================================

// Network-First: свежий ответ из сети, при офлайне — из кэша.
// Используется для HTML, JS, CSS и JSON: после деплоя пользователь
// получает актуальный бандл, а не застрявший старый.
async function networkFirst(request) {
  const cache = await caches.open(CACHE_NAME);

  try {
    const fresh = await fetch(request);
    if (fresh && fresh.ok) {
      await cache.put(request, fresh.clone()).catch(() => {});
    }
    return fresh;
  } catch (err) {
    // Офлайн: пробуем кэш (для навигации игнорируем query-строку).
    // ignoreVary обязателен: dev-preview отдаёт "Vary: Origin", а бандлы
    // кэшируются без этого заголовка — без флага match() промахивается.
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

// Cache-First: мгновенный ответ из кэша, сеть — только при промахе.
// Используется для картинок, иконок и шрифтов (они не меняются).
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

  // Кэшируем только GET
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Только http(s)
  if (!url.protocol.startsWith('http')) return;

  // Внутренние запросы dev-сервера Vite (HMR, /@fs, /node_modules/.vite)
  // не кэшируем и не перехватываем — они существуют только в режиме разработки
  if (
    url.pathname.startsWith('/@vite/') ||
    url.pathname.startsWith('/@fs/') ||
    url.pathname.startsWith('/node_modules/') ||
    url.searchParams.has('import') ||
    url.searchParams.has('t')
  ) {
    return;
  }

  // Кросс-доменные запросы (Google Fonts, azbyka.ru, Яндекс.Карты) не кэшируем:
  // у них свои заголовки кэширования, а offline-логику компоненты уже умеют.
  if (url.origin !== self.location.origin) return;

  // Навигация (открытие страницы) — Network-First с фолбэком на index.html
  if (req.mode === 'navigate') {
    event.respondWith(networkFirst(req));
    return;
  }

  // Статика (картинки, иконки, шрифты) — Cache-First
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



