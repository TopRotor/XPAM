(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();function _n(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Rn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function st(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const qn=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,On=`<img class="brand-symbol" src="${qn}" alt="" aria-hidden="true">`,Bn=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Hn=Bn.filter(e=>e.page!=="calendar");function Pn(e){const t=document.getElementById(e);if(!t)return;_n(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${On}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Hn.map(a=>`<a href="${a.href}" data-page="${a.page}" class="${a.page==="home"?"active":""}">${a.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=a=>{const o=a==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};r(st()),n.addEventListener("click",()=>{r(Rn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(st())})}const qe="season_override",Fn=[11,0,1];function Un(e){try{return localStorage.getItem(e)}catch{return null}}function it(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Bt(e=new Date){return Fn.includes(e.getMonth())?"winter":"summer"}function Ht(){const e=Un(qe);return e==="winter"||e==="summer"?e:null}function ne(e){e==="winter"||e==="summer"?it(qe,e):it(qe,null)}function jn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?ne("winter"):["0","false","off","no"].includes(t)?ne("summer"):ne(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function me(){return(Ht()||Bt())==="winter"}function zn(){jn();const e=me();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{ne("winter"),window.location.reload()},off:()=>{ne("summer"),window.location.reload()},auto:()=>{ne(null),window.location.reload()},state:()=>({winter:me(),dateSeason:Bt(),override:Ht()})});const Ce=new Map;async function Y(e){if(Ce.has(e))return Ce.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const n=await t.json();return Ce.set(e,n),n}async function Wn(){try{const e=await Y("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Vn(){try{const e=await Y("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Yn(){try{const e=await Y("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function Gn(){try{return await Y("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function Kn(e){return String(e).padStart(2,"0")}const ct=new Set;async function Oe(e,t){const n=new Date,r=Number.isInteger(e)?e:n.getFullYear(),a=Number.isInteger(t)?t:n.getMonth(),o=[`./data/schedule/${r}/${Kn(a+1)}.json`,`./data/schedule/${r}/${a+1}.json`];for(const i of o)if(!ct.has(i))try{const s=await Y(i);return s&&s.year===void 0&&(s.year=r),s&&s.monthIndex===void 0&&(s.monthIndex=a),s}catch{ct.add(i)}return null}async function Pt(){try{return await Y("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function Ye(){try{return await Y("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function lt(){try{return await Y("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function Xn(){try{const e=await Y("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function Qn(){try{const e=await Y("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Ft(e=3,t=new Date){const n=h=>{const f=String(h==null?"":h).match(/(\d{1,2}):(\d{2})/);return f?parseInt(f[1],10)*60+parseInt(f[2],10):null},r=(h,f,p)=>{const{year:v,monthIndex:b}=h,$=new Date(v,b,f);return(p.services||[]).map(E=>{const k=E.match(/(\d{1,2}:\d{2})/);return{date:$,day:f,monthIndex:b,time:k?k[1]:"",name:(k?E.replace(k[0],""):E).trim(),saint:p.saint||""}})},a=(h,f,p)=>{const{year:v,monthIndex:b}=h;let $=null;if((p.services||[]).forEach(w=>{const T=n(w);T!=null&&($===null||T>$)&&($=T)}),$===null)return new Date(v,b,f+1,0,0,0,0).getTime();const E=Math.floor($/60),k=$%60;return new Date(v,b,f,E,k,0,0).getTime()+36e5},o=h=>Object.keys(h.days).map(Number).sort((f,p)=>f-p).filter(f=>{const p=h.days[f];return!p||!Array.isArray(p.services)||!p.services.length?!1:t.getTime()<a(h,f,p)}),i=(h,f,p)=>{const v=[];let b=0;for(const $ of f){const E=h.days[$];if(!(!E||!Array.isArray(E.services)||!E.services.length)&&(v.push(...r(h,$,E)),b+=1,b>=p))break}return v},s=await Oe();if(s&&s.days){const h=o(s);if(h.length){const f=i(s,h,e);if(f.length)return f}}const c=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let l=c.year,d=c.monthIndex+1;d>11&&(d=0,l+=1);const u=await Oe(l,d);if(u&&u.days){const h=o(u);if(h.length){const f=i(u,h,e);if(f.length)return f}}if(s&&s.days){const h=Object.keys(s.days).map(Number).sort((f,p)=>f-p);return i(s,h,e)}return[]}const Jn="https://azbyka.ru/wp-json/az/v1",Zn=12e3;async function Ge(e){const t=new AbortController,n=setTimeout(()=>t.abort(),Zn);try{const r=await fetch(`${Jn}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const a=await r.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function er(){return Ge("bquote-of-day")}function tr(){return Ge("question-of-day")}function nr(){return Ge("term-of-day")}const rr="./images/common/hero.jpg",ar="./images/common/hero_winter.jpg";function Ut(e=me()){return e?ar:rr}function jt(e,t,n=""){const r="http://www.w3.org/2000/svg",a=document.createElementNS(r,"svg");n&&a.setAttribute("class",n),a.setAttribute("aria-hidden","true"),a.setAttribute("focusable","false");const o=document.createElementNS(r,"use");return o.setAttribute("href",`${e}#${t}`),a.appendChild(o),a}const zt=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Wt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,Vt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Yt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,or=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,sr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${zt}</svg>`,ir=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],cr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function lr(e){const t=document.getElementById(e);if(!t)return;const n=Ut();let r=[];try{r=await Ft(1)}catch{r=[]}const a=r.length?r[0]:null,o=a?`${ir[a.date.getDay()]}, ${a.day} ${cr[a.monthIndex]}`:"",i=r.length===1?`<div class="note-time">${a.time||"—:—"}</div>
           <div class="note-type">${a.name}</div>`:`<ul class="note-services">
               ${r.map(l=>`
                   <li class="note-service">
                       <span class="note-service-time">${l.time||"—:—"}</span>
                       <span class="note-service-name">${l.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${sr}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · рабочий посёлок Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${a?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${o}</div>
                    ${i}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const s=t.querySelector(".hero");s&&dr(s,n);const c=t.querySelector(".hero h1");c&&ur(c)}function dr(e,t){const n=o=>{const i=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},r=Ut(!1);if(n(t),t===r)return;const a=new Image;a.onerror=()=>n(r),a.src=new URL(t,document.baseURI).href}function ur(e){function t(){e.style.fontSize="";const a=e.parentElement,o=a?a.clientWidth:e.clientWidth;if(!o)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>o+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const hr=new URL("./assets/icons/chram.png",document.baseURI).href,de={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${zt}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${hr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},fr=[{href:"#home",page:"home",label:"Главная",icon:de.home},{href:"#services",page:"services",label:"Службы",icon:de.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:de.calendar},{href:"#church",page:"church",label:"О храме",icon:de.about}],mr=fr.filter(e=>e.page!=="calendar"),pr=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],gr=["gallery","contacts"];function yr(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function vr(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${pr.map(s=>`<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${mr.map(s=>`
                <a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${s.icon}</span>
                    <span class="mobile-nav-label">${s.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${de.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),a=document.getElementById("mobileMoreBackdrop"),o=()=>{const s=n.classList.contains("open"),c=gr.includes(yr());r.classList.toggle("active",s||c),r.setAttribute("aria-expanded",String(s)),a&&a.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),o()};r.addEventListener("click",()=>{n.classList.toggle("open"),o()}),a&&a.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),Ye().then(s=>{const c=s&&s.social&&s.social.vk;if(!c)return;const l=document.createElement("a");l.href=c,l.textContent="Группа ВКонтакте",l.target="_blank",l.rel="noopener noreferrer",l.addEventListener("click",i),n.appendChild(l)}).catch(()=>{}),window.addEventListener("hashchange",i),o()}function br(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,a=new Date().getHours();let o="Добро пожаловать";a>=5&&a<12?o="Доброе утро":a>=12&&a<18?o="Добрый день":o="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],l=`${i.getDate()} ${c[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${l}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const wr=180,kr=120,Sr="Храм Георгия Победоносца, Монино",$r="-//Храм Георгия Победоносца в Монино//Расписание//RU";function ie(e){return String(e).padStart(2,"0")}function ce(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function dt(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function Er(e){if(dt(e)<=75)return e;const t=[];let n="",r=0;for(const a of e){const o=dt(a);r+o>75&&n?(t.push(n),n=" "+a,r=1+o):(n+=a,r+=o)}return n&&t.push(n),t.join(`\r
`)}function Se(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+ie(t.getUTCMonth()+1)+ie(t.getUTCDate())+"T"+ie(t.getUTCHours())+ie(t.getUTCMinutes())+ie(t.getUTCSeconds())+"Z"}function Ee(e,t,n,r){const a=String(r||"").match(/(\d{1,2}):(\d{2})/),o=a?parseInt(a[1],10):0,i=a?parseInt(a[2],10):0,s=Date.UTC(e,t,n,o,i,0,0)-wr*60*1e3;return new Date(s)}function Gt(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",a=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:a}}function ut(e,t,n,r,a={}){const o=Date.now(),i=a.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((s,c)=>{const{time:l,name:d}=Gt(s),u=Ee(e,t,n,l);return{year:e,monthIndex:t,day:n,time:l,name:d,index:c,location:a.location,description:a.description,_startMs:u.getTime()}}).filter(s=>!i||s._startMs>o).map(({_startMs:s,...c})=>c)}function Tr(e,t,n){const r=e.time||"",a=e.name||"Богослужение",o=e.location||Sr,i=Ee(e.year,e.monthIndex,e.day,r),s=new Date(i.getTime()+kr*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${Se(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${Se(i)}`,`DTEND:${Se(s)}`,`SUMMARY:${ce(a)}`,`DESCRIPTION:${ce(e.description||a)}`,`LOCATION:${ce(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ce(a)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ce(a)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Be(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=Se(n),a=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${$r}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{Ee(i.year,i.monthIndex,i.day,i.time||"").getTime()<=a||o.push(...Tr(i,r,s))}),o.push("END:VCALENDAR"),o.map(Er).join(`\r
`)+`\r
`}function Ar(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const Kt=112,Xt=72,Qt=89,Jt=115;let Ie;function Lr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Mr(e){let t=-1;Ie||(Ie=Lr());for(let n=0;n<e.length;n++)t=Ie[(t^e[n])&255]^t>>>8;return t^-1}function xr(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===Kt&&e[n-2]===Xt&&e[n-1]===Qt&&e[n]===Jt)return n-3;return 0}function Cr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=Kt,r[1]=Xt,r[2]=Qt,r[3]=Jt,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const a=Mr(r),o=new Uint8Array(4);if(o[0]=a>>>24,o[1]=a>>>16,o[2]=a>>>8,o[3]=a&255,n){const i=xr(e);return e.set(r,i),e.set(o,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(r,37),s.set(o,50),s}}const Zt="[modern-screenshot]",Z=typeof window!="undefined",Ir=Z&&"Worker"in window,Dr=Z&&"atob"in window;var Ot;const Ke=Z?(Ot=window.navigator)==null?void 0:Ot.userAgent:"",en=Ke.includes("Chrome"),$e=Ke.includes("AppleWebKit")&&!en,Xe=Ke.includes("Firefox"),Nr=e=>e&&"__CONTEXT__"in e,_r=e=>e.constructor.name==="CSSFontFaceRule",Rr=e=>e.constructor.name==="CSSImportRule",qr=e=>e.constructor.name==="CSSLayerBlockRule",V=e=>e.nodeType===1,pe=e=>typeof e.className=="object",tn=e=>e.tagName==="image",Or=e=>e.tagName==="use",ue=e=>V(e)&&typeof e.style!="undefined"&&!pe(e),Br=e=>e.nodeType===8,Hr=e=>e.nodeType===3,oe=e=>e.tagName==="IMG",Te=e=>e.tagName==="VIDEO",Pr=e=>e.tagName==="CANVAS",Fr=e=>e.tagName==="TEXTAREA",Ur=e=>e.tagName==="INPUT",jr=e=>e.tagName==="STYLE",zr=e=>e.tagName==="SCRIPT",Wr=e=>e.tagName==="SELECT",Vr=e=>e.tagName==="SLOT",Yr=e=>e.tagName==="IFRAME",Gr=(...e)=>console.warn(Zt,...e);function Kr(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const He=e=>e.startsWith("data:");function nn(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(Z&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!Z)return e;const n=Ae().implementation.createHTMLDocument(),r=n.createElement("base"),a=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(a),t&&(r.href=t),a.href=e,a.href}function Ae(e){var t;return(t=e&&V(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Le="http://www.w3.org/2000/svg";function Xr(e,t,n){const r=Ae(n).createElementNS(Le,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function Qr(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function Jr(e,t="image/png",n=1){try{return await new Promise((r,a)=>{e.toBlob(o=>{o?r(o):a(new Error("Blob is null"))},t,n)})}catch(r){if(Dr)return Zr(e.toDataURL(t,n));throw r}}function Zr(e){var s,c;const[t,n]=e.split(","),r=(c=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?c:void 0,a=window.atob(n),o=a.length,i=new Uint8Array(o);for(let l=0;l<o;l+=1)i[l]=a.charCodeAt(l);return new Blob([i],{type:r})}function rn(e,t){return new Promise((n,r)=>{const a=new FileReader;a.onload=()=>n(a.result),a.onerror=()=>r(a.error),a.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?a.readAsDataURL(e):t==="arrayBuffer"&&a.readAsArrayBuffer(e)})}const ea=e=>rn(e,"dataUrl"),ta=e=>rn(e,"arrayBuffer");function re(e,t){const n=Ae(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function he(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:a,onError:o,onWarn:i}=t!=null?t:{},s=typeof e=="string"?re(e,Ae(a)):e;let c=null,l=null;function d(){n(s),c&&clearTimeout(c),l==null||l()}if(r&&(c=setTimeout(d,r)),Te(s)){const u=s.currentSrc||s.src;if(!u)return s.poster?he(s.poster,t).then(n):d();if(s.readyState>=2)return d();const h=d,f=p=>{i==null||i("Failed video load",u,p),o==null||o(p),d()};l=()=>{s.removeEventListener("loadeddata",h),s.removeEventListener("error",f)},s.addEventListener("loadeddata",h,{once:!0}),s.addEventListener("error",f,{once:!0})}else{const u=tn(s)?s.href.baseVal:s.currentSrc||s.src;if(!u)return d();const h=async()=>{if(oe(s)&&"decode"in s)try{await s.decode()}catch(p){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||u,p)}d()},f=p=>{i==null||i("Failed image load",s.dataset.originalSrc||u,p),d()};if(oe(s)&&s.complete)return h();l=()=>{s.removeEventListener("load",h),s.removeEventListener("error",f)},s.addEventListener("load",h,{once:!0}),s.addEventListener("error",f,{once:!0})}})}async function na(e,t){ue(e)&&(oe(e)||Te(e)?await he(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>he(r,t)))))}const an=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function on(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let ht=0;function ra(e){const t=`${Zt}[#${ht}]`;return ht++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&Gr(...n)}}function aa(e){return{cache:e?"no-cache":"force-cache"}}async function Qe(e,t){return Nr(e)?e:oa(e,{...t,autoDestruct:!0})}async function oa(e,t){var f,p,v,b,$;const{scale:n=1,workerUrl:r,workerNumber:a=1}=t||{},o=!!(t!=null&&t.debug),i=(f=t==null?void 0:t.features)!=null?f:!0,s=(p=e.ownerDocument)!=null?p:Z?window.document:void 0,c=(b=(v=e.ownerDocument)==null?void 0:v.defaultView)!=null?b:Z?window:void 0,l=new Map,d={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:aa(($=t==null?void 0:t.fetch)==null?void 0:$.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:a,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:ra(o),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:sn(s),svgDefsElement:s==null?void 0:s.createElementNS(Le,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:Ir&&r&&a?a:0})].map(()=>{try{const E=new Worker(r);return E.onmessage=async k=>{var T,R,L,D;const{url:M,result:w}=k.data;w?(R=(T=l.get(M))==null?void 0:T.resolve)==null||R.call(T,w):(D=(L=l.get(M))==null?void 0:L.reject)==null||D.call(L,new Error(`Error receiving message from worker: ${M}`))},E.onmessageerror=k=>{var w,T;const{url:M}=k.data;(T=(w=l.get(M))==null?void 0:w.reject)==null||T.call(w,new Error(`Error receiving message from worker: ${M}`))},E}catch(E){return d.log.warn("Failed to new Worker",E),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[Kr(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:l,drawImageCount:0,tasks:[],features:i,isEnable:E=>{var k,M;return E==="restoreScrollPosition"?typeof i=="boolean"?!1:(k=i[E])!=null?k:!1:typeof i=="boolean"?i:(M=i[E])!=null?M:!0},shadowRoots:[]};d.log.time("wait until load"),await na(e,{timeout:d.timeout,onWarn:d.log.warn}),d.log.timeEnd("wait until load");const{width:u,height:h}=sa(e,d);return d.width=u,d.height=h,d}function sn(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function sa(e,t){let{width:n,height:r}=t;if(V(e)&&(!n||!r)){const a=e.getBoundingClientRect();n=n||a.width||Number(e.getAttribute("width"))||0,r=r||a.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function ia(e,t){const{log:n,timeout:r,drawImageCount:a,drawImageInterval:o}=t;n.time("image to canvas");const i=await he(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=ca(e.ownerDocument,t),l=()=>{try{c==null||c.drawImage(i,0,0,s.width,s.height)}catch(d){t.log.warn("Failed to drawImage",d)}};if(l(),t.isEnable("fixSvgXmlDecode"))for(let d=0;d<a;d++)await new Promise(u=>{setTimeout(()=>{c==null||c.clearRect(0,0,s.width,s.height),l(),u()},d+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function ca(e,t){const{width:n,height:r,scale:a,backgroundColor:o,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*a),s.height=Math.floor(r*a),s.style.width=`${n}px`,s.style.height=`${r}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const c=s.getContext("2d");return c&&o&&(c.fillStyle=o,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function cn(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return re(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),r=e.getContext("2d"),a=n.getContext("2d");try{return r&&a&&a.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function la(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return Je(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function da(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function ua(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return re(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let a=!0;if(await he(n,{onError:()=>a=!1,onWarn:t.log.warn}),!a)return e.poster?re(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const o=r.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const i=o.getContext("2d");i&&i.drawImage(n,0,0,o.width,o.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?re(e.poster,e.ownerDocument):n}return cn(o,t)}return n}function ha(e,t){return Pr(e)?cn(e,t):Yr(e)?la(e,t):oe(e)?da(e):Te(e)?ua(e,t):e.cloneNode(!1)}function fa(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${an()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const ma=["width","height","-webkit-text-fill-color"],pa=["stroke","fill"];function ln(e,t,n){const{defaultComputedStyles:r}=n,a=e.nodeName.toLowerCase(),o=pe(e)&&a!=="svg",i=o?pa.map(v=>[v,e.getAttribute(v)]).filter(([,v])=>v!==null):[],s=[o&&"svg",a,i.map((v,b)=>`${v}=${b}`).join(","),t].filter(Boolean).join(":");if(r.has(s))return r.get(s);const c=fa(n),l=c==null?void 0:c.contentWindow;if(!l)return new Map;const d=l==null?void 0:l.document;let u,h;o?(u=d.createElementNS(Le,"svg"),h=u.ownerDocument.createElementNS(u.namespaceURI,a),i.forEach(([v,b])=>{h.setAttributeNS(null,v,b)}),u.appendChild(h)):u=h=d.createElement(a),h.textContent=" ",d.body.appendChild(u);const f=l.getComputedStyle(h,t),p=new Map;for(let v=f.length,b=0;b<v;b++){const $=f.item(b);ma.includes($)||p.set($,f.getPropertyValue($))}return d.body.removeChild(u),r.set(s,p),p}function dn(e,t,n){var s;const r=new Map,a=[],o=new Map;if(n)for(const c of n)i(c);else for(let c=e.length,l=0;l<c;l++){const d=e.item(l);i(d)}for(let c=a.length,l=0;l<c;l++)(s=o.get(a[l]))==null||s.forEach((d,u)=>r.set(u,d));function i(c){const l=e.getPropertyValue(c),d=e.getPropertyPriority(c),u=c.lastIndexOf("-"),h=u>-1?c.substring(0,u):void 0;if(h){let f=o.get(h);f||(f=new Map,o.set(h,f)),f.set(c,[l,d])}t.get(c)===l&&!d||(h?a.push(h):r.set(c,[l,d]))}return r}function ga(e,t,n,r){var u,h,f,p;const{ownerWindow:a,includeStyleProperties:o,currentParentNodeStyle:i}=r,s=t.style,c=a.getComputedStyle(e),l=ln(e,null,r);i==null||i.forEach((v,b)=>{l.delete(b)});const d=dn(c,l,o);d.delete("transition-property"),d.delete("all"),d.delete("d"),d.delete("content"),n&&(d.delete("position"),d.delete("margin-top"),d.delete("margin-right"),d.delete("margin-bottom"),d.delete("margin-left"),d.delete("margin-block-start"),d.delete("margin-block-end"),d.delete("margin-inline-start"),d.delete("margin-inline-end"),d.set("box-sizing",["border-box",""])),((u=d.get("background-clip"))==null?void 0:u[0])==="text"&&t.classList.add("______background-clip--text"),en&&(d.has("font-kerning")||d.set("font-kerning",["normal",""]),(((h=d.get("overflow-x"))==null?void 0:h[0])==="hidden"||((f=d.get("overflow-y"))==null?void 0:f[0])==="hidden")&&((p=d.get("text-overflow"))==null?void 0:p[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&d.set("text-overflow",["clip",""]));for(let v=s.length,b=0;b<v;b++)s.removeProperty(s.item(b));return d.forEach(([v,b],$)=>{s.setProperty($,v,b)}),d}function ya(e,t){(Fr(e)||Ur(e)||Wr(e))&&t.setAttribute("value",e.value)}const va=["::before","::after"],ba=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function wa(e,t,n,r,a){const{ownerWindow:o,svgStyleElement:i,svgStyles:s,currentNodeStyle:c}=r;if(!i||!o)return;function l(d){var k;const u=o.getComputedStyle(e,d);let h=u.getPropertyValue("content");if(!h||h==="none")return;a==null||a(h),h=h.replace(/(')|(")|(counter\(.+\))/g,"");const f=[an()],p=ln(e,d,r);c==null||c.forEach((M,w)=>{p.delete(w)});const v=dn(u,p,r.includeStyleProperties);v.delete("content"),v.delete("-webkit-locale"),((k=v.get("background-clip"))==null?void 0:k[0])==="text"&&t.classList.add("______background-clip--text");const b=[`content: '${h}';`];if(v.forEach(([M,w],T)=>{b.push(`${T}: ${M}${w?" !important":""};`)}),b.length===1)return;try{t.className=[t.className,...f].join(" ")}catch(M){r.log.warn("Failed to copyPseudoClass",M);return}const $=b.join(`
  `);let E=s.get($);E||(E=[],s.set($,E)),E.push(`.${f[0]}${d}`)}va.forEach(l),n&&ba.forEach(l)}const ft=new Set(["symbol"]);async function mt(e,t,n,r,a){if(V(n)&&(jr(n)||zr(n))||r.filter&&!r.filter(n))return;ft.has(t.nodeName)||ft.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const o=await Je(n,r,!1,a);r.isEnable("restoreScrollPosition")&&ka(e,o),t.appendChild(o)}async function pt(e,t,n,r){var o;let a=e.firstChild;V(e)&&e.shadowRoot&&(a=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=a;i;i=i.nextSibling)if(!Br(i))if(V(i)&&Vr(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let c=0;c<s.length;c++)await mt(e,t,s[c],n,r)}else await mt(e,t,i,n,r)}function ka(e,t){if(!ue(e)||!ue(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:a}=t.style,o=new DOMMatrix(a),{a:i,b:s,c,d:l}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-r,-n),o.a=i,o.b=s,o.c=c,o.d=l,t.style.transform=o.toString()}function Sa(e,t){const{backgroundColor:n,width:r,height:a,style:o}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),r&&i.setProperty("width",`${r}px`,"important"),a&&i.setProperty("height",`${a}px`,"important"),o)for(const s in o)i[s]=o[s]}const $a=/^[\w-:]+$/;async function Je(e,t,n=!1,r){var l,d,u,h;const{ownerDocument:a,ownerWindow:o,fontFamilies:i,onCloneEachNode:s}=t;if(a&&Hr(e))return r&&/\S/.test(e.data)&&r(e.data),a.createTextNode(e.data);if(a&&o&&V(e)&&(ue(e)||pe(e))){const f=await ha(e,t);if(t.isEnable("removeAbnormalAttributes")){const k=f.getAttributeNames();for(let M=k.length,w=0;w<M;w++){const T=k[w];$a.test(T)||f.removeAttribute(T)}}const p=t.currentNodeStyle=ga(e,f,n,t);n&&Sa(f,t);let v=!1;if(t.isEnable("copyScrollbar")){const k=[(l=p.get("overflow-x"))==null?void 0:l[0],(d=p.get("overflow-y"))==null?void 0:d[0]];v=k.includes("scroll")||(k.includes("auto")||k.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const b=(u=p.get("text-transform"))==null?void 0:u[0],$=on((h=p.get("font-family"))==null?void 0:h[0]),E=$?k=>{b==="uppercase"?k=k.toUpperCase():b==="lowercase"?k=k.toLowerCase():b==="capitalize"&&(k=k[0].toUpperCase()+k.substring(1)),$.forEach(M=>{let w=i.get(M);w||i.set(M,w=new Set),k.split("").forEach(T=>w.add(T))})}:void 0;return wa(e,f,v,t,E),ya(e,f),Te(e)||await pt(e,f,t,E),await(s==null?void 0:s(f)),f}const c=e.cloneNode(!1);return await pt(e,c,t),await(s==null?void 0:s(c)),c}function Ea(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Ta(e){const{url:t,timeout:n,responseType:r,...a}=e,o=new AbortController,i=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...a}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(r){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(ea);default:return s.text()}}).finally(()=>clearTimeout(i))}function fe(e,t){const{url:n,requestType:r="text",responseType:a="text",imageDom:o}=t;let i=n;const{timeout:s,acceptOfImage:c,requests:l,fetchFn:d,fetch:{requestInit:u,bypassingCache:h,placeholderImage:f},font:p,workers:v,fontFamilies:b}=e;r==="image"&&($e||Xe)&&e.drawImageCount++;let $=l.get(n);if(!$){h&&h instanceof RegExp&&h.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const E=r.startsWith("font")&&p&&p.minify,k=new Set;E&&r.split(";")[1].split(",").forEach(R=>{b.has(R)&&b.get(R).forEach(L=>k.add(L))});const M=E&&k.size,w={url:i,timeout:s,responseType:M?"arrayBuffer":a,headers:r==="image"?{accept:c}:void 0,...u};$={type:r,resolve:void 0,reject:void 0,response:null},$.response=(async()=>{if(d&&r==="image"){const T=await d(n);if(T)return T}return!$e&&n.startsWith("http")&&v.length?new Promise((T,R)=>{v[l.size&v.length-1].postMessage({rawUrl:n,...w}),$.resolve=T,$.reject=R}):Ta(w)})().catch(T=>{if(l.delete(n),r==="image"&&f)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof f=="string"?f:f(o);throw T}),l.set(n,$)}return $.response}async function un(e,t,n,r){if(!hn(e))return e;for(const[a,o]of Aa(e,t))try{const i=await fe(n,{url:o,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(La(a),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",a,i)}return e}function hn(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const fn=/url\((['"]?)([^'"]+?)\1\)/g;function Aa(e,t){const n=[];return e.replace(fn,(r,a,o)=>(n.push([o,nn(o,t)]),r)),n.filter(([r])=>!He(r))}function La(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Ma=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function xa(e,t){return Ma.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:(($e||Xe)&&t.drawImageCount++,un(r,null,t,!0).then(a=>{!a||r===a||e.setProperty(n,a,e.getPropertyPriority(n))}))}).filter(Boolean)}function Ca(e,t){if(oe(e)){const n=e.currentSrc||e.src;if(!He(n))return[fe(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];($e||Xe)&&t.drawImageCount++}else if(pe(e)&&!He(e.href.baseVal)){const n=e.href.baseVal;return[fe(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function Ia(e,t){var s;const{ownerDocument:n,svgDefsElement:r}=t,a=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!a)return[];const[o,i]=a.split("#");if(i){const c=`#${i}`,l=t.shadowRoots.reduce((d,u)=>d!=null?d:u.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(o&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(l)return r==null||r.appendChild(l.cloneNode(!0)),[];if(o)return[fe(t,{url:o,responseType:"text"}).then(d=>{r==null||r.insertAdjacentHTML("beforeend",d)})]}return[]}function mn(e,t){const{tasks:n}=t;V(e)&&((oe(e)||tn(e))&&n.push(...Ca(e,t)),Or(e)&&n.push(...Ia(e,t))),ue(e)&&n.push(...xa(e.style,t)),e.childNodes.forEach(r=>{mn(r,t)})}async function Da(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:a,fontCssTexts:o,tasks:i,font:s}=t;if(!(!n||!r||!a.size))if(s&&s.cssText){const c=yt(s.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(f=>{try{return"cssRules"in f&&!!f.cssRules.length}catch(p){return t.log.warn(`Error while reading CSS rules from ${f.href}`,p),!1}}),l=n.implementation.createHTMLDocument(""),d=l.createElement("style");l.head.appendChild(d);const u=d.sheet;await Promise.all(c.flatMap(f=>Array.from(f.cssRules).map(async p=>{if(Rr(p)){const v=p.href;let b="";try{b=await fe(t,{url:v,requestType:"text",responseType:"text"})}catch(E){t.log.warn(`Error fetch remote css import from ${v}`,E)}const $=b.replace(fn,(E,k,M)=>E.replace(M,nn(M,v)));for(const E of _a($))try{u.insertRule(E,u.cssRules.length)}catch(k){t.log.warn("Error inserting rule from remote css import",{rule:E,error:k})}}}))),u.cssRules.length&&c.push(u);const h=[];c.forEach(f=>{Pe(f.cssRules,h)}),h.filter(f=>{var p;return _r(f)&&hn(f.style.getPropertyValue("src"))&&((p=on(f.style.getPropertyValue("font-family")))==null?void 0:p.some(v=>a.has(v)))}).forEach(f=>{const p=f,v=o.get(p.cssText);v?r.appendChild(n.createTextNode(`${v}
`)):i.push(un(p.cssText,p.parentStyleSheet?p.parentStyleSheet.href:null,t).then(b=>{b=yt(b,t),o.set(p.cssText,b),r.appendChild(n.createTextNode(`${b}
`))}))})}}const Na=/(\/\*[\s\S]*?\*\/)/g,gt=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function _a(e){if(e==null)return[];const t=[];let n=e.replace(Na,"");for(;;){const o=gt.exec(n);if(!o)break;t.push(o[0])}n=n.replace(gt,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,a=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=r.exec(n);if(o)a.lastIndex=r.lastIndex;else if(o=a.exec(n),o)r.lastIndex=a.lastIndex;else break;t.push(o[0])}return t}const Ra=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,qa=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function yt(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(qa,a=>{for(;;){const[o,,i]=Ra.exec(a)||[];if(!i)return"";if(i===r)return`src: ${o};`}}):e}function Pe(e,t=[]){for(const n of Array.from(e))qr(n)?t.push(...Pe(n.cssRules)):"cssRules"in n?Pe(n.cssRules,t):t.push(n);return t}const Oa=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Ba(e){return Oa.test(e.innerHTML)}async function Ha(e,t){const n=await Qe(e,t);if(V(n.node)&&pe(n.node)&&!Ba(n.node))return n.node;const{ownerDocument:r,log:a,tasks:o,svgStyleElement:i,svgDefsElement:s,svgStyles:c,font:l,progress:d,autoDestruct:u,onCloneNode:h,onEmbedNode:f,onCreateForeignObjectSvg:p}=n;a.time("clone node");const v=await Je(n.node,n,!0);if(i&&r){let M="";c.forEach((w,T)=>{M+=`${w.join(`,
`)} {
  ${T}
}
`}),i.appendChild(r.createTextNode(M))}a.timeEnd("clone node"),await(h==null?void 0:h(v)),l!==!1&&V(v)&&(a.time("embed web font"),await Da(v,n),a.timeEnd("embed web font")),a.time("embed node"),mn(v,n);const b=o.length;let $=0;const E=async()=>{for(;;){const M=o.pop();if(!M)break;try{await M}catch(w){n.log.warn("Failed to run task",w)}d==null||d(++$,b)}};d==null||d($,b),await Promise.all([...Array.from({length:4})].map(E)),a.timeEnd("embed node"),await(f==null?void 0:f(v));const k=Pa(v,n);return s&&k.insertBefore(s,k.children[0]),i&&k.insertBefore(i,k.children[0]),u&&Ea(n),await(p==null?void 0:p(k)),k}function Pa(e,t){const{width:n,height:r}=t,a=Xr(n,r,e.ownerDocument),o=a.ownerDocument.createElementNS(a.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),a.appendChild(o),a}async function Fa(e,t){var i;const n=await Qe(e,t),r=await Ha(n),a=Qr(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=sn(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(Le,"defs"),n.svgStyles.clear());const o=re(a,r.ownerDocument);return await ia(o,n)}async function Ua(e,t){const n=await Qe(e,t),{log:r,type:a,quality:o,dpi:i}=n,s=await Fa(n);r.time("canvas to blob");const c=await Jr(s,a,o);if(["image/png","image/jpeg"].includes(a)&&i){const l=await ta(c.slice(0,33));let d=new Uint8Array(l);return a==="image/png"?d=Cr(d,i):a==="image/jpeg"&&(d=Ar(d,i)),r.timeEnd("canvas to blob"),new Blob([d,c.slice(33)],{type:a})}return r.timeEnd("canvas to blob"),c}let P=null,vt=null;function K(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!P||!document.body.contains(P))&&(P=document.createElement("div"),P.id="app-toast",P.className="app-toast",P.setAttribute("role","status"),P.setAttribute("aria-live","polite"),document.body.appendChild(P)),P.textContent=n,P.offsetWidth,P.classList.add("visible"),clearTimeout(vt),vt=setTimeout(()=>{P&&P.classList.remove("visible")},t))}function Fe(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function ja(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function pn(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),a=Math.max(1,Math.round(r.width||e.offsetWidth||0)),o=Math.max(1,Math.round(r.height||e.offsetHeight||0)),s=await Ua(e,{width:a,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([s],t,{type:"image/png"});return{blob:s,file:c}}function gn(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Ue(e,{title:t="",text:n="",downloadName:r}={}){const a=r||e.name||"file";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(ja())try{const i=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=c,"opened"}catch{}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(gn(e,a),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function yn(e,t,{title:n="",text:r="",downloadName:a}={}){const o=a||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return gn(t,o),"downloaded"}catch{return"failed"}}function je(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&K(r)}function vn(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&K(n)}let ve=null;function ze(e={}){return ve&&ve(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",a=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${a}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const c=u=>{s||(s=!0,ve=null,n.classList.remove("visible"),document.removeEventListener("keydown",l),setTimeout(()=>n.remove(),200),t(u))},l=u=>{u.key==="Escape"?c(!1):u.key==="Enter"&&(u.preventDefault(),c(!0))};ve=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",u=>{u.target===n&&c(!1)}),document.addEventListener("keydown",l);const d=n.querySelector(".ics-confirm-ok");d&&d.focus()})}const bt=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],za=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],De=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],wt=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],kt="M6 15l6-6 6 6",St="M6 9l6 6 6-6";async function Wa(e,t,n){const r=document.getElementById(e);if(!r)return;const a=new Date,o={year:Number.isInteger(t)?t:a.getFullYear(),month:Number.isInteger(n)?n:a.getMonth(),view:"days",expanded:!1,weekOnly:!1};let i=null,s=null,c=0;r.innerHTML=`
        <div class="calendar-section" id="schedule">
            <div class="calendar-header">
                <div class="cal-nav">
                    <button class="cal-nav-btn" id="calPrev" type="button" aria-label="Предыдущий месяц">‹</button>
                    <h2 class="cal-month-label" id="calMonth"></h2>
                    <button class="cal-nav-btn" id="calNext" type="button" aria-label="Следующий месяц">›</button>
                    <button type="button" class="icon-btn calendar-export-icon" id="calAddAll"
                            title="Добавить всё в календарь" aria-label="Добавить всё в календарь" disabled>
                        ${or}
                    </button>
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
        </div>`;const l=r.querySelector("#calendar-content"),d=r.querySelector("#calMonth"),u=r.querySelectorAll(".view-btn"),h=r.querySelector("#calAddAll");u.forEach(m=>m.addEventListener("click",()=>{o.view=m.dataset.view,u.forEach(y=>{const g=y===m;y.classList.toggle("active",g),y.setAttribute("aria-pressed",g?"true":"false")}),T()})),r.querySelector("#calPrev").addEventListener("click",()=>f(-1)),r.querySelector("#calNext").addEventListener("click",()=>f(1)),h&&h.addEventListener("click",M);function f(m){let y=o.month+m,g=o.year;y<0?(y=11,g-=1):y>11&&(y=0,g+=1),o.month=y,o.year=g,o.expanded=!1,w()}function p(m){return String(m).padStart(2,"0")}function v(m,y){if(!Array.isArray(y)||!y.length)return!1;const g=Date.now();return y.some(S=>{const{time:A}=Gt(S);return Ee(o.year,o.month,m,A).getTime()>g})}function b(){return!i||!i.days?!1:Object.keys(i.days).some(m=>{const y=i.days[m];return y&&v(Number(m),y.services)})}function $(){const m=[];if(!i||!i.days)return m;const y=new Date,g=new Date(y.getFullYear(),y.getMonth(),y.getDate()).getTime();return Object.keys(i.days).map(Number).sort((S,A)=>S-A).forEach(S=>{if(new Date(o.year,o.month,S).getTime()<g)return;const x=i.days[S];x&&Array.isArray(x.services)&&x.services.length&&m.push(...ut(o.year,o.month,S,x.services))}),m}function E(m,y,g){return`<button type="button" class="icon-btn ${m}" data-alarm-day="${y}" title="Добавить в календарь" aria-label="${g||"Добавить в календарь"}">${Yt}</button>`}async function k(m,y){const g=i&&i.days?i.days[m]:null;if(!g||!Array.isArray(g.services)||!g.services.length)return;const S=ut(o.year,o.month,m,g.services);if(!(!S.length||!await ze())){y&&(y.disabled=!0);try{const x=Be(S),I=`sluzhba-${o.year}-${p(o.month+1)}-${p(m)}.ics`,O=Fe(x,I),C=await Ue(O,{title:"Богослужение",text:"Богослужение",downloadName:I});je(C,{calendar:!0})}catch(x){console.error("[Calendar] Не удалось собрать .ics дня:",x),K("Не удалось сохранить файл")}finally{y&&(y.disabled=!1)}}}async function M(){const m=$();if(!(!m.length||!await ze())){h&&(h.disabled=!0);try{const g=Be(m),S=`raspisanie-${o.year}-${p(o.month+1)}.ics`,A=Fe(g,S),x=await Ue(A,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:S});je(x,{calendar:!0})}catch(g){console.error("[Calendar] Не удалось собрать .ics месяца:",g),K("Не удалось сохранить файл")}finally{h&&(h.disabled=!b())}}}async function w(){if(l.innerHTML='<p class="cal-loading">Загрузка…</p>',d.textContent=`${wt[o.month]} ${o.year}`,i=await Oe(o.year,o.month),i&&i.month&&(d.textContent=i.month),h&&(h.disabled=!b()),i&&i.days){const m=new Date;if(m.getFullYear()===o.year&&m.getMonth()===o.month)s=m.getDate();else{const g=Object.keys(i.days).map(Number).sort((S,A)=>S-A);s=g.length?g[0]:1}}else s=null;T()}function T(){if(!i||!i.days){l.innerHTML=`<div class="cal-empty">Расписание на ${wt[o.month].toLowerCase()} ${o.year} пока не опубликовано.</div>`;return}o.view==="days"?rt():Cn()}function R(){return!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches)}function L(m=!0){const y=l.querySelector(".calendar-grid-with-weeks");if(!y)return;const g=y.querySelector(".calendar-weeks-viewport"),S=y.querySelector(".calendar-weeks"),A=S&&S.children[c];if(!g||!S||!A)return;if(!R()){g.style.height="",S.style.transform="";return}const x=o.weekOnly;if(!x&&!m){g.style.height="",S.style.transform="";return}const I=x?A.offsetHeight:S.offsetHeight;m||(g.style.transition="none"),m&&x&&!g.style.height&&(g.style.height=`${S.offsetHeight}px`,g.getBoundingClientRect()),g.style.height=`${I}px`,S.style.transform=`translateY(${x?-A.offsetTop:0}px)`,m||requestAnimationFrame(()=>{g.style.transition=""})}function D(m){if(m===o.weekOnly)return;o.weekOnly=m;const y=l.querySelector(".calendar-grid-with-weeks");y&&y.classList.toggle("is-week",m);const g=l.querySelector("#calWeekToggle");if(g){g.setAttribute("aria-expanded",m?"false":"true"),g.setAttribute("aria-label",m?"Показать весь месяц":"Свернуть календарь до недели");const S=g.querySelector(".cal-week-toggle-icon path");S&&S.setAttribute("d",m?St:kt)}L(!0)}function N(m){const S=(7-new Date(o.year,o.month,m).getDay())%7;return m+S}function B(m){const y=Me(N(m));return y?y.replace("-я",""):""}function Me(m){if(!i.weeks)return"";const y=i.weeks[m];if(!y)return"";const g=y.match(/(\d+)-я/);return g?`${g[1]}-я`:""}function ge(m){if(!i.weeks)return"";const y=i.weeks[N(m)];return y?y.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function Mn(){var S;const m=new Date;if(m.getFullYear()!==o.year||m.getMonth()!==o.month)return null;const y=Object.keys(i.days).map(Number).filter(A=>Array.isArray(i.days[A].services)&&i.days[A].services.length).sort((A,x)=>A-x);if(!y.length)return null;const g=m.getDate();return y.includes(g)?g:(S=y.find(A=>A>g))!=null?S:y[y.length-1]}function xn(m,y){const S=new Date(o.year,o.month,m).getDay();let A="day-cell";(S===0||S===6)&&(A+=" weekend"),S===0&&(A+=" sunday");const x=i.days[m];x&&x.type==="feast"&&(A+=" feast-day"),m===y&&(A+=" today"),s===m&&(A+=" selected");let I=`<div class="${A}" data-day="${m}">`;return I+=`<div class="day-number">${m}</div>`,x&&x.services&&(I+='<div class="day-services">',x.services.forEach(O=>{let C="dot-default",q="М";O.includes("Литургия")?(C="dot-liturgy",q="Л"):O.includes("Всенощное")?(C="dot-vigil",q="В"):O.includes("Заупокойная")&&(C="dot-default",q="З");const z=O.match(/\d{1,2}:\d{2}/),G=z?z[0]:"";I+=`<div class="service-item"><span class="dot ${C}"></span><span class="service-time">${G}<span class="service-abbr"> ${q}</span></span></div>`}),I+="</div>"),I+="</div>",I}function Cn(){const m=o.year,y=o.month,g=new Date(m,y+1,0).getDate(),S=new Date(m,y,1).getDay(),A=S===0?6:S-1,x=new Date,I=x.getFullYear()===m&&x.getMonth()===y?x.getDate():null,O=bt.map((_,U)=>`<div class="weekday${U>=5?" weekend":""}">${_}</div>`).join(""),C=A+g,q=Math.ceil(C/7),z=new Date(m,y,0).getDate();let G="";for(let _=0;_<q;_++){let U="";for(let j=0;j<7;j++){const H=_*7+j-A+1;if(H>=1&&H<=g)U+=xn(H,I);else{const xe=H<1?-1:1,se=H<1?z+H:H-g,X=new Date(m,y+xe,se),te=`Перейти к ${se} ${De[X.getMonth()]} ${X.getFullYear()}`;U+=`<div class="day-cell day-cell--other" data-month-shift="${xe}" role="button" tabindex="0" aria-label="${te}"><div class="day-number">${se}</div></div>`}}G+=`<div class="calendar-week">${U}</div>`}c=s?Math.floor((A+s-1)/7):0,l.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${o.weekOnly?" is-week":""}">
                        <div class="calendar-weekdays">${O}</div>
                        <div class="calendar-weeks-viewport">
                            <div class="calendar-weeks">${G}</div>
                        </div>
                    </div>
                    <button class="cal-week-toggle" type="button" id="calWeekToggle"
                            aria-expanded="${o.weekOnly?"false":"true"}"
                            aria-label="${o.weekOnly?"Показать весь месяц":"Свернуть календарь до недели"}">
                        <svg class="cal-week-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true" focusable="false">
                            <path d="${o.weekOnly?St:kt}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,tt(l.querySelector("#selected-day-card-container"));const ee=l.querySelector(".calendar-weeks");ee&&ee.children[c]&&ee.children[c].classList.add("is-active"),l.querySelectorAll(".day-cell[data-day]").forEach(_=>{_.addEventListener("click",()=>{In(parseInt(_.dataset.day,10))})});const Q=l.querySelector(".calendar-weeks-viewport");Q&&Q.addEventListener("transitionend",_=>{_.propertyName==="height"&&!o.weekOnly&&(Q.style.height="")}),L(!1);const F=l.querySelector("#calWeekToggle");F&&F.addEventListener("click",()=>D(!o.weekOnly)),l.querySelectorAll(".day-cell--other[data-month-shift]").forEach(_=>{const U=Number(_.dataset.monthShift),j=()=>f(U);_.addEventListener("click",j),_.addEventListener("keydown",H=>{(H.key==="Enter"||H.key===" ")&&(H.preventDefault(),j())})})}function In(m){if(!i||!i.days)return;s=m,l.querySelectorAll(".day-cell[data-day]").forEach(A=>{A.classList.toggle("selected",Number(A.dataset.day)===m)});const y=l.querySelector(".calendar-weeks"),g=l.querySelector(`.day-cell[data-day="${m}"]`),S=g?g.closest(".calendar-week"):null;if(y&&S){const A=Array.prototype.indexOf.call(y.children,S);A>=0&&A!==c&&(c=A,[...y.children].forEach((x,I)=>x.classList.toggle("is-active",I===A)),L(!1))}tt(l.querySelector("#selected-day-card-container"))}function tt(m,{animate:y=!0}={}){const g=s!=null?i.days[s]:null;let S=m.querySelector(".selected-day-card");const A=!S;S||(S=document.createElement("div"),S.className="selected-day-card");let x="";if(!g)x=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const I=new Date(o.year,o.month,s);let O="";Array.isArray(g.services)&&g.services.forEach(F=>{const _=F.match(/\d{1,2}:\d{2}/),U=_?_[0]:"",j=(_?F.replace(_[0],""):F).trim();O+=`
                        <div class="card-service-item">
                            <span class="dot ${nt(F)}"></span>
                            <span class="card-service-name">${j}</span>
                            ${U?`<span class="card-service-time">${U}</span>`:""}
                        </div>`});const C=B(s)?`Неделя ${B(s)}-я`:"",q=C?`<div class="card-week">${C}</div>`:"",z=g.saint?`<div class="card-saint">${g.saint}</div>`:"";let G="";g.notes&&g.notes.length>0&&(G=`<div class="card-notes">${g.notes.map(F=>`<p>${F}</p>`).join("")}</div>`);const Q=v(s,g.services)?E("card-alarm-btn",s,"Добавить службы дня в календарь"):"";x=`
                <div class="card-header">
                    <div class="card-header-main">
                        <div class="card-date">${s} ${De[o.month]}</div>
                        <div class="card-weekday">${za[I.getDay()]}</div>
                    </div>
                    ${Q}
                </div>
                <div class="card-body">
                    <div class="card-services">${O}</div>
                    ${q}
                    ${z}
                    ${G}
                </div>`}S.innerHTML=x,S.querySelectorAll(".card-alarm-btn").forEach(I=>{I.addEventListener("click",()=>k(Number(I.dataset.alarmDay),I))}),A&&(m.innerHTML="",m.appendChild(S)),y?S.classList.contains("visible")||requestAnimationFrame(()=>S.classList.add("visible")):S.classList.add("visible")}function nt(m){return m.includes("Литургия")?"dot-liturgy":m.includes("Всенощное")?"dot-vigil":"dot-default"}const Dn=7;function rt(){const m=new Date(o.year,o.month+1,0).getDate(),y=Mn(),g=Object.keys(i.days).map(Number).filter(C=>C>=1&&C<=m).sort((C,q)=>C-q),S=g.length>Dn,A=new Date,x=new Date(A.getFullYear(),A.getMonth(),A.getDate());let I=`<div class="schedule-list${o.expanded?" is-expanded":""}">`;g.forEach(C=>{const q=i.days[C];if(!q)return;const z=new Date(o.year,o.month,C),G=bt[(z.getDay()+6)%7],ee=q.type==="feast",Q=z.getDay()===0,F=C===y,_=ge(C),U=z<x,j=Array.isArray(q.services)?q.services:[],H=j.map(te=>{const ye=te.match(/\d{1,2}:\d{2}/),ot=ye?ye[0]:"",Nn=(ye?te.replace(ye[0],""):te).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${nt(te)}"></span>
                        <span class="schedule-service-name">${Nn}</span>
                        ${ot?`<span class="schedule-service-time">${ot}</span>`:""}
                    </div>`}).join(""),se=v(C,j)?E("schedule-alarm-btn",C,`Добавить службы ${C} ${De[o.month]} в календарь`):"",X=["schedule-row"];ee&&X.push("feast-day"),Q&&X.push("sunday"),F?X.push("current-day"):U&&X.push("is-past"),I+=`
                <div class="${X.join(" ")}" data-day="${C}"${F?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(C).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${G})</span>
                        ${se}
                    </div>
                    <div class="schedule-saints">
                        ${_?`<div class="schedule-week">${_}</div>`:""}
                        ${q.saint||""}
                    </div>
                    <div class="schedule-services">${H}</div>
                </div>`}),I+="</div>",S&&(I+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${o.expanded}">
                        ${o.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),l.innerHTML=I;const O=l.querySelector("#scheduleExpand");O&&O.addEventListener("click",()=>{o.expanded=!o.expanded,rt()}),l.querySelectorAll(".schedule-alarm-btn").forEach(C=>{C.addEventListener("click",q=>{q.stopPropagation(),k(Number(C.dataset.alarmDay),C)})}),requestAnimationFrame(at)}function at(){if(o.view!=="days"||o.expanded)return;const m=l.querySelector(".schedule-list"),y=l.querySelector(".schedule-row.current-day");if(!m||!y)return;const g=m.getBoundingClientRect(),S=window.innerHeight||document.documentElement.clientHeight;if(!g.height||g.top>=S||g.bottom<=0)return;const A=y.getBoundingClientRect(),x=A.top-g.top+m.scrollTop-(m.clientHeight-A.height)/2,I=Math.max(0,m.scrollHeight-m.clientHeight),O=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);m.scrollTo({top:Math.max(0,Math.min(x,I)),behavior:O?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(y=>{y.some(g=>g.isIntersecting)&&requestAnimationFrame(at)},{threshold:.15}).observe(r),w()}async function Va(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const l=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);l&&l[1]&&(n=l[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const r="toprotor@protonmail.com",a=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),i=`mailto:${r}?subject=${a}&body=${o}`;t.innerHTML=`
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
                            <a href="${i}">Обратная связь</a>
                        </div>
                    </div>
                </div>

                <div class="footer-bottom">
                    <span>&copy; ${new Date().getFullYear()} Храм Георгия Победоносца, рп Монино</span>
                    <span class="footer-meta-links">
                        <span>Версия: ${n}</span>
                        <a href="${i}">Обратная связь</a>
                    </span>
                </div>

                <!-- Мобильный компактный блок: версия, обратная связь, ВКонтакте -->
                <div class="footer-mobile">
                    <span class="footer-mobile-version">Версия ${n}</span>
                    <div class="footer-mobile-links">
                        <a class="footer-mobile-feedback" href="${i}">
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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(jt("./assets/icons/contacts-icons.svg","icon-vk"))})}const Ya={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},$t=50;async function Ga(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Vn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,a)=>{const o=Ya[r.id]||"";return`
                        <button type="button"
                                class="history-stage-chip${a===0?" active":""}"
                                data-stage="${a}"
                                aria-pressed="${a===0?"true":"false"}">
                            <strong class="history-stage-chip-year">${r.year||`Период ${a+1}`}</strong>
                            ${o?`<span class="history-stage-chip-hint">${o}</span>`:""}
                        </button>
                    `}).join("")}
            </div>
            ${t.map((r,a)=>`
                <div class="history-stage-panel"
                     data-stage-panel="${a}"${a===0?"":" hidden"}>
                    <div class="history-cards">
                        ${Xa(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Ka(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const a=r.closest(".history-period"),o=r.closest(".history-period-media");o&&o.remove(),a&&a.classList.add("history-period--no-media")})})}}function Ka(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),a=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;o=s,t.forEach((l,d)=>{const u=d===s;l.classList.toggle("active",u),l.setAttribute("aria-pressed",u?"true":"false")}),n.forEach((l,d)=>{l.hidden=d!==s}),r&&(r.disabled=s===0),a&&(a.disabled=s===n.length-1);const c=t[s];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,c)=>{s.addEventListener("click",()=>i(c))}),r&&r.addEventListener("click",()=>i(o-1)),a&&a.addEventListener("click",()=>i(o+1)),r&&(r.disabled=o===0),a&&(a.disabled=o===n.length-1),n.forEach(s=>{let c=null,l=null;s.addEventListener("touchstart",d=>{if(d.touches.length!==1){c=null,l=null;return}c=d.touches[0].clientX,l=d.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",d=>{if(c===null)return;const u=d.changedTouches&&d.changedTouches[0],h=u?u.clientX-c:0,f=u?u.clientY-l:0;c=null,l=null,!(Math.abs(f)>Math.abs(h))&&(h<=-$t?i(o+1):h>=$t&&i(o-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{c=null,l=null},{passive:!0})})}function Xa(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function Qa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Qn(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(o=>/настоятел/i.test(o.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${Ja(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${Za(r)}
            </div>
        </article>
    `;const a=e.querySelector(".rector-photo img");a&&a.addEventListener("error",()=>{const o=document.createElement("div");o.className="rector-photo rector-photo--placeholder",o.textContent="✥";const i=a.closest(".rector-photo");i&&i.replaceWith(o)})}function Ja(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function Za(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
            <div class="rector-fact rector-fact--awards">
                <dt class="rector-fact-label">Награды</dt>
                <dd class="rector-fact-value">
                    <ul class="rector-awards">
                        ${e.awards.map(r=>`
                            <li class="rector-award">
                                <span class="rector-award-year">${r.year}</span>
                                <span class="rector-award-text">${r.text}</span>
                            </li>
                        `).join("")}
                    </ul>
                </dd>
            </div>`:"";return!t.length&&!n?"":`
        <dl class="rector-facts">
            ${t.map(([r,a])=>`
                <div class="rector-fact">
                    <dt class="rector-fact-label">${r}</dt>
                    <dd class="rector-fact-value">${a}</dd>
                </div>
            `).join("")}
            ${n}
        </dl>
    `}async function eo(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Yn(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((a,o)=>(a.level||0)-(o.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(no).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(a=>{a.addEventListener("error",()=>{const o=a.closest(".hierarchy-step-photo");o&&o.remove()})})}function to(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function no(e){const t=to(e.image),n=t?`<div class="hierarchy-step-photo">
               <img src="${t}" alt="${e.organization||""}" loading="lazy">
           </div>`:"",r=e.site?`<a class="hierarchy-step-site" href="${e.site}" target="_blank" rel="noopener">${e.site}</a>`:"";return`
        <li class="hierarchy-step">
            ${n}
            <div class="hierarchy-step-body">
                <h3 class="hierarchy-step-org">${e.organization||""}</h3>
                ${e.head?`<p class="hierarchy-step-head"><span class="hierarchy-step-label">Глава:</span> ${e.head}</p>`:""}
                ${e.cathedral?`<p class="hierarchy-step-meta">${e.cathedral}</p>`:""}
                ${r}
            </div>
        </li>
    `}async function ro(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Gn(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],a=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const o=ao(t.image);e.innerHTML=`
        <article class="patron">
            ${o?`
            <div class="patron-media">
                <img src="${o}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${r.length?`<div class="patron-life">${r.map(i=>`<p>${i}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${a.length?`
                <div class="patron-links">
                    ${a.map(i=>`<a class="patron-link" href="${i.url}" target="_blank" rel="noopener">${i.label||i.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const s=()=>{const c=i.closest(".patron-media");c&&c.remove()};if(i.complete&&i.naturalWidth===0){s();return}i.addEventListener("error",s)})}function ao(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const oo=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],so={history:Ga,rector:Qa,hierarchy:eo,patron:ro};function io(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${oo.map(c=>`
                <button type="button" class="church-hub-card${c.modifier?" "+c.modifier:""}" data-section="${c.section}">
                    <span class="church-hub-media">
                        <img src="${c.image}" alt="${c.alt}" loading="lazy">
                    </span>
                    <span class="church-hub-body">
                        <span class="church-hub-title">${c.title}</span>
                        <span class="church-hub-desc">${c.desc}</span>
                    </span>
                </button>
            `).join("")}
        </div>
        <div class="church-screen" hidden>
            <button type="button" class="church-back-btn">← Назад к разделам</button>
            <div class="church-screen-content"></div>
        </div>
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),a=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const l=()=>{const d=c.closest(".church-hub-media");d&&d.remove()};if(c.complete&&c.naturalWidth===0){l();return}c.addEventListener("error",l)});const i=()=>{r.hidden=!0,n.hidden=!1,delete a.dataset.tab,a.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=c=>{const l=so[c];l&&(n.hidden=!0,r.hidden=!1,a.dataset.tab=c,a.innerHTML="",l(a),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>s(c.dataset.section))}),o.addEventListener("click",i)}async function co(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ye(),Pt()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const a=r&&r.schedule_info,o=a&&a.title?String(a.title):"",i=a&&Array.isArray(a.items)?a.items.filter(c=>c&&(c.name||c.time)):[];o&&i.length&&`${o}${i.map(c=>{const l=c.name?`<strong>${c.name}</strong>`:"",d=c.time?String(c.time):"";return`<li class="church-schedule-item">${l}${l&&d?" — ":""}${d}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
        <section class="church-hero" aria-labelledby="church-hero-title" style="--church-hero-image: url('${s}')">
            <div class="church-hero-content">
                <div class="eyebrow church-hero-kicker">Церковь Георгия Победоносца · Монино</div>
                <h1 class="church-hero-title" id="church-hero-title">О храме</h1>
                <p class="church-hero-subtitle">
                    История храма, его архитектура и сегодняшняя жизнь прихода
                    на территории бывшего военного гарнизона в Монино.
                </p>
            </div>
        </section>
      
    `}function lo(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(a=>a&&typeof a.url=="string"&&a.url.trim()).map(a=>({label:typeof a.label=="string"&&a.label.trim()?a.label.trim():"Открыть 3D-тур",url:a.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function uo(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ye(),Pt()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const a=n.working_hours.map(w=>`<li>${w}</li>`).join(""),o=r&&r.schedule_info,i=o&&o.title?String(o.title):"",s=o&&Array.isArray(o.items)?o.items.filter(w=>w&&(w.name||w.time)):[],c=i&&s.length?`<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${i}</h3>
                                <ul class="contacts-schedule-list">
                                    ${s.map(w=>{const T=w.name?`<strong>${w.name}</strong>`:"",R=w.time?String(w.time):"";return`<li class="contacts-schedule-item">${T}${T&&R?" — ":""}${R}</li>`}).join("")}
                                </ul>
                            </div>`:"",l="55.828678, 38.201837",[d,u]=l.split(",").map(w=>w.trim()),h=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${l}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${l}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${u},${d}`}],f=lo(n),p=`
                        <div class="action-menu" id="directionsMenu">
                            <p class="action-menu-title">Как добраться</p>
                            <p class="action-menu-text action-route">${n.directions}</p>
                            <div class="action-options">
                                ${h.map(w=>`<a href="${w.url}" target="_blank" rel="noopener" class="action-option">${w.label}</a>`).join("")}
                            </div>
                        </div>`,v=f?`
                        <div class="action-menu" id="tourMenu">
                            <p class="action-menu-title">${f.title}</p>
                            <p class="action-menu-text">${f.description}</p>
                            <div class="action-options">
                                ${f.links.map(w=>`<a href="${w.url}" target="_blank" rel="noopener" class="action-option">${w.label}</a>`).join("")}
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
                            <ul class="info-hours">${a}</ul>
                            ${c}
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
                                ${f?`<button type="button" class="action-btn" id="tourToggle" aria-expanded="false" aria-controls="tourMenu">
                                    <span>3D-тур</span>
                                    <span class="action-btn-caret" aria-hidden="true"></span>
                                </button>`:""}
                            </div>
                            ${p}
                            ${v}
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
    `;const b="./assets/icons/contacts-icons.svg",$=document.getElementById("social-vk");$&&$.appendChild(jt(b,"icon-vk","icon-social-small"));const E=t.querySelector(".contacts-actions"),k=Array.from(t.querySelectorAll(".action-btn")),M=(w=null)=>{k.forEach(T=>{if(T===w)return;const R=document.getElementById(T.getAttribute("aria-controls"));R&&R.classList.remove("open"),T.classList.remove("is-open"),T.setAttribute("aria-expanded","false")})};k.forEach(w=>{const T=document.getElementById(w.getAttribute("aria-controls"));T&&w.addEventListener("click",R=>{R.stopPropagation();const L=!T.classList.contains("open");M(w),T.classList.toggle("open",L),w.classList.toggle("is-open",L),w.setAttribute("aria-expanded",String(L))})}),E&&document.addEventListener("click",w=>{E.contains(w.target)||M()}),document.addEventListener("keydown",w=>{w.key==="Escape"&&M()})}function We(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(s=>`<li>${s}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const a=n.querySelector(".modal-close"),o=n.querySelector(".info-btn"),i=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};a.addEventListener("click",i),o.addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}function ho(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function fo(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return ho(t)}async function bn(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const a=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([a]),!0}catch{}return fo(r)}const J={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},mo="Скопировано",Et=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Vt}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Сохранить как фото" aria-label="Сохранить цитату как фото">
            ${Wt}
        </button>
    </div>`;async function po(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=s=>{var c,l;(c=s.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>go(s,n)),(l=s.querySelector(".quote-share-btn"))==null||l.addEventListener("click",()=>vo(s))},a=s=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Et}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},r(c))},o=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Et}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${J.text}</blockquote>
                <cite class="quote-fallback-source">${J.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:J.text,link:J.link,title:J.source}},r(s))};let i=null;try{i=await er()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?a(i):o()}function go(e,t){const n=yo(e,t),r=`<blockquote>${Tt(n.text)}</blockquote><p><em>${Tt(n.source)}</em></p>`,a=`> ${n.text}

_${n.source}_`;bn(r,a).then(o=>{K(o?mo:"Не удалось скопировать")})}function yo(e,t){if(t&&t.isFallback)return{text:J.text,source:J.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",a="";if(n){const o=Array.from(n.children).filter(i=>(i.innerText||"").trim());o.length>=2?(r=o[0].innerText.trim(),a=o.slice(1).map(i=>i.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!a){const o=t&&t.data&&t.data.title;a=o&&o.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:a}}function Tt(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function vo(e){const t=e.querySelector(".quote-share-btn");t&&(t.disabled=!0);try{const{blob:n,file:r}=await pn(e,{filename:"цитата-дня.png"}),a=await yn(r,n,{title:"Цитата дня",text:"Цитата дня",downloadName:"цитата-дня.png"});vn(a)}catch(n){console.error("[Quote] Не удалось сделать скриншот:",n),K("Не удалось создать картинку")}finally{t&&(t.disabled=!1)}}function bo(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function wn(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:a="",showButton:o=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||bo(t.html,null),c=o&&!!s;return e.innerHTML=`
        <div class="azbyka-widget ${a}">
            <div class="azbyka-label">${r}</div>
            <div class="azbyka-text">${t.html}</div>
            ${c?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${i}
                    </a>
                </div>`:""}
        </div>
    `,!0}function kn(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Sn(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:a="",text:o="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,l=!!(a||o),d=l?`
            <div class="azbyka-text azbyka-fallback">
                ${a?`<h3 class="azbyka-fallback-title">${a}</h3>`:""}
                ${o?`<p class="azbyka-fallback-text">${o}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,u=["azbyka-widget",l?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${u}">
            <div class="azbyka-label">${n}</div>
            ${d}
            ${s?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${c}
                    </a>
                </div>`:""}
        </div>
    `}const Ne="Вопрос дня",At={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function wo(e){const t=document.getElementById(e);if(!t)return;kn(t,Ne);let n=null;try{n=await tr()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){Sn(t,{label:Ne,modifier:"azbyka-question",heading:At.heading,text:At.text});return}wn(t,n,{label:Ne,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const _e="Термин дня",Lt={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function ko(e){const t=document.getElementById(e);if(!t)return;kn(t,_e);let n=null;try{n=await nr()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){Sn(t,{label:_e,modifier:"azbyka-term",heading:Lt.heading,text:Lt.text});return}wn(t,n,{label:_e,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const So="https://azbyka.ru/days/widgets/presentations.json",Ze="Святые дня",$o=12e3;async function Eo(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${Ze}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await To($o),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");Ao(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),Lo(t)}}}async function To(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),a=await fetch(`${So}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!a.ok)throw new Error(`HTTP ${a.status}`);return await a.json()}finally{clearTimeout(n)}}function Ao(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],a=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${Ze}</div>
        <div class="azbyka-saints-body">
            ${a?`<div class="days-image">${a}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const i=o.closest("a");o.alt=i&&i.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function Lo(e){e.innerHTML=`
        <div class="azbyka-label">${Ze}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function Mo(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function xo(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function Co(e){const i=[],s=e.length;let c=0,l=128,d=72,u=e.lastIndexOf("-");u<0&&(u=0);for(let h=0;h<u;h++){const f=e.charCodeAt(h);if(f>=128)throw new Error("bad punycode");i.push(f)}for(let h=u>0?u+1:0;h<s;){const f=c;let p=1;for(let b=36;;b+=36){if(h>=s)throw new Error("bad punycode");const $=Mo(e.charCodeAt(h++));if($<0)throw new Error("bad punycode digit");c+=$*p;const E=b<=d?1:b>=d+26?26:b-d;if($<E)break;p*=36-E}const v=i.length+1;d=xo(c-f,v,f===0),l+=Math.floor(c/v),c%=v,i.splice(c,0,l),c++}return i.map(h=>String.fromCodePoint(h)).join("")}function Io(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return Co(t.slice(4))}catch{return t}}).join(".")}function Do(){try{const e=location.origin,t=location.hostname,n=Io(t),r=e.replace(`://${t}`,`://${n}`),a=`${location.pathname}#services`;return{href:`${e}${a}`,display:`${r}${a}`}}catch{return{href:"#services",display:"#services"}}}const No=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],_o=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Ro(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function qo(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Ro(r)}`}const Oo="Скопировано";function be(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Bo(e,t){const{href:n,display:r}=Do(),a=e.map(l=>{const d=be(l.time||"—:—"),u=be(l.name||"Богослужение");return`<li>${d} — ${u}</li>`}).join(""),o=e.map(l=>{const d=l.time||"—:—",u=l.name||"Богослужение";return`• ${d} — ${u}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${be(t)}</strong></p><ul>${a}</ul></blockquote><p>Открыть календарь: <a href="${n}">${be(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${r}`;return{html:s,plain:c}}let le=null;function Ho(e,t,n){le&&(clearTimeout(le),le=null);let r=null;if(t.forEach(l=>{const d=String(l.time||"").match(/(\d{1,2}):(\d{2})/);if(!d)return;const u=parseInt(d[1],10)*60+parseInt(d[2],10);(r===null||u>r)&&(r=u)}),r===null)return;const a=Math.floor(r/60),o=r%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,a,o,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const c=Math.min(s+1e3,1440*60*1e3);le=setTimeout(()=>{le=null,$n(e)},c)}async function $n(e){var c,l,d;const t=document.getElementById(e);if(!t)return;const n=await Ft(1);if(!n.length){t.innerHTML="";return}const r=n[0],a=`${_o[r.date.getDay()]}, ${r.day} ${No[r.monthIndex]||""}`,o=qo(r.date),i=n.map(u=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${u.time||"—:—"}</span>
            <span class="mob-svc-name">${u.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${Vt}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${Wt}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Yt}
                    </button>
                </div>
            </div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${a}</span>
                <span class="mob-nearest-until">${o}</span>
            </div>
            <ul class="mob-nearest-list">${i}</ul>
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `;const s=t.querySelector(".mob-nearest");(c=s.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:u,plain:h}=Bo(n,a);bn(u,h).then(f=>{K(f?Oo:"Не удалось скопировать")})}),(l=s.querySelector(".mob-photo-btn"))==null||l.addEventListener("click",async u=>{const h=u.currentTarget;h.disabled=!0;try{const{blob:f,file:p}=await pn(s,{filename:"ближайшая-служба.png"}),v=await yn(p,f,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});vn(v)}catch(f){console.error("[Nearest] Не удалось сделать скриншот:",f),K("Не удалось создать картинку")}finally{h.disabled=!1}}),(d=s.querySelector(".mob-alarm-btn"))==null||d.addEventListener("click",async u=>{const h=u.currentTarget,f=r.date.getFullYear(),p=n.map((b,$)=>({year:f,monthIndex:b.monthIndex,day:b.day,time:b.time,name:b.name||"Богослужение",index:$}));if(!(!p.length||!await ze())){h.disabled=!0;try{const b=Be(p),$=`sluzhba-${f}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,E=Fe(b,$),k=await Ue(E,{title:"Богослужение",text:"Богослужение",downloadName:$});je(k,{calendar:!0})}catch(b){console.error("[Nearest] Не удалось собрать .ics:",b),K("Не удалось сохранить файл")}finally{h.disabled=!1}}}),Ho(e,n,r)}const Po={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Fo="Все";async function Uo(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const r=(await Wn()||[]).filter(u=>u&&u.src&&!u.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const a=[],o={};r.forEach(u=>{const h=u.category;!h||a.includes(h)||(a.push(h),o[h]=u.categoryLabel||Po[h]||h.replace(/_/g," "))});let i="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${a.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${Mt("all",Fo,r.length,!0)}
                    ${a.map(u=>Mt(u,o[u],r.filter(h=>h.category===u).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${r.map(jo).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const s=t.querySelector(".gallery-grid"),c=t.querySelector(".gallery-filters"),l=t.querySelector("[data-gallery-empty]"),d=()=>i==="all"?r:r.filter(u=>u.category===i);zo({filters:c,grid:s,empty:l,getVisiblePhotos:d,setActiveCategory:u=>{i=u}}),Wo(t),Vo({grid:s,photos:r,getVisiblePhotos:d})}function Mt(e,t,n,r=!1){return`
        <button type="button" class="gallery-filter${r?" active":""}"
                data-category="${e}" aria-pressed="${r?"true":"false"}">
            ${t} <span class="gallery-filter-count">${n}</span>
        </button>`}function jo(e,t){const n=e.alt||"";return`
        <button type="button" class="gallery-item" data-category="${e.category||""}" data-index="${t}"
                aria-label="${n||"Открыть фотографию"}">
            <img src="${e.src}" alt="${n}" loading="lazy">
        </button>`}function zo({filters:e,grid:t,empty:n,getVisiblePhotos:r,setActiveCategory:a}){e&&e.addEventListener("click",o=>{const i=o.target.closest(".gallery-filter");if(!i)return;const s=i.dataset.category||"all";a(s),e.querySelectorAll(".gallery-filter").forEach(c=>{const l=c===i;c.classList.toggle("active",l),c.setAttribute("aria-pressed",l?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(c=>{const l=s==="all"||c.dataset.category===s;c.hidden=!l}),n&&(n.hidden=r().length>0)})}function Wo(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),a=document.createElement("span");a.className="gallery-item-placeholder",a.textContent="✥",t.replaceWith(a),r&&(r.dataset.broken="1",r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function Vo({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const a=r.querySelector(".gallery-lightbox-stage"),o=r.querySelector(".gallery-lightbox-img"),i=r.querySelector(".gallery-lightbox-caption"),s=r.querySelector(".gallery-lightbox-thumbs"),c=r.querySelector(".gallery-lightbox-close"),l=r.querySelector('[data-dir="prev"]'),d=r.querySelector('[data-dir="next"]');let u=[],h=0,f=!1,p=null,v=0;const b=()=>{s.innerHTML=u.map((L,D)=>{const B=L.alt||""||`Фото ${D+1} из ${u.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${D}"
                        aria-label="${B}">
                    <img src="${L.src}" alt="" loading="lazy">
                </button>`}).join("")},$=(L="smooth")=>{const D=s.querySelectorAll(".gallery-lightbox-thumb");D.forEach((B,Me)=>{const ge=Me===h;B.classList.toggle("active",ge),ge?B.setAttribute("aria-current","true"):B.removeAttribute("aria-current")});const N=D[h];N&&typeof N.scrollIntoView=="function"&&N.scrollIntoView({behavior:L,inline:"center",block:"nearest"})},E=({scroll:L="smooth"}={})=>{const D=u[h];if(!D)return;o.src=D.src;const N=D.alt||"";o.alt=N,i.textContent=N,i.hidden=!N;const B=u.length>1;l.hidden=!B,d.hidden=!B,s.hidden=!B,$(L)},k=L=>{u.length<=1||(h=(h+L+u.length)%u.length,E({scroll:"smooth"}))},M=(L,D)=>{u=n(),u.length&&(h=u.indexOf(t[L]),h<0&&(h=0),p=D||null,r.hidden=!1,f=!0,document.body.classList.add("gallery-lightbox-open"),b(),E({scroll:"auto"}),c.focus({preventScroll:!0}))},w=()=>{f&&(r.hidden=!0,f=!1,o.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"),p&&document.contains(p)&&p.focus({preventScroll:!0}),p=null)};e.addEventListener("click",L=>{const D=L.target.closest(".gallery-item");if(!D||D.dataset.broken==="1")return;const N=Number(D.dataset.index);Number.isInteger(N)&&M(N,D)}),s.addEventListener("click",L=>{const D=L.target.closest(".gallery-lightbox-thumb");if(!D)return;const N=Number(D.dataset.thumbIndex);!Number.isInteger(N)||N===h||(h=N,E({scroll:"smooth"}))}),c.addEventListener("click",w),l.addEventListener("click",()=>k(-1)),d.addEventListener("click",()=>k(1)),r.addEventListener("click",L=>{Date.now()-v<350||(L.target===r||L.target===a)&&w()});let T=null,R=null;a.addEventListener("touchstart",L=>{L.touches.length===1&&(T=L.touches[0].clientX,R=L.touches[0].clientY)},{passive:!0}),a.addEventListener("touchend",L=>{if(T===null)return;const D=L.changedTouches[0],N=D.clientX-T,B=D.clientY-R;T=null,R=null,!(Math.abs(N)<40||Math.abs(N)<=Math.abs(B))&&(v=Date.now(),k(N<0?1:-1))},{passive:!0}),document.addEventListener("keydown",L=>{f&&(L.key==="Escape"?w():L.key==="ArrowLeft"?k(-1):L.key==="ArrowRight"&&k(1))})}const xt="install_prompt_shown";function Yo(e){try{return localStorage.getItem(e)}catch{return null}}function Go(e,t){try{localStorage.setItem(e,t)}catch{}}function Ko(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Yo(xt))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let a=null,o=null,i=!1;const s=document.createElement("div");s.className="install-prompt",document.body.appendChild(s);const c=()=>{i=!0,s.classList.remove("visible"),Go(xt,"true"),setTimeout(()=>s.remove(),300)},l=d=>{if(i||o===d)return;o=d;let u="",h="";n?(u='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',h='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(d==="native"?(u="Нажмите кнопку ниже, чтобы установить приложение.",h=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(u="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",h='<button type="button" class="install-prompt-close">Понятно</button>')),s.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${u}</p>
                </div>
                <div class="install-prompt-actions">
                    ${h}
                </div>
            </div>
        `;const f=s.querySelector(".install-prompt-close");f&&f.addEventListener("click",c);const p=s.querySelector("#nativeInstallBtn");p&&p.addEventListener("click",async()=>{a&&(a.prompt(),await a.userChoice,a=null,c())}),setTimeout(()=>s.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",d=>{d.preventDefault(),a=d,l("native")}),window.addEventListener("appinstalled",()=>{a=null,c()}),setTimeout(()=>{o||l("fallback")},2e3)}const En="weather_snow_cache",Xo=1800*1e3,Qo=5e3,Jo=55.835,Zo=38.185,es=new Set([71,73,75,77,85,86]),ts=`https://api.open-meteo.com/v1/forecast?latitude=${Jo}&longitude=${Zo}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let we=null;function ns(){try{const e=localStorage.getItem(En);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function rs(e){try{localStorage.setItem(En,JSON.stringify(e))}catch{}}async function as(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},Qo);try{const n=await fetch(ts,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),a=r&&r.current;if(!a)throw new Error("в ответе нет блока current");const o=Number(a.weather_code),i=Number(a.snowfall||0);return es.has(o)||i>0}finally{clearTimeout(t)}}async function os(){const e=ns();return e&&Date.now()-e.ts<Xo?e.snowing:(we||(we=as().then(t=>(rs({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{we=null})),we)}const Ct="snow-layer",ss="snowflake",is=26,cs=14,Tn="(max-width: 767px)",Ve="snow_override";let W=null,It=!1,Dt=0,Re=null;function ls(e){try{return localStorage.getItem(e)}catch{return null}}function Nt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function ds(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function et(){return!!(window.matchMedia&&window.matchMedia(Tn).matches)}function An(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function us(){return et()?cs:is}function Ln(){const e=ls(Ve);return e==="on"||e==="off"?e:null}function ae(e){e==="on"||e==="off"?Nt(Ve,e):Nt(Ve,null)}function hs(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?ae("on"):["0","false","off","no"].includes(t)?ae("off"):ae(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function fs(){return Re||(Re=os()),Re}function ms(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function ps(e){const t=document.createElement("span");t.className=ss;const n=(e+1)*7919,r=u=>ms(n+u),a=3+Math.round(r(1)*4),o=r(2)*100,i=9+r(3)*10,s=-(r(4)*19),c=Math.round(r(5)*60-30),l=.35+r(6)*.5,d=.6+r(7)*.9;return t.style.width=`${a}px`,t.style.height=`${a}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",l.toFixed(2)),t.style.setProperty("--snow-scale",d.toFixed(2)),t}function gs(){if(W||document.querySelector(`.${Ct}`))return;W=document.createElement("div"),W.className=Ct,W.setAttribute("aria-hidden","true");const e=us();for(let t=0;t<e;t+=1)W.appendChild(ps(t));document.body.appendChild(W)}function ys(){W&&(W.remove(),W=null)}async function vs(){if(ds())return!1;const e=Ln();if(e==="on")return!0;if(e==="off"||!me()||!et()||!An())return!1;const t=await fs();return t===null?!0:t}async function _t(){const e=Dt+=1,t=await vs();e===Dt&&(t?gs():ys())}function ke(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>_t()):setTimeout(()=>_t(),0)}function bs(){if(!It){if(It=!0,hs(),window.addEventListener("hashchange",ke),window.matchMedia){const e=window.matchMedia(Tn);e.addEventListener?e.addEventListener("change",ke):e.addListener&&e.addListener(ke)}ke()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{ae("on"),window.location.reload()},off:()=>{ae("off"),window.location.reload()},auto:()=>{ae(null),window.location.reload()},state:()=>({override:Ln(),winter:me(),mobile:et(),home:An(),layer:!!W})});const ws=["home","services","calendar","church","gallery","contacts"];function ks(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":ws.includes(t)?t:"home"}let Rt=!1;function qt(){const e=ks();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!Rt&&(Rt=!0,Uo("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;zn(),bs(),Pn("header-root"),lr("hero-root"),vr("mobile-nav-root"),po("azbyka-quote-root"),$n("home-nearest-root"),wo("azbyka-question-root"),ko("azbyka-term-root"),Eo("azbyka-saints-root"),co("church-intro"),io("church-root"),uo("contacts-root"),br("services-welcome-root",!0),Wa("calendar-root",e.getFullYear(),e.getMonth()),Va("footer-root"),window.addEventListener("hashchange",qt),qt(),Ko(),await Ss()});async function Ss(){if(!localStorage.getItem("welcome_shown")){We({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await lt();r&&localStorage.setItem("app_version",r.version);return}const t=await lt();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(We({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await $s()}async function $s(){const e=await Xn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),a=t.find(o=>{if(!o||o.enabled===!1||o.id&&n.includes(o.id))return!1;if(o.until){const i=Date.parse(o.until);if(!Number.isNaN(i)&&r>i)return!1}return!0});a&&(We({type:a.type||"announcement",title:a.title,message:a.message,items:a.items,buttonText:a.buttonText,thanksText:a.thanksText}),a.id&&(n.push(a.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
