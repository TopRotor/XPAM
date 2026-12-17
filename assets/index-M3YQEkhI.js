(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function a(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=a(s);fetch(s.href,r)}})();function at(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function st(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function we(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,a=window.matchMedia("(min-width: 1024px)").matches;let n=e==="dark"||!e&&t?"dark":"light";return a&&(n="light"),document.body.classList.toggle("dark-theme",n==="dark"),n}const rt=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,ot=`<img class="brand-symbol" src="${rt}" alt="" aria-hidden="true">`,it=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],lt=it.filter(e=>e.page!=="calendar");function ct(e){const t=document.getElementById(e);if(!t)return;at(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${ot}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${lt.map(s=>`<a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">${s.label}</a>`).join("")}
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
    `;const a=document.getElementById("themeToggle"),n=s=>{const r=s==="dark";a.setAttribute("aria-pressed",String(r)),a.setAttribute("aria-label",r?"Включить светлую тему":"Включить тёмную тему")};n(we()),a.addEventListener("click",()=>{n(st())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{n(we())})}const he="season_override",dt=[11,0,1];function ut(e){try{return localStorage.getItem(e)}catch{return null}}function ke(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Pe(e=new Date){return dt.includes(e.getMonth())?"winter":"summer"}function Re(){const e=ut(he);return e==="winter"||e==="summer"?e:null}function X(e){e==="winter"||e==="summer"?ke(he,e):ke(he,null)}function ht(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?X("winter"):["0","false","off","no"].includes(t)?X("summer"):X(null),e.delete("winter");const a=e.toString(),n=window.location.pathname+(a?`?${a}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",n)}catch{}}function ne(){return(Re()||Pe())==="winter"}function pt(){ht();const e=ne();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{X("winter"),window.location.reload()},off:()=>{X("summer"),window.location.reload()},auto:()=>{X(null),window.location.reload()},state:()=>({winter:ne(),dateSeason:Pe(),override:Re()})});const ie=new Map;async function O(e){if(ie.has(e))return ie.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const a=await t.json();return ie.set(e,a),a}async function ft(){try{const e=await O("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function mt(){try{const e=await O("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function yt(){try{const e=await O("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function gt(){try{return await O("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function vt(e){return String(e).padStart(2,"0")}const $e=new Set;async function Fe(e,t){const a=new Date,n=Number.isInteger(e)?e:a.getFullYear(),s=Number.isInteger(t)?t:a.getMonth(),r=[`./data/schedule/${n}/${vt(s+1)}.json`,`./data/schedule/${n}/${s+1}.json`];for(const o of r)if(!$e.has(o))try{const i=await O(o);return i&&i.year===void 0&&(i.year=n),i&&i.monthIndex===void 0&&(i.monthIndex=s),i}catch{$e.add(o)}return null}async function We(){try{return await O("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function me(){try{return await O("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function Se(){try{return await O("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function bt(){try{const e=await O("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function wt(){try{const e=await O("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Ue(e=3){const t=await Fe();if(!t||!t.days)return[];const{year:a,monthIndex:n}=t,s=new Date;s.setHours(0,0,0,0);const r=Object.keys(t.days).map(Number).sort((f,h)=>f-h),o=(f,h)=>{const g=new Date(a,n,f);return(h.services||[]).map(k=>{const L=k.match(/(\d{1,2}:\d{2})/);return{date:g,day:f,monthIndex:n,time:L?L[1]:"",name:(L?k.replace(L[0],""):k).trim(),saint:h.saint||""}})},i=(f,h)=>{const g=[];let k=0;for(const L of f){const H=t.days[L];if(!(!H||!Array.isArray(H.services)||!H.services.length)&&(g.push(...o(L,H)),k+=1,k>=h))break}return g},l=r.filter(f=>{const h=t.days[f];return!h||!Array.isArray(h.services)||!h.services.length?!1:new Date(a,n,f)>=s});let c=i(l,e);return c.length||(c=i(r,e)),c}const kt="https://azbyka.ru/wp-json/az/v1",$t=12e3;async function ye(e){const t=new AbortController,a=setTimeout(()=>t.abort(),$t);try{const n=await fetch(`${kt}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!n.ok)throw new Error(`HTTP ${n.status}`);const s=await n.json();return!s||!s.html?null:{html:String(s.html),link:typeof s.link=="string"?s.link:null,title:typeof s.title=="string"?s.title:""}}catch(n){return console.warn(`[dataService] Азбука (${e}) недоступна:`,n),null}finally{clearTimeout(a)}}function St(){return ye("bquote-of-day")}function Lt(){return ye("question-of-day")}function Et(){return ye("term-of-day")}const Mt="./images/common/hero.jpg",xt="./images/common/hero_winter.jpg";function Ye(e=ne()){return e?xt:Mt}function Ve(e,t,a=""){const n="http://www.w3.org/2000/svg",s=document.createElementNS(n,"svg");a&&s.setAttribute("class",a),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false");const r=document.createElementNS(n,"use");return r.setAttribute("href",`${e}#${t}`),s.appendChild(r),s}const Ge=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Tt=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Ge}</svg>`,At=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ct=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function It(e){const t=document.getElementById(e);if(!t)return;const a=Ye();let n=[];try{n=await Ue(1)}catch{n=[]}const s=n.length?n[0]:null,r=s?`${At[s.date.getDay()]}, ${s.day} ${Ct[s.monthIndex]}`:"",o=n.length===1?`<div class="note-time">${s.time||"—:—"}</div>
           <div class="note-type">${s.name}</div>`:`<ul class="note-services">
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

                ${s?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${r}</div>
                    ${o}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const i=t.querySelector(".hero");i&&qt(i,a)}function qt(e,t){const a=r=>{const o=new URL(r,document.baseURI).href;e.style.setProperty("--hero-image",`url("${o}")`)},n=Ye(!1);if(a(t),t===n)return;const s=new Image;s.onerror=()=>a(n),s.src=new URL(t,document.baseURI).href}const Ht=new URL("./assets/icons/chram.png",document.baseURI).href,te={home:`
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
        </svg>`},Dt=[{href:"#home",page:"home",label:"Главная",icon:te.home},{href:"#services",page:"services",label:"Службы",icon:te.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:te.calendar},{href:"#church",page:"church",label:"О храме",icon:te.about}],_t=Dt.filter(e=>e.page!=="calendar"),Bt=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],Ot=["gallery","contacts"];function Nt(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function jt(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Bt.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${_t.map(i=>`
                <a href="${i.href}" data-page="${i.page}" class="${i.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${i.icon}</span>
                    <span class="mobile-nav-label">${i.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${te.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const a=document.getElementById("mobileMore"),n=document.getElementById("mobileMoreBtn"),s=document.getElementById("mobileMoreBackdrop"),r=()=>{const i=a.classList.contains("open"),l=Ot.includes(Nt());n.classList.toggle("active",i||l),n.setAttribute("aria-expanded",String(i)),s&&s.classList.toggle("open",i)},o=()=>{a.classList.remove("open"),r()};n.addEventListener("click",()=>{a.classList.toggle("open"),r()}),s&&s.addEventListener("click",o),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",o)}),me().then(i=>{const l=i&&i.social&&i.social.vk;if(!l)return;const c=document.createElement("a");c.href=l,c.textContent="Группа ВКонтакте",c.target="_blank",c.rel="noopener noreferrer",c.addEventListener("click",o),a.appendChild(c)}).catch(()=>{}),window.addEventListener("hashchange",o),r()}function zt(e,t={}){const a=document.getElementById(e);if(!a)return;const n=typeof t=="boolean"?t:!!t.compact,s=new Date().getHours();let r="Добро пожаловать";s>=5&&s<12?r="Доброе утро":s>=12&&s<18?r="Добрый день":r="Добрый вечер";const o=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],l=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],c=`${o.getDate()} ${l[o.getMonth()]}, ${i[o.getDay()]}`;a.innerHTML=`
        <div class="welcome-block${n?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${c}</p>
            <h1 class="welcome-title">${r},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Le=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Pt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ee=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Me=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],xe="M6 15l6-6 6 6",Te="M6 9l6 6 6-6";async function Rt(e,t,a){const n=document.getElementById(e);if(!n)return;const s=new Date,r={year:Number.isInteger(t)?t:s.getFullYear(),month:Number.isInteger(a)?a:s.getMonth(),view:"days",expanded:!1,weekOnly:!1};let o=null,i=null,l=0;n.innerHTML=`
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
        </div>`;const c=n.querySelector("#calendar-content"),f=n.querySelector("#calMonth"),h=n.querySelectorAll(".view-btn");h.forEach(d=>d.addEventListener("click",()=>{r.view=d.dataset.view,h.forEach(p=>{const u=p===d;p.classList.toggle("active",u),p.setAttribute("aria-pressed",u?"true":"false")}),L()})),n.querySelector("#calPrev").addEventListener("click",()=>g(-1)),n.querySelector("#calNext").addEventListener("click",()=>g(1));function g(d){let p=r.month+d,u=r.year;p<0?(p=11,u-=1):p>11&&(p=0,u+=1),r.month=p,r.year=u,r.expanded=!1,k()}async function k(){if(c.innerHTML='<p class="cal-loading">Загрузка…</p>',f.textContent=`${Me[r.month]} ${r.year}`,o=await Fe(r.year,r.month),o&&o.month&&(f.textContent=o.month),o&&o.days){const d=new Date;if(d.getFullYear()===r.year&&d.getMonth()===r.month)i=d.getDate();else{const u=Object.keys(o.days).map(Number).sort((m,y)=>m-y);i=u.length?u[0]:1}}else i=null;L()}function L(){if(!o||!o.days){c.innerHTML=`<div class="cal-empty">Расписание на ${Me[r.month].toLowerCase()} ${r.year} пока не опубликовано.</div>`;return}r.view==="days"?ee():b()}function H(){return!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches)}function P(d=!0){const p=c.querySelector(".calendar-grid-with-weeks");if(!p)return;const u=p.querySelector(".calendar-weeks-viewport"),m=p.querySelector(".calendar-weeks"),y=m&&m.children[l];if(!u||!m||!y)return;if(!H()){u.style.height="",m.style.transform="";return}const w=r.weekOnly;if(!w&&!d){u.style.height="",m.style.transform="";return}const E=w?y.offsetHeight:m.offsetHeight;d||(u.style.transition="none"),d&&w&&!u.style.height&&(u.style.height=`${m.offsetHeight}px`,u.getBoundingClientRect()),u.style.height=`${E}px`,m.style.transform=`translateY(${w?-y.offsetTop:0}px)`,d||requestAnimationFrame(()=>{u.style.transition=""})}function Y(d){if(d===r.weekOnly)return;r.weekOnly=d;const p=c.querySelector(".calendar-grid-with-weeks");p&&p.classList.toggle("is-week",d);const u=c.querySelector("#calWeekToggle");if(u){u.setAttribute("aria-expanded",d?"false":"true"),u.setAttribute("aria-label",d?"Показать весь месяц":"Свернуть календарь до недели");const m=u.querySelector(".cal-week-toggle-icon path");m&&m.setAttribute("d",d?Te:xe)}P(!0)}function N(d){const m=(7-new Date(r.year,r.month,d).getDay())%7;return d+m}function v(d){const p=K(N(d));return p?p.replace("-я",""):""}function K(d){if(!o.weeks)return"";const p=o.weeks[d];if(!p)return"";const u=p.match(/(\d+)-я/);return u?`${u[1]}-я`:""}function R(d){if(!o.weeks)return"";const p=o.weeks[N(d)];return p?p.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function Q(){var m;const d=new Date;if(d.getFullYear()!==r.year||d.getMonth()!==r.month)return null;const p=Object.keys(o.days).map(Number).filter(y=>Array.isArray(o.days[y].services)&&o.days[y].services.length).sort((y,w)=>y-w);if(!p.length)return null;const u=d.getDate();return p.includes(u)?u:(m=p.find(y=>y>u))!=null?m:p[p.length-1]}function Z(d,p){const m=new Date(r.year,r.month,d).getDay();let y="day-cell";(m===0||m===6)&&(y+=" weekend"),m===0&&(y+=" sunday");const w=o.days[d];w&&w.type==="feast"&&(y+=" feast-day"),d===p&&(y+=" today"),i===d&&(y+=" selected");let E=`<div class="${y}" data-day="${d}">`;return E+=`<div class="day-number">${d}</div>`,w&&w.services&&(E+='<div class="day-services">',w.services.forEach(C=>{let M="dot-default",T="М";C.includes("Литургия")?(M="dot-liturgy",T="Л"):C.includes("Всенощное")?(M="dot-vigil",T="В"):C.includes("Заупокойная")&&(M="dot-default",T="З");const D=C.match(/\d{1,2}:\d{2}/),j=D?D[0]:"";E+=`<div class="service-item"><span class="dot ${M}"></span><span class="service-time">${j}<span class="service-abbr"> ${T}</span></span></div>`}),E+="</div>"),E+="</div>",E}function b(){const d=r.year,p=r.month,u=new Date(d,p+1,0).getDate(),m=new Date(d,p,1).getDay(),y=m===0?6:m-1,w=new Date,E=w.getFullYear()===d&&w.getMonth()===p?w.getDate():null,C=Le.map((x,z)=>`<div class="weekday${z>=5?" weekend":""}">${x}</div>`).join(""),M=y+u,T=Math.ceil(M/7),D=new Date(d,p,0).getDate();let j="";for(let x=0;x<T;x++){let z="";for(let V=0;V<7;V++){const I=x*7+V-y+1;if(I>=1&&I<=u)z+=Z(I,E);else{const W=I<1?-1:1,U=I<1?D+I:I-u,G=new Date(d,p+W,U),ae=`Перейти к ${U} ${Ee[G.getMonth()]} ${G.getFullYear()}`;z+=`<div class="day-cell day-cell--other" data-month-shift="${W}" role="button" tabindex="0" aria-label="${ae}"><div class="day-number">${U}</div></div>`}}j+=`<div class="calendar-week">${z}</div>`}l=i?Math.floor((y+i-1)/7):0,c.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${r.weekOnly?" is-week":""}">
                        <div class="calendar-weekdays">${C}</div>
                        <div class="calendar-weeks-viewport">
                            <div class="calendar-weeks">${j}</div>
                        </div>
                    </div>
                    <button class="cal-week-toggle" type="button" id="calWeekToggle"
                            aria-expanded="${r.weekOnly?"false":"true"}"
                            aria-label="${r.weekOnly?"Показать весь месяц":"Свернуть календарь до недели"}">
                        <svg class="cal-week-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true" focusable="false">
                            <path d="${r.weekOnly?Te:xe}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,S(c.querySelector("#selected-day-card-container"));const q=c.querySelector(".calendar-weeks");q&&q.children[l]&&q.children[l].classList.add("is-active"),c.querySelectorAll(".day-cell[data-day]").forEach(x=>{x.addEventListener("click",()=>{$(parseInt(x.dataset.day,10))})});const _=c.querySelector(".calendar-weeks-viewport");_&&_.addEventListener("transitionend",x=>{x.propertyName==="height"&&!r.weekOnly&&(_.style.height="")}),P(!1);const F=c.querySelector("#calWeekToggle");F&&F.addEventListener("click",()=>Y(!r.weekOnly)),c.querySelectorAll(".day-cell--other[data-month-shift]").forEach(x=>{const z=Number(x.dataset.monthShift),V=()=>g(z);x.addEventListener("click",V),x.addEventListener("keydown",I=>{(I.key==="Enter"||I.key===" ")&&(I.preventDefault(),V())})})}function $(d){if(!o||!o.days)return;i=d,c.querySelectorAll(".day-cell[data-day]").forEach(y=>{y.classList.toggle("selected",Number(y.dataset.day)===d)});const p=c.querySelector(".calendar-weeks"),u=c.querySelector(`.day-cell[data-day="${d}"]`),m=u?u.closest(".calendar-week"):null;if(p&&m){const y=Array.prototype.indexOf.call(p.children,m);y>=0&&y!==l&&(l=y,[...p.children].forEach((w,E)=>w.classList.toggle("is-active",E===y)),P(!1))}S(c.querySelector("#selected-day-card-container"))}function S(d,{animate:p=!0}={}){const u=i!=null?o.days[i]:null;let m=d.querySelector(".selected-day-card");const y=!m;m||(m=document.createElement("div"),m.className="selected-day-card");let w="";if(!u)w=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const E=new Date(r.year,r.month,i);let C="";Array.isArray(u.services)&&u.services.forEach(q=>{const _=q.match(/\d{1,2}:\d{2}/),F=_?_[0]:"",x=(_?q.replace(_[0],""):q).trim();C+=`
                        <div class="card-service-item">
                            <span class="dot ${A(q)}"></span>
                            <span class="card-service-name">${x}</span>
                            ${F?`<span class="card-service-time">${F}</span>`:""}
                        </div>`});const M=v(i)?`Неделя ${v(i)}-я`:"",T=M?`<div class="card-week">${M}</div>`:"",D=u.saint?`<div class="card-saint">${u.saint}</div>`:"";let j="";u.notes&&u.notes.length>0&&(j=`<div class="card-notes">${u.notes.map(q=>`<p>${q}</p>`).join("")}</div>`),w=`
                <div class="card-header">
                    <div class="card-date">${i} ${Ee[r.month]}</div>
                    <div class="card-weekday">${Pt[E.getDay()]}</div>
                </div>
                <div class="card-body">
                    <div class="card-services">${C}</div>
                    ${T}
                    ${D}
                    ${j}
                </div>`}m.innerHTML=w,y&&(d.innerHTML="",d.appendChild(m)),p?m.classList.contains("visible")||requestAnimationFrame(()=>m.classList.add("visible")):m.classList.add("visible")}function A(d){return d.includes("Литургия")?"dot-liturgy":d.includes("Всенощное")?"dot-vigil":"dot-default"}const oe=7;function ee(){const d=new Date(r.year,r.month+1,0).getDate(),p=Q(),u=Object.keys(o.days).map(Number).filter(M=>M>=1&&M<=d).sort((M,T)=>M-T),m=u.length>oe,y=new Date,w=new Date(y.getFullYear(),y.getMonth(),y.getDate());let E=`<div class="schedule-list${r.expanded?" is-expanded":""}">`;u.forEach(M=>{const T=o.days[M];if(!T)return;const D=new Date(r.year,r.month,M),j=Le[(D.getDay()+6)%7],q=T.type==="feast",_=D.getDay()===0,F=M===p,x=R(M),z=D<w,I=(Array.isArray(T.services)?T.services:[]).map(U=>{const G=U.match(/\d{1,2}:\d{2}/),ae=G?G[0]:"",nt=(G?U.replace(G[0],""):U).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${A(U)}"></span>
                        <span class="schedule-service-name">${nt}</span>
                        ${ae?`<span class="schedule-service-time">${ae}</span>`:""}
                    </div>`}).join(""),W=["schedule-row"];q&&W.push("feast-day"),_&&W.push("sunday"),F?W.push("current-day"):z&&W.push("is-past"),E+=`
                <div class="${W.join(" ")}" data-day="${M}"${F?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(M).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${j})</span>
                    </div>
                    <div class="schedule-saints">
                        ${x?`<div class="schedule-week">${x}</div>`:""}
                        ${T.saint||""}
                    </div>
                    <div class="schedule-services">${I}</div>
                </div>`}),E+="</div>",m&&(E+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${r.expanded}">
                        ${r.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),c.innerHTML=E;const C=c.querySelector("#scheduleExpand");C&&C.addEventListener("click",()=>{r.expanded=!r.expanded,ee()}),requestAnimationFrame(be)}function be(){if(r.view!=="days"||r.expanded)return;const d=c.querySelector(".schedule-list"),p=c.querySelector(".schedule-row.current-day");if(!d||!p)return;const u=d.getBoundingClientRect(),m=window.innerHeight||document.documentElement.clientHeight;if(!u.height||u.top>=m||u.bottom<=0)return;const y=p.getBoundingClientRect(),w=y.top-u.top+d.scrollTop-(d.clientHeight-y.height)/2,E=Math.max(0,d.scrollHeight-d.clientHeight),C=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);d.scrollTo({top:Math.max(0,Math.min(w,E)),behavior:C?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(p=>{p.some(u=>u.isIntersecting)&&requestAnimationFrame(be)},{threshold:.15}).observe(n),k()}async function Ft(e){const t=document.getElementById(e);if(!t)return;let a="v0.0.0";try{const l=await fetch("./sw.js");if(l.ok){const f=(await l.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);f&&f[1]&&(a=f[1])}}catch(l){console.warn("Не удалось получить версию из sw.js",l)}const n="toprotor@protonmail.com",s=encodeURIComponent("Предложение по улучшению сайта храма"),r=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),o=`mailto:${n}?subject=${s}&body=${r}`;t.innerHTML=`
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
                            <a href="${o}">Обратная связь</a>
                        </div>
                    </div>
                </div>

                <div class="footer-bottom">
                    <span>&copy; ${new Date().getFullYear()} Храм Георгия Победоносца, рп Монино</span>
                    <span class="footer-meta-links">
                        <span>Версия: ${a}</span>
                        <a href="${o}">Обратная связь</a>
                    </span>
                </div>

                <!-- Мобильный компактный блок: версия, обратная связь, ВКонтакте -->
                <div class="footer-mobile">
                    <span class="footer-mobile-version">Версия ${a}</span>
                    <div class="footer-mobile-links">
                        <a class="footer-mobile-feedback" href="${o}">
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
    `;const i=t.querySelector(".footer-mobile-vk-icon");i&&i.appendChild(Ve("./assets/icons/contacts-icons.svg","icon-vk"))}const Wt={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Ae=50;async function Ut(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await mt(),a=e.dataset.tab;if(!(a&&a!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((n,s)=>{const r=Wt[n.id]||"";return`
                        <button type="button"
                                class="history-stage-chip${s===0?" active":""}"
                                data-stage="${s}"
                                aria-pressed="${s===0?"true":"false"}">
                            <strong class="history-stage-chip-year">${n.year||`Период ${s+1}`}</strong>
                            ${r?`<span class="history-stage-chip-hint">${r}</span>`:""}
                        </button>
                    `}).join("")}
            </div>
            ${t.map((n,s)=>`
                <div class="history-stage-panel"
                     data-stage-panel="${s}"${s===0?"":" hidden"}>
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
    `,Yt(e),e.querySelectorAll(".history-period-media img").forEach(n=>{n.addEventListener("error",()=>{const s=n.closest(".history-period"),r=n.closest(".history-period-media");r&&r.remove(),s&&s.classList.add("history-period--no-media")})})}}function Yt(e){const t=[...e.querySelectorAll(".history-stage-chip")],a=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!a.length)return;const n=e.querySelector('[data-stage-nav="prev"]'),s=e.querySelector('[data-stage-nav="next"]');let r=Math.max(0,t.findIndex(i=>i.classList.contains("active")));const o=i=>{if(i<0||i>=a.length)return;r=i,t.forEach((c,f)=>{const h=f===i;c.classList.toggle("active",h),c.setAttribute("aria-pressed",h?"true":"false")}),a.forEach((c,f)=>{c.hidden=f!==i}),n&&(n.disabled=i===0),s&&(s.disabled=i===a.length-1);const l=t[i];l&&l.scrollIntoView&&l.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((i,l)=>{i.addEventListener("click",()=>o(l))}),n&&n.addEventListener("click",()=>o(r-1)),s&&s.addEventListener("click",()=>o(r+1)),n&&(n.disabled=r===0),s&&(s.disabled=r===a.length-1),a.forEach(i=>{let l=null,c=null;i.addEventListener("touchstart",f=>{if(f.touches.length!==1){l=null,c=null;return}l=f.touches[0].clientX,c=f.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",f=>{if(l===null)return;const h=f.changedTouches&&f.changedTouches[0],g=h?h.clientX-l:0,k=h?h.clientY-c:0;l=null,c=null,!(Math.abs(k)>Math.abs(g))&&(g<=-Ae?o(r+1):g>=Ae&&o(r-1))},{passive:!0}),i.addEventListener("touchcancel",()=>{l=null,c=null},{passive:!0})})}function Vt(e){const t=!!(e.image&&!e.placeholder),a=t?`<div class="history-period-media">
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
    `}async function Gt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await wt(),a=e.dataset.tab;if(a&&a!=="rector")return;const n=Array.isArray(t)?t.find(r=>/настоятел/i.test(r.role||""))||t[0]:null;if(!n){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${Kt(n)}
            <div class="rector-body">
                ${n.role?`<div class="rector-role">${n.role}</div>`:""}
                <h3 class="rector-name">${n.name||""}</h3>
                ${n.description?`<p class="rector-desc">${n.description}</p>`:""}
                ${Qt(n)}
            </div>
        </article>
    `;const s=e.querySelector(".rector-photo img");s&&s.addEventListener("error",()=>{const r=document.createElement("div");r.className="rector-photo rector-photo--placeholder",r.textContent="✥";const o=s.closest(".rector-photo");o&&o.replaceWith(r)})}function Kt(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function Qt(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const a=Array.isArray(e.awards)&&e.awards.length?`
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
            ${t.map(([n,s])=>`
                <div class="rector-fact">
                    <dt class="rector-fact-label">${n}</dt>
                    <dd class="rector-fact-value">${s}</dd>
                </div>
            `).join("")}
            ${a}
        </dl>
    `}async function Xt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await yt(),a=e.dataset.tab;if(a&&a!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const n=[...t].sort((s,r)=>(s.level||0)-(r.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${n.map(Zt).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(s=>{s.addEventListener("error",()=>{const r=s.closest(".hierarchy-step-photo");r&&r.remove()})})}function Jt(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function Zt(e){const t=Jt(e.image),a=t?`<div class="hierarchy-step-photo">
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
    `}async function en(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await gt(),a=e.dataset.tab;if(a&&a!=="patron")return;const n=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],s=t&&Array.isArray(t.links)?t.links.filter(o=>o&&o.url):[];if(!t||!t.title&&!n.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const r=tn(t.image);e.innerHTML=`
        <article class="patron">
            ${r?`
            <div class="patron-media">
                <img src="${r}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${n.length?`<div class="patron-life">${n.map(o=>`<p>${o}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${s.length?`
                <div class="patron-links">
                    ${s.map(o=>`<a class="patron-link" href="${o.url}" target="_blank" rel="noopener">${o.label||o.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(o=>{const i=()=>{const l=o.closest(".patron-media");l&&l.remove()};if(o.complete&&o.naturalWidth===0){i();return}o.addEventListener("error",i)})}function tn(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const nn=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],an={history:Ut,rector:Gt,hierarchy:Xt,patron:en};function sn(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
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
    `;const a=t.querySelector(".church-hub"),n=t.querySelector(".church-screen"),s=t.querySelector(".church-screen-content"),r=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(l=>{const c=()=>{const f=l.closest(".church-hub-media");f&&f.remove()};if(l.complete&&l.naturalWidth===0){c();return}l.addEventListener("error",c)});const o=()=>{n.hidden=!0,a.hidden=!1,delete s.dataset.tab,s.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=l=>{const c=an[l];c&&(a.hidden=!0,n.hidden=!1,s.dataset.tab=l,s.innerHTML="",c(s),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(l=>{l.addEventListener("click",()=>i(l.dataset.section))}),r.addEventListener("click",o)}async function rn(e){const t=document.getElementById(e);if(!t)return;const[a,n]=await Promise.all([me(),We()]);a&&a.requisites&&a.requisites.organization&&String(a.requisites.organization);const s=n&&n.schedule_info,r=s&&s.title?String(s.title):"",o=s&&Array.isArray(s.items)?s.items.filter(l=>l&&(l.name||l.time)):[];r&&o.length&&`${r}${o.map(l=>{const c=l.name?`<strong>${l.name}</strong>`:"",f=l.time?String(l.time):"";return`<li class="church-schedule-item">${c}${c&&f?" — ":""}${f}</li>`}).join("")}`;const i=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
        <section class="church-hero" aria-labelledby="church-hero-title" style="--church-hero-image: url('${i}')">
            <div class="church-hero-content">
                <div class="eyebrow church-hero-kicker">Церковь Георгия Победоносца · Монино</div>
                <h1 class="church-hero-title" id="church-hero-title">О храме</h1>
                <p class="church-hero-subtitle">
                    История храма, его архитектура и сегодняшняя жизнь прихода
                    на территории бывшего военного гарнизона в Монино.
                </p>
            </div>
        </section>
      
    `}function on(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let a=Array.isArray(t.links)?t.links:[];!a.length&&e&&typeof e.virtual_tour_url=="string"&&(a=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const n=a.filter(s=>s&&typeof s.url=="string"&&s.url.trim()).map(s=>{const r=s.url.trim(),o=typeof s.label=="string"&&s.label.trim()?s.label.trim():"Открыть 3D-тур";return{label:/[→↗]$/.test(o)?o:`${o} →`,url:r}});return n.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:n}:null}async function ln(e){const t=document.getElementById(e);if(!t)return;const[a,n]=await Promise.all([me(),We()]);if(!a){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const s=a.working_hours.map(v=>`<li>${v}</li>`).join(""),r=n&&n.schedule_info,o=r&&r.title?String(r.title):"",i=r&&Array.isArray(r.items)?r.items.filter(v=>v&&(v.name||v.time)):[],l=o&&i.length?`<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${o}</h3>
                                <ul class="contacts-schedule-list">
                                    ${i.map(v=>{const K=v.name?`<strong>${v.name}</strong>`:"",R=v.time?String(v.time):"";return`<li class="contacts-schedule-item">${K}${K&&R?" — ":""}${R}</li>`}).join("")}
                                </ul>
                            </div>`:"",c="55.828678, 38.201837",[f,h]=c.split(",").map(v=>v.trim()),g=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${c}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${c}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${h},${f}`}],k=on(a),L=k?`
                        <div class="virtual-tour">
                            <h3 class="virtual-tour-title">${k.title}</h3>
                            <p class="virtual-tour-description">${k.description}</p>
                            <div class="virtual-tour-links">
                                ${k.links.map(v=>`<a href="${v.url}" target="_blank" rel="noopener" class="virtual-tour-btn">${v.label}</a>`).join("")}
                            </div>
                        </div>`:"";t.innerHTML=`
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
                            <ul class="info-hours">${s}</ul>
                            ${l}
                        </div>
                    </div>

                    <!-- Правая часть: Проезд -->
                    <div class="contacts-side">
                        <div class="directions-wrapper">
                            <div class="directions-content" id="directionsContent">
                                <p>${a.directions}</p>
                                <div class="map-links">
                                    ${g.map(v=>`<a href="${v.url}" target="_blank" rel="noopener" class="btn-route">${v.label}</a>`).join("")}
                                </div>
                            </div>
                            <button class="history-toggle-btn" id="directionsToggle">
                                Как добраться
                            </button>
                        </div>
                        ${L}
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
    `;const H="./assets/icons/contacts-icons.svg",P=document.getElementById("social-vk");P&&P.appendChild(Ve(H,"icon-vk","icon-social-small"));const Y=document.getElementById("directionsToggle"),N=document.getElementById("directionsContent");Y&&N&&Y.addEventListener("click",()=>{const v=N.classList.toggle("expanded");Y.textContent=v?"Скрыть":"Как добраться"})}function pe(e){const t=document.getElementById("infoModal");t&&t.remove();const a=document.createElement("div");a.id="infoModal",a.className="modal-overlay",e.type&&a.classList.add(`info-modal--${e.type}`);const n=e.items?`<ul class="info-list">${e.items.map(i=>`<li>${i}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;a.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${n}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(a),setTimeout(()=>a.classList.add("active"),10);const s=a.querySelector(".modal-close"),r=a.querySelector(".info-btn"),o=()=>{a.classList.remove("active"),setTimeout(()=>a.remove(),300)};s.addEventListener("click",o),r.addEventListener("click",o),a.addEventListener("click",i=>{i.target===a&&o()})}const le={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"};async function cn(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-label">Цитата дня</div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;const a=r=>{const o=document.getElementById("az_quote_wrap");if(!o)return;let i=r.link||"https://azbyka.ru/biblia";if(!r.link&&r.html){const l=String(r.html).match(/href="([^"]+)"/);l&&l[1]&&(i=l[1])}o.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                ${r.html}
            </div>
            
            <!-- Явная кнопка на Азбуку -->
            <div class="quote-actions">
                <a href="${i}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `},n=()=>{const r=document.getElementById("az_quote_wrap");r&&(r.innerHTML=`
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
        `)};let s=null;try{s=await St()}catch(r){console.warn("[Quote] Цитата дня Азбуки недоступна:",r)}s&&s.html?a(s):n()}function dn(e,t=null){if(!e)return t;const a=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return a&&a[1]?a[1]:t}function Ke(e,t,a={}){if(!e||!t||!t.html)return!1;const{label:n,modifier:s="",showButton:r=!0,buttonText:o="Читать на Азбуке.ру →"}=a,i=t.link||dn(t.html,null),l=r&&!!i;return e.innerHTML=`
        <div class="azbyka-widget ${s}">
            <div class="azbyka-label">${n}</div>
            <div class="azbyka-text">${t.html}</div>
            ${l?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${o}
                    </a>
                </div>`:""}
        </div>
    `,!0}function Qe(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Xe(e,t={}){if(!e)return;const{label:a,modifier:n="",heading:s="",text:r="",message:o="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:i="https://azbyka.ru/",linkText:l="Перейти на Азбуку.ру →"}=t,c=!!(s||r),f=c?`
            <div class="azbyka-text azbyka-fallback">
                ${s?`<h3 class="azbyka-fallback-title">${s}</h3>`:""}
                ${r?`<p class="azbyka-fallback-text">${r}</p>`:""}
            </div>`:`<p class="azbyka-empty">${o}</p>`,h=["azbyka-widget",c?"":"azbyka-widget--empty",n].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${h}">
            <div class="azbyka-label">${a}</div>
            ${f}
            ${i?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${l}
                    </a>
                </div>`:""}
        </div>
    `}const ce="Вопрос дня",Ce={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function un(e){const t=document.getElementById(e);if(!t)return;Qe(t,ce);let a=null;try{a=await Lt()}catch(n){console.warn("[Question] Вопрос дня Азбуки недоступен:",n)}if(!a){Xe(t,{label:ce,modifier:"azbyka-question",heading:Ce.heading,text:Ce.text});return}Ke(t,a,{label:ce,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const de="Термин дня",Ie={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function hn(e){const t=document.getElementById(e);if(!t)return;Qe(t,de);let a=null;try{a=await Et()}catch(n){console.warn("[Term] Термин дня Азбуки недоступен:",n)}if(!a){Xe(t,{label:de,modifier:"azbyka-term",heading:Ie.heading,text:Ie.text});return}Ke(t,a,{label:de,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const pn="https://azbyka.ru/days/widgets/presentations.json",ge="Святые дня",fn=12e3;async function mn(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${ge}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const a=await yn(fn),n=a&&typeof a.presentations=="string"?a.presentations.trim():"";if(!n)throw new Error("Пустой ответ");gn(t,a.imgs,n)}catch(a){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",a),vn(t)}}}async function yn(e){const t=new AbortController,a=setTimeout(()=>t.abort(),e);try{const n=new URLSearchParams({image:"1",prevNextLinks:"0"}),s=await fetch(`${pn}?${n.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}finally{clearTimeout(a)}}function gn(e,t,a){const n=Array.isArray(t)?t.filter(Boolean):[],s=n.length?n[Math.floor(Math.random()*n.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${ge}</div>
        <div class="azbyka-saints-body">
            ${s?`<div class="days-image">${s}</div>`:""}
            ${a}
        </div>
    `,e.querySelectorAll("a[href]").forEach(r=>{r.target||(r.target="_blank",r.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(r=>{if(r.style.width="",r.style.height="",r.style.maxWidth="",r.removeAttribute("width"),r.removeAttribute("height"),!r.alt){const o=r.closest("a");r.alt=o&&o.title||"Икона святого дня"}r.loading="lazy",r.decoding="async"})}function vn(e){e.innerHTML=`
        <div class="azbyka-label">${ge}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}const bn=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],wn=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function kn(e){const t=e%10,a=e%100;return t===1&&a!==11?"день":t>=2&&t<=4&&(a<12||a>14)?"дня":"дней"}function $n(e){const t=new Date;t.setHours(0,0,0,0);const a=new Date(e);a.setHours(0,0,0,0);const n=Math.round((a-t)/864e5);return n<=0?"сегодня":n===1?"завтра":n===2?"послезавтра":`через ${n} ${kn(n)}`}async function Sn(e){const t=document.getElementById(e);if(!t)return;const a=await Ue(1);if(!a.length){t.innerHTML="";return}const n=a[0],s=`${wn[n.date.getDay()]}, ${n.day} ${bn[n.monthIndex]||""}`,r=$n(n.date),o=a.map(i=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${i.time||"—:—"}</span>
            <span class="mob-svc-name">${i.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="kicker">Ближайшая служба</div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${s}</span>
                <span class="mob-nearest-until">${r}</span>
            </div>
            <ul class="mob-nearest-list">${o}</ul>
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `}const Ln={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},En="Все";async function Mn(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const n=(await ft()||[]).filter(h=>h&&h.src&&!h.placeholder);if(!n.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const s=[],r={};n.forEach(h=>{const g=h.category;!g||s.includes(g)||(s.push(g),r[g]=h.categoryLabel||Ln[g]||g.replace(/_/g," "))});let o="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${s.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${qe("all",En,n.length,!0)}
                    ${s.map(h=>qe(h,r[h],n.filter(g=>g.category===h).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${n.map(xn).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const i=t.querySelector(".gallery-grid"),l=t.querySelector(".gallery-filters"),c=t.querySelector("[data-gallery-empty]"),f=()=>o==="all"?n:n.filter(h=>h.category===o);Tn({filters:l,grid:i,empty:c,getVisiblePhotos:f,setActiveCategory:h=>{o=h}}),An(t),Cn({grid:i,photos:n,getVisiblePhotos:f})}function qe(e,t,a,n=!1){return`
        <button type="button" class="gallery-filter${n?" active":""}"
                data-category="${e}" aria-pressed="${n?"true":"false"}">
            ${t} <span class="gallery-filter-count">${a}</span>
        </button>`}function xn(e,t){const a=e.alt||"";return`
        <button type="button" class="gallery-item" data-category="${e.category||""}" data-index="${t}"
                aria-label="${a||"Открыть фотографию"}">
            <img src="${e.src}" alt="${a}" loading="lazy">
        </button>`}function Tn({filters:e,grid:t,empty:a,getVisiblePhotos:n,setActiveCategory:s}){e&&e.addEventListener("click",r=>{const o=r.target.closest(".gallery-filter");if(!o)return;const i=o.dataset.category||"all";s(i),e.querySelectorAll(".gallery-filter").forEach(l=>{const c=l===o;l.classList.toggle("active",c),l.setAttribute("aria-pressed",c?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(l=>{const c=i==="all"||l.dataset.category===i;l.hidden=!c}),a&&(a.hidden=n().length>0)})}function An(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const a=()=>{const n=t.closest(".gallery-item"),s=document.createElement("span");s.className="gallery-item-placeholder",s.textContent="✥",t.replaceWith(s),n&&(n.dataset.broken="1",n.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){a();return}t.addEventListener("error",a)})}function Cn({grid:e,photos:t,getVisiblePhotos:a}){const n=document.createElement("div");n.className="gallery-lightbox",n.hidden=!0,n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-label","Просмотр фотографий"),n.innerHTML=`
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(n);const s=n.querySelector(".gallery-lightbox-stage"),r=n.querySelector(".gallery-lightbox-img"),o=n.querySelector(".gallery-lightbox-caption"),i=n.querySelector(".gallery-lightbox-thumbs"),l=n.querySelector(".gallery-lightbox-close"),c=n.querySelector('[data-dir="prev"]'),f=n.querySelector('[data-dir="next"]');let h=[],g=0,k=!1,L=null,H=0;const P=()=>{i.innerHTML=h.map((b,$)=>{const A=b.alt||""||`Фото ${$+1} из ${h.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${$}"
                        aria-label="${A}">
                    <img src="${b.src}" alt="" loading="lazy">
                </button>`}).join("")},Y=(b="smooth")=>{const $=i.querySelectorAll(".gallery-lightbox-thumb");$.forEach((A,oe)=>{const ee=oe===g;A.classList.toggle("active",ee),ee?A.setAttribute("aria-current","true"):A.removeAttribute("aria-current")});const S=$[g];S&&typeof S.scrollIntoView=="function"&&S.scrollIntoView({behavior:b,inline:"center",block:"nearest"})},N=({scroll:b="smooth"}={})=>{const $=h[g];if(!$)return;r.src=$.src;const S=$.alt||"";r.alt=S,o.textContent=S,o.hidden=!S;const A=h.length>1;c.hidden=!A,f.hidden=!A,i.hidden=!A,Y(b)},v=b=>{h.length<=1||(g=(g+b+h.length)%h.length,N({scroll:"smooth"}))},K=(b,$)=>{h=a(),h.length&&(g=h.indexOf(t[b]),g<0&&(g=0),L=$||null,n.hidden=!1,k=!0,document.body.classList.add("gallery-lightbox-open"),P(),N({scroll:"auto"}),l.focus({preventScroll:!0}))},R=()=>{k&&(n.hidden=!0,k=!1,r.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"),L&&document.contains(L)&&L.focus({preventScroll:!0}),L=null)};e.addEventListener("click",b=>{const $=b.target.closest(".gallery-item");if(!$||$.dataset.broken==="1")return;const S=Number($.dataset.index);Number.isInteger(S)&&K(S,$)}),i.addEventListener("click",b=>{const $=b.target.closest(".gallery-lightbox-thumb");if(!$)return;const S=Number($.dataset.thumbIndex);!Number.isInteger(S)||S===g||(g=S,N({scroll:"smooth"}))}),l.addEventListener("click",R),c.addEventListener("click",()=>v(-1)),f.addEventListener("click",()=>v(1)),n.addEventListener("click",b=>{Date.now()-H<350||(b.target===n||b.target===s)&&R()});let Q=null,Z=null;s.addEventListener("touchstart",b=>{b.touches.length===1&&(Q=b.touches[0].clientX,Z=b.touches[0].clientY)},{passive:!0}),s.addEventListener("touchend",b=>{if(Q===null)return;const $=b.changedTouches[0],S=$.clientX-Q,A=$.clientY-Z;Q=null,Z=null,!(Math.abs(S)<40||Math.abs(S)<=Math.abs(A))&&(H=Date.now(),v(S<0?1:-1))},{passive:!0}),document.addEventListener("keydown",b=>{k&&(b.key==="Escape"?R():b.key==="ArrowLeft"?v(-1):b.key==="ArrowRight"&&v(1))})}const He="install_prompt_shown";function In(e){try{return localStorage.getItem(e)}catch{return null}}function qn(e,t){try{localStorage.setItem(e,t)}catch{}}function Hn(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||In(He))return;const t=window.navigator.userAgent.toLowerCase(),a=/iphone|ipad|ipod/.test(t),n=/android/.test(t);if(!a&&!n)return;let s=null,r=null,o=!1;const i=document.createElement("div");i.className="install-prompt",document.body.appendChild(i);const l=()=>{o=!0,i.classList.remove("visible"),qn(He,"true"),setTimeout(()=>i.remove(),300)},c=f=>{if(o||r===f)return;r=f;let h="",g="";a?(h='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',g='<button type="button" class="install-prompt-close">Понятно</button>'):n&&(f==="native"?(h="Нажмите кнопку ниже, чтобы установить приложение.",g=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(h="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",g='<button type="button" class="install-prompt-close">Понятно</button>')),i.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${h}</p>
                </div>
                <div class="install-prompt-actions">
                    ${g}
                </div>
            </div>
        `;const k=i.querySelector(".install-prompt-close");k&&k.addEventListener("click",l);const L=i.querySelector("#nativeInstallBtn");L&&L.addEventListener("click",async()=>{s&&(s.prompt(),await s.userChoice,s=null,l())}),setTimeout(()=>i.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",f=>{f.preventDefault(),s=f,c("native")}),window.addEventListener("appinstalled",()=>{s=null,l()}),setTimeout(()=>{r||c("fallback")},2e3)}const Je="weather_snow_cache",Dn=1800*1e3,_n=5e3,Bn=55.835,On=38.185,Nn=new Set([71,73,75,77,85,86]),jn=`https://api.open-meteo.com/v1/forecast?latitude=${Bn}&longitude=${On}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let se=null;function zn(){try{const e=localStorage.getItem(Je);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function Pn(e){try{localStorage.setItem(Je,JSON.stringify(e))}catch{}}async function Rn(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},_n);try{const a=await fetch(jn,e?{signal:e.signal}:void 0);if(!a.ok)throw new Error(`HTTP ${a.status}`);const n=await a.json(),s=n&&n.current;if(!s)throw new Error("в ответе нет блока current");const r=Number(s.weather_code),o=Number(s.snowfall||0);return Nn.has(r)||o>0}finally{clearTimeout(t)}}async function Fn(){const e=zn();return e&&Date.now()-e.ts<Dn?e.snowing:(se||(se=Rn().then(t=>(Pn({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{se=null})),se)}const De="snow-layer",Wn="snowflake",Un=26,Yn=14,Ze="(max-width: 767px)",fe="snow_override";let B=null,_e=!1,Be=0,ue=null;function Vn(e){try{return localStorage.getItem(e)}catch{return null}}function Oe(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Gn(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ve(){return!!(window.matchMedia&&window.matchMedia(Ze).matches)}function et(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function Kn(){return ve()?Yn:Un}function tt(){const e=Vn(fe);return e==="on"||e==="off"?e:null}function J(e){e==="on"||e==="off"?Oe(fe,e):Oe(fe,null)}function Qn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?J("on"):["0","false","off","no"].includes(t)?J("off"):J(null),e.delete("snow");const a=e.toString(),n=window.location.pathname+(a?`?${a}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",n)}catch{}}function Xn(){return ue||(ue=Fn()),ue}function Jn(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function Zn(e){const t=document.createElement("span");t.className=Wn;const a=(e+1)*7919,n=h=>Jn(a+h),s=3+Math.round(n(1)*4),r=n(2)*100,o=9+n(3)*10,i=-(n(4)*19),l=Math.round(n(5)*60-30),c=.35+n(6)*.5,f=.6+n(7)*.9;return t.style.width=`${s}px`,t.style.height=`${s}px`,t.style.left=`${r.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${o.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${i.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${l}px`),t.style.setProperty("--snow-opacity",c.toFixed(2)),t.style.setProperty("--snow-scale",f.toFixed(2)),t}function ea(){if(B||document.querySelector(`.${De}`))return;B=document.createElement("div"),B.className=De,B.setAttribute("aria-hidden","true");const e=Kn();for(let t=0;t<e;t+=1)B.appendChild(Zn(t));document.body.appendChild(B)}function ta(){B&&(B.remove(),B=null)}async function na(){if(Gn())return!1;const e=tt();if(e==="on")return!0;if(e==="off"||!ne()||!ve()||!et())return!1;const t=await Xn();return t===null?!0:t}async function Ne(){const e=Be+=1,t=await na();e===Be&&(t?ea():ta())}function re(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Ne()):setTimeout(()=>Ne(),0)}function aa(){if(!_e){if(_e=!0,Qn(),window.addEventListener("hashchange",re),window.matchMedia){const e=window.matchMedia(Ze);e.addEventListener?e.addEventListener("change",re):e.addListener&&e.addListener(re)}re()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{J("on"),window.location.reload()},off:()=>{J("off"),window.location.reload()},auto:()=>{J(null),window.location.reload()},state:()=>({override:tt(),winter:ne(),mobile:ve(),home:et(),layer:!!B})});const sa=["home","services","calendar","church","gallery","contacts"];function ra(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":sa.includes(t)?t:"home"}let je=!1;function ze(){const e=ra();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!je&&(je=!0,Mn("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;pt(),aa(),ct("header-root"),It("hero-root"),jt("mobile-nav-root"),cn("azbyka-quote-root"),Sn("home-nearest-root"),un("azbyka-question-root"),hn("azbyka-term-root"),mn("azbyka-saints-root"),rn("church-intro"),sn("church-root"),ln("contacts-root"),zt("services-welcome-root",!0),Rt("calendar-root",e.getFullYear(),e.getMonth()),Ft("footer-root"),window.addEventListener("hashchange",ze),ze(),Hn(),await oa()});async function oa(){if(!localStorage.getItem("welcome_shown")){pe({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const n=await Se();n&&localStorage.setItem("app_version",n.version);return}const t=await Se();let a=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(pe({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),a=!0),localStorage.setItem("app_version",t.version)),a||await ia()}async function ia(){const e=await bt(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let a=[];try{a=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{a=[]}Array.isArray(a)||(a=[]);const n=Date.now(),s=t.find(r=>{if(!r||r.enabled===!1||r.id&&a.includes(r.id))return!1;if(r.until){const o=Date.parse(r.until);if(!Number.isNaN(o)&&n>o)return!1}return!0});s&&(pe({type:s.type||"announcement",title:s.title,message:s.message,items:s.items,buttonText:s.buttonText,thanksText:s.thanksText}),s.id&&(a.push(s.id),localStorage.setItem("seen_announcements",JSON.stringify(a))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
