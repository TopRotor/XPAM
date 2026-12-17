(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) processPreload(link);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;
      for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep) return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
function initTheme() {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (savedTheme === "dark" || !savedTheme && prefersDark) {
    document.body.classList.add("dark-theme");
    return "dark";
  } else {
    document.body.classList.remove("dark-theme");
    return "light";
  }
}
function toggleTheme() {
  const isDark = document.body.classList.toggle("dark-theme");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  return isDark ? "dark" : "light";
}
function syncTheme() {
  const savedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
  let theme = savedTheme === "dark" || !savedTheme && prefersDark ? "dark" : "light";
  if (isDesktop) theme = "light";
  document.body.classList.toggle("dark-theme", theme === "dark");
  return theme;
}
const brandLogo = "" + new URL("logo-R4yeh_z0.png", import.meta.url).href;
const BRAND_LOGO = `<img class="brand-symbol" src="${brandLogo}" alt="" aria-hidden="true">`;
const NAV_LINKS = [
  { href: "#home", page: "home", label: "Главная" },
  { href: "#services", page: "services", label: "Расписание" },
  { href: "#calendar", page: "calendar", label: "Календарь" },
  { href: "#church", page: "church", label: "Храм" },
  { href: "#gallery", page: "gallery", label: "Галерея" },
  { href: "#contacts", page: "contacts", label: "Контакты" }
];
const VISIBLE_NAV_LINKS = NAV_LINKS.filter((l) => l.page !== "calendar");
function initHeader(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  initTheme();
  container.innerHTML = `
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${BRAND_LOGO}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${VISIBLE_NAV_LINKS.map(
    (l) => `<a href="${l.href}" data-page="${l.page}" class="${l.page === "home" ? "active" : ""}">${l.label}</a>`
  ).join("")}
                </nav>

                <div class="header-actions">
                    <button class="church-theme-toggle" id="themeToggle" type="button"
                            aria-label="Включить тёмную тему" aria-pressed="false" title="Переключить тему">
                        <span class="theme-sun" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.8"/>
                                <path d="M12 2.6v2.4M12 19v2.4M2.6 12H5M19 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                            </svg>
                        </span>
                        <span class="theme-candle" aria-hidden="true">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 2.4c-1.4 1.9-2.2 3.2-2.2 4.4a2.2 2.2 0 0 0 4.4 0c0-1.2-.8-2.5-2.2-4.4z" fill="currentColor"/>
                                <path d="M12 6.8v2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                                <rect x="9.2" y="9" width="5.6" height="9" rx="1.3" fill="none" stroke="currentColor" stroke-width="1.7"/>
                                <path d="M7.3 20.2h9.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                            </svg>
                        </span>
                        <span class="theme-knob" aria-hidden="true">
                            <span class="knob-icon knob-sun">
                                <svg viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="1.9"/>
                                    <path d="M12 2.6v2.4M12 19v2.4M2.6 12H5M19 12h2.4M5 5l1.7 1.7M17.3 17.3L19 19M19 5l-1.7 1.7M6.7 17.3L5 19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
                                </svg>
                            </span>
                            <span class="knob-icon knob-candle">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 2.4c-1.2 1.6-1.9 2.8-1.9 3.8a1.9 1.9 0 0 0 3.8 0c0-1-.7-2.2-1.9-3.8z" fill="currentColor"/>
                                    <path d="M12 6.4v1.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                                    <rect x="9.4" y="8.4" width="5.2" height="9" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.6"/>
                                </svg>
                            </span>
                        </span>
                    </button>
                </div>
            </div>
        </header>
    `;
  const themeToggle = document.getElementById("themeToggle");
  const setToggleState = (theme) => {
    const dark = theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
  };
  setToggleState(syncTheme());
  themeToggle.addEventListener("click", () => {
    setToggleState(toggleTheme());
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", () => {
    setToggleState(syncTheme());
  });
}
const STORAGE_KEY$1 = "season_override";
const WINTER_MONTHS = [11, 0, 1];
function storageGet$2(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}
function storageSet$2(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch (e) {
  }
}
function getDateSeason(now = /* @__PURE__ */ new Date()) {
  return WINTER_MONTHS.includes(now.getMonth()) ? "winter" : "summer";
}
function getSeasonOverride() {
  const value = storageGet$2(STORAGE_KEY$1);
  return value === "winter" || value === "summer" ? value : null;
}
function setSeasonOverride(value) {
  if (value === "winter" || value === "summer") storageSet$2(STORAGE_KEY$1, value);
  else storageSet$2(STORAGE_KEY$1, null);
}
function applyQueryOverride$1() {
  let params;
  try {
    params = new URLSearchParams(window.location.search);
  } catch (e) {
    return;
  }
  if (!params.has("winter")) return;
  const raw = String(params.get("winter") || "").toLowerCase();
  if (["1", "true", "on", "yes"].includes(raw)) setSeasonOverride("winter");
  else if (["0", "false", "off", "no"].includes(raw)) setSeasonOverride("summer");
  else setSeasonOverride(null);
  params.delete("winter");
  const query = params.toString();
  const url = window.location.pathname + (query ? `?${query}` : "") + window.location.hash;
  try {
    window.history.replaceState(window.history.state, "", url);
  } catch (e) {
  }
}
function isWinter() {
  return (getSeasonOverride() || getDateSeason()) === "winter";
}
function initSeason() {
  applyQueryOverride$1();
  const winter = isWinter();
  document.body.classList.toggle("winter", winter);
  return winter;
}
if (typeof window !== "undefined") {
  window.xpamSeason = {
    on: () => {
      setSeasonOverride("winter");
      window.location.reload();
    },
    off: () => {
      setSeasonOverride("summer");
      window.location.reload();
    },
    auto: () => {
      setSeasonOverride(null);
      window.location.reload();
    },
    state: () => ({
      winter: isWinter(),
      dateSeason: getDateSeason(),
      override: getSeasonOverride()
    })
  };
}
const cache = /* @__PURE__ */ new Map();
async function loadJson(path) {
  if (cache.has(path)) return cache.get(path);
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Не удалось загрузить ${path}: HTTP ${response.status}`);
  }
  const data = await response.json();
  cache.set(path, data);
  return data;
}
async function getGalleryImages() {
  try {
    const data = await loadJson("./data/gallery.json");
    return Array.isArray(data) ? data : data.images || [];
  } catch (e) {
    console.error("dataService.getGalleryImages:", e);
    return [];
  }
}
async function getHistoryPeriods() {
  try {
    const data = await loadJson("./data/history.json");
    return Array.isArray(data) ? data : data.periods || [];
  } catch (e) {
    console.error("dataService.getHistoryPeriods:", e);
    return [];
  }
}
async function getHierarchy() {
  try {
    const data = await loadJson("./data/hierarchy.json");
    return Array.isArray(data) ? data : data.hierarchy || [];
  } catch (e) {
    console.error("dataService.getHierarchy:", e);
    return [];
  }
}
async function getPatron() {
  try {
    return await loadJson("./data/patron.json");
  } catch (e) {
    console.error("dataService.getPatron:", e);
    return null;
  }
}
function pad2(n) {
  return String(n).padStart(2, "0");
}
const missingMonths = /* @__PURE__ */ new Set();
async function getSchedule(year, monthIndex) {
  const now = /* @__PURE__ */ new Date();
  const y = Number.isInteger(year) ? year : now.getFullYear();
  const m = Number.isInteger(monthIndex) ? monthIndex : now.getMonth();
  const candidates = [
    `./data/schedule/${y}/${pad2(m + 1)}.json`,
    `./data/schedule/${y}/${m + 1}.json`
  ];
  for (const path of candidates) {
    if (missingMonths.has(path)) continue;
    try {
      const data = await loadJson(path);
      if (data && data.year === void 0) data.year = y;
      if (data && data.monthIndex === void 0) data.monthIndex = m;
      return data;
    } catch (e) {
      missingMonths.add(path);
    }
  }
  return null;
}
async function getAbout() {
  try {
    return await loadJson("./data/about.json");
  } catch (e) {
    console.error("dataService.getAbout:", e);
    return null;
  }
}
async function getContacts() {
  try {
    return await loadJson("./data/contacts.json");
  } catch (e) {
    console.error("dataService.getContacts:", e);
    return null;
  }
}
async function getUpdates() {
  try {
    return await loadJson("./data/updates.json");
  } catch (e) {
    console.error("dataService.getUpdates:", e);
    return null;
  }
}
async function getAnnouncements() {
  try {
    const data = await loadJson("./data/announcements.json");
    return Array.isArray(data) ? data : data.announcements || [];
  } catch (e) {
    console.error("dataService.getAnnouncements:", e);
    return [];
  }
}
async function getClergy() {
  try {
    const data = await loadJson("./data/clergy.json");
    return Array.isArray(data) ? data : data.clergy || [];
  } catch (e) {
    console.error("dataService.getClergy:", e);
    return [];
  }
}
async function getNearestServices(days = 3) {
  const schedule = await getSchedule();
  if (!schedule || !schedule.days) return [];
  const { year, monthIndex } = schedule;
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const dayNumbers = Object.keys(schedule.days).map(Number).sort((a, b) => a - b);
  const buildRowsForDay = (day, info) => {
    const date = new Date(year, monthIndex, day);
    return (info.services || []).map((service) => {
      const m = service.match(/(\d{1,2}:\d{2})/);
      return {
        date,
        day,
        monthIndex,
        time: m ? m[1] : "",
        name: (m ? service.replace(m[0], "") : service).trim(),
        saint: info.saint || ""
      };
    });
  };
  const collectDays = (list, limit) => {
    const rows2 = [];
    let usedDays = 0;
    for (const day of list) {
      const info = schedule.days[day];
      if (!info || !Array.isArray(info.services) || !info.services.length) continue;
      rows2.push(...buildRowsForDay(day, info));
      usedDays += 1;
      if (usedDays >= limit) break;
    }
    return rows2;
  };
  const upcoming = dayNumbers.filter((day) => {
    const info = schedule.days[day];
    if (!info || !Array.isArray(info.services) || !info.services.length) return false;
    return new Date(year, monthIndex, day) >= today;
  });
  let rows = collectDays(upcoming, days);
  if (!rows.length) {
    rows = collectDays(dayNumbers, days);
  }
  return rows;
}
const AZBYKA_API_BASE = "https://azbyka.ru/wp-json/az/v1";
const AZBYKA_TIMEOUT_MS = 12e3;
async function fetchAzbykaWidget(endpoint) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), AZBYKA_TIMEOUT_MS);
  try {
    const res = await fetch(`${AZBYKA_API_BASE}/${endpoint}`, {
      headers: { Accept: "application/json" },
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data || !data.html) return null;
    return {
      html: String(data.html),
      link: typeof data.link === "string" ? data.link : null,
      title: typeof data.title === "string" ? data.title : ""
    };
  } catch (e) {
    console.warn(`[dataService] Азбука (${endpoint}) недоступна:`, e);
    return null;
  } finally {
    clearTimeout(timer);
  }
}
function getQuoteOfDay() {
  return fetchAzbykaWidget("bquote-of-day");
}
function getQuestionOfDay() {
  return fetchAzbykaWidget("question-of-day");
}
function getTermOfDay() {
  return fetchAzbykaWidget("term-of-day");
}
const HERO_IMAGE = "./images/common/hero.jpg";
const HERO_IMAGE_WINTER = "./images/common/hero_winter.jpg";
function getHeroImage(season = isWinter()) {
  return season ? HERO_IMAGE_WINTER : HERO_IMAGE;
}
function createIcon(spritePath, iconId, className = "") {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  if (className) svg.setAttribute("class", className);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  const use = document.createElementNS(svgNS, "use");
  use.setAttribute("href", `${spritePath}#${iconId}`);
  svg.appendChild(use);
  return svg;
}
const CROSS_SVG_PATHS = `
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`;
const EYEBROW_CROSS = `<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${CROSS_SVG_PATHS}</svg>`;
const DAYS = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
async function initHero(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const heroImage = getHeroImage();
  let dayServices = [];
  try {
    dayServices = await getNearestServices(1);
  } catch (e) {
    dayServices = [];
  }
  const first = dayServices.length ? dayServices[0] : null;
  const noteDate = first ? `${DAYS[first.date.getDay()]}, ${first.day} ${MONTHS[first.monthIndex]}` : "";
  const servicesMarkup = dayServices.length === 1 ? `<div class="note-time">${first.time || "—:—"}</div>
           <div class="note-type">${first.name}</div>` : `<ul class="note-services">
               ${dayServices.map((s) => `
                   <li class="note-service">
                       <span class="note-service-time">${s.time || "—:—"}</span>
                       <span class="note-service-name">${s.name}</span>
                   </li>`).join("")}
           </ul>`;
  container.innerHTML = `
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${EYEBROW_CROSS}<span>Русская православная церковь</span></div>
                <h1>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · рабочий посёлок Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${first ? `
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${noteDate}</div>
                    ${servicesMarkup}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>` : ""}
            </div>
        </section>
    `;
  const hero = container.querySelector(".hero");
  if (hero) applyHeroImage(hero, heroImage);
}
function applyHeroImage(hero, candidate) {
  const setImage = (image) => {
    const heroUrl = new URL(image, document.baseURI).href;
    hero.style.setProperty("--hero-image", `url("${heroUrl}")`);
  };
  const fallback = getHeroImage(false);
  setImage(candidate);
  if (candidate === fallback) return;
  const probe = new Image();
  probe.onerror = () => setImage(fallback);
  probe.src = new URL(candidate, document.baseURI).href;
}
const ABOUT_ICON_URL = new URL("./assets/icons/chram.png", document.baseURI).href;
const NAV_ICONS = {
  // Главная — свеча/крест, тот же символ, что и в шапке (viewBox 42×50)
  home: `
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${CROSS_SVG_PATHS}</svg>`,
  // Службы — храм с окнами
  services: `
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--services" aria-hidden="true" focusable="false" fill="none">
            <path d="M8 4h8v4H8z" stroke="currentColor" stroke-linejoin="round"/>
            <path d="M8 4L4 7v13h4V8h8v12h4V7l-4-3" stroke="currentColor" stroke-linejoin="round"/>
            <path d="M8 11v4M6.5 13h3" stroke="currentColor" stroke-linecap="round"/>
            <path d="M16 11v4M14.5 13h3" stroke="currentColor" stroke-linecap="round"/>
            <path d="M4 16h4M16 16h4" stroke="currentColor"/>
            <path d="M4 18h4M16 18h4" stroke="currentColor"/>
        </svg>`,
  // Календарь — с крестом и галочкой
  calendar: `
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--calendar" aria-hidden="true" focusable="false" fill="none">
            <rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor"/>
            <circle cx="7" cy="5" r="1.5" stroke="currentColor"/>
            <circle cx="12" cy="5" r="1.5" stroke="currentColor"/>
            <circle cx="17" cy="5" r="1.5" stroke="currentColor"/>
            <path d="M3 9h18" stroke="currentColor"/>
            <path d="M8 12v5M6.5 14h3" stroke="currentColor" stroke-linecap="round"/>
            <path d="M12 12h6v6h-6z" stroke="currentColor"/>
            <path d="M14 12v6M16 12v6M12 14h6M12 16h6" stroke="currentColor"/>
            <path d="M14 16l1 1 2-2" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
  // О храме — PNG-иконка public/assets/icons/chram.png.
  // Используется как CSS-маска + background: currentColor, поэтому цвет
  // наследуется как у SVG: серая в покое, белая в активной, светлая в тёмной теме.
  about: `
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${ABOUT_ICON_URL}')" aria-hidden="true"></span>`,
  // Ещё — три точки
  more: `
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`
};
const PRIMARY_TABS = [
  { href: "#home", page: "home", label: "Главная", icon: NAV_ICONS.home },
  { href: "#services", page: "services", label: "Службы", icon: NAV_ICONS.services },
  { href: "#calendar", page: "calendar", label: "Календарь", icon: NAV_ICONS.calendar },
  { href: "#church", page: "church", label: "О храме", icon: NAV_ICONS.about }
];
const VISIBLE_TABS = PRIMARY_TABS.filter((t) => t.page !== "calendar");
const MORE_LINKS = [
  { href: "#contacts", label: "Контакты" },
  { href: "#gallery", label: "Галерея" }
];
const MORE_PAGES = ["gallery", "contacts"];
function getCurrentPage() {
  const raw = (location.hash || "#home").slice(1) || "home";
  const name = raw === "about" ? "church" : raw;
  if (name === "calendar" && true) return "home";
  return name;
}
function initMobileNav(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${MORE_LINKS.map((l) => `<a href="${l.href}">${l.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${VISIBLE_TABS.map((t) => `
                <a href="${t.href}" data-page="${t.page}" class="${t.page === "home" ? "active" : ""}">
                    <span class="mobile-nav-icon">${t.icon}</span>
                    <span class="mobile-nav-label">${t.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${NAV_ICONS.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;
  const moreEl = document.getElementById("mobileMore");
  const moreBtn = document.getElementById("mobileMoreBtn");
  const backdropEl = document.getElementById("mobileMoreBackdrop");
  const syncMoreState = () => {
    const open = moreEl.classList.contains("open");
    const onMorePage = MORE_PAGES.includes(getCurrentPage());
    moreBtn.classList.toggle("active", open || onMorePage);
    moreBtn.setAttribute("aria-expanded", String(open));
    if (backdropEl) backdropEl.classList.toggle("open", open);
  };
  const closeMore = () => {
    moreEl.classList.remove("open");
    syncMoreState();
  };
  moreBtn.addEventListener("click", () => {
    moreEl.classList.toggle("open");
    syncMoreState();
  });
  if (backdropEl) backdropEl.addEventListener("click", closeMore);
  container.querySelectorAll(".mobile-nav a, .mobile-more a").forEach((a) => {
    a.addEventListener("click", closeMore);
  });
  getContacts().then((data) => {
    const vkUrl = data && data.social && data.social.vk;
    if (!vkUrl) return;
    const link = document.createElement("a");
    link.href = vkUrl;
    link.textContent = "Группа ВКонтакте";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.addEventListener("click", closeMore);
    moreEl.appendChild(link);
  }).catch(() => {
  });
  window.addEventListener("hashchange", closeMore);
  syncMoreState();
}
function initWelcome(containerId, options = {}) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const compact = typeof options === "boolean" ? options : Boolean(options.compact);
  const hour = (/* @__PURE__ */ new Date()).getHours();
  let greeting = "Добро пожаловать";
  if (hour >= 5 && hour < 12) greeting = "Доброе утро";
  else if (hour >= 12 && hour < 18) greeting = "Добрый день";
  else greeting = "Добрый вечер";
  const today = /* @__PURE__ */ new Date();
  const days = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
  const months = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  const dateString = `${today.getDate()} ${months[today.getMonth()]}, ${days[today.getDay()]}`;
  container.innerHTML = `
        <div class="welcome-block${compact ? " welcome-block--compact" : ""}">
            <p class="welcome-date">Сегодня, ${dateString}</p>
            <h1 class="welcome-title">${greeting},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `;
}
const WEEKDAYS = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
const DAYS_OF_WEEK = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
const MONTHS_GEN$1 = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const MONTHS_NOM = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
const CHEVRON_UP = "M6 15l6-6 6 6";
const CHEVRON_DOWN = "M6 9l6 6 6-6";
async function initCalendar(containerId, year, monthIndex) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const now = /* @__PURE__ */ new Date();
  const state = {
    year: Number.isInteger(year) ? year : now.getFullYear(),
    month: Number.isInteger(monthIndex) ? monthIndex : now.getMonth(),
    view: "days",
    expanded: false,
    weekOnly: false
    // мобильные: месяц свёрнут до одной недели (свайп вверх)
  };
  let data = null;
  let selectedDay = null;
  let activeWeekIndex = 0;
  container.innerHTML = `
        <div class="calendar-section" id="schedule">
            <div class="calendar-header">
                <div class="cal-nav">
                    <button class="cal-nav-btn" id="calPrev" type="button" aria-label="Предыдущий месяц">‹</button>
                    <h2 class="cal-month-label" id="calMonth"></h2>
                    <button class="cal-nav-btn" id="calNext" type="button" aria-label="Следующий месяц">›</button>
                </div>
                <div class="view-toggle" role="group" aria-label="Вид расписания">
                    <button class="view-btn active" type="button" data-view="days" aria-label="Дни" title="Дни" aria-pressed="true">
                        <svg class="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
                            <path d="M9 6h11M9 12h11M9 18h11"/>
                            <circle cx="4" cy="6" r="1.1" fill="currentColor" stroke="none"/>
                            <circle cx="4" cy="12" r="1.1" fill="currentColor" stroke="none"/>
                            <circle cx="4" cy="18" r="1.1" fill="currentColor" stroke="none"/>
                        </svg>
                    </button>
                    <button class="view-btn" type="button" data-view="month" aria-label="Месяц" title="Месяц" aria-pressed="false">
                        <svg class="view-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                            <rect x="3" y="5" width="18" height="16" rx="2"/>
                            <path d="M3 10h18M8 3v4M16 3v4"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div id="calendar-content"><p class="cal-loading">Загрузка…</p></div>
            <div class="calendar-legend">
                <div class="legend-item"><span class="legend-dot dot-liturgy"></span><span class="legend-text">Литургия</span></div>
                <div class="legend-item"><span class="legend-dot dot-vigil"></span><span class="legend-text">Всенощное</span></div>
                <div class="legend-item"><span class="legend-dot dot-default"></span><span class="legend-text">Молебен</span></div>
            </div>
        </div>`;
  const contentEl = container.querySelector("#calendar-content");
  const monthLabelEl = container.querySelector("#calMonth");
  const viewBtns = container.querySelectorAll(".view-btn");
  viewBtns.forEach((btn) => btn.addEventListener("click", () => {
    state.view = btn.dataset.view;
    viewBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    render();
  }));
  container.querySelector("#calPrev").addEventListener("click", () => shiftMonth(-1));
  container.querySelector("#calNext").addEventListener("click", () => shiftMonth(1));
  function shiftMonth(delta) {
    let m = state.month + delta;
    let y = state.year;
    if (m < 0) {
      m = 11;
      y -= 1;
    } else if (m > 11) {
      m = 0;
      y += 1;
    }
    state.month = m;
    state.year = y;
    state.expanded = false;
    loadMonth();
  }
  async function loadMonth() {
    contentEl.innerHTML = '<p class="cal-loading">Загрузка…</p>';
    monthLabelEl.textContent = `${MONTHS_NOM[state.month]} ${state.year}`;
    data = await getSchedule(state.year, state.month);
    if (data && data.month) monthLabelEl.textContent = data.month;
    if (data && data.days) {
      const today = /* @__PURE__ */ new Date();
      const isCurrentMonth = today.getFullYear() === state.year && today.getMonth() === state.month;
      if (isCurrentMonth) {
        selectedDay = today.getDate();
      } else {
        const days = Object.keys(data.days).map(Number).sort((a, b) => a - b);
        selectedDay = days.length ? days[0] : 1;
      }
    } else {
      selectedDay = null;
    }
    render();
  }
  function render() {
    if (!data || !data.days) {
      contentEl.innerHTML = `<div class="cal-empty">Расписание на ${MONTHS_NOM[state.month].toLowerCase()} ${state.year} пока не опубликовано.</div>`;
      return;
    }
    if (state.view === "days") renderDays();
    else renderMonth();
  }
  function isMobileViewport2() {
    return !!(window.matchMedia && window.matchMedia("(max-width: 767px)").matches);
  }
  function applyWeekCollapse(animate = true) {
    const grid = contentEl.querySelector(".calendar-grid-with-weeks");
    if (!grid) return;
    const viewport = grid.querySelector(".calendar-weeks-viewport");
    const inner = grid.querySelector(".calendar-weeks");
    const row = inner && inner.children[activeWeekIndex];
    if (!viewport || !inner || !row) return;
    if (!isMobileViewport2()) {
      viewport.style.height = "";
      inner.style.transform = "";
      return;
    }
    const collapsed = state.weekOnly;
    if (!collapsed && !animate) {
      viewport.style.height = "";
      inner.style.transform = "";
      return;
    }
    const target = collapsed ? row.offsetHeight : inner.offsetHeight;
    if (!animate) viewport.style.transition = "none";
    if (animate && collapsed && !viewport.style.height) {
      viewport.style.height = `${inner.offsetHeight}px`;
      viewport.getBoundingClientRect();
    }
    viewport.style.height = `${target}px`;
    inner.style.transform = `translateY(${collapsed ? -row.offsetTop : 0}px)`;
    if (!animate) requestAnimationFrame(() => {
      viewport.style.transition = "";
    });
  }
  function setWeekOnly(next) {
    if (next === state.weekOnly) return;
    state.weekOnly = next;
    const grid = contentEl.querySelector(".calendar-grid-with-weeks");
    if (grid) grid.classList.toggle("is-week", next);
    const toggle = contentEl.querySelector("#calWeekToggle");
    if (toggle) {
      toggle.setAttribute("aria-expanded", next ? "false" : "true");
      toggle.setAttribute("aria-label", next ? "Показать весь месяц" : "Свернуть календарь до недели");
      const iconPath = toggle.querySelector(".cal-week-toggle-icon path");
      if (iconPath) iconPath.setAttribute("d", next ? CHEVRON_DOWN : CHEVRON_UP);
    }
    applyWeekCollapse(true);
  }
  function getSundayOfWeek(day) {
    const date = new Date(state.year, state.month, day);
    const dow = date.getDay();
    const daysUntilSunday = (7 - dow) % 7;
    return day + daysUntilSunday;
  }
  function getWeekNumber(day) {
    const label = getWeekLabel(getSundayOfWeek(day));
    return label ? label.replace("-я", "") : "";
  }
  function getWeekLabel(sundayDay) {
    if (!data.weeks) return "";
    const weekName = data.weeks[sundayDay];
    if (!weekName) return "";
    const match = weekName.match(/(\d+)-я/);
    return match ? `${match[1]}-я` : "";
  }
  function getWeekTitle(day) {
    if (!data.weeks) return "";
    const weekName = data.weeks[getSundayOfWeek(day)];
    if (!weekName) return "";
    return weekName.replace(/^Неделя(?=\s|$)/, "Седмица");
  }
  function getCurrentDay() {
    var _a;
    const today = /* @__PURE__ */ new Date();
    if (today.getFullYear() !== state.year || today.getMonth() !== state.month) return null;
    const dayNumbers = Object.keys(data.days).map(Number).filter((d) => Array.isArray(data.days[d].services) && data.days[d].services.length).sort((a, b) => a - b);
    if (!dayNumbers.length) return null;
    const todayNum = today.getDate();
    if (dayNumbers.includes(todayNum)) return todayNum;
    return (_a = dayNumbers.find((d) => d > todayNum)) != null ? _a : dayNumbers[dayNumbers.length - 1];
  }
  function renderDayCell(day, todayDay) {
    const date = new Date(state.year, state.month, day);
    const dow = date.getDay();
    let classes = "day-cell";
    if (dow === 0 || dow === 6) classes += " weekend";
    if (dow === 0) classes += " sunday";
    const dayData = data.days[day];
    if (dayData && dayData.type === "feast") classes += " feast-day";
    if (day === todayDay) classes += " today";
    if (selectedDay === day) classes += " selected";
    let html = `<div class="${classes}" data-day="${day}">`;
    html += `<div class="day-number">${day}</div>`;
    if (dayData && dayData.services) {
      html += '<div class="day-services">';
      dayData.services.forEach((service) => {
        let dotClass = "dot-default";
        let shortName = "М";
        if (service.includes("Литургия")) {
          dotClass = "dot-liturgy";
          shortName = "Л";
        } else if (service.includes("Всенощное")) {
          dotClass = "dot-vigil";
          shortName = "В";
        } else if (service.includes("Заупокойная")) {
          dotClass = "dot-default";
          shortName = "З";
        }
        const timeMatch = service.match(/\d{1,2}:\d{2}/);
        const time = timeMatch ? timeMatch[0] : "";
        html += `<div class="service-item"><span class="dot ${dotClass}"></span><span class="service-time">${time}<span class="service-abbr"> ${shortName}</span></span></div>`;
      });
      html += "</div>";
    }
    html += "</div>";
    return html;
  }
  function renderMonth() {
    const year2 = state.year;
    const month = state.month;
    const totalDays = new Date(year2, month + 1, 0).getDate();
    const firstDay = new Date(year2, month, 1).getDay();
    const offset = firstDay === 0 ? 6 : firstDay - 1;
    const now2 = /* @__PURE__ */ new Date();
    const todayDay = now2.getFullYear() === year2 && now2.getMonth() === month ? now2.getDate() : null;
    const head = WEEKDAYS.map((d, i) => `<div class="weekday${i >= 5 ? " weekend" : ""}">${d}</div>`).join("");
    const totalSlots = offset + totalDays;
    const weeksCount = Math.ceil(totalSlots / 7);
    const prevMonthDays = new Date(year2, month, 0).getDate();
    let weeks = "";
    for (let w = 0; w < weeksCount; w++) {
      let row = "";
      for (let c = 0; c < 7; c++) {
        const day = w * 7 + c - offset + 1;
        if (day >= 1 && day <= totalDays) {
          row += renderDayCell(day, todayDay);
        } else {
          const delta = day < 1 ? -1 : 1;
          const otherDay = day < 1 ? prevMonthDays + day : day - totalDays;
          const otherDate = new Date(year2, month + delta, otherDay);
          const otherLabel = `Перейти к ${otherDay} ${MONTHS_GEN$1[otherDate.getMonth()]} ${otherDate.getFullYear()}`;
          row += `<div class="day-cell day-cell--other" data-month-shift="${delta}" role="button" tabindex="0" aria-label="${otherLabel}"><div class="day-number">${otherDay}</div></div>`;
        }
      }
      weeks += `<div class="calendar-week">${row}</div>`;
    }
    activeWeekIndex = selectedDay ? Math.floor((offset + selectedDay - 1) / 7) : 0;
    contentEl.innerHTML = `
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${state.weekOnly ? " is-week" : ""}">
                        <div class="calendar-weekdays">${head}</div>
                        <div class="calendar-weeks-viewport">
                            <div class="calendar-weeks">${weeks}</div>
                        </div>
                    </div>
                    <button class="cal-week-toggle" type="button" id="calWeekToggle"
                            aria-expanded="${state.weekOnly ? "false" : "true"}"
                            aria-label="${state.weekOnly ? "Показать весь месяц" : "Свернуть календарь до недели"}">
                        <svg class="cal-week-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true" focusable="false">
                            <path d="${state.weekOnly ? CHEVRON_DOWN : CHEVRON_UP}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`;
    renderDayCard(contentEl.querySelector("#selected-day-card-container"));
    const weeksEl = contentEl.querySelector(".calendar-weeks");
    if (weeksEl && weeksEl.children[activeWeekIndex]) {
      weeksEl.children[activeWeekIndex].classList.add("is-active");
    }
    contentEl.querySelectorAll(".day-cell[data-day]").forEach((cell) => {
      cell.addEventListener("click", () => {
        selectDay(parseInt(cell.dataset.day, 10));
      });
    });
    const weeksViewport = contentEl.querySelector(".calendar-weeks-viewport");
    if (weeksViewport) {
      weeksViewport.addEventListener("transitionend", (event) => {
        if (event.propertyName === "height" && !state.weekOnly) weeksViewport.style.height = "";
      });
    }
    applyWeekCollapse(false);
    const weekToggle = contentEl.querySelector("#calWeekToggle");
    if (weekToggle) {
      weekToggle.addEventListener("click", () => setWeekOnly(!state.weekOnly));
    }
    contentEl.querySelectorAll(".day-cell--other[data-month-shift]").forEach((cell) => {
      const delta = Number(cell.dataset.monthShift);
      const goToMonth = () => shiftMonth(delta);
      cell.addEventListener("click", goToMonth);
      cell.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          goToMonth();
        }
      });
    });
  }
  function selectDay(day) {
    if (!data || !data.days) return;
    selectedDay = day;
    contentEl.querySelectorAll(".day-cell[data-day]").forEach((cell2) => {
      cell2.classList.toggle("selected", Number(cell2.dataset.day) === day);
    });
    const weeksEl = contentEl.querySelector(".calendar-weeks");
    const cell = contentEl.querySelector(`.day-cell[data-day="${day}"]`);
    const weekEl = cell ? cell.closest(".calendar-week") : null;
    if (weeksEl && weekEl) {
      const idx = Array.prototype.indexOf.call(weeksEl.children, weekEl);
      if (idx >= 0 && idx !== activeWeekIndex) {
        activeWeekIndex = idx;
        [...weeksEl.children].forEach((row, i) => row.classList.toggle("is-active", i === idx));
        applyWeekCollapse(false);
      }
    }
    renderDayCard(contentEl.querySelector("#selected-day-card-container"));
  }
  function renderDayCard(aside, { animate = true } = {}) {
    const dayData = selectedDay != null ? data.days[selectedDay] : null;
    let card = aside.querySelector(".selected-day-card");
    const isNew = !card;
    if (!card) {
      card = document.createElement("div");
      card.className = "selected-day-card";
    }
    let content = "";
    if (!dayData) {
      content = `
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;
    } else {
      const date = new Date(state.year, state.month, selectedDay);
      let servicesHtml = "";
      if (Array.isArray(dayData.services)) {
        dayData.services.forEach((s) => {
          const timeMatch = s.match(/\d{1,2}:\d{2}/);
          const time = timeMatch ? timeMatch[0] : "";
          const name = (timeMatch ? s.replace(timeMatch[0], "") : s).trim();
          servicesHtml += `
                        <div class="card-service-item">
                            <span class="dot ${getServiceDot(s)}"></span>
                            <span class="card-service-name">${name}</span>
                            ${time ? `<span class="card-service-time">${time}</span>` : ""}
                        </div>`;
        });
      }
      const weekName = getWeekNumber(selectedDay) ? `Неделя ${getWeekNumber(selectedDay)}-я` : "";
      const weekHtml = weekName ? `<div class="card-week">${weekName}</div>` : "";
      const saintHtml = dayData.saint ? `<div class="card-saint">${dayData.saint}</div>` : "";
      let notesHtml = "";
      if (dayData.notes && dayData.notes.length > 0) {
        notesHtml = `<div class="card-notes">${dayData.notes.map((n) => `<p>${n}</p>`).join("")}</div>`;
      }
      content = `
                <div class="card-header">
                    <div class="card-date">${selectedDay} ${MONTHS_GEN$1[state.month]}</div>
                    <div class="card-weekday">${DAYS_OF_WEEK[date.getDay()]}</div>
                </div>
                <div class="card-body">
                    <div class="card-services">${servicesHtml}</div>
                    ${weekHtml}
                    ${saintHtml}
                    ${notesHtml}
                </div>`;
    }
    card.innerHTML = content;
    if (isNew) {
      aside.innerHTML = "";
      aside.appendChild(card);
    }
    if (!animate) {
      card.classList.add("visible");
    } else if (!card.classList.contains("visible")) {
      requestAnimationFrame(() => card.classList.add("visible"));
    }
  }
  function getServiceDot(service) {
    if (service.includes("Литургия")) return "dot-liturgy";
    if (service.includes("Всенощное")) return "dot-vigil";
    return "dot-default";
  }
  const MIN_ROWS_FOR_TOGGLE = 7;
  function renderDays() {
    const totalDays = new Date(state.year, state.month + 1, 0).getDate();
    const currentDay = getCurrentDay();
    const serviceDays = Object.keys(data.days).map(Number).filter((day) => day >= 1 && day <= totalDays).sort((a, b) => a - b);
    const canToggleAll = serviceDays.length > MIN_ROWS_FOR_TOGGLE;
    const now2 = /* @__PURE__ */ new Date();
    const todayStart = new Date(now2.getFullYear(), now2.getMonth(), now2.getDate());
    let html = `<div class="schedule-list${state.expanded ? " is-expanded" : ""}">`;
    serviceDays.forEach((day) => {
      const dayData = data.days[day];
      if (!dayData) return;
      const date = new Date(state.year, state.month, day);
      const weekday = WEEKDAYS[(date.getDay() + 6) % 7];
      const isFeast = dayData.type === "feast";
      const isSunday = date.getDay() === 0;
      const isCurrent = day === currentDay;
      const weekTitle = getWeekTitle(day);
      const isPast = date < todayStart;
      const services = Array.isArray(dayData.services) ? dayData.services : [];
      const servicesHtml = services.map((service) => {
        const timeMatch = service.match(/\d{1,2}:\d{2}/);
        const time = timeMatch ? timeMatch[0] : "";
        const name = (timeMatch ? service.replace(timeMatch[0], "") : service).trim();
        return `
                    <div class="schedule-service">
                        <span class="dot ${getServiceDot(service)}"></span>
                        <span class="schedule-service-name">${name}</span>
                        ${time ? `<span class="schedule-service-time">${time}</span>` : ""}
                    </div>`;
      }).join("");
      const rowClasses = ["schedule-row"];
      if (isFeast) rowClasses.push("feast-day");
      if (isSunday) rowClasses.push("sunday");
      if (isCurrent) rowClasses.push("current-day");
      else if (isPast) rowClasses.push("is-past");
      html += `
                <div class="${rowClasses.join(" ")}" data-day="${day}"${isCurrent ? ' aria-current="date"' : ""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(day).padStart(2, "0")}</span>
                        <span class="schedule-weekday">(${weekday})</span>
                    </div>
                    <div class="schedule-saints">
                        ${weekTitle ? `<div class="schedule-week">${weekTitle}</div>` : ""}
                        ${dayData.saint || ""}
                    </div>
                    <div class="schedule-services">${servicesHtml}</div>
                </div>`;
    });
    html += "</div>";
    if (canToggleAll) {
      html += `
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${state.expanded}">
                        ${state.expanded ? "Свернуть" : "Показать весь список"}
                    </button>
                </div>`;
    }
    contentEl.innerHTML = html;
    const expandBtn = contentEl.querySelector("#scheduleExpand");
    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        state.expanded = !state.expanded;
        renderDays();
      });
    }
    requestAnimationFrame(centerCurrentDay);
  }
  function centerCurrentDay() {
    if (state.view !== "days" || state.expanded) return;
    const list = contentEl.querySelector(".schedule-list");
    const row = contentEl.querySelector(".schedule-row.current-day");
    if (!list || !row) return;
    const listRect = list.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (!listRect.height || listRect.top >= vh || listRect.bottom <= 0) return;
    const rowRect = row.getBoundingClientRect();
    const offset = rowRect.top - listRect.top + list.scrollTop - (list.clientHeight - rowRect.height) / 2;
    const maxTop = Math.max(0, list.scrollHeight - list.clientHeight);
    const smooth = !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    list.scrollTo({ top: Math.max(0, Math.min(offset, maxTop)), behavior: smooth ? "smooth" : "auto" });
  }
  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        requestAnimationFrame(centerCurrentDay);
      }
    }, { threshold: 0.15 });
    observer.observe(container);
  }
  loadMonth();
}
async function initFooter(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  let appVersion = "v0.0.0";
  try {
    const response = await fetch("./sw.js");
    if (response.ok) {
      const swText = await response.text();
      const match = swText.match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);
      if (match && match[1]) appVersion = match[1];
    }
  } catch (e) {
    console.warn("Не удалось получить версию из sw.js", e);
  }
  const feedbackEmail = "toprotor@protonmail.com";
  const feedbackSubject = encodeURIComponent("Предложение по улучшению сайта храма");
  const feedbackBody = encodeURIComponent("Здравствуйте! У меня есть предложение по улучшению сайта:\n\n");
  const feedbackMailto = `mailto:${feedbackEmail}?subject=${feedbackSubject}&body=${feedbackBody}`;
  container.innerHTML = `
        <footer class="site-footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-brand-col">
                        <div class="footer-brand">Храм Георгия<br>Победоносца</div>
                        <p>Русская православная церковь<br>рп Монино</p>
                    </div>

                    <div>
                        <div class="footer-title">Разделы</div>
                        <div class="footer-links">
                            <a href="#home">Главная</a>
                            <a href="#services">Расписание</a>
                            ${""}
                            <a href="#about">О храме</a>
                        </div>
                    </div>

                    <div>
                        <div class="footer-title">Контакты</div>
                        <p>рп Монино, ул. Генерала Ковачевича, 19А<br>8 (496) 253-45-25<br>al-bukov@mail.ru</p>
                    </div>

                    <div>
                        <div class="footer-title">Полезное</div>
                        <div class="footer-links">
                            <a href="#contacts">Реквизиты</a>
                            <a href="#contacts">Как добраться</a>
                            <a href="${feedbackMailto}">Обратная связь</a>
                        </div>
                    </div>
                </div>

                <div class="footer-bottom">
                    <span>&copy; ${(/* @__PURE__ */ new Date()).getFullYear()} Храм Георгия Победоносца, рп Монино</span>
                    <span class="footer-meta-links">
                        <span>Версия: ${appVersion}</span>
                        <a href="${feedbackMailto}">Обратная связь</a>
                    </span>
                </div>

                <!-- Мобильный компактный блок: версия, обратная связь, ВКонтакте -->
                <div class="footer-mobile">
                    <span class="footer-mobile-version">Версия ${appVersion}</span>
                    <div class="footer-mobile-links">
                        <a class="footer-mobile-feedback" href="${feedbackMailto}">
                            <svg class="footer-mobile-mail-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none">
                                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/>
                                <path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <span>Предложить улучшение</span>
                        </a>
                        <a class="footer-mobile-vk" href="https://vk.com/hrammonino" target="_blank" rel="noopener noreferrer" aria-label="Храм Георгия Победоносца во ВКонтакте">
                            <span class="footer-mobile-vk-icon"></span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    `;
  const vkIconSlot = container.querySelector(".footer-mobile-vk-icon");
  if (vkIconSlot) {
    vkIconSlot.appendChild(createIcon("./assets/icons/contacts-icons.svg", "icon-vk"));
  }
}
const PERIOD_CHIP_HINTS = {
  "1993-1994": "Освящение места",
  "1999": "Первое здание",
  "2004-2006": "Расширение",
  "2009": "Наши дни"
};
const SWIPE_THRESHOLD = 50;
async function renderHistoryTab(container) {
  if (!container) return;
  container.innerHTML = '<p class="history-empty">Загрузка истории…</p>';
  const periods = await getHistoryPeriods();
  const active = container.dataset.tab;
  if (active && active !== "history") return;
  if (!periods.length) {
    container.innerHTML = '<p class="history-empty">История храма скоро появится.</p>';
    return;
  }
  container.innerHTML = `
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${periods.map((period, index) => {
    const hint = PERIOD_CHIP_HINTS[period.id] || "";
    return `
                        <button type="button"
                                class="history-stage-chip${index === 0 ? " active" : ""}"
                                data-stage="${index}"
                                aria-pressed="${index === 0 ? "true" : "false"}">
                            <strong class="history-stage-chip-year">${period.year || `Период ${index + 1}`}</strong>
                            ${hint ? `<span class="history-stage-chip-hint">${hint}</span>` : ""}
                        </button>
                    `;
  }).join("")}
            </div>
            ${periods.map((period, index) => `
                <div class="history-stage-panel"
                     data-stage-panel="${index}"${index === 0 ? "" : " hidden"}>
                    <div class="history-cards">
                        ${renderPeriod(period)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `;
  bindStageChips(container);
  container.querySelectorAll(".history-period-media img").forEach((img) => {
    img.addEventListener("error", () => {
      const card = img.closest(".history-period");
      const media = img.closest(".history-period-media");
      if (media) media.remove();
      if (card) card.classList.add("history-period--no-media");
    });
  });
}
function bindStageChips(container) {
  const chips = [...container.querySelectorAll(".history-stage-chip")];
  const panels = [...container.querySelectorAll(".history-stage-panel")];
  if (!chips.length || !panels.length) return;
  const prevBtn = container.querySelector('[data-stage-nav="prev"]');
  const nextBtn = container.querySelector('[data-stage-nav="next"]');
  let currentStage = Math.max(0, chips.findIndex((chip) => chip.classList.contains("active")));
  const activate = (stageIndex) => {
    if (stageIndex < 0 || stageIndex >= panels.length) return;
    currentStage = stageIndex;
    chips.forEach((chip, index) => {
      const on = index === stageIndex;
      chip.classList.toggle("active", on);
      chip.setAttribute("aria-pressed", on ? "true" : "false");
    });
    panels.forEach((panel, index) => {
      panel.hidden = index !== stageIndex;
    });
    if (prevBtn) prevBtn.disabled = stageIndex === 0;
    if (nextBtn) nextBtn.disabled = stageIndex === panels.length - 1;
    const activeChip = chips[stageIndex];
    if (activeChip && activeChip.scrollIntoView) {
      activeChip.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest"
      });
    }
  };
  chips.forEach((chip, index) => {
    chip.addEventListener("click", () => activate(index));
  });
  if (prevBtn) prevBtn.addEventListener("click", () => activate(currentStage - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => activate(currentStage + 1));
  if (prevBtn) prevBtn.disabled = currentStage === 0;
  if (nextBtn) nextBtn.disabled = currentStage === panels.length - 1;
  panels.forEach((panel) => {
    let startX = null;
    let startY = null;
    panel.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) {
        startX = null;
        startY = null;
        return;
      }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    panel.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const touch = e.changedTouches && e.changedTouches[0];
      const deltaX = touch ? touch.clientX - startX : 0;
      const deltaY = touch ? touch.clientY - startY : 0;
      startX = null;
      startY = null;
      if (Math.abs(deltaY) > Math.abs(deltaX)) return;
      if (deltaX <= -SWIPE_THRESHOLD) activate(currentStage + 1);
      else if (deltaX >= SWIPE_THRESHOLD) activate(currentStage - 1);
    }, { passive: true });
    panel.addEventListener("touchcancel", () => {
      startX = null;
      startY = null;
    }, { passive: true });
  });
}
function renderPeriod(p) {
  const hasPhoto = Boolean(p.image && !p.placeholder);
  const media = hasPhoto ? `<div class="history-period-media">
               <img src="${p.image}" alt="${p.alt || p.title || ""}" loading="lazy">
           </div>` : "";
  return `
        <article class="history-period${hasPhoto ? "" : " history-period--no-media"}">
            ${media}
            <div class="history-period-body">
                ${p.year ? `<div class="history-period-year">${p.year}</div>` : ""}
                <h3 class="history-period-title">${p.title || ""}</h3>
                ${p.text ? `<p class="history-period-text">${p.text}</p>` : ""}
                ${p.note ? `<p class="history-period-note">${p.note}</p>` : ""}
            </div>
        </article>
    `;
}
async function renderRectorTab(container) {
  if (!container) return;
  container.innerHTML = '<p class="history-empty">Загрузка…</p>';
  const clergy = await getClergy();
  const active = container.dataset.tab;
  if (active && active !== "rector") return;
  const rector = Array.isArray(clergy) ? clergy.find((c) => /настоятел/i.test(c.role || "")) || clergy[0] : null;
  if (!rector) {
    container.innerHTML = '<p class="history-empty">Информация о настоятеле скоро появится.</p>';
    return;
  }
  container.innerHTML = `
        <article class="rector-card">
            ${renderPhoto(rector)}
            <div class="rector-body">
                ${rector.role ? `<div class="rector-role">${rector.role}</div>` : ""}
                <h3 class="rector-name">${rector.name || ""}</h3>
                ${rector.description ? `<p class="rector-desc">${rector.description}</p>` : ""}
                ${renderFacts(rector)}
            </div>
        </article>
    `;
  const img = container.querySelector(".rector-photo img");
  if (img) {
    img.addEventListener("error", () => {
      const ph = document.createElement("div");
      ph.className = "rector-photo rector-photo--placeholder";
      ph.textContent = "✥";
      const photo = img.closest(".rector-photo");
      if (photo) photo.replaceWith(ph);
    });
  }
}
function renderPhoto(c) {
  if (c.placeholder || !c.photo) {
    return '<div class="rector-photo rector-photo--placeholder">✥</div>';
  }
  return `<div class="rector-photo"><img src="${c.photo}" alt="${c.name || ""}" loading="lazy"></div>`;
}
function renderFacts(c) {
  const rows = [];
  if (c.education) rows.push(["Духовное образование", c.education]);
  if (c.ordination) rows.push(["Дата рукоположения", c.ordination]);
  if (c.birthday) rows.push(["День рождения", c.birthday]);
  if (c.nameDay) rows.push(["День тезоименитства", c.nameDay]);
  const awardsHtml = Array.isArray(c.awards) && c.awards.length ? `
            <div class="rector-fact rector-fact--awards">
                <dt class="rector-fact-label">Награды</dt>
                <dd class="rector-fact-value">
                    <ul class="rector-awards">
                        ${c.awards.map((a) => `
                            <li class="rector-award">
                                <span class="rector-award-year">${a.year}</span>
                                <span class="rector-award-text">${a.text}</span>
                            </li>
                        `).join("")}
                    </ul>
                </dd>
            </div>` : "";
  if (!rows.length && !awardsHtml) return "";
  return `
        <dl class="rector-facts">
            ${rows.map(([label, value]) => `
                <div class="rector-fact">
                    <dt class="rector-fact-label">${label}</dt>
                    <dd class="rector-fact-value">${value}</dd>
                </div>
            `).join("")}
            ${awardsHtml}
        </dl>
    `;
}
async function renderHierarchyTab(container) {
  if (!container) return;
  container.innerHTML = '<p class="history-empty">Загрузка…</p>';
  const levels = await getHierarchy();
  const active = container.dataset.tab;
  if (active && active !== "hierarchy") return;
  if (!levels || !levels.length) {
    container.innerHTML = '<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';
    return;
  }
  const sorted = [...levels].sort((a, b) => (a.level || 0) - (b.level || 0));
  container.innerHTML = `
        <ol class="hierarchy-chain">
            ${sorted.map(renderStep).join("")}
        </ol>
    `;
  container.querySelectorAll(".hierarchy-step-photo img").forEach((img) => {
    img.addEventListener("error", () => {
      const photo = img.closest(".hierarchy-step-photo");
      if (photo) photo.remove();
    });
  });
}
function resolveImage$1(src) {
  if (!src) return "";
  if (/^(https?:)?\/\//i.test(src)) return src;
  return `./${src.replace(/^\.?\//, "")}`;
}
function renderStep(item) {
  const image = resolveImage$1(item.image);
  const photo = image ? `<div class="hierarchy-step-photo">
               <img src="${image}" alt="${item.organization || ""}" loading="lazy">
           </div>` : "";
  const site = item.site ? `<a class="hierarchy-step-site" href="${item.site}" target="_blank" rel="noopener">${item.site}</a>` : "";
  return `
        <li class="hierarchy-step">
            ${photo}
            <div class="hierarchy-step-body">
                <h3 class="hierarchy-step-org">${item.organization || ""}</h3>
                ${item.head ? `<p class="hierarchy-step-head"><span class="hierarchy-step-label">Глава:</span> ${item.head}</p>` : ""}
                ${item.cathedral ? `<p class="hierarchy-step-meta">${item.cathedral}</p>` : ""}
                ${site}
            </div>
        </li>
    `;
}
async function renderPatronTab(container) {
  if (!container) return;
  container.innerHTML = '<p class="history-empty">Загрузка…</p>';
  const patron = await getPatron();
  const active = container.dataset.tab;
  if (active && active !== "patron") return;
  const life = patron && Array.isArray(patron.life) ? patron.life.filter(Boolean) : [];
  const links = patron && Array.isArray(patron.links) ? patron.links.filter((l) => l && l.url) : [];
  if (!patron || !patron.title && !life.length) {
    container.innerHTML = '<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';
    return;
  }
  const image = resolveImage(patron.image);
  container.innerHTML = `
        <article class="patron">
            ${image ? `
            <div class="patron-media">
                <img src="${image}" alt="${patron.title || ""}" loading="lazy">
            </div>` : ""}
            <div class="patron-body">
                ${patron.title ? `<h2 class="patron-title">${patron.title}</h2>` : ""}
                ${patron.subtitle ? `<p class="patron-subtitle">${patron.subtitle}</p>` : ""}
                ${life.length ? `<div class="patron-life">${life.map((p) => `<p>${p}</p>`).join("")}</div>` : ""}
                ${patron.prayer ? `<blockquote class="patron-prayer">${patron.prayer}</blockquote>` : ""}
                ${links.length ? `
                <div class="patron-links">
                    ${links.map((l) => `<a class="patron-link" href="${l.url}" target="_blank" rel="noopener">${l.label || l.url}</a>`).join("")}
                </div>` : ""}
            </div>
        </article>
    `;
  container.querySelectorAll(".patron-media img").forEach((img) => {
    const drop = () => {
      const media = img.closest(".patron-media");
      if (media) media.remove();
    };
    if (img.complete && img.naturalWidth === 0) {
      drop();
      return;
    }
    img.addEventListener("error", drop);
  });
}
function resolveImage(src) {
  if (!src) return "";
  if (/^(https?:)?\/\//i.test(src)) return src;
  return `./${src.replace(/^\.?\//, "")}`;
}
const HUB_TILES = [
  {
    section: "history",
    title: "История",
    desc: "Летопись прихода: от освящения места до современного вида храма.",
    image: "./images/about/hub/history.jpg",
    alt: "История храма"
  },
  {
    section: "rector",
    title: "Настоятель",
    desc: "Биография и служение",
    image: "./images/about/hub/rector.jpg",
    alt: "Настоятель храма"
  },
  {
    section: "hierarchy",
    title: "Иерархия",
    desc: "Церковная вертикаль: от Патриарха до благочиния.",
    image: "./images/about/hub/hierarchy.jpg",
    alt: "Церковная иерархия"
  },
  {
    section: "patron",
    title: "вмч. Георгий",
    desc: "Житие, молитва и почитание небесного покровителя храма.",
    image: "./images/about/hub/patron.jpg",
    alt: "Великомученик Георгий Победоносец",
    modifier: "church-hub-card--patron"
  }
];
const SCREEN_RENDERERS = {
  history: renderHistoryTab,
  rector: renderRectorTab,
  hierarchy: renderHierarchyTab,
  patron: renderPatronTab
};
function initChurchHub(rootId = "church-root") {
  const root = document.getElementById(rootId);
  if (!root) return;
  root.innerHTML = `
        <div class="church-hub">
            ${HUB_TILES.map((tile) => `
                <button type="button" class="church-hub-card${tile.modifier ? " " + tile.modifier : ""}" data-section="${tile.section}">
                    <span class="church-hub-media">
                        <img src="${tile.image}" alt="${tile.alt}" loading="lazy">
                    </span>
                    <span class="church-hub-body">
                        <span class="church-hub-title">${tile.title}</span>
                        <span class="church-hub-desc">${tile.desc}</span>
                    </span>
                </button>
            `).join("")}
        </div>
        <div class="church-screen" hidden>
            <button type="button" class="church-back-btn">← Назад к разделам</button>
            <div class="church-screen-content"></div>
        </div>
    `;
  const hubEl = root.querySelector(".church-hub");
  const screenEl = root.querySelector(".church-screen");
  const screenContent = root.querySelector(".church-screen-content");
  const backBtn = root.querySelector(".church-back-btn");
  root.querySelectorAll(".church-hub-media img").forEach((img) => {
    const drop = () => {
      const media = img.closest(".church-hub-media");
      if (media) media.remove();
    };
    if (img.complete && img.naturalWidth === 0) {
      drop();
      return;
    }
    img.addEventListener("error", drop);
  });
  const showHub = () => {
    screenEl.hidden = true;
    hubEl.hidden = false;
    delete screenContent.dataset.tab;
    screenContent.innerHTML = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const openScreen = (section) => {
    const render = SCREEN_RENDERERS[section];
    if (!render) return;
    hubEl.hidden = true;
    screenEl.hidden = false;
    screenContent.dataset.tab = section;
    screenContent.innerHTML = "";
    render(screenContent);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  root.querySelectorAll(".church-hub-card").forEach((card) => {
    card.addEventListener("click", () => openScreen(card.dataset.section));
  });
  backBtn.addEventListener("click", showHub);
}
async function initChurchIntro(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const [contacts, about] = await Promise.all([
    getContacts(),
    getAbout()
  ]);
  contacts && contacts.requisites && contacts.requisites.organization ? String(contacts.requisites.organization) : "";
  const scheduleInfo = about && about.schedule_info;
  const scheduleTitle = scheduleInfo && scheduleInfo.title ? String(scheduleInfo.title) : "";
  const scheduleItems = scheduleInfo && Array.isArray(scheduleInfo.items) ? scheduleInfo.items.filter((item) => item && (item.name || item.time)) : [];
  scheduleTitle && scheduleItems.length ? `
        <section class="church-schedule-info" aria-labelledby="church-schedule-title">
            <h2 class="church-schedule-title" id="church-schedule-title">${scheduleTitle}</h2>
            <ul class="church-schedule-list">
                ${scheduleItems.map((item) => {
    const name = item.name ? `<strong>${item.name}</strong>` : "";
    const time = item.time ? String(item.time) : "";
    return `<li class="church-schedule-item">${name}${name && time ? " — " : ""}${time}</li>`;
  }).join("")}
            </ul>
        </section>
    ` : "";
  const heroImageUrl = new URL("./images/common/hero.jpg", document.baseURI).href;
  container.innerHTML = `
        <section class="church-hero" aria-labelledby="church-hero-title" style="--church-hero-image: url('${heroImageUrl}')">
            <div class="church-hero-content">
                <div class="eyebrow church-hero-kicker">Церковь Георгия Победоносца · Монино</div>
                <h1 class="church-hero-title" id="church-hero-title">О храме</h1>
                <p class="church-hero-subtitle">
                    История храма, его архитектура и сегодняшняя жизнь прихода
                    на территории бывшего военного гарнизона в Монино.
                </p>
            </div>
        </section>
      
    `;
}
async function initContacts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const [data, about] = await Promise.all([
    getContacts(),
    getAbout()
  ]);
  if (!data) {
    container.innerHTML = "<p>Не удалось загрузить контакты.</p>";
    return;
  }
  const hoursHtml = data.working_hours.map((h) => `<li>${h}</li>`).join("");
  const scheduleInfo = about && about.schedule_info;
  const scheduleTitle = scheduleInfo && scheduleInfo.title ? String(scheduleInfo.title) : "";
  const scheduleItems = scheduleInfo && Array.isArray(scheduleInfo.items) ? scheduleInfo.items.filter((item) => item && (item.name || item.time)) : [];
  const scheduleHtml = scheduleTitle && scheduleItems.length ? `<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${scheduleTitle}</h3>
                                <ul class="contacts-schedule-list">
                                    ${scheduleItems.map((item) => {
    const name = item.name ? `<strong>${item.name}</strong>` : "";
    const time = item.time ? String(item.time) : "";
    return `<li class="contacts-schedule-item">${name}${name && time ? " — " : ""}${time}</li>`;
  }).join("")}
                                </ul>
                            </div>` : "";
  const coords = "55.828678, 38.201837";
  const [lat, lng] = coords.split(",").map((s) => s.trim());
  const mapLinks = [
    { label: "Яндекс.Карты", url: `https://yandex.ru/maps/?rtext=~${coords}&rtt=auto` },
    { label: "Google Maps", url: `https://www.google.com/maps/dir/?api=1&destination=${coords}` },
    { label: "2ГИС", url: `https://2gis.ru/routeSearch/rsType/car/to/${lng},${lat}` }
  ];
  container.innerHTML = `
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${data.title}</h2>
                
                <div class="contacts-grid">
                    <!-- Левая часть: Информация -->
                    <div class="contacts-info">
                        <div class="contacts-highlight">
                            <a href="tel:${data.phone.replace(/[^0-9+]/g, "")}" class="highlight-phone">
                                ${data.phone}
                            </a>
                            <p class="highlight-address">${data.address}</p>
                        </div>

                        ${data.email ? `
                        <div class="info-row">
                            <span class="info-label">E-mail</span>
                            <p><a href="mailto:${data.email}">${data.email}</a></p>
                        </div>` : ""}

                        <!-- Соцсеть (VK) под email -->
                        ${data.social && data.social.vk ? `
                        <div class="info-row info-social-row">
                            <span class="info-label">Официальная группа</span>
                            <a href="${data.social.vk}" target="_blank" rel="noopener" class="social-link" aria-label="ВКонтакте">
                                <span class="social-link-text">ВКонтакте</span>
                                <span class="social-link-icon" id="social-vk"></span>
                            </a>
                        </div>` : ""}

                        <div class="info-row">
                            <span class="info-label">Режим работы</span>
                            <ul class="info-hours">${hoursHtml}</ul>
                            ${scheduleHtml}
                        </div>
                    </div>

                    <!-- Правая часть: Проезд -->
                    <div class="contacts-side">
                        <div class="directions-wrapper">
                            <div class="directions-content" id="directionsContent">
                                <p>${data.directions}</p>
                                <div class="map-links">
                                    ${mapLinks.map((m) => `<a href="${m.url}" target="_blank" rel="noopener" class="btn-route">${m.label}</a>`).join("")}
                                </div>
                            </div>
                            <button class="history-toggle-btn" id="directionsToggle">
                                Как добраться
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Реквизиты -->
                <div class="contacts-requisites">
                    <h3>Реквизиты для пожертвований</h3>
                    <p class="req-org">${data.requisites.organization}</p>
                    <div class="req-grid">
                        <div><strong>ИНН:</strong> ${data.requisites.inn}</div>
                        <div><strong>КПП:</strong> ${data.requisites.kpp}</div>
                        <div><strong>БИК:</strong> ${data.requisites.bik}</div>
                        <div><strong>К/с:</strong> ${data.requisites.ks}</div>
                        <div class="req-full"><strong>Р/с:</strong> ${data.requisites.rs}</div>
                        <div class="req-full"><strong>Банк:</strong> ${data.requisites.bank_name}</div>
                    </div>
                </div>
            </div>
        </section>
    `;
  const contactsSprite = "./assets/icons/contacts-icons.svg";
  const vkIconBox = document.getElementById("social-vk");
  if (vkIconBox) {
    vkIconBox.appendChild(createIcon(contactsSprite, "icon-vk", "icon-social-small"));
  }
  const toggleBtn = document.getElementById("directionsToggle");
  const content = document.getElementById("directionsContent");
  if (toggleBtn && content) {
    toggleBtn.addEventListener("click", () => {
      const isExpanded = content.classList.toggle("expanded");
      toggleBtn.textContent = isExpanded ? "Скрыть" : "Как добраться";
    });
  }
}
function showInfoPopup(config) {
  const oldModal = document.getElementById("infoModal");
  if (oldModal) oldModal.remove();
  const modal = document.createElement("div");
  modal.id = "infoModal";
  modal.className = "modal-overlay";
  if (config.type) modal.classList.add(`info-modal--${config.type}`);
  const itemsHtml = config.items ? `<ul class="info-list">${config.items.map((i) => `<li>${i}</li>`).join("")}</ul>` : `<p class="info-message">${config.message || ""}</p>`;
  modal.innerHTML = `
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${config.title || "Информация"}</h3>
                ${itemsHtml}
                <button class="info-btn">${config.buttonText || "Понятно"}</button>
                ${config.thanksText ? `<p class="info-thanks">${config.thanksText}</p>` : ""}
            </div>
        </div>
    `;
  document.body.appendChild(modal);
  setTimeout(() => modal.classList.add("active"), 10);
  const closeBtn = modal.querySelector(".modal-close");
  const okBtn = modal.querySelector(".info-btn");
  const closeModal = () => {
    modal.classList.remove("active");
    setTimeout(() => modal.remove(), 300);
  };
  closeBtn.addEventListener("click", closeModal);
  okBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}
const FALLBACK_QUOTE = {
  text: "«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",
  source: "— Еккл. 1:2",
  link: "https://azbyka.ru/biblia/?Eccl.1:2"
};
async function initQuote(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-label">Цитата дня</div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;
  const renderQuote = (data2) => {
    const widget = document.getElementById("az_quote_wrap");
    if (!widget) return;
    let sourceLink = data2.link || "https://azbyka.ru/biblia";
    if (!data2.link && data2.html) {
      const linkMatch = String(data2.html).match(/href="([^"]+)"/);
      if (linkMatch && linkMatch[1]) {
        sourceLink = linkMatch[1];
      }
    }
    widget.innerHTML = `
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                ${data2.html}
            </div>
            
            <!-- Явная кнопка на Азбуку -->
            <div class="quote-actions">
                <a href="${sourceLink}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `;
  };
  const renderFallbackQuote = () => {
    const widget = document.getElementById("az_quote_wrap");
    if (!widget) return;
    widget.innerHTML = `
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${FALLBACK_QUOTE.text}</blockquote>
                <cite class="quote-fallback-source">${FALLBACK_QUOTE.source}</cite>
            </div>
            <div class="quote-actions">
                <a href="${FALLBACK_QUOTE.link}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `;
  };
  let data = null;
  try {
    data = await getQuoteOfDay();
  } catch (e) {
    console.warn("[Quote] Цитата дня Азбуки недоступна:", e);
  }
  if (data && data.html) {
    renderQuote(data);
  } else {
    renderFallbackQuote();
  }
}
function extractHref(html, fallbackHref = null) {
  if (!html) return fallbackHref;
  const m = String(html).match(/href\s*=\s*["']([^"']+)["']/i);
  return m && m[1] ? m[1] : fallbackHref;
}
function renderWidget(container, data, opts = {}) {
  if (!container || !data || !data.html) return false;
  const {
    label,
    modifier = "",
    showButton = true,
    buttonText = "Читать на Азбуке.ру →"
  } = opts;
  const href = data.link || extractHref(data.html, null);
  const hasButton = showButton && !!href;
  container.innerHTML = `
        <div class="azbyka-widget ${modifier}">
            <div class="azbyka-label">${label}</div>
            <div class="azbyka-text">${data.html}</div>
            ${hasButton ? `
                <div class="azbyka-actions">
                    <a href="${href}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${buttonText}
                    </a>
                </div>` : ""}
        </div>
    `;
  return true;
}
function renderLoader(container, label) {
  if (!container) return;
  container.innerHTML = `
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${label}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `;
}
function renderFallback$1(container, opts = {}) {
  if (!container) return;
  const {
    label,
    modifier = "",
    heading = "",
    text = "",
    message = "Данные Азбуки.ру сейчас недоступны — попробуйте позже.",
    link = "https://azbyka.ru/",
    linkText = "Перейти на Азбуку.ру →"
  } = opts;
  const hasFallbackContent = Boolean(heading || text);
  const bodyHtml = hasFallbackContent ? `
            <div class="azbyka-text azbyka-fallback">
                ${heading ? `<h3 class="azbyka-fallback-title">${heading}</h3>` : ""}
                ${text ? `<p class="azbyka-fallback-text">${text}</p>` : ""}
            </div>` : `<p class="azbyka-empty">${message}</p>`;
  const classes = [
    "azbyka-widget",
    hasFallbackContent ? "" : "azbyka-widget--empty",
    modifier
  ].filter(Boolean).join(" ");
  container.innerHTML = `
        <div class="${classes}">
            <div class="azbyka-label">${label}</div>
            ${bodyHtml}
            ${link ? `
                <div class="azbyka-actions">
                    <a href="${link}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${linkText}
                    </a>
                </div>` : ""}
        </div>
    `;
}
const LABEL$1 = "Вопрос дня";
const FALLBACK$1 = {
  heading: "Что значит «нести свой крест»?",
  text: "Крест — это символ жертвенной любви и следования за Христом."
};
async function initQuestion(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  renderLoader(container, LABEL$1);
  let data = null;
  try {
    data = await getQuestionOfDay();
  } catch (e) {
    console.warn("[Question] Вопрос дня Азбуки недоступен:", e);
  }
  if (!data) {
    renderFallback$1(container, {
      label: LABEL$1,
      modifier: "azbyka-question",
      heading: FALLBACK$1.heading,
      text: FALLBACK$1.text
    });
    return;
  }
  renderWidget(container, data, {
    label: LABEL$1,
    modifier: "azbyka-question",
    buttonText: "Читать ответ →"
  });
}
const LABEL = "Термин дня";
const FALLBACK = {
  heading: "Патриарх",
  text: "Высший духовный сан в Православной Церкви, глава Поместной Церкви."
};
async function initTerm(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  renderLoader(container, LABEL);
  let data = null;
  try {
    data = await getTermOfDay();
  } catch (e) {
    console.warn("[Term] Термин дня Азбуки недоступен:", e);
  }
  if (!data) {
    renderFallback$1(container, {
      label: LABEL,
      modifier: "azbyka-term",
      heading: FALLBACK.heading,
      text: FALLBACK.text
    });
    return;
  }
  renderWidget(container, data, {
    label: LABEL,
    modifier: "azbyka-term",
    buttonText: "Читать в энциклопедии →"
  });
}
const API_URL = "https://azbyka.ru/days/widgets/presentations.json";
const WIDGET_LABEL = "Святые дня";
const TIMEOUT_MS$1 = 12e3;
async function initSaintsOfDay(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = `
        <div class="azbyka-label">${WIDGET_LABEL}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;
  try {
    const data = await fetchSaints(TIMEOUT_MS$1);
    const html = data && typeof data.presentations === "string" ? data.presentations.trim() : "";
    if (!html) throw new Error("Пустой ответ");
    renderSaints(container, data.imgs, html);
  } catch (e) {
    console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:", e);
    renderFallback(container);
  }
}
async function fetchSaints(timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const params = new URLSearchParams({
      image: "1",
      prevNextLinks: "0"
    });
    const res = await fetch(`${API_URL}?${params.toString()}`, {
      signal: controller.signal,
      headers: { Accept: "application/json" }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}
function renderSaints(container, imgs, presentationsHtml) {
  const images = Array.isArray(imgs) ? imgs.filter(Boolean) : [];
  const imageHtml = images.length ? images[Math.floor(Math.random() * images.length)] : "";
  container.innerHTML = `
        <div class="azbyka-label">${WIDGET_LABEL}</div>
        <div class="azbyka-saints-body">
            ${imageHtml ? `<div class="days-image">${imageHtml}</div>` : ""}
            ${presentationsHtml}
        </div>
    `;
  container.querySelectorAll("a[href]").forEach((link) => {
    if (!link.target) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  });
  container.querySelectorAll(".days-image img").forEach((img) => {
    img.style.width = "";
    img.style.height = "";
    img.style.maxWidth = "";
    img.removeAttribute("width");
    img.removeAttribute("height");
    if (!img.alt) {
      const link = img.closest("a");
      img.alt = link && link.title || "Икона святого дня";
    }
    img.loading = "lazy";
    img.decoding = "async";
  });
}
function renderFallback(container) {
  container.innerHTML = `
        <div class="azbyka-label">${WIDGET_LABEL}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `;
}
const MONTHS_GEN = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const DAYS_FULL = ["Воскресенье", "Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота"];
function pluralDays(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return "день";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "дня";
  return "дней";
}
function daysUntilLabel(date) {
  const today = /* @__PURE__ */ new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(date);
  target.setHours(0, 0, 0, 0);
  const diff = Math.round((target - today) / 864e5);
  if (diff <= 0) return "сегодня";
  if (diff === 1) return "завтра";
  if (diff === 2) return "послезавтра";
  return `через ${diff} ${pluralDays(diff)}`;
}
async function initNearestTeaser(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const rows = await getNearestServices(1);
  if (!rows.length) {
    container.innerHTML = "";
    return;
  }
  const first = rows[0];
  const dateLabel = `${DAYS_FULL[first.date.getDay()]}, ${first.day} ${MONTHS_GEN[first.monthIndex] || ""}`;
  const until = daysUntilLabel(first.date);
  const servicesHtml = rows.map((s) => `
        <li class="mob-svc">
            <span class="mob-svc-time">${s.time || "—:—"}</span>
            <span class="mob-svc-name">${s.name}</span>
        </li>`).join("");
  container.innerHTML = `
        <div class="mob-nearest">
            <div class="kicker">Ближайшая служба</div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${dateLabel}</span>
                <span class="mob-nearest-until">${until}</span>
            </div>
            <ul class="mob-nearest-list">${servicesHtml}</ul>
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `;
}
const CATEGORY_LABELS = {
  exterior: "Храм снаружи",
  interior: "Убранство",
  history: "История",
  parish_life: "Приходская жизнь",
  events: "Праздники"
};
const ALL_LABEL = "Все";
async function initGallery(containerId = "gallery-root") {
  const container = document.getElementById(containerId);
  if (!container || container.dataset.ready) return;
  container.dataset.ready = "1";
  container.innerHTML = '<p class="gallery-empty">Загрузка…</p>';
  const images = await getGalleryImages();
  const photos = (images || []).filter((item) => item && item.src && !item.placeholder);
  if (!photos.length) {
    container.innerHTML = '<p class="gallery-empty">Фотографии скоро появятся.</p>';
    return;
  }
  const categories = [];
  const categoryLabels = {};
  photos.forEach((photo) => {
    const category = photo.category;
    if (!category || categories.includes(category)) return;
    categories.push(category);
    categoryLabels[category] = photo.categoryLabel || CATEGORY_LABELS[category] || category.replace(/_/g, " ");
  });
  let activeCategory = "all";
  container.innerHTML = `
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${categories.length ? `
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${renderFilter("all", ALL_LABEL, photos.length, true)}
                    ${categories.map((category) => renderFilter(
    category,
    categoryLabels[category],
    photos.filter((p) => p.category === category).length
  )).join("")}
                </div>` : ""}

            <div class="gallery-grid">
                ${photos.map(renderCard).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;
  const grid = container.querySelector(".gallery-grid");
  const filters = container.querySelector(".gallery-filters");
  const empty = container.querySelector("[data-gallery-empty]");
  const getVisiblePhotos = () => activeCategory === "all" ? photos : photos.filter((photo) => photo.category === activeCategory);
  initFilters({
    filters,
    grid,
    empty,
    getVisiblePhotos,
    setActiveCategory: (category) => {
      activeCategory = category;
    }
  });
  initImageFallbacks(container);
  initLightbox({ grid, photos, getVisiblePhotos });
}
function renderFilter(category, label, count, active = false) {
  return `
        <button type="button" class="gallery-filter${active ? " active" : ""}"
                data-category="${category}" aria-pressed="${active ? "true" : "false"}">
            ${label} <span class="gallery-filter-count">${count}</span>
        </button>`;
}
function renderCard(photo, index) {
  const alt = photo.alt || "";
  const category = photo.category || "";
  return `
        <button type="button" class="gallery-item" data-category="${category}" data-index="${index}"
                aria-label="${alt || "Открыть фотографию"}">
            <img src="${photo.src}" alt="${alt}" loading="lazy">
        </button>`;
}
function initFilters({ filters, grid, empty, getVisiblePhotos, setActiveCategory }) {
  if (!filters) return;
  filters.addEventListener("click", (event) => {
    const button = event.target.closest(".gallery-filter");
    if (!button) return;
    const category = button.dataset.category || "all";
    setActiveCategory(category);
    filters.querySelectorAll(".gallery-filter").forEach((b) => {
      const on = b === button;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    grid.querySelectorAll(".gallery-item").forEach((item) => {
      const on = category === "all" || item.dataset.category === category;
      item.hidden = !on;
    });
    if (empty) empty.hidden = getVisiblePhotos().length > 0;
  });
}
function initImageFallbacks(container) {
  container.querySelectorAll(".gallery-item img").forEach((img) => {
    const drop = () => {
      const item = img.closest(".gallery-item");
      const ph = document.createElement("span");
      ph.className = "gallery-item-placeholder";
      ph.textContent = "✥";
      img.replaceWith(ph);
      if (item) {
        item.dataset.broken = "1";
        item.classList.add("gallery-item--broken");
      }
    };
    if (img.complete && img.naturalWidth === 0) {
      drop();
      return;
    }
    img.addEventListener("error", drop);
  });
}
function initLightbox({ grid, photos, getVisiblePhotos }) {
  const root = document.createElement("div");
  root.className = "gallery-lightbox";
  root.hidden = true;
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Просмотр фотографий");
  root.innerHTML = `
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `;
  document.body.appendChild(root);
  const stage = root.querySelector(".gallery-lightbox-stage");
  const img = root.querySelector(".gallery-lightbox-img");
  const caption = root.querySelector(".gallery-lightbox-caption");
  const thumbs = root.querySelector(".gallery-lightbox-thumbs");
  const closeBtn = root.querySelector(".gallery-lightbox-close");
  const prevBtn = root.querySelector('[data-dir="prev"]');
  const nextBtn = root.querySelector('[data-dir="next"]');
  let list = [];
  let index = 0;
  let isOpen = false;
  let lastTrigger = null;
  let swipedAt = 0;
  const buildThumbs = () => {
    thumbs.innerHTML = list.map((photo, i) => {
      const alt = photo.alt || "";
      const label = alt || `Фото ${i + 1} из ${list.length}`;
      return `
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${i}"
                        aria-label="${label}">
                    <img src="${photo.src}" alt="" loading="lazy">
                </button>`;
    }).join("");
  };
  const activateThumb = (behavior = "smooth") => {
    const nodes = thumbs.querySelectorAll(".gallery-lightbox-thumb");
    nodes.forEach((node, i) => {
      const on = i === index;
      node.classList.toggle("active", on);
      if (on) node.setAttribute("aria-current", "true");
      else node.removeAttribute("aria-current");
    });
    const active = nodes[index];
    if (active && typeof active.scrollIntoView === "function") {
      active.scrollIntoView({ behavior, inline: "center", block: "nearest" });
    }
  };
  const render = ({ scroll = "smooth" } = {}) => {
    const photo = list[index];
    if (!photo) return;
    img.src = photo.src;
    const alt = photo.alt || "";
    img.alt = alt;
    caption.textContent = alt;
    caption.hidden = !alt;
    const many = list.length > 1;
    prevBtn.hidden = !many;
    nextBtn.hidden = !many;
    thumbs.hidden = !many;
    activateThumb(scroll);
  };
  const step = (delta) => {
    if (list.length <= 1) return;
    index = (index + delta + list.length) % list.length;
    render({ scroll: "smooth" });
  };
  const open = (photoIndex, trigger) => {
    list = getVisiblePhotos();
    if (!list.length) return;
    index = list.indexOf(photos[photoIndex]);
    if (index < 0) index = 0;
    lastTrigger = trigger || null;
    root.hidden = false;
    isOpen = true;
    document.body.classList.add("gallery-lightbox-open");
    buildThumbs();
    render({ scroll: "auto" });
    closeBtn.focus({ preventScroll: true });
  };
  const close = () => {
    if (!isOpen) return;
    root.hidden = true;
    isOpen = false;
    img.removeAttribute("src");
    document.body.classList.remove("gallery-lightbox-open");
    if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
    lastTrigger = null;
  };
  grid.addEventListener("click", (event) => {
    const item = event.target.closest(".gallery-item");
    if (!item || item.dataset.broken === "1") return;
    const photoIndex = Number(item.dataset.index);
    if (!Number.isInteger(photoIndex)) return;
    open(photoIndex, item);
  });
  thumbs.addEventListener("click", (event) => {
    const thumb = event.target.closest(".gallery-lightbox-thumb");
    if (!thumb) return;
    const next = Number(thumb.dataset.thumbIndex);
    if (!Number.isInteger(next) || next === index) return;
    index = next;
    render({ scroll: "smooth" });
  });
  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => step(-1));
  nextBtn.addEventListener("click", () => step(1));
  root.addEventListener("click", (event) => {
    if (Date.now() - swipedAt < 350) return;
    if (event.target === root || event.target === stage) close();
  });
  let touchStartX = null;
  let touchStartY = null;
  stage.addEventListener("touchstart", (event) => {
    if (event.touches.length !== 1) return;
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - touchStartX;
    const dy = touch.clientY - touchStartY;
    touchStartX = null;
    touchStartY = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy)) return;
    swipedAt = Date.now();
    step(dx < 0 ? 1 : -1);
  }, { passive: true });
  document.addEventListener("keydown", (event) => {
    if (!isOpen) return;
    if (event.key === "Escape") close();
    else if (event.key === "ArrowLeft") step(-1);
    else if (event.key === "ArrowRight") step(1);
  });
}
const STORAGE_KEY = "install_prompt_shown";
function storageGet$1(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}
function storageSet$1(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
  }
}
function initInstallPrompt() {
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (isStandalone) return;
  if (storageGet$1(STORAGE_KEY)) return;
  const userAgent = window.navigator.userAgent.toLowerCase();
  const isIOS = /iphone|ipad|ipod/.test(userAgent);
  const isAndroid = /android/.test(userAgent);
  if (!isIOS && !isAndroid) return;
  let deferredPrompt = null;
  let renderedType = null;
  let closed = false;
  const promptContainer = document.createElement("div");
  promptContainer.className = "install-prompt";
  document.body.appendChild(promptContainer);
  const hidePrompt = () => {
    closed = true;
    promptContainer.classList.remove("visible");
    storageSet$1(STORAGE_KEY, "true");
    setTimeout(() => promptContainer.remove(), 300);
  };
  const renderPrompt = (type) => {
    if (closed) return;
    if (renderedType === type) return;
    renderedType = type;
    let instruction = "";
    let actionsHtml = "";
    if (isIOS) {
      instruction = 'Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».';
      actionsHtml = '<button type="button" class="install-prompt-close">Понятно</button>';
    } else if (isAndroid) {
      if (type === "native") {
        instruction = "Нажмите кнопку ниже, чтобы установить приложение.";
        actionsHtml = `
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `;
      } else {
        instruction = "Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.";
        actionsHtml = '<button type="button" class="install-prompt-close">Понятно</button>';
      }
    }
    promptContainer.innerHTML = `
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${instruction}</p>
                </div>
                <div class="install-prompt-actions">
                    ${actionsHtml}
                </div>
            </div>
        `;
    const closeBtn = promptContainer.querySelector(".install-prompt-close");
    if (closeBtn) closeBtn.addEventListener("click", hidePrompt);
    const nativeBtn = promptContainer.querySelector("#nativeInstallBtn");
    if (nativeBtn) {
      nativeBtn.addEventListener("click", async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        hidePrompt();
      });
    }
    setTimeout(() => promptContainer.classList.add("visible"), 100);
  };
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    renderPrompt("native");
  });
  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    hidePrompt();
  });
  setTimeout(() => {
    if (!renderedType) renderPrompt("fallback");
  }, 2e3);
}
const CACHE_KEY = "weather_snow_cache";
const CACHE_TTL_MS = 30 * 60 * 1e3;
const TIMEOUT_MS = 5e3;
const LATITUDE = 55.835;
const LONGITUDE = 38.185;
const SNOW_CODES = /* @__PURE__ */ new Set([71, 73, 75, 77, 85, 86]);
const ENDPOINT = `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;
let inFlight = null;
function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.snowing !== "boolean" || !Number.isFinite(parsed.ts)) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}
function writeCache(value) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(value));
  } catch (e) {
  }
}
async function fetchSnowing() {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = setTimeout(() => {
    if (controller) controller.abort();
  }, TIMEOUT_MS);
  try {
    const response = await fetch(ENDPOINT, controller ? { signal: controller.signal } : void 0);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    const current = data && data.current;
    if (!current) throw new Error("в ответе нет блока current");
    const code = Number(current.weather_code);
    const snowfall = Number(current.snowfall || 0);
    return SNOW_CODES.has(code) || snowfall > 0;
  } finally {
    clearTimeout(timer);
  }
}
async function getSnowingNow() {
  const cached = readCache();
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) return cached.snowing;
  if (!inFlight) {
    inFlight = fetchSnowing().then((snowing) => {
      writeCache({ ts: Date.now(), snowing });
      return snowing;
    }).catch((e) => {
      console.warn("[weather] Не удалось получить погоду:", e);
      return cached ? cached.snowing : null;
    }).finally(() => {
      inFlight = null;
    });
  }
  return inFlight;
}
const LAYER_CLASS = "snow-layer";
const FLAKE_CLASS = "snowflake";
const FLAKES_DESKTOP = 26;
const FLAKES_MOBILE = 14;
const MOBILE_QUERY = "(max-width: 767px)";
const OVERRIDE_KEY = "snow_override";
let layer = null;
let initialized = false;
let updateToken = 0;
let weatherPromise = null;
function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    return null;
  }
}
function storageSet(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch (e) {
  }
}
function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function isMobileViewport() {
  return !!(window.matchMedia && window.matchMedia(MOBILE_QUERY).matches);
}
function isHomePage() {
  const active = document.querySelector(".page-view.active");
  return !active || active.dataset.view === "home";
}
function flakeCount() {
  return isMobileViewport() ? FLAKES_MOBILE : FLAKES_DESKTOP;
}
function getSnowOverride() {
  const value = storageGet(OVERRIDE_KEY);
  return value === "on" || value === "off" ? value : null;
}
function setSnowOverride(value) {
  if (value === "on" || value === "off") storageSet(OVERRIDE_KEY, value);
  else storageSet(OVERRIDE_KEY, null);
}
function applyQueryOverride() {
  let params;
  try {
    params = new URLSearchParams(window.location.search);
  } catch (e) {
    return;
  }
  if (!params.has("snow")) return;
  const raw = String(params.get("snow") || "").toLowerCase();
  if (["1", "true", "on", "yes"].includes(raw)) setSnowOverride("on");
  else if (["0", "false", "off", "no"].includes(raw)) setSnowOverride("off");
  else setSnowOverride(null);
  params.delete("snow");
  const query = params.toString();
  const url = window.location.pathname + (query ? `?${query}` : "") + window.location.hash;
  try {
    window.history.replaceState(window.history.state, "", url);
  } catch (e) {
  }
}
function getWeatherSnowing() {
  if (!weatherPromise) weatherPromise = getSnowingNow();
  return weatherPromise;
}
function pseudoRandom(seed) {
  let x = Math.imul(seed, 1664525) + 1013904223 >>> 0;
  x ^= x >>> 13;
  x = Math.imul(x, 2654435761) >>> 0;
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}
function createFlake(index) {
  const flake = document.createElement("span");
  flake.className = FLAKE_CLASS;
  const base = (index + 1) * 7919;
  const r = (salt) => pseudoRandom(base + salt);
  const size = 3 + Math.round(r(1) * 4);
  const left = r(2) * 100;
  const duration = 9 + r(3) * 10;
  const delay = -(r(4) * 19);
  const drift = Math.round(r(5) * 60 - 30);
  const opacity = 0.35 + r(6) * 0.5;
  const scale = 0.6 + r(7) * 0.9;
  flake.style.width = `${size}px`;
  flake.style.height = `${size}px`;
  flake.style.left = `${left.toFixed(2)}%`;
  flake.style.setProperty("--snow-duration", `${duration.toFixed(1)}s`);
  flake.style.setProperty("--snow-delay", `${delay.toFixed(1)}s`);
  flake.style.setProperty("--snow-drift", `${drift}px`);
  flake.style.setProperty("--snow-opacity", opacity.toFixed(2));
  flake.style.setProperty("--snow-scale", scale.toFixed(2));
  return flake;
}
function createLayer() {
  if (layer || document.querySelector(`.${LAYER_CLASS}`)) return;
  layer = document.createElement("div");
  layer.className = LAYER_CLASS;
  layer.setAttribute("aria-hidden", "true");
  const total = flakeCount();
  for (let i = 0; i < total; i += 1) layer.appendChild(createFlake(i));
  document.body.appendChild(layer);
}
function removeLayer() {
  if (!layer) return;
  layer.remove();
  layer = null;
}
async function shouldSnow() {
  if (prefersReducedMotion()) return false;
  const override = getSnowOverride();
  if (override === "on") return true;
  if (override === "off") return false;
  if (!isWinter() || !isMobileViewport() || !isHomePage()) return false;
  const snowing = await getWeatherSnowing();
  return snowing === null ? true : snowing;
}
async function updateSnow() {
  const token = updateToken += 1;
  const show = await shouldSnow();
  if (token !== updateToken) return;
  if (show) createLayer();
  else removeLayer();
}
function scheduleUpdate() {
  if (typeof requestAnimationFrame === "function") requestAnimationFrame(() => updateSnow());
  else setTimeout(() => updateSnow(), 0);
}
function initSnow() {
  if (initialized) return;
  initialized = true;
  applyQueryOverride();
  window.addEventListener("hashchange", scheduleUpdate);
  if (window.matchMedia) {
    const mq = window.matchMedia(MOBILE_QUERY);
    if (mq.addEventListener) mq.addEventListener("change", scheduleUpdate);
    else if (mq.addListener) mq.addListener(scheduleUpdate);
  }
  scheduleUpdate();
}
if (typeof window !== "undefined") {
  window.xpamSnow = {
    on: () => {
      setSnowOverride("on");
      window.location.reload();
    },
    off: () => {
      setSnowOverride("off");
      window.location.reload();
    },
    auto: () => {
      setSnowOverride(null);
      window.location.reload();
    },
    state: () => ({
      override: getSnowOverride(),
      winter: isWinter(),
      mobile: isMobileViewport(),
      home: isHomePage(),
      layer: !!layer
    })
  };
}
const PAGES = ["home", "services", "calendar", "church", "gallery", "contacts"];
function getPageFromHash() {
  const raw = (location.hash || "#home").slice(1);
  const name = raw === "about" ? "church" : raw;
  if (name === "calendar" && true) return "home";
  return PAGES.includes(name) ? name : "home";
}
let galleryReady = false;
function renderPage() {
  const page = getPageFromHash();
  document.querySelectorAll(".page-view").forEach((el) => {
    el.classList.toggle("active", el.dataset.view === page);
  });
  document.querySelectorAll("[data-page]").forEach((el) => {
    el.classList.toggle("active", el.dataset.page === page);
  });
  if (page === "gallery" && !galleryReady) {
    galleryReady = true;
    initGallery("gallery-root");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.addEventListener("DOMContentLoaded", async () => {
  const now = /* @__PURE__ */ new Date();
  initSeason();
  initSnow();
  initHeader("header-root");
  initHero("hero-root");
  initMobileNav("mobile-nav-root");
  initQuote("azbyka-quote-root");
  initNearestTeaser("home-nearest-root");
  initQuestion("azbyka-question-root");
  initTerm("azbyka-term-root");
  initSaintsOfDay("azbyka-saints-root");
  initChurchIntro("church-intro");
  initChurchHub("church-root");
  initContacts("contacts-root");
  initWelcome("services-welcome-root", true);
  initCalendar("calendar-root", now.getFullYear(), now.getMonth());
  initFooter("footer-root");
  window.addEventListener("hashchange", renderPage);
  renderPage();
  initInstallPrompt();
  await checkUpdates();
});
async function checkUpdates() {
  const isWelcomeShown = localStorage.getItem("welcome_shown");
  if (!isWelcomeShown) {
    showInfoPopup({
      type: "announcement",
      title: "Мир Вам и благословение!",
      message: "Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",
      buttonText: "Храни Господь",
      thanksText: "Спаси Господи!"
    });
    localStorage.setItem("welcome_shown", "true");
    const updateData2 = await getUpdates();
    if (updateData2) localStorage.setItem("app_version", updateData2.version);
    return;
  }
  const updateData = await getUpdates();
  let updateShown = false;
  if (updateData) {
    const lastSeenVersion = localStorage.getItem("app_version");
    if (lastSeenVersion !== updateData.version) {
      if (updateData.showPopup) {
        showInfoPopup({
          type: updateData.type || "update",
          title: updateData.title,
          message: updateData.message,
          items: updateData.items,
          buttonText: updateData.buttonText,
          thanksText: updateData.thanksText
        });
        updateShown = true;
      }
      localStorage.setItem("app_version", updateData.version);
    }
  }
  if (!updateShown) {
    await showPendingAnnouncements();
  }
}
async function showPendingAnnouncements() {
  const data = await getAnnouncements();
  const list = Array.isArray(data) ? data : data && data.announcements || [];
  if (!list.length) return;
  let seen = [];
  try {
    seen = JSON.parse(localStorage.getItem("seen_announcements") || "[]");
  } catch (e) {
    seen = [];
  }
  if (!Array.isArray(seen)) seen = [];
  const now = Date.now();
  const next = list.find((a) => {
    if (!a || a.enabled === false) return false;
    if (a.id && seen.includes(a.id)) return false;
    if (a.until) {
      const until = Date.parse(a.until);
      if (!Number.isNaN(until) && now > until) return false;
    }
    return true;
  });
  if (!next) return;
  showInfoPopup({
    type: next.type || "announcement",
    title: next.title,
    message: next.message,
    items: next.items,
    buttonText: next.buttonText,
    thanksText: next.thanksText
  });
  if (next.id) {
    seen.push(next.id);
    localStorage.setItem("seen_announcements", JSON.stringify(seen));
  }
}
if ("serviceWorker" in navigator && true) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").then((reg) => console.log("[PWA] SW registered, scope:", reg.scope)).catch((err) => console.warn("[PWA] SW error", err));
  });
}
