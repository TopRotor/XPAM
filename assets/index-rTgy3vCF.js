(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const i of s.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&n(i)}).observe(document,{childList:!0,subtree:!0});function a(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=a(r);fetch(r.href,s)}})();function at(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function st(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function we(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,a=window.matchMedia("(min-width: 1024px)").matches;let n=e==="dark"||!e&&t?"dark":"light";return a&&(n="light"),document.body.classList.toggle("dark-theme",n==="dark"),n}const rt=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,ot=`<img class="brand-symbol" src="${rt}" alt="" aria-hidden="true">`,it=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],lt=it.filter(e=>e.page!=="calendar");function ct(e){const t=document.getElementById(e);if(!t)return;at(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${ot}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${lt.map(r=>`<a href="${r.href}" data-page="${r.page}" class="${r.page==="home"?"active":""}">${r.label}</a>`).join("")}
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
    `;const a=document.getElementById("themeToggle"),n=r=>{const s=r==="dark";a.setAttribute("aria-pressed",String(s)),a.setAttribute("aria-label",s?"Включить светлую тему":"Включить тёмную тему")};n(we()),a.addEventListener("click",()=>{n(st())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{n(we())})}const he="season_override",dt=[11,0,1];function ut(e){try{return localStorage.getItem(e)}catch{return null}}function ke(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Pe(e=new Date){return dt.includes(e.getMonth())?"winter":"summer"}function Re(){const e=ut(he);return e==="winter"||e==="summer"?e:null}function K(e){e==="winter"||e==="summer"?ke(he,e):ke(he,null)}function ht(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?K("winter"):["0","false","off","no"].includes(t)?K("summer"):K(null),e.delete("winter");const a=e.toString(),n=window.location.pathname+(a?`?${a}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",n)}catch{}}function te(){return(Re()||Pe())==="winter"}function ft(){ht();const e=te();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{K("winter"),window.location.reload()},off:()=>{K("summer"),window.location.reload()},auto:()=>{K(null),window.location.reload()},state:()=>({winter:te(),dateSeason:Pe(),override:Re()})});const ie=new Map;async function N(e){if(ie.has(e))return ie.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const a=await t.json();return ie.set(e,a),a}async function pt(){try{const e=await N("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function mt(){try{const e=await N("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function yt(){try{const e=await N("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function gt(){try{return await N("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function vt(e){return String(e).padStart(2,"0")}const $e=new Set;async function Fe(e,t){const a=new Date,n=Number.isInteger(e)?e:a.getFullYear(),r=Number.isInteger(t)?t:a.getMonth(),s=[`./data/schedule/${n}/${vt(r+1)}.json`,`./data/schedule/${n}/${r+1}.json`];for(const i of s)if(!$e.has(i))try{const o=await N(i);return o&&o.year===void 0&&(o.year=n),o&&o.monthIndex===void 0&&(o.monthIndex=r),o}catch{$e.add(i)}return null}async function We(){try{return await N("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function me(){try{return await N("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function Se(){try{return await N("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function bt(){try{const e=await N("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function wt(){try{const e=await N("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Ue(e=3){const t=await Fe();if(!t||!t.days)return[];const{year:a,monthIndex:n}=t,r=new Date;r.setHours(0,0,0,0);const s=Object.keys(t.days).map(Number).sort((p,h)=>p-h),i=(p,h)=>{const g=new Date(a,n,p);return(h.services||[]).map(S=>{const k=S.match(/(\d{1,2}:\d{2})/);return{date:g,day:p,monthIndex:n,time:k?k[1]:"",name:(k?S.replace(k[0],""):S).trim(),saint:h.saint||""}})},o=(p,h)=>{const g=[];let S=0;for(const k of p){const I=t.days[k];if(!(!I||!Array.isArray(I.services)||!I.services.length)&&(g.push(...i(k,I)),S+=1,S>=h))break}return g},l=s.filter(p=>{const h=t.days[p];return!h||!Array.isArray(h.services)||!h.services.length?!1:new Date(a,n,p)>=r});let c=o(l,e);return c.length||(c=o(s,e)),c}const kt="https://azbyka.ru/wp-json/az/v1",$t=12e3;async function ye(e){const t=new AbortController,a=setTimeout(()=>t.abort(),$t);try{const n=await fetch(`${kt}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json();return!r||!r.html?null:{html:String(r.html),link:typeof r.link=="string"?r.link:null,title:typeof r.title=="string"?r.title:""}}catch(n){return console.warn(`[dataService] Азбука (${e}) недоступна:`,n),null}finally{clearTimeout(a)}}function St(){return ye("bquote-of-day")}function Lt(){return ye("question-of-day")}function Et(){return ye("term-of-day")}const Mt="./images/common/hero.jpg",xt="./images/common/hero_winter.jpg";function Ye(e=te()){return e?xt:Mt}function Ve(e,t,a=""){const n="http://www.w3.org/2000/svg",r=document.createElementNS(n,"svg");a&&r.setAttribute("class",a),r.setAttribute("aria-hidden","true"),r.setAttribute("focusable","false");const s=document.createElementNS(n,"use");return s.setAttribute("href",`${e}#${t}`),r.appendChild(s),r}const Ge=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Tt=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Ge}</svg>`,At=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ct=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function It(e){const t=document.getElementById(e);if(!t)return;const a=Ye();let n=[];try{n=await Ue(1)}catch{n=[]}const r=n.length?n[0]:null,s=r?`${At[r.date.getDay()]}, ${r.day} ${Ct[r.monthIndex]}`:"",i=n.length===1?`<div class="note-time">${r.time||"—:—"}</div>
           <div class="note-type">${r.name}</div>`:`<ul class="note-services">
               ${n.map(l=>`
                   <li class="note-service">
                       <span class="note-service-time">${l.time||"—:—"}</span>
                       <span class="note-service-name">${l.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Tt}<span>Русская православная церковь</span></div>
                <h1>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · рабочий посёлок Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${r?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${s}</div>
                    ${i}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const o=t.querySelector(".hero");o&&qt(o,a)}function qt(e,t){const a=s=>{const i=new URL(s,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},n=Ye(!1);if(a(t),t===n)return;const r=new Image;r.onerror=()=>a(n),r.src=new URL(t,document.baseURI).href}const Ht=new URL("./assets/icons/chram.png",document.baseURI).href,ee={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${Ge}</svg>`,services:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--services" aria-hidden="true" focusable="false" fill="none">
            <path d="M8 4h8v4H8z" stroke="currentColor" stroke-linejoin="round"/>
            <path d="M8 4L4 7v13h4V8h8v12h4V7l-4-3" stroke="currentColor" stroke-linejoin="round"/>
            <path d="M8 11v4M6.5 13h3" stroke="currentColor" stroke-linecap="round"/>
            <path d="M16 11v4M14.5 13h3" stroke="currentColor" stroke-linecap="round"/>
            <path d="M4 16h4M16 16h4" stroke="currentColor"/>
            <path d="M4 18h4M16 18h4" stroke="currentColor"/>
        </svg>`,calendar:`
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
        </svg>`,about:`
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Ht}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},Dt=[{href:"#home",page:"home",label:"Главная",icon:ee.home},{href:"#services",page:"services",label:"Службы",icon:ee.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:ee.calendar},{href:"#church",page:"church",label:"О храме",icon:ee.about}],_t=Dt.filter(e=>e.page!=="calendar"),Bt=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],Ot=["gallery","contacts"];function Nt(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function jt(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Bt.map(o=>`<a href="${o.href}">${o.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${_t.map(o=>`
                <a href="${o.href}" data-page="${o.page}" class="${o.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${o.icon}</span>
                    <span class="mobile-nav-label">${o.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${ee.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const a=document.getElementById("mobileMore"),n=document.getElementById("mobileMoreBtn"),r=document.getElementById("mobileMoreBackdrop"),s=()=>{const o=a.classList.contains("open"),l=Ot.includes(Nt());n.classList.toggle("active",o||l),n.setAttribute("aria-expanded",String(o)),r&&r.classList.toggle("open",o)},i=()=>{a.classList.remove("open"),s()};n.addEventListener("click",()=>{a.classList.toggle("open"),s()}),r&&r.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(o=>{o.addEventListener("click",i)}),me().then(o=>{const l=o&&o.social&&o.social.vk;if(!l)return;const c=document.createElement("a");c.href=l,c.textContent="Группа ВКонтакте",c.target="_blank",c.rel="noopener noreferrer",c.addEventListener("click",i),a.appendChild(c)}).catch(()=>{}),window.addEventListener("hashchange",i),s()}function zt(e,t={}){const a=document.getElementById(e);if(!a)return;const n=typeof t=="boolean"?t:!!t.compact,r=new Date().getHours();let s="Добро пожаловать";r>=5&&r<12?s="Доброе утро":r>=12&&r<18?s="Добрый день":s="Добрый вечер";const i=new Date,o=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],l=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],c=`${i.getDate()} ${l[i.getMonth()]}, ${o[i.getDay()]}`;a.innerHTML=`
        <div class="welcome-block${n?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${c}</p>
            <h1 class="welcome-title">${s},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Le=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Pt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ee=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Me=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],xe="M6 15l6-6 6 6",Te="M6 9l6 6 6-6";async function Rt(e,t,a){const n=document.getElementById(e);if(!n)return;const r=new Date,s={year:Number.isInteger(t)?t:r.getFullYear(),month:Number.isInteger(a)?a:r.getMonth(),view:"days",expanded:!1,weekOnly:!1};let i=null,o=null,l=0;n.innerHTML=`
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
        </div>`;const c=n.querySelector("#calendar-content"),p=n.querySelector("#calMonth"),h=n.querySelectorAll(".view-btn");h.forEach(d=>d.addEventListener("click",()=>{s.view=d.dataset.view,h.forEach(f=>{const u=f===d;f.classList.toggle("active",u),f.setAttribute("aria-pressed",u?"true":"false")}),k()})),n.querySelector("#calPrev").addEventListener("click",()=>g(-1)),n.querySelector("#calNext").addEventListener("click",()=>g(1));function g(d){let f=s.month+d,u=s.year;f<0?(f=11,u-=1):f>11&&(f=0,u+=1),s.month=f,s.year=u,s.expanded=!1,S()}async function S(){if(c.innerHTML='<p class="cal-loading">Загрузка…</p>',p.textContent=`${Me[s.month]} ${s.year}`,i=await Fe(s.year,s.month),i&&i.month&&(p.textContent=i.month),i&&i.days){const d=new Date;if(d.getFullYear()===s.year&&d.getMonth()===s.month)o=d.getDate();else{const u=Object.keys(i.days).map(Number).sort((m,y)=>m-y);o=u.length?u[0]:1}}else o=null;k()}function k(){if(!i||!i.days){c.innerHTML=`<div class="cal-empty">Расписание на ${Me[s.month].toLowerCase()} ${s.year} пока не опубликовано.</div>`;return}s.view==="days"?Z():v()}function I(){return!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches)}function R(d=!0){const f=c.querySelector(".calendar-grid-with-weeks");if(!f)return;const u=f.querySelector(".calendar-weeks-viewport"),m=f.querySelector(".calendar-weeks"),y=m&&m.children[l];if(!u||!m||!y)return;if(!I()){u.style.height="",m.style.transform="";return}const b=s.weekOnly;if(!b&&!d){u.style.height="",m.style.transform="";return}const E=b?y.offsetHeight:m.offsetHeight;d||(u.style.transition="none"),d&&b&&!u.style.height&&(u.style.height=`${m.offsetHeight}px`,u.getBoundingClientRect()),u.style.height=`${E}px`,m.style.transform=`translateY(${b?-y.offsetTop:0}px)`,d||requestAnimationFrame(()=>{u.style.transition=""})}function L(d){if(d===s.weekOnly)return;s.weekOnly=d;const f=c.querySelector(".calendar-grid-with-weeks");f&&f.classList.toggle("is-week",d);const u=c.querySelector("#calWeekToggle");if(u){u.setAttribute("aria-expanded",d?"false":"true"),u.setAttribute("aria-label",d?"Показать весь месяц":"Свернуть календарь до недели");const m=u.querySelector(".cal-week-toggle-icon path");m&&m.setAttribute("d",d?Te:xe)}R(!0)}function j(d){const m=(7-new Date(s.year,s.month,d).getDay())%7;return d+m}function D(d){const f=re(j(d));return f?f.replace("-я",""):""}function re(d){if(!i.weeks)return"";const f=i.weeks[d];if(!f)return"";const u=f.match(/(\d+)-я/);return u?`${u[1]}-я`:""}function X(d){if(!i.weeks)return"";const f=i.weeks[j(d)];return f?f.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function G(){var m;const d=new Date;if(d.getFullYear()!==s.year||d.getMonth()!==s.month)return null;const f=Object.keys(i.days).map(Number).filter(y=>Array.isArray(i.days[y].services)&&i.days[y].services.length).sort((y,b)=>y-b);if(!f.length)return null;const u=d.getDate();return f.includes(u)?u:(m=f.find(y=>y>u))!=null?m:f[f.length-1]}function J(d,f){const m=new Date(s.year,s.month,d).getDay();let y="day-cell";(m===0||m===6)&&(y+=" weekend"),m===0&&(y+=" sunday");const b=i.days[d];b&&b.type==="feast"&&(y+=" feast-day"),d===f&&(y+=" today"),o===d&&(y+=" selected");let E=`<div class="${y}" data-day="${d}">`;return E+=`<div class="day-number">${d}</div>`,b&&b.services&&(E+='<div class="day-services">',b.services.forEach(C=>{let M="dot-default",T="М";C.includes("Литургия")?(M="dot-liturgy",T="Л"):C.includes("Всенощное")?(M="dot-vigil",T="В"):C.includes("Заупокойная")&&(M="dot-default",T="З");const _=C.match(/\d{1,2}:\d{2}/),z=_?_[0]:"";E+=`<div class="service-item"><span class="dot ${M}"></span><span class="service-time">${z}<span class="service-abbr"> ${T}</span></span></div>`}),E+="</div>"),E+="</div>",E}function v(){const d=s.year,f=s.month,u=new Date(d,f+1,0).getDate(),m=new Date(d,f,1).getDay(),y=m===0?6:m-1,b=new Date,E=b.getFullYear()===d&&b.getMonth()===f?b.getDate():null,C=Le.map((x,P)=>`<div class="weekday${P>=5?" weekend":""}">${x}</div>`).join(""),M=y+u,T=Math.ceil(M/7),_=new Date(d,f,0).getDate();let z="";for(let x=0;x<T;x++){let P="";for(let Y=0;Y<7;Y++){const q=x*7+Y-y+1;if(q>=1&&q<=u)P+=J(q,E);else{const W=q<1?-1:1,U=q<1?_+q:q-u,V=new Date(d,f+W,U),ne=`Перейти к ${U} ${Ee[V.getMonth()]} ${V.getFullYear()}`;P+=`<div class="day-cell day-cell--other" data-month-shift="${W}" role="button" tabindex="0" aria-label="${ne}"><div class="day-number">${U}</div></div>`}}z+=`<div class="calendar-week">${P}</div>`}l=o?Math.floor((y+o-1)/7):0,c.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${s.weekOnly?" is-week":""}">
                        <div class="calendar-weekdays">${C}</div>
                        <div class="calendar-weeks-viewport">
                            <div class="calendar-weeks">${z}</div>
                        </div>
                    </div>
                    <button class="cal-week-toggle" type="button" id="calWeekToggle"
                            aria-expanded="${s.weekOnly?"false":"true"}"
                            aria-label="${s.weekOnly?"Показать весь месяц":"Свернуть календарь до недели"}">
                        <svg class="cal-week-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true" focusable="false">
                            <path d="${s.weekOnly?Te:xe}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,$(c.querySelector("#selected-day-card-container"));const H=c.querySelector(".calendar-weeks");H&&H.children[l]&&H.children[l].classList.add("is-active"),c.querySelectorAll(".day-cell[data-day]").forEach(x=>{x.addEventListener("click",()=>{w(parseInt(x.dataset.day,10))})});const B=c.querySelector(".calendar-weeks-viewport");B&&B.addEventListener("transitionend",x=>{x.propertyName==="height"&&!s.weekOnly&&(B.style.height="")}),R(!1);const F=c.querySelector("#calWeekToggle");F&&F.addEventListener("click",()=>L(!s.weekOnly)),c.querySelectorAll(".day-cell--other[data-month-shift]").forEach(x=>{const P=Number(x.dataset.monthShift),Y=()=>g(P);x.addEventListener("click",Y),x.addEventListener("keydown",q=>{(q.key==="Enter"||q.key===" ")&&(q.preventDefault(),Y())})})}function w(d){if(!i||!i.days)return;o=d,c.querySelectorAll(".day-cell[data-day]").forEach(y=>{y.classList.toggle("selected",Number(y.dataset.day)===d)});const f=c.querySelector(".calendar-weeks"),u=c.querySelector(`.day-cell[data-day="${d}"]`),m=u?u.closest(".calendar-week"):null;if(f&&m){const y=Array.prototype.indexOf.call(f.children,m);y>=0&&y!==l&&(l=y,[...f.children].forEach((b,E)=>b.classList.toggle("is-active",E===y)),R(!1))}$(c.querySelector("#selected-day-card-container"))}function $(d,{animate:f=!0}={}){const u=o!=null?i.days[o]:null;let m=d.querySelector(".selected-day-card");const y=!m;m||(m=document.createElement("div"),m.className="selected-day-card");let b="";if(!u)b=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const E=new Date(s.year,s.month,o);let C="";Array.isArray(u.services)&&u.services.forEach(H=>{const B=H.match(/\d{1,2}:\d{2}/),F=B?B[0]:"",x=(B?H.replace(B[0],""):H).trim();C+=`
                        <div class="card-service-item">
                            <span class="dot ${A(H)}"></span>
                            <span class="card-service-name">${x}</span>
                            ${F?`<span class="card-service-time">${F}</span>`:""}
                        </div>`});const M=D(o)?`Неделя ${D(o)}-я`:"",T=M?`<div class="card-week">${M}</div>`:"",_=u.saint?`<div class="card-saint">${u.saint}</div>`:"";let z="";u.notes&&u.notes.length>0&&(z=`<div class="card-notes">${u.notes.map(H=>`<p>${H}</p>`).join("")}</div>`),b=`
                <div class="card-header">
                    <div class="card-date">${o} ${Ee[s.month]}</div>
                    <div class="card-weekday">${Pt[E.getDay()]}</div>
                </div>
                <div class="card-body">
                    <div class="card-services">${C}</div>
                    ${T}
                    ${_}
                    ${z}
                </div>`}m.innerHTML=b,y&&(d.innerHTML="",d.appendChild(m)),f?m.classList.contains("visible")||requestAnimationFrame(()=>m.classList.add("visible")):m.classList.add("visible")}function A(d){return d.includes("Литургия")?"dot-liturgy":d.includes("Всенощное")?"dot-vigil":"dot-default"}const oe=7;function Z(){const d=new Date(s.year,s.month+1,0).getDate(),f=G(),u=Object.keys(i.days).map(Number).filter(M=>M>=1&&M<=d).sort((M,T)=>M-T),m=u.length>oe,y=new Date,b=new Date(y.getFullYear(),y.getMonth(),y.getDate());let E=`<div class="schedule-list${s.expanded?" is-expanded":""}">`;u.forEach(M=>{const T=i.days[M];if(!T)return;const _=new Date(s.year,s.month,M),z=Le[(_.getDay()+6)%7],H=T.type==="feast",B=_.getDay()===0,F=M===f,x=X(M),P=_<b,q=(Array.isArray(T.services)?T.services:[]).map(U=>{const V=U.match(/\d{1,2}:\d{2}/),ne=V?V[0]:"",nt=(V?U.replace(V[0],""):U).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${A(U)}"></span>
                        <span class="schedule-service-name">${nt}</span>
                        ${ne?`<span class="schedule-service-time">${ne}</span>`:""}
                    </div>`}).join(""),W=["schedule-row"];H&&W.push("feast-day"),B&&W.push("sunday"),F?W.push("current-day"):P&&W.push("is-past"),E+=`
                <div class="${W.join(" ")}" data-day="${M}"${F?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(M).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${z})</span>
                    </div>
                    <div class="schedule-saints">
                        ${x?`<div class="schedule-week">${x}</div>`:""}
                        ${T.saint||""}
                    </div>
                    <div class="schedule-services">${q}</div>
                </div>`}),E+="</div>",m&&(E+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${s.expanded}">
                        ${s.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),c.innerHTML=E;const C=c.querySelector("#scheduleExpand");C&&C.addEventListener("click",()=>{s.expanded=!s.expanded,Z()}),requestAnimationFrame(be)}function be(){if(s.view!=="days"||s.expanded)return;const d=c.querySelector(".schedule-list"),f=c.querySelector(".schedule-row.current-day");if(!d||!f)return;const u=d.getBoundingClientRect(),m=window.innerHeight||document.documentElement.clientHeight;if(!u.height||u.top>=m||u.bottom<=0)return;const y=f.getBoundingClientRect(),b=y.top-u.top+d.scrollTop-(d.clientHeight-y.height)/2,E=Math.max(0,d.scrollHeight-d.clientHeight),C=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);d.scrollTo({top:Math.max(0,Math.min(b,E)),behavior:C?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(f=>{f.some(u=>u.isIntersecting)&&requestAnimationFrame(be)},{threshold:.15}).observe(n),S()}async function Ft(e){const t=document.getElementById(e);if(!t)return;let a="v0.0.0";try{const l=await fetch("./sw.js");if(l.ok){const p=(await l.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);p&&p[1]&&(a=p[1])}}catch(l){console.warn("Не удалось получить версию из sw.js",l)}const n="toprotor@protonmail.com",r=encodeURIComponent("Предложение по улучшению сайта храма"),s=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),i=`mailto:${n}?subject=${r}&body=${s}`;t.innerHTML=`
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
                            <a href="${i}">Обратная связь</a>
                        </div>
                    </div>
                </div>

                <div class="footer-bottom">
                    <span>&copy; ${new Date().getFullYear()} Храм Георгия Победоносца, рп Монино</span>
                    <span class="footer-meta-links">
                        <span>Версия: ${a}</span>
                        <a href="${i}">Обратная связь</a>
                    </span>
                </div>

                <!-- Мобильный компактный блок: версия, обратная связь, ВКонтакте -->
                <div class="footer-mobile">
                    <span class="footer-mobile-version">Версия ${a}</span>
                    <div class="footer-mobile-links">
                        <a class="footer-mobile-feedback" href="${i}">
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
    `;const o=t.querySelector(".footer-mobile-vk-icon");o&&o.appendChild(Ve("./assets/icons/contacts-icons.svg","icon-vk"))}const Wt={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Ae=50;async function Ut(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await mt(),a=e.dataset.tab;if(!(a&&a!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((n,r)=>{const s=Wt[n.id]||"";return`
                        <button type="button"
                                class="history-stage-chip${r===0?" active":""}"
                                data-stage="${r}"
                                aria-pressed="${r===0?"true":"false"}">
                            <strong class="history-stage-chip-year">${n.year||`Период ${r+1}`}</strong>
                            ${s?`<span class="history-stage-chip-hint">${s}</span>`:""}
                        </button>
                    `}).join("")}
            </div>
            ${t.map((n,r)=>`
                <div class="history-stage-panel"
                     data-stage-panel="${r}"${r===0?"":" hidden"}>
                    <div class="history-cards">
                        ${Vt(n)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Yt(e),e.querySelectorAll(".history-period-media img").forEach(n=>{n.addEventListener("error",()=>{const r=n.closest(".history-period"),s=n.closest(".history-period-media");s&&s.remove(),r&&r.classList.add("history-period--no-media")})})}}function Yt(e){const t=[...e.querySelectorAll(".history-stage-chip")],a=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!a.length)return;const n=e.querySelector('[data-stage-nav="prev"]'),r=e.querySelector('[data-stage-nav="next"]');let s=Math.max(0,t.findIndex(o=>o.classList.contains("active")));const i=o=>{if(o<0||o>=a.length)return;s=o,t.forEach((c,p)=>{const h=p===o;c.classList.toggle("active",h),c.setAttribute("aria-pressed",h?"true":"false")}),a.forEach((c,p)=>{c.hidden=p!==o}),n&&(n.disabled=o===0),r&&(r.disabled=o===a.length-1);const l=t[o];l&&l.scrollIntoView&&l.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((o,l)=>{o.addEventListener("click",()=>i(l))}),n&&n.addEventListener("click",()=>i(s-1)),r&&r.addEventListener("click",()=>i(s+1)),n&&(n.disabled=s===0),r&&(r.disabled=s===a.length-1),a.forEach(o=>{let l=null,c=null;o.addEventListener("touchstart",p=>{if(p.touches.length!==1){l=null,c=null;return}l=p.touches[0].clientX,c=p.touches[0].clientY},{passive:!0}),o.addEventListener("touchend",p=>{if(l===null)return;const h=p.changedTouches&&p.changedTouches[0],g=h?h.clientX-l:0,S=h?h.clientY-c:0;l=null,c=null,!(Math.abs(S)>Math.abs(g))&&(g<=-Ae?i(s+1):g>=Ae&&i(s-1))},{passive:!0}),o.addEventListener("touchcancel",()=>{l=null,c=null},{passive:!0})})}function Vt(e){const t=!!(e.image&&!e.placeholder),a=t?`<div class="history-period-media">
               <img src="${e.image}" alt="${e.alt||e.title||""}" loading="lazy">
           </div>`:"";return`
        <article class="history-period${t?"":" history-period--no-media"}">
            ${a}
            <div class="history-period-body">
                ${e.year?`<div class="history-period-year">${e.year}</div>`:""}
                <h3 class="history-period-title">${e.title||""}</h3>
                ${e.text?`<p class="history-period-text">${e.text}</p>`:""}
                ${e.note?`<p class="history-period-note">${e.note}</p>`:""}
            </div>
        </article>
    `}async function Gt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await wt(),a=e.dataset.tab;if(a&&a!=="rector")return;const n=Array.isArray(t)?t.find(s=>/настоятел/i.test(s.role||""))||t[0]:null;if(!n){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${Kt(n)}
            <div class="rector-body">
                ${n.role?`<div class="rector-role">${n.role}</div>`:""}
                <h3 class="rector-name">${n.name||""}</h3>
                ${n.description?`<p class="rector-desc">${n.description}</p>`:""}
                ${Qt(n)}
            </div>
        </article>
    `;const r=e.querySelector(".rector-photo img");r&&r.addEventListener("error",()=>{const s=document.createElement("div");s.className="rector-photo rector-photo--placeholder",s.textContent="✥";const i=r.closest(".rector-photo");i&&i.replaceWith(s)})}function Kt(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function Qt(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const a=Array.isArray(e.awards)&&e.awards.length?`
            <div class="rector-fact rector-fact--awards">
                <dt class="rector-fact-label">Награды</dt>
                <dd class="rector-fact-value">
                    <ul class="rector-awards">
                        ${e.awards.map(n=>`
                            <li class="rector-award">
                                <span class="rector-award-year">${n.year}</span>
                                <span class="rector-award-text">${n.text}</span>
                            </li>
                        `).join("")}
                    </ul>
                </dd>
            </div>`:"";return!t.length&&!a?"":`
        <dl class="rector-facts">
            ${t.map(([n,r])=>`
                <div class="rector-fact">
                    <dt class="rector-fact-label">${n}</dt>
                    <dd class="rector-fact-value">${r}</dd>
                </div>
            `).join("")}
            ${a}
        </dl>
    `}async function Xt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await yt(),a=e.dataset.tab;if(a&&a!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const n=[...t].sort((r,s)=>(r.level||0)-(s.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${n.map(Zt).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(r=>{r.addEventListener("error",()=>{const s=r.closest(".hierarchy-step-photo");s&&s.remove()})})}function Jt(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function Zt(e){const t=Jt(e.image),a=t?`<div class="hierarchy-step-photo">
               <img src="${t}" alt="${e.organization||""}" loading="lazy">
           </div>`:"",n=e.site?`<a class="hierarchy-step-site" href="${e.site}" target="_blank" rel="noopener">${e.site}</a>`:"";return`
        <li class="hierarchy-step">
            ${a}
            <div class="hierarchy-step-body">
                <h3 class="hierarchy-step-org">${e.organization||""}</h3>
                ${e.head?`<p class="hierarchy-step-head"><span class="hierarchy-step-label">Глава:</span> ${e.head}</p>`:""}
                ${e.cathedral?`<p class="hierarchy-step-meta">${e.cathedral}</p>`:""}
                ${n}
            </div>
        </li>
    `}async function en(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await gt(),a=e.dataset.tab;if(a&&a!=="patron")return;const n=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],r=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!n.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const s=tn(t.image);e.innerHTML=`
        <article class="patron">
            ${s?`
            <div class="patron-media">
                <img src="${s}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${n.length?`<div class="patron-life">${n.map(i=>`<p>${i}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${r.length?`
                <div class="patron-links">
                    ${r.map(i=>`<a class="patron-link" href="${i.url}" target="_blank" rel="noopener">${i.label||i.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const o=()=>{const l=i.closest(".patron-media");l&&l.remove()};if(i.complete&&i.naturalWidth===0){o();return}i.addEventListener("error",o)})}function tn(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const nn=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],an={history:Ut,rector:Gt,hierarchy:Xt,patron:en};function sn(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${nn.map(l=>`
                <button type="button" class="church-hub-card${l.modifier?" "+l.modifier:""}" data-section="${l.section}">
                    <span class="church-hub-media">
                        <img src="${l.image}" alt="${l.alt}" loading="lazy">
                    </span>
                    <span class="church-hub-body">
                        <span class="church-hub-title">${l.title}</span>
                        <span class="church-hub-desc">${l.desc}</span>
                    </span>
                </button>
            `).join("")}
        </div>
        <div class="church-screen" hidden>
            <button type="button" class="church-back-btn">← Назад к разделам</button>
            <div class="church-screen-content"></div>
        </div>
    `;const a=t.querySelector(".church-hub"),n=t.querySelector(".church-screen"),r=t.querySelector(".church-screen-content"),s=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(l=>{const c=()=>{const p=l.closest(".church-hub-media");p&&p.remove()};if(l.complete&&l.naturalWidth===0){c();return}l.addEventListener("error",c)});const i=()=>{n.hidden=!0,a.hidden=!1,delete r.dataset.tab,r.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},o=l=>{const c=an[l];c&&(a.hidden=!0,n.hidden=!1,r.dataset.tab=l,r.innerHTML="",c(r),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(l=>{l.addEventListener("click",()=>o(l.dataset.section))}),s.addEventListener("click",i)}async function rn(e){const t=document.getElementById(e);if(!t)return;const[a,n]=await Promise.all([me(),We()]);a&&a.requisites&&a.requisites.organization&&String(a.requisites.organization);const r=n&&n.schedule_info,s=r&&r.title?String(r.title):"",i=r&&Array.isArray(r.items)?r.items.filter(l=>l&&(l.name||l.time)):[];s&&i.length&&`${s}${i.map(l=>{const c=l.name?`<strong>${l.name}</strong>`:"",p=l.time?String(l.time):"";return`<li class="church-schedule-item">${c}${c&&p?" — ":""}${p}</li>`}).join("")}`;const o=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
        <section class="church-hero" aria-labelledby="church-hero-title" style="--church-hero-image: url('${o}')">
            <div class="church-hero-content">
                <div class="eyebrow church-hero-kicker">Церковь Георгия Победоносца · Монино</div>
                <h1 class="church-hero-title" id="church-hero-title">О храме</h1>
                <p class="church-hero-subtitle">
                    История храма, его архитектура и сегодняшняя жизнь прихода
                    на территории бывшего военного гарнизона в Монино.
                </p>
            </div>
        </section>
      
    `}async function on(e){const t=document.getElementById(e);if(!t)return;const[a,n]=await Promise.all([me(),We()]);if(!a){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const r=a.working_hours.map(L=>`<li>${L}</li>`).join(""),s=n&&n.schedule_info,i=s&&s.title?String(s.title):"",o=s&&Array.isArray(s.items)?s.items.filter(L=>L&&(L.name||L.time)):[],l=i&&o.length?`<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${i}</h3>
                                <ul class="contacts-schedule-list">
                                    ${o.map(L=>{const j=L.name?`<strong>${L.name}</strong>`:"",D=L.time?String(L.time):"";return`<li class="contacts-schedule-item">${j}${j&&D?" — ":""}${D}</li>`}).join("")}
                                </ul>
                            </div>`:"",c="55.828678, 38.201837",[p,h]=c.split(",").map(L=>L.trim()),g=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${c}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${c}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${h},${p}`}];t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${a.title}</h2>
                
                <div class="contacts-grid">
                    <!-- Левая часть: Информация -->
                    <div class="contacts-info">
                        <div class="contacts-highlight">
                            <a href="tel:${a.phone.replace(/[^0-9+]/g,"")}" class="highlight-phone">
                                ${a.phone}
                            </a>
                            <p class="highlight-address">${a.address}</p>
                        </div>

                        ${a.email?`
                        <div class="info-row">
                            <span class="info-label">E-mail</span>
                            <p><a href="mailto:${a.email}">${a.email}</a></p>
                        </div>`:""}

                        <!-- Соцсеть (VK) под email -->
                        ${a.social&&a.social.vk?`
                        <div class="info-row info-social-row">
                            <span class="info-label">Официальная группа</span>
                            <a href="${a.social.vk}" target="_blank" rel="noopener" class="social-link" aria-label="ВКонтакте">
                                <span class="social-link-text">ВКонтакте</span>
                                <span class="social-link-icon" id="social-vk"></span>
                            </a>
                        </div>`:""}

                        <div class="info-row">
                            <span class="info-label">Режим работы</span>
                            <ul class="info-hours">${r}</ul>
                            ${l}
                        </div>
                    </div>

                    <!-- Правая часть: Проезд -->
                    <div class="contacts-side">
                        <div class="directions-wrapper">
                            <div class="directions-content" id="directionsContent">
                                <p>${a.directions}</p>
                                <div class="map-links">
                                    ${g.map(L=>`<a href="${L.url}" target="_blank" rel="noopener" class="btn-route">${L.label}</a>`).join("")}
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
                    <p class="req-org">${a.requisites.organization}</p>
                    <div class="req-grid">
                        <div><strong>ИНН:</strong> ${a.requisites.inn}</div>
                        <div><strong>КПП:</strong> ${a.requisites.kpp}</div>
                        <div><strong>БИК:</strong> ${a.requisites.bik}</div>
                        <div><strong>К/с:</strong> ${a.requisites.ks}</div>
                        <div class="req-full"><strong>Р/с:</strong> ${a.requisites.rs}</div>
                        <div class="req-full"><strong>Банк:</strong> ${a.requisites.bank_name}</div>
                    </div>
                </div>
            </div>
        </section>
    `;const S="./assets/icons/contacts-icons.svg",k=document.getElementById("social-vk");k&&k.appendChild(Ve(S,"icon-vk","icon-social-small"));const I=document.getElementById("directionsToggle"),R=document.getElementById("directionsContent");I&&R&&I.addEventListener("click",()=>{const L=R.classList.toggle("expanded");I.textContent=L?"Скрыть":"Как добраться"})}function fe(e){const t=document.getElementById("infoModal");t&&t.remove();const a=document.createElement("div");a.id="infoModal",a.className="modal-overlay",e.type&&a.classList.add(`info-modal--${e.type}`);const n=e.items?`<ul class="info-list">${e.items.map(o=>`<li>${o}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;a.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${n}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(a),setTimeout(()=>a.classList.add("active"),10);const r=a.querySelector(".modal-close"),s=a.querySelector(".info-btn"),i=()=>{a.classList.remove("active"),setTimeout(()=>a.remove(),300)};r.addEventListener("click",i),s.addEventListener("click",i),a.addEventListener("click",o=>{o.target===a&&i()})}const le={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"};async function ln(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-label">Цитата дня</div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;const a=s=>{const i=document.getElementById("az_quote_wrap");if(!i)return;let o=s.link||"https://azbyka.ru/biblia";if(!s.link&&s.html){const l=String(s.html).match(/href="([^"]+)"/);l&&l[1]&&(o=l[1])}i.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
            
            <!-- Явная кнопка на Азбуку -->
            <div class="quote-actions">
                <a href="${o}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `},n=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${le.text}</blockquote>
                <cite class="quote-fallback-source">${le.source}</cite>
            </div>
            <div class="quote-actions">
                <a href="${le.link}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `)};let r=null;try{r=await St()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}r&&r.html?a(r):n()}function cn(e,t=null){if(!e)return t;const a=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return a&&a[1]?a[1]:t}function Ke(e,t,a={}){if(!e||!t||!t.html)return!1;const{label:n,modifier:r="",showButton:s=!0,buttonText:i="Читать на Азбуке.ру →"}=a,o=t.link||cn(t.html,null),l=s&&!!o;return e.innerHTML=`
        <div class="azbyka-widget ${r}">
            <div class="azbyka-label">${n}</div>
            <div class="azbyka-text">${t.html}</div>
            ${l?`
                <div class="azbyka-actions">
                    <a href="${o}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${i}
                    </a>
                </div>`:""}
        </div>
    `,!0}function Qe(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Xe(e,t={}){if(!e)return;const{label:a,modifier:n="",heading:r="",text:s="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:o="https://azbyka.ru/",linkText:l="Перейти на Азбуку.ру →"}=t,c=!!(r||s),p=c?`
            <div class="azbyka-text azbyka-fallback">
                ${r?`<h3 class="azbyka-fallback-title">${r}</h3>`:""}
                ${s?`<p class="azbyka-fallback-text">${s}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,h=["azbyka-widget",c?"":"azbyka-widget--empty",n].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${h}">
            <div class="azbyka-label">${a}</div>
            ${p}
            ${o?`
                <div class="azbyka-actions">
                    <a href="${o}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${l}
                    </a>
                </div>`:""}
        </div>
    `}const ce="Вопрос дня",Ce={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function dn(e){const t=document.getElementById(e);if(!t)return;Qe(t,ce);let a=null;try{a=await Lt()}catch(n){console.warn("[Question] Вопрос дня Азбуки недоступен:",n)}if(!a){Xe(t,{label:ce,modifier:"azbyka-question",heading:Ce.heading,text:Ce.text});return}Ke(t,a,{label:ce,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const de="Термин дня",Ie={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function un(e){const t=document.getElementById(e);if(!t)return;Qe(t,de);let a=null;try{a=await Et()}catch(n){console.warn("[Term] Термин дня Азбуки недоступен:",n)}if(!a){Xe(t,{label:de,modifier:"azbyka-term",heading:Ie.heading,text:Ie.text});return}Ke(t,a,{label:de,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const hn="https://azbyka.ru/days/widgets/presentations.json",ge="Святые дня",fn=12e3;async function pn(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${ge}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const a=await mn(fn),n=a&&typeof a.presentations=="string"?a.presentations.trim():"";if(!n)throw new Error("Пустой ответ");yn(t,a.imgs,n)}catch(a){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",a),gn(t)}}}async function mn(e){const t=new AbortController,a=setTimeout(()=>t.abort(),e);try{const n=new URLSearchParams({image:"1",prevNextLinks:"0"}),r=await fetch(`${hn}?${n.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.json()}finally{clearTimeout(a)}}function yn(e,t,a){const n=Array.isArray(t)?t.filter(Boolean):[],r=n.length?n[Math.floor(Math.random()*n.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${ge}</div>
        <div class="azbyka-saints-body">
            ${r?`<div class="days-image">${r}</div>`:""}
            ${a}
        </div>
    `,e.querySelectorAll("a[href]").forEach(s=>{s.target||(s.target="_blank",s.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(s=>{if(s.style.width="",s.style.height="",s.style.maxWidth="",s.removeAttribute("width"),s.removeAttribute("height"),!s.alt){const i=s.closest("a");s.alt=i&&i.title||"Икона святого дня"}s.loading="lazy",s.decoding="async"})}function gn(e){e.innerHTML=`
        <div class="azbyka-label">${ge}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}const vn=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],bn=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function wn(e){const t=e%10,a=e%100;return t===1&&a!==11?"день":t>=2&&t<=4&&(a<12||a>14)?"дня":"дней"}function kn(e){const t=new Date;t.setHours(0,0,0,0);const a=new Date(e);a.setHours(0,0,0,0);const n=Math.round((a-t)/864e5);return n<=0?"сегодня":n===1?"завтра":n===2?"послезавтра":`через ${n} ${wn(n)}`}async function $n(e){const t=document.getElementById(e);if(!t)return;const a=await Ue(1);if(!a.length){t.innerHTML="";return}const n=a[0],r=`${bn[n.date.getDay()]}, ${n.day} ${vn[n.monthIndex]||""}`,s=kn(n.date),i=a.map(o=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${o.time||"—:—"}</span>
            <span class="mob-svc-name">${o.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="kicker">Ближайшая служба</div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${r}</span>
                <span class="mob-nearest-until">${s}</span>
            </div>
            <ul class="mob-nearest-list">${i}</ul>
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `}const Sn={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Ln="Все";async function En(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const n=(await pt()||[]).filter(h=>h&&h.src&&!h.placeholder);if(!n.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const r=[],s={};n.forEach(h=>{const g=h.category;!g||r.includes(g)||(r.push(g),s[g]=h.categoryLabel||Sn[g]||g.replace(/_/g," "))});let i="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${r.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${qe("all",Ln,n.length,!0)}
                    ${r.map(h=>qe(h,s[h],n.filter(g=>g.category===h).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${n.map(Mn).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const o=t.querySelector(".gallery-grid"),l=t.querySelector(".gallery-filters"),c=t.querySelector("[data-gallery-empty]"),p=()=>i==="all"?n:n.filter(h=>h.category===i);xn({filters:l,grid:o,empty:c,getVisiblePhotos:p,setActiveCategory:h=>{i=h}}),Tn(t),An({grid:o,photos:n,getVisiblePhotos:p})}function qe(e,t,a,n=!1){return`
        <button type="button" class="gallery-filter${n?" active":""}"
                data-category="${e}" aria-pressed="${n?"true":"false"}">
            ${t} <span class="gallery-filter-count">${a}</span>
        </button>`}function Mn(e,t){const a=e.alt||"";return`
        <button type="button" class="gallery-item" data-category="${e.category||""}" data-index="${t}"
                aria-label="${a||"Открыть фотографию"}">
            <img src="${e.src}" alt="${a}" loading="lazy">
        </button>`}function xn({filters:e,grid:t,empty:a,getVisiblePhotos:n,setActiveCategory:r}){e&&e.addEventListener("click",s=>{const i=s.target.closest(".gallery-filter");if(!i)return;const o=i.dataset.category||"all";r(o),e.querySelectorAll(".gallery-filter").forEach(l=>{const c=l===i;l.classList.toggle("active",c),l.setAttribute("aria-pressed",c?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(l=>{const c=o==="all"||l.dataset.category===o;l.hidden=!c}),a&&(a.hidden=n().length>0)})}function Tn(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const a=()=>{const n=t.closest(".gallery-item"),r=document.createElement("span");r.className="gallery-item-placeholder",r.textContent="✥",t.replaceWith(r),n&&(n.dataset.broken="1",n.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){a();return}t.addEventListener("error",a)})}function An({grid:e,photos:t,getVisiblePhotos:a}){const n=document.createElement("div");n.className="gallery-lightbox",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Просмотр фотографий"),n.innerHTML=`
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(n);const r=n.querySelector(".gallery-lightbox-stage"),s=n.querySelector(".gallery-lightbox-img"),i=n.querySelector(".gallery-lightbox-caption"),o=n.querySelector(".gallery-lightbox-thumbs"),l=n.querySelector(".gallery-lightbox-close"),c=n.querySelector('[data-dir="prev"]'),p=n.querySelector('[data-dir="next"]');let h=[],g=0,S=!1,k=null,I=0;const R=()=>{o.innerHTML=h.map((v,w)=>{const A=v.alt||""||`Фото ${w+1} из ${h.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${w}"
                        aria-label="${A}">
                    <img src="${v.src}" alt="" loading="lazy">
                </button>`}).join("")},L=(v="smooth")=>{const w=o.querySelectorAll(".gallery-lightbox-thumb");w.forEach((A,oe)=>{const Z=oe===g;A.classList.toggle("active",Z),Z?A.setAttribute("aria-current","true"):A.removeAttribute("aria-current")});const $=w[g];$&&typeof $.scrollIntoView=="function"&&$.scrollIntoView({behavior:v,inline:"center",block:"nearest"})},j=({scroll:v="smooth"}={})=>{const w=h[g];if(!w)return;s.src=w.src;const $=w.alt||"";s.alt=$,i.textContent=$,i.hidden=!$;const A=h.length>1;c.hidden=!A,p.hidden=!A,o.hidden=!A,L(v)},D=v=>{h.length<=1||(g=(g+v+h.length)%h.length,j({scroll:"smooth"}))},re=(v,w)=>{h=a(),h.length&&(g=h.indexOf(t[v]),g<0&&(g=0),k=w||null,n.hidden=!1,S=!0,document.body.classList.add("gallery-lightbox-open"),R(),j({scroll:"auto"}),l.focus({preventScroll:!0}))},X=()=>{S&&(n.hidden=!0,S=!1,s.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"),k&&document.contains(k)&&k.focus({preventScroll:!0}),k=null)};e.addEventListener("click",v=>{const w=v.target.closest(".gallery-item");if(!w||w.dataset.broken==="1")return;const $=Number(w.dataset.index);Number.isInteger($)&&re($,w)}),o.addEventListener("click",v=>{const w=v.target.closest(".gallery-lightbox-thumb");if(!w)return;const $=Number(w.dataset.thumbIndex);!Number.isInteger($)||$===g||(g=$,j({scroll:"smooth"}))}),l.addEventListener("click",X),c.addEventListener("click",()=>D(-1)),p.addEventListener("click",()=>D(1)),n.addEventListener("click",v=>{Date.now()-I<350||(v.target===n||v.target===r)&&X()});let G=null,J=null;r.addEventListener("touchstart",v=>{v.touches.length===1&&(G=v.touches[0].clientX,J=v.touches[0].clientY)},{passive:!0}),r.addEventListener("touchend",v=>{if(G===null)return;const w=v.changedTouches[0],$=w.clientX-G,A=w.clientY-J;G=null,J=null,!(Math.abs($)<40||Math.abs($)<=Math.abs(A))&&(I=Date.now(),D($<0?1:-1))},{passive:!0}),document.addEventListener("keydown",v=>{S&&(v.key==="Escape"?X():v.key==="ArrowLeft"?D(-1):v.key==="ArrowRight"&&D(1))})}const He="install_prompt_shown";function Cn(e){try{return localStorage.getItem(e)}catch{return null}}function In(e,t){try{localStorage.setItem(e,t)}catch{}}function qn(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Cn(He))return;const t=window.navigator.userAgent.toLowerCase(),a=/iphone|ipad|ipod/.test(t),n=/android/.test(t);if(!a&&!n)return;let r=null,s=null,i=!1;const o=document.createElement("div");o.className="install-prompt",document.body.appendChild(o);const l=()=>{i=!0,o.classList.remove("visible"),In(He,"true"),setTimeout(()=>o.remove(),300)},c=p=>{if(i||s===p)return;s=p;let h="",g="";a?(h='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',g='<button type="button" class="install-prompt-close">Понятно</button>'):n&&(p==="native"?(h="Нажмите кнопку ниже, чтобы установить приложение.",g=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(h="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",g='<button type="button" class="install-prompt-close">Понятно</button>')),o.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${h}</p>
                </div>
                <div class="install-prompt-actions">
                    ${g}
                </div>
            </div>
        `;const S=o.querySelector(".install-prompt-close");S&&S.addEventListener("click",l);const k=o.querySelector("#nativeInstallBtn");k&&k.addEventListener("click",async()=>{r&&(r.prompt(),await r.userChoice,r=null,l())}),setTimeout(()=>o.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",p=>{p.preventDefault(),r=p,c("native")}),window.addEventListener("appinstalled",()=>{r=null,l()}),setTimeout(()=>{s||c("fallback")},2e3)}const Je="weather_snow_cache",Hn=1800*1e3,Dn=5e3,_n=55.835,Bn=38.185,On=new Set([71,73,75,77,85,86]),Nn=`https://api.open-meteo.com/v1/forecast?latitude=${_n}&longitude=${Bn}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let ae=null;function jn(){try{const e=localStorage.getItem(Je);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function zn(e){try{localStorage.setItem(Je,JSON.stringify(e))}catch{}}async function Pn(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},Dn);try{const a=await fetch(Nn,e?{signal:e.signal}:void 0);if(!a.ok)throw new Error(`HTTP ${a.status}`);const n=await a.json(),r=n&&n.current;if(!r)throw new Error("в ответе нет блока current");const s=Number(r.weather_code),i=Number(r.snowfall||0);return On.has(s)||i>0}finally{clearTimeout(t)}}async function Rn(){const e=jn();return e&&Date.now()-e.ts<Hn?e.snowing:(ae||(ae=Pn().then(t=>(zn({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{ae=null})),ae)}const De="snow-layer",Fn="snowflake",Wn=26,Un=14,Ze="(max-width: 767px)",pe="snow_override";let O=null,_e=!1,Be=0,ue=null;function Yn(e){try{return localStorage.getItem(e)}catch{return null}}function Oe(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Vn(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ve(){return!!(window.matchMedia&&window.matchMedia(Ze).matches)}function et(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function Gn(){return ve()?Un:Wn}function tt(){const e=Yn(pe);return e==="on"||e==="off"?e:null}function Q(e){e==="on"||e==="off"?Oe(pe,e):Oe(pe,null)}function Kn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?Q("on"):["0","false","off","no"].includes(t)?Q("off"):Q(null),e.delete("snow");const a=e.toString(),n=window.location.pathname+(a?`?${a}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",n)}catch{}}function Qn(){return ue||(ue=Rn()),ue}function Xn(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function Jn(e){const t=document.createElement("span");t.className=Fn;const a=(e+1)*7919,n=h=>Xn(a+h),r=3+Math.round(n(1)*4),s=n(2)*100,i=9+n(3)*10,o=-(n(4)*19),l=Math.round(n(5)*60-30),c=.35+n(6)*.5,p=.6+n(7)*.9;return t.style.width=`${r}px`,t.style.height=`${r}px`,t.style.left=`${s.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${o.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${l}px`),t.style.setProperty("--snow-opacity",c.toFixed(2)),t.style.setProperty("--snow-scale",p.toFixed(2)),t}function Zn(){if(O||document.querySelector(`.${De}`))return;O=document.createElement("div"),O.className=De,O.setAttribute("aria-hidden","true");const e=Gn();for(let t=0;t<e;t+=1)O.appendChild(Jn(t));document.body.appendChild(O)}function ea(){O&&(O.remove(),O=null)}async function ta(){if(Vn())return!1;const e=tt();if(e==="on")return!0;if(e==="off"||!te()||!ve()||!et())return!1;const t=await Qn();return t===null?!0:t}async function Ne(){const e=Be+=1,t=await ta();e===Be&&(t?Zn():ea())}function se(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Ne()):setTimeout(()=>Ne(),0)}function na(){if(!_e){if(_e=!0,Kn(),window.addEventListener("hashchange",se),window.matchMedia){const e=window.matchMedia(Ze);e.addEventListener?e.addEventListener("change",se):e.addListener&&e.addListener(se)}se()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{Q("on"),window.location.reload()},off:()=>{Q("off"),window.location.reload()},auto:()=>{Q(null),window.location.reload()},state:()=>({override:tt(),winter:te(),mobile:ve(),home:et(),layer:!!O})});const aa=["home","services","calendar","church","gallery","contacts"];function sa(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":aa.includes(t)?t:"home"}let je=!1;function ze(){const e=sa();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!je&&(je=!0,En("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;ft(),na(),ct("header-root"),It("hero-root"),jt("mobile-nav-root"),ln("azbyka-quote-root"),$n("home-nearest-root"),dn("azbyka-question-root"),un("azbyka-term-root"),pn("azbyka-saints-root"),rn("church-intro"),sn("church-root"),on("contacts-root"),zt("services-welcome-root",!0),Rt("calendar-root",e.getFullYear(),e.getMonth()),Ft("footer-root"),window.addEventListener("hashchange",ze),ze(),qn(),await ra()});async function ra(){if(!localStorage.getItem("welcome_shown")){fe({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const n=await Se();n&&localStorage.setItem("app_version",n.version);return}const t=await Se();let a=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(fe({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),a=!0),localStorage.setItem("app_version",t.version)),a||await oa()}async function oa(){const e=await bt(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let a=[];try{a=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{a=[]}Array.isArray(a)||(a=[]);const n=Date.now(),r=t.find(s=>{if(!s||s.enabled===!1||s.id&&a.includes(s.id))return!1;if(s.until){const i=Date.parse(s.until);if(!Number.isNaN(i)&&n>i)return!1}return!0});r&&(fe({type:r.type||"announcement",title:r.title,message:r.message,items:r.items,buttonText:r.buttonText,thanksText:r.thanksText}),r.id&&(a.push(r.id),localStorage.setItem("seen_announcements",JSON.stringify(a))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
