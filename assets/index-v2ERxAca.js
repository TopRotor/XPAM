(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();function rt(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function ot(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function ke(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let a=e==="dark"||!e&&t?"dark":"light";return n&&(a="light"),document.body.classList.toggle("dark-theme",a==="dark"),a}const it=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,lt=`<img class="brand-symbol" src="${it}" alt="" aria-hidden="true">`,ct=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],dt=ct.filter(e=>e.page!=="calendar");function ut(e){const t=document.getElementById(e);if(!t)return;rt(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${lt}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${dt.map(s=>`<a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">${s.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),a=s=>{const r=s==="dark";n.setAttribute("aria-pressed",String(r)),n.setAttribute("aria-label",r?"Включить светлую тему":"Включить тёмную тему")};a(ke()),n.addEventListener("click",()=>{a(ot())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{a(ke())})}const pe="season_override",ht=[11,0,1];function pt(e){try{return localStorage.getItem(e)}catch{return null}}function $e(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Fe(e=new Date){return ht.includes(e.getMonth())?"winter":"summer"}function We(){const e=pt(pe);return e==="winter"||e==="summer"?e:null}function J(e){e==="winter"||e==="summer"?$e(pe,e):$e(pe,null)}function ft(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?J("winter"):["0","false","off","no"].includes(t)?J("summer"):J(null),e.delete("winter");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function ne(){return(We()||Fe())==="winter"}function mt(){ft();const e=ne();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{J("winter"),window.location.reload()},off:()=>{J("summer"),window.location.reload()},auto:()=>{J(null),window.location.reload()},state:()=>({winter:ne(),dateSeason:Fe(),override:We()})});const ie=new Map;async function j(e){if(ie.has(e))return ie.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const n=await t.json();return ie.set(e,n),n}async function yt(){try{const e=await j("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function gt(){try{const e=await j("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function vt(){try{const e=await j("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function bt(){try{return await j("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function wt(e){return String(e).padStart(2,"0")}const Se=new Set;async function Ue(e,t){const n=new Date,a=Number.isInteger(e)?e:n.getFullYear(),s=Number.isInteger(t)?t:n.getMonth(),r=[`./data/schedule/${a}/${wt(s+1)}.json`,`./data/schedule/${a}/${s+1}.json`];for(const o of r)if(!Se.has(o))try{const i=await j(o);return i&&i.year===void 0&&(i.year=a),i&&i.monthIndex===void 0&&(i.monthIndex=s),i}catch{Se.add(o)}return null}async function Ye(){try{return await j("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function ye(){try{return await j("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function Le(){try{return await j("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function kt(){try{const e=await j("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function $t(){try{const e=await j("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Ve(e=3){const t=await Ue();if(!t||!t.days)return[];const{year:n,monthIndex:a}=t,s=new Date;s.setHours(0,0,0,0);const r=Object.keys(t.days).map(Number).sort((f,h)=>f-h),o=(f,h)=>{const g=new Date(n,a,f);return(h.services||[]).map(k=>{const L=k.match(/(\d{1,2}:\d{2})/);return{date:g,day:f,monthIndex:a,time:L?L[1]:"",name:(L?k.replace(L[0],""):k).trim(),saint:h.saint||""}})},i=(f,h)=>{const g=[];let k=0;for(const L of f){const _=t.days[L];if(!(!_||!Array.isArray(_.services)||!_.services.length)&&(g.push(...o(L,_)),k+=1,k>=h))break}return g},l=r.filter(f=>{const h=t.days[f];return!h||!Array.isArray(h.services)||!h.services.length?!1:new Date(n,a,f)>=s});let c=i(l,e);return c.length||(c=i(r,e)),c}const St="https://azbyka.ru/wp-json/az/v1",Lt=12e3;async function ge(e){const t=new AbortController,n=setTimeout(()=>t.abort(),Lt);try{const a=await fetch(`${St}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);const s=await a.json();return!s||!s.html?null:{html:String(s.html),link:typeof s.link=="string"?s.link:null,title:typeof s.title=="string"?s.title:""}}catch(a){return console.warn(`[dataService] Азбука (${e}) недоступна:`,a),null}finally{clearTimeout(n)}}function Et(){return ge("bquote-of-day")}function Mt(){return ge("question-of-day")}function xt(){return ge("term-of-day")}const Tt="./images/common/hero.jpg",At="./images/common/hero_winter.jpg";function Ge(e=ne()){return e?At:Tt}function Ke(e,t,n=""){const a="http://www.w3.org/2000/svg",s=document.createElementNS(a,"svg");n&&s.setAttribute("class",n),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false");const r=document.createElementNS(a,"use");return r.setAttribute("href",`${e}#${t}`),s.appendChild(r),s}const Qe=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Ct=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Qe}</svg>`,qt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],It=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Ht(e){const t=document.getElementById(e);if(!t)return;const n=Ge();let a=[];try{a=await Ve(1)}catch{a=[]}const s=a.length?a[0]:null,r=s?`${qt[s.date.getDay()]}, ${s.day} ${It[s.monthIndex]}`:"",o=a.length===1?`<div class="note-time">${s.time||"—:—"}</div>
           <div class="note-type">${s.name}</div>`:`<ul class="note-services">
               ${a.map(c=>`
                   <li class="note-service">
                       <span class="note-service-time">${c.time||"—:—"}</span>
                       <span class="note-service-name">${c.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Ct}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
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
    `;const i=t.querySelector(".hero");i&&Dt(i,n);const l=t.querySelector(".hero h1");l&&_t(l)}function Dt(e,t){const n=r=>{const o=new URL(r,document.baseURI).href;e.style.setProperty("--hero-image",`url("${o}")`)},a=Ge(!1);if(n(t),t===a)return;const s=new Image;s.onerror=()=>n(a),s.src=new URL(t,document.baseURI).href}function _t(e){function t(){e.style.fontSize="";const s=e.parentElement,r=s?s.clientWidth:e.clientWidth;if(!r)return;let o=parseFloat(getComputedStyle(e).fontSize)||38,i=0;for(;e.scrollWidth>r+1&&o>12&&i<60;)o-=1,e.style.fontSize=o+"px",i++}t();let n=null;const a=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",a),window.addEventListener("orientationchange",a),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(a).observe(e.parentElement||e)}const Bt=new URL("./assets/icons/chram.png",document.baseURI).href,te={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${Qe}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Bt}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},Ot=[{href:"#home",page:"home",label:"Главная",icon:te.home},{href:"#services",page:"services",label:"Службы",icon:te.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:te.calendar},{href:"#church",page:"church",label:"О храме",icon:te.about}],Nt=Ot.filter(e=>e.page!=="calendar"),zt=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],jt=["gallery","contacts"];function Rt(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function Pt(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${zt.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Nt.map(i=>`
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
    `;const n=document.getElementById("mobileMore"),a=document.getElementById("mobileMoreBtn"),s=document.getElementById("mobileMoreBackdrop"),r=()=>{const i=n.classList.contains("open"),l=jt.includes(Rt());a.classList.toggle("active",i||l),a.setAttribute("aria-expanded",String(i)),s&&s.classList.toggle("open",i)},o=()=>{n.classList.remove("open"),r()};a.addEventListener("click",()=>{n.classList.toggle("open"),r()}),s&&s.addEventListener("click",o),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",o)}),ye().then(i=>{const l=i&&i.social&&i.social.vk;if(!l)return;const c=document.createElement("a");c.href=l,c.textContent="Группа ВКонтакте",c.target="_blank",c.rel="noopener noreferrer",c.addEventListener("click",o),n.appendChild(c)}).catch(()=>{}),window.addEventListener("hashchange",o),r()}function Ft(e,t={}){const n=document.getElementById(e);if(!n)return;const a=typeof t=="boolean"?t:!!t.compact,s=new Date().getHours();let r="Добро пожаловать";s>=5&&s<12?r="Доброе утро":s>=12&&s<18?r="Добрый день":r="Добрый вечер";const o=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],l=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],c=`${o.getDate()} ${l[o.getMonth()]}, ${i[o.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${a?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${c}</p>
            <h1 class="welcome-title">${r},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Ee=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Wt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Me=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],xe=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],Te="M6 15l6-6 6 6",Ae="M6 9l6 6 6-6";async function Ut(e,t,n){const a=document.getElementById(e);if(!a)return;const s=new Date,r={year:Number.isInteger(t)?t:s.getFullYear(),month:Number.isInteger(n)?n:s.getMonth(),view:"days",expanded:!1,weekOnly:!1};let o=null,i=null,l=0;a.innerHTML=`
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
        </div>`;const c=a.querySelector("#calendar-content"),f=a.querySelector("#calMonth"),h=a.querySelectorAll(".view-btn");h.forEach(d=>d.addEventListener("click",()=>{r.view=d.dataset.view,h.forEach(p=>{const u=p===d;p.classList.toggle("active",u),p.setAttribute("aria-pressed",u?"true":"false")}),L()})),a.querySelector("#calPrev").addEventListener("click",()=>g(-1)),a.querySelector("#calNext").addEventListener("click",()=>g(1));function g(d){let p=r.month+d,u=r.year;p<0?(p=11,u-=1):p>11&&(p=0,u+=1),r.month=p,r.year=u,r.expanded=!1,k()}async function k(){if(c.innerHTML='<p class="cal-loading">Загрузка…</p>',f.textContent=`${xe[r.month]} ${r.year}`,o=await Ue(r.year,r.month),o&&o.month&&(f.textContent=o.month),o&&o.days){const d=new Date;if(d.getFullYear()===r.year&&d.getMonth()===r.month)i=d.getDate();else{const u=Object.keys(o.days).map(Number).sort((m,y)=>m-y);i=u.length?u[0]:1}}else i=null;L()}function L(){if(!o||!o.days){c.innerHTML=`<div class="cal-empty">Расписание на ${xe[r.month].toLowerCase()} ${r.year} пока не опубликовано.</div>`;return}r.view==="days"?ee():b()}function _(){return!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches)}function V(d=!0){const p=c.querySelector(".calendar-grid-with-weeks");if(!p)return;const u=p.querySelector(".calendar-weeks-viewport"),m=p.querySelector(".calendar-weeks"),y=m&&m.children[l];if(!u||!m||!y)return;if(!_()){u.style.height="",m.style.transform="";return}const w=r.weekOnly;if(!w&&!d){u.style.height="",m.style.transform="";return}const E=w?y.offsetHeight:m.offsetHeight;d||(u.style.transition="none"),d&&w&&!u.style.height&&(u.style.height=`${m.offsetHeight}px`,u.getBoundingClientRect()),u.style.height=`${E}px`,m.style.transform=`translateY(${w?-y.offsetTop:0}px)`,d||requestAnimationFrame(()=>{u.style.transition=""})}function X(d){if(d===r.weekOnly)return;r.weekOnly=d;const p=c.querySelector(".calendar-grid-with-weeks");p&&p.classList.toggle("is-week",d);const u=c.querySelector("#calWeekToggle");if(u){u.setAttribute("aria-expanded",d?"false":"true"),u.setAttribute("aria-label",d?"Показать весь месяц":"Свернуть календарь до недели");const m=u.querySelector(".cal-week-toggle-icon path");m&&m.setAttribute("d",d?Ae:Te)}V(!0)}function R(d){const m=(7-new Date(r.year,r.month,d).getDay())%7;return d+m}function B(d){const p=G(R(d));return p?p.replace("-я",""):""}function G(d){if(!o.weeks)return"";const p=o.weeks[d];if(!p)return"";const u=p.match(/(\d+)-я/);return u?`${u[1]}-я`:""}function v(d){if(!o.weeks)return"";const p=o.weeks[R(d)];return p?p.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function T(){var m;const d=new Date;if(d.getFullYear()!==r.year||d.getMonth()!==r.month)return null;const p=Object.keys(o.days).map(Number).filter(y=>Array.isArray(o.days[y].services)&&o.days[y].services.length).sort((y,w)=>y-w);if(!p.length)return null;const u=d.getDate();return p.includes(u)?u:(m=p.find(y=>y>u))!=null?m:p[p.length-1]}function I(d,p){const m=new Date(r.year,r.month,d).getDay();let y="day-cell";(m===0||m===6)&&(y+=" weekend"),m===0&&(y+=" sunday");const w=o.days[d];w&&w.type==="feast"&&(y+=" feast-day"),d===p&&(y+=" today"),i===d&&(y+=" selected");let E=`<div class="${y}" data-day="${d}">`;return E+=`<div class="day-number">${d}</div>`,w&&w.services&&(E+='<div class="day-services">',w.services.forEach(q=>{let M="dot-default",A="М";q.includes("Литургия")?(M="dot-liturgy",A="Л"):q.includes("Всенощное")?(M="dot-vigil",A="В"):q.includes("Заупокойная")&&(M="dot-default",A="З");const O=q.match(/\d{1,2}:\d{2}/),P=O?O[0]:"";E+=`<div class="service-item"><span class="dot ${M}"></span><span class="service-time">${P}<span class="service-abbr"> ${A}</span></span></div>`}),E+="</div>"),E+="</div>",E}function b(){const d=r.year,p=r.month,u=new Date(d,p+1,0).getDate(),m=new Date(d,p,1).getDay(),y=m===0?6:m-1,w=new Date,E=w.getFullYear()===d&&w.getMonth()===p?w.getDate():null,q=Ee.map((x,F)=>`<div class="weekday${F>=5?" weekend":""}">${x}</div>`).join(""),M=y+u,A=Math.ceil(M/7),O=new Date(d,p,0).getDate();let P="";for(let x=0;x<A;x++){let F="";for(let K=0;K<7;K++){const H=x*7+K-y+1;if(H>=1&&H<=u)F+=I(H,E);else{const U=H<1?-1:1,Y=H<1?O+H:H-u,Q=new Date(d,p+U,Y),ae=`Перейти к ${Y} ${Me[Q.getMonth()]} ${Q.getFullYear()}`;F+=`<div class="day-cell day-cell--other" data-month-shift="${U}" role="button" tabindex="0" aria-label="${ae}"><div class="day-number">${Y}</div></div>`}}P+=`<div class="calendar-week">${F}</div>`}l=i?Math.floor((y+i-1)/7):0,c.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${r.weekOnly?" is-week":""}">
                        <div class="calendar-weekdays">${q}</div>
                        <div class="calendar-weeks-viewport">
                            <div class="calendar-weeks">${P}</div>
                        </div>
                    </div>
                    <button class="cal-week-toggle" type="button" id="calWeekToggle"
                            aria-expanded="${r.weekOnly?"false":"true"}"
                            aria-label="${r.weekOnly?"Показать весь месяц":"Свернуть календарь до недели"}">
                        <svg class="cal-week-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true" focusable="false">
                            <path d="${r.weekOnly?Ae:Te}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,S(c.querySelector("#selected-day-card-container"));const D=c.querySelector(".calendar-weeks");D&&D.children[l]&&D.children[l].classList.add("is-active"),c.querySelectorAll(".day-cell[data-day]").forEach(x=>{x.addEventListener("click",()=>{$(parseInt(x.dataset.day,10))})});const N=c.querySelector(".calendar-weeks-viewport");N&&N.addEventListener("transitionend",x=>{x.propertyName==="height"&&!r.weekOnly&&(N.style.height="")}),V(!1);const W=c.querySelector("#calWeekToggle");W&&W.addEventListener("click",()=>X(!r.weekOnly)),c.querySelectorAll(".day-cell--other[data-month-shift]").forEach(x=>{const F=Number(x.dataset.monthShift),K=()=>g(F);x.addEventListener("click",K),x.addEventListener("keydown",H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),K())})})}function $(d){if(!o||!o.days)return;i=d,c.querySelectorAll(".day-cell[data-day]").forEach(y=>{y.classList.toggle("selected",Number(y.dataset.day)===d)});const p=c.querySelector(".calendar-weeks"),u=c.querySelector(`.day-cell[data-day="${d}"]`),m=u?u.closest(".calendar-week"):null;if(p&&m){const y=Array.prototype.indexOf.call(p.children,m);y>=0&&y!==l&&(l=y,[...p.children].forEach((w,E)=>w.classList.toggle("is-active",E===y)),V(!1))}S(c.querySelector("#selected-day-card-container"))}function S(d,{animate:p=!0}={}){const u=i!=null?o.days[i]:null;let m=d.querySelector(".selected-day-card");const y=!m;m||(m=document.createElement("div"),m.className="selected-day-card");let w="";if(!u)w=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const E=new Date(r.year,r.month,i);let q="";Array.isArray(u.services)&&u.services.forEach(D=>{const N=D.match(/\d{1,2}:\d{2}/),W=N?N[0]:"",x=(N?D.replace(N[0],""):D).trim();q+=`
                        <div class="card-service-item">
                            <span class="dot ${C(D)}"></span>
                            <span class="card-service-name">${x}</span>
                            ${W?`<span class="card-service-time">${W}</span>`:""}
                        </div>`});const M=B(i)?`Неделя ${B(i)}-я`:"",A=M?`<div class="card-week">${M}</div>`:"",O=u.saint?`<div class="card-saint">${u.saint}</div>`:"";let P="";u.notes&&u.notes.length>0&&(P=`<div class="card-notes">${u.notes.map(D=>`<p>${D}</p>`).join("")}</div>`),w=`
                <div class="card-header">
                    <div class="card-date">${i} ${Me[r.month]}</div>
                    <div class="card-weekday">${Wt[E.getDay()]}</div>
                </div>
                <div class="card-body">
                    <div class="card-services">${q}</div>
                    ${A}
                    ${O}
                    ${P}
                </div>`}m.innerHTML=w,y&&(d.innerHTML="",d.appendChild(m)),p?m.classList.contains("visible")||requestAnimationFrame(()=>m.classList.add("visible")):m.classList.add("visible")}function C(d){return d.includes("Литургия")?"dot-liturgy":d.includes("Всенощное")?"dot-vigil":"dot-default"}const oe=7;function ee(){const d=new Date(r.year,r.month+1,0).getDate(),p=T(),u=Object.keys(o.days).map(Number).filter(M=>M>=1&&M<=d).sort((M,A)=>M-A),m=u.length>oe,y=new Date,w=new Date(y.getFullYear(),y.getMonth(),y.getDate());let E=`<div class="schedule-list${r.expanded?" is-expanded":""}">`;u.forEach(M=>{const A=o.days[M];if(!A)return;const O=new Date(r.year,r.month,M),P=Ee[(O.getDay()+6)%7],D=A.type==="feast",N=O.getDay()===0,W=M===p,x=v(M),F=O<w,H=(Array.isArray(A.services)?A.services:[]).map(Y=>{const Q=Y.match(/\d{1,2}:\d{2}/),ae=Q?Q[0]:"",st=(Q?Y.replace(Q[0],""):Y).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${C(Y)}"></span>
                        <span class="schedule-service-name">${st}</span>
                        ${ae?`<span class="schedule-service-time">${ae}</span>`:""}
                    </div>`}).join(""),U=["schedule-row"];D&&U.push("feast-day"),N&&U.push("sunday"),W?U.push("current-day"):F&&U.push("is-past"),E+=`
                <div class="${U.join(" ")}" data-day="${M}"${W?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(M).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${P})</span>
                    </div>
                    <div class="schedule-saints">
                        ${x?`<div class="schedule-week">${x}</div>`:""}
                        ${A.saint||""}
                    </div>
                    <div class="schedule-services">${H}</div>
                </div>`}),E+="</div>",m&&(E+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${r.expanded}">
                        ${r.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),c.innerHTML=E;const q=c.querySelector("#scheduleExpand");q&&q.addEventListener("click",()=>{r.expanded=!r.expanded,ee()}),requestAnimationFrame(we)}function we(){if(r.view!=="days"||r.expanded)return;const d=c.querySelector(".schedule-list"),p=c.querySelector(".schedule-row.current-day");if(!d||!p)return;const u=d.getBoundingClientRect(),m=window.innerHeight||document.documentElement.clientHeight;if(!u.height||u.top>=m||u.bottom<=0)return;const y=p.getBoundingClientRect(),w=y.top-u.top+d.scrollTop-(d.clientHeight-y.height)/2,E=Math.max(0,d.scrollHeight-d.clientHeight),q=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);d.scrollTo({top:Math.max(0,Math.min(w,E)),behavior:q?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(p=>{p.some(u=>u.isIntersecting)&&requestAnimationFrame(we)},{threshold:.15}).observe(a),k()}async function Yt(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const i=await fetch("./sw.js");if(i.ok){const c=(await i.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);c&&c[1]&&(n=c[1])}}catch(i){console.warn("Не удалось получить версию из sw.js",i)}const a="toprotor@protonmail.com",s=encodeURIComponent("Предложение по улучшению сайта храма"),r=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),o=`mailto:${a}?subject=${s}&body=${r}`;t.innerHTML=`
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
                        <a class="footer-vk" href="https://vk.com/hrammonino" target="_blank" rel="noopener noreferrer" aria-label="Храм Георгия Победоносца во ВКонтакте">
                            <span class="footer-vk-icon" data-footer-vk></span>
                            <span>ВКонтакте</span>
                        </a>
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
                        <span>Версия: ${n}</span>
                        <a href="${o}">Обратная связь</a>
                    </span>
                </div>

                <!-- Мобильный компактный блок: версия, обратная связь, ВКонтакте -->
                <div class="footer-mobile">
                    <span class="footer-mobile-version">Версия ${n}</span>
                    <div class="footer-mobile-links">
                        <a class="footer-mobile-feedback" href="${o}">
                            <svg class="footer-mobile-mail-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none">
                                <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.6"/>
                                <path d="M4 7l8 6 8-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
                            <span>Предложить улучшение</span>
                        </a>
                        <a class="footer-mobile-vk" href="https://vk.com/hrammonino" target="_blank" rel="noopener noreferrer" aria-label="Храм Георгия Победоносца во ВКонтакте">
                            <span class="footer-mobile-vk-icon" data-footer-vk></span>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    `,t.querySelectorAll("[data-footer-vk]").forEach(i=>{i.appendChild(Ke("./assets/icons/contacts-icons.svg","icon-vk"))})}const Vt={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Ce=50;async function Gt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await gt(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((a,s)=>{const r=Vt[a.id]||"";return`
                        <button type="button"
                                class="history-stage-chip${s===0?" active":""}"
                                data-stage="${s}"
                                aria-pressed="${s===0?"true":"false"}">
                            <strong class="history-stage-chip-year">${a.year||`Период ${s+1}`}</strong>
                            ${r?`<span class="history-stage-chip-hint">${r}</span>`:""}
                        </button>
                    `}).join("")}
            </div>
            ${t.map((a,s)=>`
                <div class="history-stage-panel"
                     data-stage-panel="${s}"${s===0?"":" hidden"}>
                    <div class="history-cards">
                        ${Qt(a)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Kt(e),e.querySelectorAll(".history-period-media img").forEach(a=>{a.addEventListener("error",()=>{const s=a.closest(".history-period"),r=a.closest(".history-period-media");r&&r.remove(),s&&s.classList.add("history-period--no-media")})})}}function Kt(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const a=e.querySelector('[data-stage-nav="prev"]'),s=e.querySelector('[data-stage-nav="next"]');let r=Math.max(0,t.findIndex(i=>i.classList.contains("active")));const o=i=>{if(i<0||i>=n.length)return;r=i,t.forEach((c,f)=>{const h=f===i;c.classList.toggle("active",h),c.setAttribute("aria-pressed",h?"true":"false")}),n.forEach((c,f)=>{c.hidden=f!==i}),a&&(a.disabled=i===0),s&&(s.disabled=i===n.length-1);const l=t[i];l&&l.scrollIntoView&&l.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((i,l)=>{i.addEventListener("click",()=>o(l))}),a&&a.addEventListener("click",()=>o(r-1)),s&&s.addEventListener("click",()=>o(r+1)),a&&(a.disabled=r===0),s&&(s.disabled=r===n.length-1),n.forEach(i=>{let l=null,c=null;i.addEventListener("touchstart",f=>{if(f.touches.length!==1){l=null,c=null;return}l=f.touches[0].clientX,c=f.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",f=>{if(l===null)return;const h=f.changedTouches&&f.changedTouches[0],g=h?h.clientX-l:0,k=h?h.clientY-c:0;l=null,c=null,!(Math.abs(k)>Math.abs(g))&&(g<=-Ce?o(r+1):g>=Ce&&o(r-1))},{passive:!0}),i.addEventListener("touchcancel",()=>{l=null,c=null},{passive:!0})})}function Qt(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
               <img src="${e.image}" alt="${e.alt||e.title||""}" loading="lazy">
           </div>`:"";return`
        <article class="history-period${t?"":" history-period--no-media"}">
            ${n}
            <div class="history-period-body">
                ${e.year?`<div class="history-period-year">${e.year}</div>`:""}
                <h3 class="history-period-title">${e.title||""}</h3>
                ${e.text?`<p class="history-period-text">${e.text}</p>`:""}
                ${e.note?`<p class="history-period-note">${e.note}</p>`:""}
            </div>
        </article>
    `}async function Xt(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await $t(),n=e.dataset.tab;if(n&&n!=="rector")return;const a=Array.isArray(t)?t.find(r=>/настоятел/i.test(r.role||""))||t[0]:null;if(!a){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${Jt(a)}
            <div class="rector-body">
                ${a.role?`<div class="rector-role">${a.role}</div>`:""}
                <h3 class="rector-name">${a.name||""}</h3>
                ${a.description?`<p class="rector-desc">${a.description}</p>`:""}
                ${Zt(a)}
            </div>
        </article>
    `;const s=e.querySelector(".rector-photo img");s&&s.addEventListener("error",()=>{const r=document.createElement("div");r.className="rector-photo rector-photo--placeholder",r.textContent="✥";const o=s.closest(".rector-photo");o&&o.replaceWith(r)})}function Jt(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function Zt(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
            <div class="rector-fact rector-fact--awards">
                <dt class="rector-fact-label">Награды</dt>
                <dd class="rector-fact-value">
                    <ul class="rector-awards">
                        ${e.awards.map(a=>`
                            <li class="rector-award">
                                <span class="rector-award-year">${a.year}</span>
                                <span class="rector-award-text">${a.text}</span>
                            </li>
                        `).join("")}
                    </ul>
                </dd>
            </div>`:"";return!t.length&&!n?"":`
        <dl class="rector-facts">
            ${t.map(([a,s])=>`
                <div class="rector-fact">
                    <dt class="rector-fact-label">${a}</dt>
                    <dd class="rector-fact-value">${s}</dd>
                </div>
            `).join("")}
            ${n}
        </dl>
    `}async function en(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await vt(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const a=[...t].sort((s,r)=>(s.level||0)-(r.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${a.map(nn).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(s=>{s.addEventListener("error",()=>{const r=s.closest(".hierarchy-step-photo");r&&r.remove()})})}function tn(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function nn(e){const t=tn(e.image),n=t?`<div class="hierarchy-step-photo">
               <img src="${t}" alt="${e.organization||""}" loading="lazy">
           </div>`:"",a=e.site?`<a class="hierarchy-step-site" href="${e.site}" target="_blank" rel="noopener">${e.site}</a>`:"";return`
        <li class="hierarchy-step">
            ${n}
            <div class="hierarchy-step-body">
                <h3 class="hierarchy-step-org">${e.organization||""}</h3>
                ${e.head?`<p class="hierarchy-step-head"><span class="hierarchy-step-label">Глава:</span> ${e.head}</p>`:""}
                ${e.cathedral?`<p class="hierarchy-step-meta">${e.cathedral}</p>`:""}
                ${a}
            </div>
        </li>
    `}async function an(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await bt(),n=e.dataset.tab;if(n&&n!=="patron")return;const a=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],s=t&&Array.isArray(t.links)?t.links.filter(o=>o&&o.url):[];if(!t||!t.title&&!a.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const r=sn(t.image);e.innerHTML=`
        <article class="patron">
            ${r?`
            <div class="patron-media">
                <img src="${r}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${a.length?`<div class="patron-life">${a.map(o=>`<p>${o}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${s.length?`
                <div class="patron-links">
                    ${s.map(o=>`<a class="patron-link" href="${o.url}" target="_blank" rel="noopener">${o.label||o.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(o=>{const i=()=>{const l=o.closest(".patron-media");l&&l.remove()};if(o.complete&&o.naturalWidth===0){i();return}o.addEventListener("error",i)})}function sn(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const rn=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],on={history:Gt,rector:Xt,hierarchy:en,patron:an};function ln(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${rn.map(l=>`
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
    `;const n=t.querySelector(".church-hub"),a=t.querySelector(".church-screen"),s=t.querySelector(".church-screen-content"),r=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(l=>{const c=()=>{const f=l.closest(".church-hub-media");f&&f.remove()};if(l.complete&&l.naturalWidth===0){c();return}l.addEventListener("error",c)});const o=()=>{a.hidden=!0,n.hidden=!1,delete s.dataset.tab,s.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=l=>{const c=on[l];c&&(n.hidden=!0,a.hidden=!1,s.dataset.tab=l,s.innerHTML="",c(s),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(l=>{l.addEventListener("click",()=>i(l.dataset.section))}),r.addEventListener("click",o)}async function cn(e){const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([ye(),Ye()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const s=a&&a.schedule_info,r=s&&s.title?String(s.title):"",o=s&&Array.isArray(s.items)?s.items.filter(l=>l&&(l.name||l.time)):[];r&&o.length&&`${r}${o.map(l=>{const c=l.name?`<strong>${l.name}</strong>`:"",f=l.time?String(l.time):"";return`<li class="church-schedule-item">${c}${c&&f?" — ":""}${f}</li>`}).join("")}`;const i=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function dn(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const a=n.filter(s=>s&&typeof s.url=="string"&&s.url.trim()).map(s=>({label:typeof s.label=="string"&&s.label.trim()?s.label.trim():"Открыть 3D-тур",url:s.url.trim()}));return a.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:a}:null}async function un(e){const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([ye(),Ye()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const s=n.working_hours.map(v=>`<li>${v}</li>`).join(""),r=a&&a.schedule_info,o=r&&r.title?String(r.title):"",i=r&&Array.isArray(r.items)?r.items.filter(v=>v&&(v.name||v.time)):[],l=o&&i.length?`<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${o}</h3>
                                <ul class="contacts-schedule-list">
                                    ${i.map(v=>{const T=v.name?`<strong>${v.name}</strong>`:"",I=v.time?String(v.time):"";return`<li class="contacts-schedule-item">${T}${T&&I?" — ":""}${I}</li>`}).join("")}
                                </ul>
                            </div>`:"",c="55.828678, 38.201837",[f,h]=c.split(",").map(v=>v.trim()),g=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${c}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${c}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${h},${f}`}],k=dn(n),L=`
                        <div class="action-menu" id="directionsMenu">
                            <p class="action-menu-title">Как добраться</p>
                            <p class="action-menu-text action-route">${n.directions}</p>
                            <div class="action-options">
                                ${g.map(v=>`<a href="${v.url}" target="_blank" rel="noopener" class="action-option">${v.label}</a>`).join("")}
                            </div>
                        </div>`,_=k?`
                        <div class="action-menu" id="tourMenu">
                            <p class="action-menu-title">${k.title}</p>
                            <p class="action-menu-text">${k.description}</p>
                            <div class="action-options">
                                ${k.links.map(v=>`<a href="${v.url}" target="_blank" rel="noopener" class="action-option">${v.label}</a>`).join("")}
                            </div>
                        </div>`:"";t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${n.title}</h2>
                
                <div class="contacts-grid">
                    <!-- Левая часть: Информация -->
                    <div class="contacts-info">
                        <div class="contacts-highlight">
                            <a href="tel:${n.phone.replace(/[^0-9+]/g,"")}" class="highlight-phone">
                                ${n.phone}
                            </a>
                            <p class="highlight-address">${n.address}</p>
                        </div>

                        ${n.email?`
                        <div class="info-row">
                            <span class="info-label">E-mail</span>
                            <p><a href="mailto:${n.email}">${n.email}</a></p>
                        </div>`:""}

                        <!-- Соцсеть (VK) под email -->
                        ${n.social&&n.social.vk?`
                        <div class="info-row info-social-row">
                            <span class="info-label">Официальная группа</span>
                            <a href="${n.social.vk}" target="_blank" rel="noopener" class="social-link" aria-label="ВКонтакте">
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

                    <!-- Правая часть: «Как добраться» и «3D-тур» — кнопки с всплывающими меню -->
                    <div class="contacts-side">
                        <div class="contacts-actions">
                            <div class="contacts-actions-btns">
                                <button type="button" class="action-btn" id="directionsToggle" aria-expanded="false" aria-controls="directionsMenu">
                                    <span>Как добраться</span>
                                    <span class="action-btn-caret" aria-hidden="true"></span>
                                </button>
                                ${k?`<button type="button" class="action-btn" id="tourToggle" aria-expanded="false" aria-controls="tourMenu">
                                    <span>3D-тур</span>
                                    <span class="action-btn-caret" aria-hidden="true"></span>
                                </button>`:""}
                            </div>
                            ${L}
                            ${_}
                        </div>
                    </div>
                </div>

                <!-- Реквизиты -->
                <div class="contacts-requisites">
                    <h3>Реквизиты для пожертвований</h3>
                    <p class="req-org">${n.requisites.organization}</p>
                    <div class="req-grid">
                        <div><strong>ИНН:</strong> ${n.requisites.inn}</div>
                        <div><strong>КПП:</strong> ${n.requisites.kpp}</div>
                        <div><strong>БИК:</strong> ${n.requisites.bik}</div>
                        <div><strong>К/с:</strong> ${n.requisites.ks}</div>
                        <div class="req-full"><strong>Р/с:</strong> ${n.requisites.rs}</div>
                        <div class="req-full"><strong>Банк:</strong> ${n.requisites.bank_name}</div>
                    </div>
                </div>
            </div>
        </section>
    `;const V="./assets/icons/contacts-icons.svg",X=document.getElementById("social-vk");X&&X.appendChild(Ke(V,"icon-vk","icon-social-small"));const R=t.querySelector(".contacts-actions"),B=Array.from(t.querySelectorAll(".action-btn")),G=(v=null)=>{B.forEach(T=>{if(T===v)return;const I=document.getElementById(T.getAttribute("aria-controls"));I&&I.classList.remove("open"),T.classList.remove("is-open"),T.setAttribute("aria-expanded","false")})};B.forEach(v=>{const T=document.getElementById(v.getAttribute("aria-controls"));T&&v.addEventListener("click",I=>{I.stopPropagation();const b=!T.classList.contains("open");G(v),T.classList.toggle("open",b),v.classList.toggle("is-open",b),v.setAttribute("aria-expanded",String(b))})}),R&&document.addEventListener("click",v=>{R.contains(v.target)||G()}),document.addEventListener("keydown",v=>{v.key==="Escape"&&G()})}function fe(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const a=e.items?`<ul class="info-list">${e.items.map(i=>`<li>${i}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${a}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const s=n.querySelector(".modal-close"),r=n.querySelector(".info-btn"),o=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};s.addEventListener("click",o),r.addEventListener("click",o),n.addEventListener("click",i=>{i.target===n&&o()})}const le={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"};async function hn(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-label">Цитата дня</div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;const n=r=>{var l;const o=document.getElementById("az_quote_wrap");if(!o)return;let i=r.link||"https://azbyka.ru/biblia";if(!r.link&&r.html){const c=String(r.html).match(/href="([^"]+)"/);c&&c[1]&&(i=c[1])}o.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                ${r.html}
            </div>
            <div class="quote-actions">
                <a href="${i}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
                <button type="button" class="quote-share-btn" title="Поделиться картинкой">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/>
                        <path d="M12 16V4M8 8l4-4 4 4"/>
                    </svg>
                    <span>Скриншот</span>
                </button>
            </div>
        `,(l=o.querySelector(".quote-share-btn"))==null||l.addEventListener("click",()=>qe(o))},a=()=>{var o;const r=document.getElementById("az_quote_wrap");r&&(r.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${le.text}</blockquote>
                <cite class="quote-fallback-source">${le.source}</cite>
            </div>
            <div class="quote-actions">
                <a href="${le.link}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
                <button type="button" class="quote-share-btn" title="Поделиться картинкой">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/>
                        <path d="M12 16V4M8 8l4-4 4 4"/>
                    </svg>
                    <span>Скриншот</span>
                </button>
            </div>
        `,(o=r.querySelector(".quote-share-btn"))==null||o.addEventListener("click",()=>qe(r)))};let s=null;try{s=await Et()}catch(r){console.warn("[Quote] Цитата дня Азбуки недоступна:",r)}s&&s.html?n(s):a()}async function qe(e){const t=e.querySelector(".quote-share-btn");t&&(t.disabled=!0);try{document.fonts&&document.fonts.ready&&await document.fonts.ready;let n;if(window.modernScreenshot&&window.modernScreenshot.domToPng)n=await window.modernScreenshot.domToPng(e,{pixelRatio:2,backgroundColor:null,style:{"backdrop-filter":"none","-webkit-backdrop-filter":"none"}});else if(window.html2canvas)n=(await window.html2canvas(e,{backgroundColor:null,scale:2,useCORS:!0,logging:!1})).toDataURL("image/png");else{console.warn("Нет библиотеки для скриншота (modern-screenshot / html2canvas)");return}const a=await(await fetch(n)).blob(),s=new File([a],"цитата-дня.png",{type:"image/png"});if(navigator.canShare&&navigator.canShare({files:[s]})){await navigator.share({files:[s],title:"Цитата дня",text:"Цитата дня"});return}if(navigator.clipboard&&window.ClipboardItem)try{await navigator.clipboard.write([new ClipboardItem({"image/png":a})]),ce("Картинка скопирована в буфер");return}catch{}const r=document.createElement("a");r.href=n,r.download="цитата-дня.png",r.click(),ce("Картинка сохранена")}catch(n){console.error("[Quote] Не удалось сделать скриншот:",n),ce("Не удалось создать картинку")}finally{t&&(t.disabled=!1)}}function ce(e){let t=document.getElementById("quote-toast");t||(t=document.createElement("div"),t.id="quote-toast",t.style.cssText=`
            position: fixed; left: 50%; bottom: 24px; transform: translateX(-50%);
            background: rgba(20,20,24,.92); color: #fff; padding: 10px 16px;
            border-radius: 10px; font-size: 13px; z-index: 9999;
            opacity: 0; transition: opacity .2s; pointer-events: none;
        `,document.body.appendChild(t)),t.textContent=e,t.style.opacity="1",clearTimeout(t._t),t._t=setTimeout(()=>{t.style.opacity="0"},2e3)}function pn(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function Xe(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:a,modifier:s="",showButton:r=!0,buttonText:o="Читать на Азбуке.ру →"}=n,i=t.link||pn(t.html,null),l=r&&!!i;return e.innerHTML=`
        <div class="azbyka-widget ${s}">
            <div class="azbyka-label">${a}</div>
            <div class="azbyka-text">${t.html}</div>
            ${l?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${o}
                    </a>
                </div>`:""}
        </div>
    `,!0}function Je(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Ze(e,t={}){if(!e)return;const{label:n,modifier:a="",heading:s="",text:r="",message:o="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:i="https://azbyka.ru/",linkText:l="Перейти на Азбуку.ру →"}=t,c=!!(s||r),f=c?`
            <div class="azbyka-text azbyka-fallback">
                ${s?`<h3 class="azbyka-fallback-title">${s}</h3>`:""}
                ${r?`<p class="azbyka-fallback-text">${r}</p>`:""}
            </div>`:`<p class="azbyka-empty">${o}</p>`,h=["azbyka-widget",c?"":"azbyka-widget--empty",a].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${h}">
            <div class="azbyka-label">${n}</div>
            ${f}
            ${i?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${l}
                    </a>
                </div>`:""}
        </div>
    `}const de="Вопрос дня",Ie={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function fn(e){const t=document.getElementById(e);if(!t)return;Je(t,de);let n=null;try{n=await Mt()}catch(a){console.warn("[Question] Вопрос дня Азбуки недоступен:",a)}if(!n){Ze(t,{label:de,modifier:"azbyka-question",heading:Ie.heading,text:Ie.text});return}Xe(t,n,{label:de,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const ue="Термин дня",He={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function mn(e){const t=document.getElementById(e);if(!t)return;Je(t,ue);let n=null;try{n=await xt()}catch(a){console.warn("[Term] Термин дня Азбуки недоступен:",a)}if(!n){Ze(t,{label:ue,modifier:"azbyka-term",heading:He.heading,text:He.text});return}Xe(t,n,{label:ue,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const yn="https://azbyka.ru/days/widgets/presentations.json",ve="Святые дня",gn=12e3;async function vn(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${ve}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await bn(gn),a=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!a)throw new Error("Пустой ответ");wn(t,n.imgs,a)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),kn(t)}}}async function bn(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const a=new URLSearchParams({image:"1",prevNextLinks:"0"}),s=await fetch(`${yn}?${a.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!s.ok)throw new Error(`HTTP ${s.status}`);return await s.json()}finally{clearTimeout(n)}}function wn(e,t,n){const a=Array.isArray(t)?t.filter(Boolean):[],s=a.length?a[Math.floor(Math.random()*a.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${ve}</div>
        <div class="azbyka-saints-body">
            ${s?`<div class="days-image">${s}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(r=>{r.target||(r.target="_blank",r.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(r=>{if(r.style.width="",r.style.height="",r.style.maxWidth="",r.removeAttribute("width"),r.removeAttribute("height"),!r.alt){const o=r.closest("a");r.alt=o&&o.title||"Икона святого дня"}r.loading="lazy",r.decoding="async"})}function kn(e){e.innerHTML=`
        <div class="azbyka-label">${ve}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}const $n=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Sn=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Ln(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function En(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const a=Math.round((n-t)/864e5);return a<=0?"сегодня":a===1?"завтра":a===2?"послезавтра":`через ${a} ${Ln(a)}`}async function Mn(e){const t=document.getElementById(e);if(!t)return;const n=await Ve(1);if(!n.length){t.innerHTML="";return}const a=n[0],s=`${Sn[a.date.getDay()]}, ${a.day} ${$n[a.monthIndex]||""}`,r=En(a.date),o=n.map(i=>`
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
    `}const xn={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Tn="Все";async function An(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const a=(await yt()||[]).filter(h=>h&&h.src&&!h.placeholder);if(!a.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const s=[],r={};a.forEach(h=>{const g=h.category;!g||s.includes(g)||(s.push(g),r[g]=h.categoryLabel||xn[g]||g.replace(/_/g," "))});let o="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${s.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${De("all",Tn,a.length,!0)}
                    ${s.map(h=>De(h,r[h],a.filter(g=>g.category===h).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${a.map(Cn).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const i=t.querySelector(".gallery-grid"),l=t.querySelector(".gallery-filters"),c=t.querySelector("[data-gallery-empty]"),f=()=>o==="all"?a:a.filter(h=>h.category===o);qn({filters:l,grid:i,empty:c,getVisiblePhotos:f,setActiveCategory:h=>{o=h}}),In(t),Hn({grid:i,photos:a,getVisiblePhotos:f})}function De(e,t,n,a=!1){return`
        <button type="button" class="gallery-filter${a?" active":""}"
                data-category="${e}" aria-pressed="${a?"true":"false"}">
            ${t} <span class="gallery-filter-count">${n}</span>
        </button>`}function Cn(e,t){const n=e.alt||"";return`
        <button type="button" class="gallery-item" data-category="${e.category||""}" data-index="${t}"
                aria-label="${n||"Открыть фотографию"}">
            <img src="${e.src}" alt="${n}" loading="lazy">
        </button>`}function qn({filters:e,grid:t,empty:n,getVisiblePhotos:a,setActiveCategory:s}){e&&e.addEventListener("click",r=>{const o=r.target.closest(".gallery-filter");if(!o)return;const i=o.dataset.category||"all";s(i),e.querySelectorAll(".gallery-filter").forEach(l=>{const c=l===o;l.classList.toggle("active",c),l.setAttribute("aria-pressed",c?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(l=>{const c=i==="all"||l.dataset.category===i;l.hidden=!c}),n&&(n.hidden=a().length>0)})}function In(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const a=t.closest(".gallery-item"),s=document.createElement("span");s.className="gallery-item-placeholder",s.textContent="✥",t.replaceWith(s),a&&(a.dataset.broken="1",a.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function Hn({grid:e,photos:t,getVisiblePhotos:n}){const a=document.createElement("div");a.className="gallery-lightbox",a.hidden=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Просмотр фотографий"),a.innerHTML=`
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(a);const s=a.querySelector(".gallery-lightbox-stage"),r=a.querySelector(".gallery-lightbox-img"),o=a.querySelector(".gallery-lightbox-caption"),i=a.querySelector(".gallery-lightbox-thumbs"),l=a.querySelector(".gallery-lightbox-close"),c=a.querySelector('[data-dir="prev"]'),f=a.querySelector('[data-dir="next"]');let h=[],g=0,k=!1,L=null,_=0;const V=()=>{i.innerHTML=h.map((b,$)=>{const C=b.alt||""||`Фото ${$+1} из ${h.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${$}"
                        aria-label="${C}">
                    <img src="${b.src}" alt="" loading="lazy">
                </button>`}).join("")},X=(b="smooth")=>{const $=i.querySelectorAll(".gallery-lightbox-thumb");$.forEach((C,oe)=>{const ee=oe===g;C.classList.toggle("active",ee),ee?C.setAttribute("aria-current","true"):C.removeAttribute("aria-current")});const S=$[g];S&&typeof S.scrollIntoView=="function"&&S.scrollIntoView({behavior:b,inline:"center",block:"nearest"})},R=({scroll:b="smooth"}={})=>{const $=h[g];if(!$)return;r.src=$.src;const S=$.alt||"";r.alt=S,o.textContent=S,o.hidden=!S;const C=h.length>1;c.hidden=!C,f.hidden=!C,i.hidden=!C,X(b)},B=b=>{h.length<=1||(g=(g+b+h.length)%h.length,R({scroll:"smooth"}))},G=(b,$)=>{h=n(),h.length&&(g=h.indexOf(t[b]),g<0&&(g=0),L=$||null,a.hidden=!1,k=!0,document.body.classList.add("gallery-lightbox-open"),V(),R({scroll:"auto"}),l.focus({preventScroll:!0}))},v=()=>{k&&(a.hidden=!0,k=!1,r.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"),L&&document.contains(L)&&L.focus({preventScroll:!0}),L=null)};e.addEventListener("click",b=>{const $=b.target.closest(".gallery-item");if(!$||$.dataset.broken==="1")return;const S=Number($.dataset.index);Number.isInteger(S)&&G(S,$)}),i.addEventListener("click",b=>{const $=b.target.closest(".gallery-lightbox-thumb");if(!$)return;const S=Number($.dataset.thumbIndex);!Number.isInteger(S)||S===g||(g=S,R({scroll:"smooth"}))}),l.addEventListener("click",v),c.addEventListener("click",()=>B(-1)),f.addEventListener("click",()=>B(1)),a.addEventListener("click",b=>{Date.now()-_<350||(b.target===a||b.target===s)&&v()});let T=null,I=null;s.addEventListener("touchstart",b=>{b.touches.length===1&&(T=b.touches[0].clientX,I=b.touches[0].clientY)},{passive:!0}),s.addEventListener("touchend",b=>{if(T===null)return;const $=b.changedTouches[0],S=$.clientX-T,C=$.clientY-I;T=null,I=null,!(Math.abs(S)<40||Math.abs(S)<=Math.abs(C))&&(_=Date.now(),B(S<0?1:-1))},{passive:!0}),document.addEventListener("keydown",b=>{k&&(b.key==="Escape"?v():b.key==="ArrowLeft"?B(-1):b.key==="ArrowRight"&&B(1))})}const _e="install_prompt_shown";function Dn(e){try{return localStorage.getItem(e)}catch{return null}}function _n(e,t){try{localStorage.setItem(e,t)}catch{}}function Bn(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Dn(_e))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),a=/android/.test(t);if(!n&&!a)return;let s=null,r=null,o=!1;const i=document.createElement("div");i.className="install-prompt",document.body.appendChild(i);const l=()=>{o=!0,i.classList.remove("visible"),_n(_e,"true"),setTimeout(()=>i.remove(),300)},c=f=>{if(o||r===f)return;r=f;let h="",g="";n?(h='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',g='<button type="button" class="install-prompt-close">Понятно</button>'):a&&(f==="native"?(h="Нажмите кнопку ниже, чтобы установить приложение.",g=`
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
        `;const k=i.querySelector(".install-prompt-close");k&&k.addEventListener("click",l);const L=i.querySelector("#nativeInstallBtn");L&&L.addEventListener("click",async()=>{s&&(s.prompt(),await s.userChoice,s=null,l())}),setTimeout(()=>i.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",f=>{f.preventDefault(),s=f,c("native")}),window.addEventListener("appinstalled",()=>{s=null,l()}),setTimeout(()=>{r||c("fallback")},2e3)}const et="weather_snow_cache",On=1800*1e3,Nn=5e3,zn=55.835,jn=38.185,Rn=new Set([71,73,75,77,85,86]),Pn=`https://api.open-meteo.com/v1/forecast?latitude=${zn}&longitude=${jn}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let se=null;function Fn(){try{const e=localStorage.getItem(et);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function Wn(e){try{localStorage.setItem(et,JSON.stringify(e))}catch{}}async function Un(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},Nn);try{const n=await fetch(Pn,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const a=await n.json(),s=a&&a.current;if(!s)throw new Error("в ответе нет блока current");const r=Number(s.weather_code),o=Number(s.snowfall||0);return Rn.has(r)||o>0}finally{clearTimeout(t)}}async function Yn(){const e=Fn();return e&&Date.now()-e.ts<On?e.snowing:(se||(se=Un().then(t=>(Wn({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{se=null})),se)}const Be="snow-layer",Vn="snowflake",Gn=26,Kn=14,tt="(max-width: 767px)",me="snow_override";let z=null,Oe=!1,Ne=0,he=null;function Qn(e){try{return localStorage.getItem(e)}catch{return null}}function ze(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Xn(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function be(){return!!(window.matchMedia&&window.matchMedia(tt).matches)}function nt(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function Jn(){return be()?Kn:Gn}function at(){const e=Qn(me);return e==="on"||e==="off"?e:null}function Z(e){e==="on"||e==="off"?ze(me,e):ze(me,null)}function Zn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?Z("on"):["0","false","off","no"].includes(t)?Z("off"):Z(null),e.delete("snow");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function ea(){return he||(he=Yn()),he}function ta(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function na(e){const t=document.createElement("span");t.className=Vn;const n=(e+1)*7919,a=h=>ta(n+h),s=3+Math.round(a(1)*4),r=a(2)*100,o=9+a(3)*10,i=-(a(4)*19),l=Math.round(a(5)*60-30),c=.35+a(6)*.5,f=.6+a(7)*.9;return t.style.width=`${s}px`,t.style.height=`${s}px`,t.style.left=`${r.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${o.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${i.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${l}px`),t.style.setProperty("--snow-opacity",c.toFixed(2)),t.style.setProperty("--snow-scale",f.toFixed(2)),t}function aa(){if(z||document.querySelector(`.${Be}`))return;z=document.createElement("div"),z.className=Be,z.setAttribute("aria-hidden","true");const e=Jn();for(let t=0;t<e;t+=1)z.appendChild(na(t));document.body.appendChild(z)}function sa(){z&&(z.remove(),z=null)}async function ra(){if(Xn())return!1;const e=at();if(e==="on")return!0;if(e==="off"||!ne()||!be()||!nt())return!1;const t=await ea();return t===null?!0:t}async function je(){const e=Ne+=1,t=await ra();e===Ne&&(t?aa():sa())}function re(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>je()):setTimeout(()=>je(),0)}function oa(){if(!Oe){if(Oe=!0,Zn(),window.addEventListener("hashchange",re),window.matchMedia){const e=window.matchMedia(tt);e.addEventListener?e.addEventListener("change",re):e.addListener&&e.addListener(re)}re()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{Z("on"),window.location.reload()},off:()=>{Z("off"),window.location.reload()},auto:()=>{Z(null),window.location.reload()},state:()=>({override:at(),winter:ne(),mobile:be(),home:nt(),layer:!!z})});const ia=["home","services","calendar","church","gallery","contacts"];function la(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":ia.includes(t)?t:"home"}let Re=!1;function Pe(){const e=la();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!Re&&(Re=!0,An("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;mt(),oa(),ut("header-root"),Ht("hero-root"),Pt("mobile-nav-root"),hn("azbyka-quote-root"),Mn("home-nearest-root"),fn("azbyka-question-root"),mn("azbyka-term-root"),vn("azbyka-saints-root"),cn("church-intro"),ln("church-root"),un("contacts-root"),Ft("services-welcome-root",!0),Ut("calendar-root",e.getFullYear(),e.getMonth()),Yt("footer-root"),window.addEventListener("hashchange",Pe),Pe(),Bn(),await ca()});async function ca(){if(!localStorage.getItem("welcome_shown")){fe({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const a=await Le();a&&localStorage.setItem("app_version",a.version);return}const t=await Le();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(fe({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await da()}async function da(){const e=await kt(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const a=Date.now(),s=t.find(r=>{if(!r||r.enabled===!1||r.id&&n.includes(r.id))return!1;if(r.until){const o=Date.parse(r.until);if(!Number.isNaN(o)&&a>o)return!1}return!0});s&&(fe({type:s.type||"announcement",title:s.title,message:s.message,items:s.items,buttonText:s.buttonText,thanksText:s.thanksText}),s.id&&(n.push(s.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
