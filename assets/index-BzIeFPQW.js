(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();function On(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Bn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function ct(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const Hn=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,Pn=`<img class="brand-symbol" src="${Hn}" alt="" aria-hidden="true">`,Fn=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Un=Fn.filter(e=>e.page!=="calendar");function jn(e){const t=document.getElementById(e);if(!t)return;On(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Pn}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Un.map(a=>`<a href="${a.href}" data-page="${a.page}" class="${a.page==="home"?"active":""}">${a.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=a=>{const o=a==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};r(ct()),n.addEventListener("click",()=>{r(Bn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(ct())})}const qe="season_override",zn=[11,0,1];function Wn(e){try{return localStorage.getItem(e)}catch{return null}}function lt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Pt(e=new Date){return zn.includes(e.getMonth())?"winter":"summer"}function Ft(){const e=Wn(qe);return e==="winter"||e==="summer"?e:null}function ne(e){e==="winter"||e==="summer"?lt(qe,e):lt(qe,null)}function Vn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?ne("winter"):["0","false","off","no"].includes(t)?ne("summer"):ne(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function me(){return(Ft()||Pt())==="winter"}function Yn(){Vn();const e=me();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{ne("winter"),window.location.reload()},off:()=>{ne("summer"),window.location.reload()},auto:()=>{ne(null),window.location.reload()},state:()=>({winter:me(),dateSeason:Pt(),override:Ft()})});const Ce=new Map;async function X(e){if(Ce.has(e))return Ce.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const n=await t.json();return Ce.set(e,n),n}async function Gn(){try{const e=await X("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Kn(){try{const e=await X("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Xn(){try{const e=await X("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function Qn(){try{return await X("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function Jn(e){return String(e).padStart(2,"0")}const dt=new Set;async function Oe(e,t){const n=new Date,r=Number.isInteger(e)?e:n.getFullYear(),a=Number.isInteger(t)?t:n.getMonth(),o=[`./data/schedule/${r}/${Jn(a+1)}.json`,`./data/schedule/${r}/${a+1}.json`];for(const i of o)if(!dt.has(i))try{const s=await X(i);return s&&s.year===void 0&&(s.year=r),s&&s.monthIndex===void 0&&(s.monthIndex=a),s}catch{dt.add(i)}return null}async function Ut(){try{return await X("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function Ye(){try{return await X("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function ut(){try{return await X("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function Zn(){try{const e=await X("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function er(){try{const e=await X("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function jt(e=3,t=new Date){const n=f=>{const h=String(f==null?"":f).match(/(\d{1,2}):(\d{2})/);return h?parseInt(h[1],10)*60+parseInt(h[2],10):null},r=(f,h,p)=>{const{year:b,monthIndex:v}=f,$=new Date(b,v,h);return(p.services||[]).map(E=>{const S=E.match(/(\d{1,2}:\d{2})/);return{date:$,day:h,monthIndex:v,time:S?S[1]:"",name:(S?E.replace(S[0],""):E).trim(),saint:p.saint||""}})},a=(f,h,p)=>{const{year:b,monthIndex:v}=f;let $=null;if((p.services||[]).forEach(k=>{const A=n(k);A!=null&&($===null||A>$)&&($=A)}),$===null)return new Date(b,v,h+1,0,0,0,0).getTime();const E=Math.floor($/60),S=$%60;return new Date(b,v,h,E,S,0,0).getTime()+36e5},o=f=>Object.keys(f.days).map(Number).sort((h,p)=>h-p).filter(h=>{const p=f.days[h];return!p||!Array.isArray(p.services)||!p.services.length?!1:t.getTime()<a(f,h,p)}),i=(f,h,p)=>{const b=[];let v=0;for(const $ of h){const E=f.days[$];if(!(!E||!Array.isArray(E.services)||!E.services.length)&&(b.push(...r(f,$,E)),v+=1,v>=p))break}return b},s=await Oe();if(s&&s.days){const f=o(s);if(f.length){const h=i(s,f,e);if(h.length)return h}}const c=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let d=c.year,l=c.monthIndex+1;l>11&&(l=0,d+=1);const u=await Oe(d,l);if(u&&u.days){const f=o(u);if(f.length){const h=i(u,f,e);if(h.length)return h}}if(s&&s.days){const f=Object.keys(s.days).map(Number).sort((h,p)=>h-p);return i(s,f,e)}return[]}const tr="https://azbyka.ru/wp-json/az/v1",nr=12e3;async function Ge(e){const t=new AbortController,n=setTimeout(()=>t.abort(),nr);try{const r=await fetch(`${tr}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const a=await r.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function rr(){return Ge("bquote-of-day")}function ar(){return Ge("question-of-day")}function or(){return Ge("term-of-day")}const sr="./images/common/hero.jpg",ir="./images/common/hero_winter.jpg";function zt(e=me()){return e?ir:sr}function Wt(e,t,n=""){const r="http://www.w3.org/2000/svg",a=document.createElementNS(r,"svg");n&&a.setAttribute("class",n),a.setAttribute("aria-hidden","true"),a.setAttribute("focusable","false");const o=document.createElementNS(r,"use");return o.setAttribute("href",`${e}#${t}`),a.appendChild(o),a}const Vt=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Yt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,Gt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Kt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,cr=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,lr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Vt}</svg>`,dr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],ur=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function hr(e){const t=document.getElementById(e);if(!t)return;const n=zt();let r=[];try{r=await jt(1)}catch{r=[]}const a=r.length?r[0]:null,o=a?`${dr[a.date.getDay()]}, ${a.day} ${ur[a.monthIndex]}`:"",i=r.length===1?`<div class="note-time">${a.time||"—:—"}</div>
           <div class="note-type">${a.name}</div>`:`<ul class="note-services">
               ${r.map(d=>`
                   <li class="note-service">
                       <span class="note-service-time">${d.time||"—:—"}</span>
                       <span class="note-service-name">${d.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${lr}<span>Русская православная церковь</span></div>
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
    `;const s=t.querySelector(".hero");s&&fr(s,n);const c=t.querySelector(".hero h1");c&&mr(c)}function fr(e,t){const n=o=>{const i=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},r=zt(!1);if(n(t),t===r)return;const a=new Image;a.onerror=()=>n(r),a.src=new URL(t,document.baseURI).href}function mr(e){function t(){e.style.fontSize="";const a=e.parentElement,o=a?a.clientWidth:e.clientWidth;if(!o)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>o+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const pr=new URL("./assets/icons/chram.png",document.baseURI).href,de={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${Vt}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${pr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},gr=[{href:"#home",page:"home",label:"Главная",icon:de.home},{href:"#services",page:"services",label:"Службы",icon:de.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:de.calendar},{href:"#church",page:"church",label:"О храме",icon:de.about}],yr=gr.filter(e=>e.page!=="calendar"),vr=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],br=["gallery","contacts"];function wr(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function kr(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${vr.map(s=>`<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${yr.map(s=>`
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
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),a=document.getElementById("mobileMoreBackdrop"),o=()=>{const s=n.classList.contains("open"),c=br.includes(wr());r.classList.toggle("active",s||c),r.setAttribute("aria-expanded",String(s)),a&&a.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),o()};r.addEventListener("click",()=>{n.classList.toggle("open"),o()}),a&&a.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),Ye().then(s=>{const c=s&&s.social&&s.social.vk;if(!c)return;const d=document.createElement("a");d.href=c,d.textContent="Группа ВКонтакте",d.target="_blank",d.rel="noopener noreferrer",d.addEventListener("click",i),n.appendChild(d)}).catch(()=>{}),window.addEventListener("hashchange",i),o()}function Sr(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,a=new Date().getHours();let o="Добро пожаловать";a>=5&&a<12?o="Доброе утро":a>=12&&a<18?o="Добрый день":o="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],d=`${i.getDate()} ${c[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${d}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const $r=180,Er=60,Tr="Храм Георгия Победоносца, Монино",Ar="-//Храм Георгия Победоносца в Монино//Расписание//RU";function ie(e){return String(e).padStart(2,"0")}function ce(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function ht(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function Mr(e){if(ht(e)<=75)return e;const t=[];let n="",r=0;for(const a of e){const o=ht(a);r+o>75&&n?(t.push(n),n=" "+a,r=1+o):(n+=a,r+=o)}return n&&t.push(n),t.join(`\r
`)}function $e(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+ie(t.getUTCMonth()+1)+ie(t.getUTCDate())+"T"+ie(t.getUTCHours())+ie(t.getUTCMinutes())+ie(t.getUTCSeconds())+"Z"}function Te(e,t,n,r){const a=String(r||"").match(/(\d{1,2}):(\d{2})/),o=a?parseInt(a[1],10):0,i=a?parseInt(a[2],10):0,s=Date.UTC(e,t,n,o,i,0,0)-$r*60*1e3;return new Date(s)}function Xt(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",a=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:a}}function ft(e,t,n,r,a={}){const o=Date.now(),i=a.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((s,c)=>{const{time:d,name:l}=Xt(s),u=Te(e,t,n,d);return{year:e,monthIndex:t,day:n,time:d,name:l,index:c,location:a.location,description:a.description,_startMs:u.getTime()}}).filter(s=>!i||s._startMs>o).map(({_startMs:s,...c})=>c)}function Lr(e,t,n){const r=e.time||"",a=e.name||"Богослужение",o=e.location||Tr,i=Te(e.year,e.monthIndex,e.day,r),s=new Date(i.getTime()+Er*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${$e(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${$e(i)}`,`DTEND:${$e(s)}`,`SUMMARY:${ce(a)}`,`DESCRIPTION:${ce(e.description||a)}`,`LOCATION:${ce(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ce(a)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ce(a)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Be(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=$e(n),a=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${Ar}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{Te(i.year,i.monthIndex,i.day,i.time||"").getTime()<=a||o.push(...Lr(i,r,s))}),o.push("END:VCALENDAR"),o.map(Mr).join(`\r
`)+`\r
`}function xr(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const Qt=112,Jt=72,Zt=89,en=115;let Ie;function Cr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Ir(e){let t=-1;Ie||(Ie=Cr());for(let n=0;n<e.length;n++)t=Ie[(t^e[n])&255]^t>>>8;return t^-1}function Dr(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===Qt&&e[n-2]===Jt&&e[n-1]===Zt&&e[n]===en)return n-3;return 0}function Nr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=Qt,r[1]=Jt,r[2]=Zt,r[3]=en,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const a=Ir(r),o=new Uint8Array(4);if(o[0]=a>>>24,o[1]=a>>>16,o[2]=a>>>8,o[3]=a&255,n){const i=Dr(e);return e.set(r,i),e.set(o,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(r,37),s.set(o,50),s}}const tn="[modern-screenshot]",ee=typeof window!="undefined",_r=ee&&"Worker"in window,Rr=ee&&"atob"in window;var Ht;const Ke=ee?(Ht=window.navigator)==null?void 0:Ht.userAgent:"",nn=Ke.includes("Chrome"),Ee=Ke.includes("AppleWebKit")&&!nn,Xe=Ke.includes("Firefox"),qr=e=>e&&"__CONTEXT__"in e,Or=e=>e.constructor.name==="CSSFontFaceRule",Br=e=>e.constructor.name==="CSSImportRule",Hr=e=>e.constructor.name==="CSSLayerBlockRule",K=e=>e.nodeType===1,pe=e=>typeof e.className=="object",rn=e=>e.tagName==="image",Pr=e=>e.tagName==="use",ue=e=>K(e)&&typeof e.style!="undefined"&&!pe(e),Fr=e=>e.nodeType===8,Ur=e=>e.nodeType===3,oe=e=>e.tagName==="IMG",Ae=e=>e.tagName==="VIDEO",jr=e=>e.tagName==="CANVAS",zr=e=>e.tagName==="TEXTAREA",Wr=e=>e.tagName==="INPUT",Vr=e=>e.tagName==="STYLE",Yr=e=>e.tagName==="SCRIPT",Gr=e=>e.tagName==="SELECT",Kr=e=>e.tagName==="SLOT",Xr=e=>e.tagName==="IFRAME",Qr=(...e)=>console.warn(tn,...e);function Jr(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const He=e=>e.startsWith("data:");function an(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(ee&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!ee)return e;const n=Me().implementation.createHTMLDocument(),r=n.createElement("base"),a=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(a),t&&(r.href=t),a.href=e,a.href}function Me(e){var t;return(t=e&&K(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Le="http://www.w3.org/2000/svg";function Zr(e,t,n){const r=Me(n).createElementNS(Le,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function ea(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function ta(e,t="image/png",n=1){try{return await new Promise((r,a)=>{e.toBlob(o=>{o?r(o):a(new Error("Blob is null"))},t,n)})}catch(r){if(Rr)return na(e.toDataURL(t,n));throw r}}function na(e){var s,c;const[t,n]=e.split(","),r=(c=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?c:void 0,a=window.atob(n),o=a.length,i=new Uint8Array(o);for(let d=0;d<o;d+=1)i[d]=a.charCodeAt(d);return new Blob([i],{type:r})}function on(e,t){return new Promise((n,r)=>{const a=new FileReader;a.onload=()=>n(a.result),a.onerror=()=>r(a.error),a.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?a.readAsDataURL(e):t==="arrayBuffer"&&a.readAsArrayBuffer(e)})}const ra=e=>on(e,"dataUrl"),aa=e=>on(e,"arrayBuffer");function re(e,t){const n=Me(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function he(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:a,onError:o,onWarn:i}=t!=null?t:{},s=typeof e=="string"?re(e,Me(a)):e;let c=null,d=null;function l(){n(s),c&&clearTimeout(c),d==null||d()}if(r&&(c=setTimeout(l,r)),Ae(s)){const u=s.currentSrc||s.src;if(!u)return s.poster?he(s.poster,t).then(n):l();if(s.readyState>=2)return l();const f=l,h=p=>{i==null||i("Failed video load",u,p),o==null||o(p),l()};d=()=>{s.removeEventListener("loadeddata",f),s.removeEventListener("error",h)},s.addEventListener("loadeddata",f,{once:!0}),s.addEventListener("error",h,{once:!0})}else{const u=rn(s)?s.href.baseVal:s.currentSrc||s.src;if(!u)return l();const f=async()=>{if(oe(s)&&"decode"in s)try{await s.decode()}catch(p){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||u,p)}l()},h=p=>{i==null||i("Failed image load",s.dataset.originalSrc||u,p),l()};if(oe(s)&&s.complete)return f();d=()=>{s.removeEventListener("load",f),s.removeEventListener("error",h)},s.addEventListener("load",f,{once:!0}),s.addEventListener("error",h,{once:!0})}})}async function oa(e,t){ue(e)&&(oe(e)||Ae(e)?await he(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>he(r,t)))))}const sn=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function cn(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let mt=0;function sa(e){const t=`${tn}[#${mt}]`;return mt++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&Qr(...n)}}function ia(e){return{cache:e?"no-cache":"force-cache"}}async function Qe(e,t){return qr(e)?e:ca(e,{...t,autoDestruct:!0})}async function ca(e,t){var h,p,b,v,$;const{scale:n=1,workerUrl:r,workerNumber:a=1}=t||{},o=!!(t!=null&&t.debug),i=(h=t==null?void 0:t.features)!=null?h:!0,s=(p=e.ownerDocument)!=null?p:ee?window.document:void 0,c=(v=(b=e.ownerDocument)==null?void 0:b.defaultView)!=null?v:ee?window:void 0,d=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:ia(($=t==null?void 0:t.fetch)==null?void 0:$.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:a,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:sa(o),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:ln(s),svgDefsElement:s==null?void 0:s.createElementNS(Le,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:_r&&r&&a?a:0})].map(()=>{try{const E=new Worker(r);return E.onmessage=async S=>{var A,_,M,D;const{url:L,result:k}=S.data;k?(_=(A=d.get(L))==null?void 0:A.resolve)==null||_.call(A,k):(D=(M=d.get(L))==null?void 0:M.reject)==null||D.call(M,new Error(`Error receiving message from worker: ${L}`))},E.onmessageerror=S=>{var k,A;const{url:L}=S.data;(A=(k=d.get(L))==null?void 0:k.reject)==null||A.call(k,new Error(`Error receiving message from worker: ${L}`))},E}catch(E){return l.log.warn("Failed to new Worker",E),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[Jr(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:d,drawImageCount:0,tasks:[],features:i,isEnable:E=>{var S,L;return E==="restoreScrollPosition"?typeof i=="boolean"?!1:(S=i[E])!=null?S:!1:typeof i=="boolean"?i:(L=i[E])!=null?L:!0},shadowRoots:[]};l.log.time("wait until load"),await oa(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:u,height:f}=la(e,l);return l.width=u,l.height=f,l}function ln(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function la(e,t){let{width:n,height:r}=t;if(K(e)&&(!n||!r)){const a=e.getBoundingClientRect();n=n||a.width||Number(e.getAttribute("width"))||0,r=r||a.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function da(e,t){const{log:n,timeout:r,drawImageCount:a,drawImageInterval:o}=t;n.time("image to canvas");const i=await he(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=ua(e.ownerDocument,t),d=()=>{try{c==null||c.drawImage(i,0,0,s.width,s.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(d(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<a;l++)await new Promise(u=>{setTimeout(()=>{c==null||c.clearRect(0,0,s.width,s.height),d(),u()},l+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function ua(e,t){const{width:n,height:r,scale:a,backgroundColor:o,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*a),s.height=Math.floor(r*a),s.style.width=`${n}px`,s.style.height=`${r}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const c=s.getContext("2d");return c&&o&&(c.fillStyle=o,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function dn(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return re(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),r=e.getContext("2d"),a=n.getContext("2d");try{return r&&a&&a.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function ha(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return Je(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function fa(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function ma(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return re(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let a=!0;if(await he(n,{onError:()=>a=!1,onWarn:t.log.warn}),!a)return e.poster?re(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const o=r.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const i=o.getContext("2d");i&&i.drawImage(n,0,0,o.width,o.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?re(e.poster,e.ownerDocument):n}return dn(o,t)}return n}function pa(e,t){return jr(e)?dn(e,t):Xr(e)?ha(e,t):oe(e)?fa(e):Ae(e)?ma(e,t):e.cloneNode(!1)}function ga(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${sn()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const ya=["width","height","-webkit-text-fill-color"],va=["stroke","fill"];function un(e,t,n){const{defaultComputedStyles:r}=n,a=e.nodeName.toLowerCase(),o=pe(e)&&a!=="svg",i=o?va.map(b=>[b,e.getAttribute(b)]).filter(([,b])=>b!==null):[],s=[o&&"svg",a,i.map((b,v)=>`${b}=${v}`).join(","),t].filter(Boolean).join(":");if(r.has(s))return r.get(s);const c=ga(n),d=c==null?void 0:c.contentWindow;if(!d)return new Map;const l=d==null?void 0:d.document;let u,f;o?(u=l.createElementNS(Le,"svg"),f=u.ownerDocument.createElementNS(u.namespaceURI,a),i.forEach(([b,v])=>{f.setAttributeNS(null,b,v)}),u.appendChild(f)):u=f=l.createElement(a),f.textContent=" ",l.body.appendChild(u);const h=d.getComputedStyle(f,t),p=new Map;for(let b=h.length,v=0;v<b;v++){const $=h.item(v);ya.includes($)||p.set($,h.getPropertyValue($))}return l.body.removeChild(u),r.set(s,p),p}function hn(e,t,n){var s;const r=new Map,a=[],o=new Map;if(n)for(const c of n)i(c);else for(let c=e.length,d=0;d<c;d++){const l=e.item(d);i(l)}for(let c=a.length,d=0;d<c;d++)(s=o.get(a[d]))==null||s.forEach((l,u)=>r.set(u,l));function i(c){const d=e.getPropertyValue(c),l=e.getPropertyPriority(c),u=c.lastIndexOf("-"),f=u>-1?c.substring(0,u):void 0;if(f){let h=o.get(f);h||(h=new Map,o.set(f,h)),h.set(c,[d,l])}t.get(c)===d&&!l||(f?a.push(f):r.set(c,[d,l]))}return r}function ba(e,t,n,r){var u,f,h,p;const{ownerWindow:a,includeStyleProperties:o,currentParentNodeStyle:i}=r,s=t.style,c=a.getComputedStyle(e),d=un(e,null,r);i==null||i.forEach((b,v)=>{d.delete(v)});const l=hn(c,d,o);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((u=l.get("background-clip"))==null?void 0:u[0])==="text"&&t.classList.add("______background-clip--text"),nn&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((f=l.get("overflow-x"))==null?void 0:f[0])==="hidden"||((h=l.get("overflow-y"))==null?void 0:h[0])==="hidden")&&((p=l.get("text-overflow"))==null?void 0:p[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let b=s.length,v=0;v<b;v++)s.removeProperty(s.item(v));return l.forEach(([b,v],$)=>{s.setProperty($,b,v)}),l}function wa(e,t){(zr(e)||Wr(e)||Gr(e))&&t.setAttribute("value",e.value)}const ka=["::before","::after"],Sa=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function $a(e,t,n,r,a){const{ownerWindow:o,svgStyleElement:i,svgStyles:s,currentNodeStyle:c}=r;if(!i||!o)return;function d(l){var S;const u=o.getComputedStyle(e,l);let f=u.getPropertyValue("content");if(!f||f==="none")return;a==null||a(f),f=f.replace(/(')|(")|(counter\(.+\))/g,"");const h=[sn()],p=un(e,l,r);c==null||c.forEach((L,k)=>{p.delete(k)});const b=hn(u,p,r.includeStyleProperties);b.delete("content"),b.delete("-webkit-locale"),((S=b.get("background-clip"))==null?void 0:S[0])==="text"&&t.classList.add("______background-clip--text");const v=[`content: '${f}';`];if(b.forEach(([L,k],A)=>{v.push(`${A}: ${L}${k?" !important":""};`)}),v.length===1)return;try{t.className=[t.className,...h].join(" ")}catch(L){r.log.warn("Failed to copyPseudoClass",L);return}const $=v.join(`
  `);let E=s.get($);E||(E=[],s.set($,E)),E.push(`.${h[0]}${l}`)}ka.forEach(d),n&&Sa.forEach(d)}const pt=new Set(["symbol"]);async function gt(e,t,n,r,a){if(K(n)&&(Vr(n)||Yr(n))||r.filter&&!r.filter(n))return;pt.has(t.nodeName)||pt.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const o=await Je(n,r,!1,a);r.isEnable("restoreScrollPosition")&&Ea(e,o),t.appendChild(o)}async function yt(e,t,n,r){var o;let a=e.firstChild;K(e)&&e.shadowRoot&&(a=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=a;i;i=i.nextSibling)if(!Fr(i))if(K(i)&&Kr(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let c=0;c<s.length;c++)await gt(e,t,s[c],n,r)}else await gt(e,t,i,n,r)}function Ea(e,t){if(!ue(e)||!ue(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:a}=t.style,o=new DOMMatrix(a),{a:i,b:s,c,d}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-r,-n),o.a=i,o.b=s,o.c=c,o.d=d,t.style.transform=o.toString()}function Ta(e,t){const{backgroundColor:n,width:r,height:a,style:o}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),r&&i.setProperty("width",`${r}px`,"important"),a&&i.setProperty("height",`${a}px`,"important"),o)for(const s in o)i[s]=o[s]}const Aa=/^[\w-:]+$/;async function Je(e,t,n=!1,r){var d,l,u,f;const{ownerDocument:a,ownerWindow:o,fontFamilies:i,onCloneEachNode:s}=t;if(a&&Ur(e))return r&&/\S/.test(e.data)&&r(e.data),a.createTextNode(e.data);if(a&&o&&K(e)&&(ue(e)||pe(e))){const h=await pa(e,t);if(t.isEnable("removeAbnormalAttributes")){const S=h.getAttributeNames();for(let L=S.length,k=0;k<L;k++){const A=S[k];Aa.test(A)||h.removeAttribute(A)}}const p=t.currentNodeStyle=ba(e,h,n,t);n&&Ta(h,t);let b=!1;if(t.isEnable("copyScrollbar")){const S=[(d=p.get("overflow-x"))==null?void 0:d[0],(l=p.get("overflow-y"))==null?void 0:l[0]];b=S.includes("scroll")||(S.includes("auto")||S.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const v=(u=p.get("text-transform"))==null?void 0:u[0],$=cn((f=p.get("font-family"))==null?void 0:f[0]),E=$?S=>{v==="uppercase"?S=S.toUpperCase():v==="lowercase"?S=S.toLowerCase():v==="capitalize"&&(S=S[0].toUpperCase()+S.substring(1)),$.forEach(L=>{let k=i.get(L);k||i.set(L,k=new Set),S.split("").forEach(A=>k.add(A))})}:void 0;return $a(e,h,b,t,E),wa(e,h),Ae(e)||await yt(e,h,t,E),await(s==null?void 0:s(h)),h}const c=e.cloneNode(!1);return await yt(e,c,t),await(s==null?void 0:s(c)),c}function Ma(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function La(e){const{url:t,timeout:n,responseType:r,...a}=e,o=new AbortController,i=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...a}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(r){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(ra);default:return s.text()}}).finally(()=>clearTimeout(i))}function fe(e,t){const{url:n,requestType:r="text",responseType:a="text",imageDom:o}=t;let i=n;const{timeout:s,acceptOfImage:c,requests:d,fetchFn:l,fetch:{requestInit:u,bypassingCache:f,placeholderImage:h},font:p,workers:b,fontFamilies:v}=e;r==="image"&&(Ee||Xe)&&e.drawImageCount++;let $=d.get(n);if(!$){f&&f instanceof RegExp&&f.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const E=r.startsWith("font")&&p&&p.minify,S=new Set;E&&r.split(";")[1].split(",").forEach(_=>{v.has(_)&&v.get(_).forEach(M=>S.add(M))});const L=E&&S.size,k={url:i,timeout:s,responseType:L?"arrayBuffer":a,headers:r==="image"?{accept:c}:void 0,...u};$={type:r,resolve:void 0,reject:void 0,response:null},$.response=(async()=>{if(l&&r==="image"){const A=await l(n);if(A)return A}return!Ee&&n.startsWith("http")&&b.length?new Promise((A,_)=>{b[d.size&b.length-1].postMessage({rawUrl:n,...k}),$.resolve=A,$.reject=_}):La(k)})().catch(A=>{if(d.delete(n),r==="image"&&h)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof h=="string"?h:h(o);throw A}),d.set(n,$)}return $.response}async function fn(e,t,n,r){if(!mn(e))return e;for(const[a,o]of xa(e,t))try{const i=await fe(n,{url:o,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(Ca(a),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",a,i)}return e}function mn(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const pn=/url\((['"]?)([^'"]+?)\1\)/g;function xa(e,t){const n=[];return e.replace(pn,(r,a,o)=>(n.push([o,an(o,t)]),r)),n.filter(([r])=>!He(r))}function Ca(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Ia=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Da(e,t){return Ia.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((Ee||Xe)&&t.drawImageCount++,fn(r,null,t,!0).then(a=>{!a||r===a||e.setProperty(n,a,e.getPropertyPriority(n))}))}).filter(Boolean)}function Na(e,t){if(oe(e)){const n=e.currentSrc||e.src;if(!He(n))return[fe(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(Ee||Xe)&&t.drawImageCount++}else if(pe(e)&&!He(e.href.baseVal)){const n=e.href.baseVal;return[fe(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function _a(e,t){var s;const{ownerDocument:n,svgDefsElement:r}=t,a=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!a)return[];const[o,i]=a.split("#");if(i){const c=`#${i}`,d=t.shadowRoots.reduce((l,u)=>l!=null?l:u.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(o&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(d)return r==null||r.appendChild(d.cloneNode(!0)),[];if(o)return[fe(t,{url:o,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function gn(e,t){const{tasks:n}=t;K(e)&&((oe(e)||rn(e))&&n.push(...Na(e,t)),Pr(e)&&n.push(..._a(e,t))),ue(e)&&n.push(...Da(e.style,t)),e.childNodes.forEach(r=>{gn(r,t)})}async function Ra(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:a,fontCssTexts:o,tasks:i,font:s}=t;if(!(!n||!r||!a.size))if(s&&s.cssText){const c=bt(s.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(h=>{try{return"cssRules"in h&&!!h.cssRules.length}catch(p){return t.log.warn(`Error while reading CSS rules from ${h.href}`,p),!1}}),d=n.implementation.createHTMLDocument(""),l=d.createElement("style");d.head.appendChild(l);const u=l.sheet;await Promise.all(c.flatMap(h=>Array.from(h.cssRules).map(async p=>{if(Br(p)){const b=p.href;let v="";try{v=await fe(t,{url:b,requestType:"text",responseType:"text"})}catch(E){t.log.warn(`Error fetch remote css import from ${b}`,E)}const $=v.replace(pn,(E,S,L)=>E.replace(L,an(L,b)));for(const E of Oa($))try{u.insertRule(E,u.cssRules.length)}catch(S){t.log.warn("Error inserting rule from remote css import",{rule:E,error:S})}}}))),u.cssRules.length&&c.push(u);const f=[];c.forEach(h=>{Pe(h.cssRules,f)}),f.filter(h=>{var p;return Or(h)&&mn(h.style.getPropertyValue("src"))&&((p=cn(h.style.getPropertyValue("font-family")))==null?void 0:p.some(b=>a.has(b)))}).forEach(h=>{const p=h,b=o.get(p.cssText);b?r.appendChild(n.createTextNode(`${b}
`)):i.push(fn(p.cssText,p.parentStyleSheet?p.parentStyleSheet.href:null,t).then(v=>{v=bt(v,t),o.set(p.cssText,v),r.appendChild(n.createTextNode(`${v}
`))}))})}}const qa=/(\/\*[\s\S]*?\*\/)/g,vt=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Oa(e){if(e==null)return[];const t=[];let n=e.replace(qa,"");for(;;){const o=vt.exec(n);if(!o)break;t.push(o[0])}n=n.replace(vt,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,a=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=r.exec(n);if(o)a.lastIndex=r.lastIndex;else if(o=a.exec(n),o)r.lastIndex=a.lastIndex;else break;t.push(o[0])}return t}const Ba=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Ha=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function bt(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(Ha,a=>{for(;;){const[o,,i]=Ba.exec(a)||[];if(!i)return"";if(i===r)return`src: ${o};`}}):e}function Pe(e,t=[]){for(const n of Array.from(e))Hr(n)?t.push(...Pe(n.cssRules)):"cssRules"in n?Pe(n.cssRules,t):t.push(n);return t}const Pa=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Fa(e){return Pa.test(e.innerHTML)}async function Ua(e,t){const n=await Qe(e,t);if(K(n.node)&&pe(n.node)&&!Fa(n.node))return n.node;const{ownerDocument:r,log:a,tasks:o,svgStyleElement:i,svgDefsElement:s,svgStyles:c,font:d,progress:l,autoDestruct:u,onCloneNode:f,onEmbedNode:h,onCreateForeignObjectSvg:p}=n;a.time("clone node");const b=await Je(n.node,n,!0);if(i&&r){let L="";c.forEach((k,A)=>{L+=`${k.join(`,
`)} {
  ${A}
}
`}),i.appendChild(r.createTextNode(L))}a.timeEnd("clone node"),await(f==null?void 0:f(b)),d!==!1&&K(b)&&(a.time("embed web font"),await Ra(b,n),a.timeEnd("embed web font")),a.time("embed node"),gn(b,n);const v=o.length;let $=0;const E=async()=>{for(;;){const L=o.pop();if(!L)break;try{await L}catch(k){n.log.warn("Failed to run task",k)}l==null||l(++$,v)}};l==null||l($,v),await Promise.all([...Array.from({length:4})].map(E)),a.timeEnd("embed node"),await(h==null?void 0:h(b));const S=ja(b,n);return s&&S.insertBefore(s,S.children[0]),i&&S.insertBefore(i,S.children[0]),u&&Ma(n),await(p==null?void 0:p(S)),S}function ja(e,t){const{width:n,height:r}=t,a=Zr(n,r,e.ownerDocument),o=a.ownerDocument.createElementNS(a.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),a.appendChild(o),a}async function za(e,t){var i;const n=await Qe(e,t),r=await Ua(n),a=ea(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=ln(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(Le,"defs"),n.svgStyles.clear());const o=re(a,r.ownerDocument);return await da(o,n)}async function Wa(e,t){const n=await Qe(e,t),{log:r,type:a,quality:o,dpi:i}=n,s=await za(n);r.time("canvas to blob");const c=await ta(s,a,o);if(["image/png","image/jpeg"].includes(a)&&i){const d=await aa(c.slice(0,33));let l=new Uint8Array(d);return a==="image/png"?l=Nr(l,i):a==="image/jpeg"&&(l=xr(l,i)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:a})}return r.timeEnd("canvas to blob"),c}let U=null,wt=null;function Q(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!U||!document.body.contains(U))&&(U=document.createElement("div"),U.id="app-toast",U.className="app-toast",U.setAttribute("role","status"),U.setAttribute("aria-live","polite"),document.body.appendChild(U)),U.textContent=n,U.offsetWidth,U.classList.add("visible"),clearTimeout(wt),wt=setTimeout(()=>{U&&U.classList.remove("visible")},t))}function Fe(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function Va(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function yn(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),a=Math.max(1,Math.round(r.width||e.offsetWidth||0)),o=Math.max(1,Math.round(r.height||e.offsetHeight||0)),s=await Wa(e,{width:a,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([s],t,{type:"image/png"});return{blob:s,file:c}}function vn(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Ue(e,{title:t="",text:n="",downloadName:r}={}){const a=r||e.name||"file";if(Va())try{const i=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(vn(e,a),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function bn(e,t,{title:n="",text:r="",downloadName:a}={}){const o=a||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return vn(t,o),"downloaded"}catch{return"failed"}}function je(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&Q(r)}function wn(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&Q(n)}let be=null;function ze(e={}){return be&&be(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",a=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${a}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const c=u=>{s||(s=!0,be=null,n.classList.remove("visible"),document.removeEventListener("keydown",d),setTimeout(()=>n.remove(),200),t(u))},d=u=>{u.key==="Escape"?c(!1):u.key==="Enter"&&(u.preventDefault(),c(!0))};be=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",u=>{u.target===n&&c(!1)}),document.addEventListener("keydown",d);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const kt=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Ya=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],De=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],St=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],$t="M6 15l6-6 6 6",Et="M6 9l6 6 6-6";async function Ga(e,t,n){const r=document.getElementById(e);if(!r)return;const a=new Date,o={year:Number.isInteger(t)?t:a.getFullYear(),month:Number.isInteger(n)?n:a.getMonth(),view:"days",expanded:!1,weekOnly:!1};let i=null,s=null,c=0,d=!1;r.innerHTML=`
        <div class="calendar-section" id="schedule">
            <div class="calendar-header">
                <div class="cal-nav">
                    <button class="cal-nav-btn" id="calPrev" type="button" aria-label="Предыдущий месяц">‹</button>
                    <h2 class="cal-month-label" id="calMonth"></h2>
                    <button class="cal-nav-btn" id="calNext" type="button" aria-label="Следующий месяц">›</button>
                    <button type="button" class="icon-btn calendar-export-icon" id="calAddAll"
                            title="Добавить всё в календарь" aria-label="Добавить всё в календарь" disabled>
                        ${cr}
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
        </div>`;const l=r.querySelector("#calendar-content"),u=r.querySelector("#calMonth"),f=r.querySelectorAll(".view-btn"),h=r.querySelector("#calAddAll");f.forEach(m=>m.addEventListener("click",()=>{o.view=m.dataset.view,f.forEach(y=>{const g=y===m;y.classList.toggle("active",g),y.setAttribute("aria-pressed",g?"true":"false")}),_()})),r.querySelector("#calPrev").addEventListener("click",()=>p(-1)),r.querySelector("#calNext").addEventListener("click",()=>p(1)),h&&h.addEventListener("click",k);function p(m){let y=o.month+m,g=o.year;y<0?(y=11,g-=1):y>11&&(y=0,g+=1),o.month=y,o.year=g,o.expanded=!1,A()}function b(m){return String(m).padStart(2,"0")}function v(m,y){if(!Array.isArray(y)||!y.length)return!1;const g=Date.now();return y.some(w=>{const{time:T}=Xt(w);return Te(o.year,o.month,m,T).getTime()>g})}function $(){return!i||!i.days?!1:Object.keys(i.days).some(m=>{const y=i.days[m];return y&&v(Number(m),y.services)})}function E(){const m=[];if(!i||!i.days)return m;const y=new Date,g=new Date(y.getFullYear(),y.getMonth(),y.getDate()).getTime();return Object.keys(i.days).map(Number).sort((w,T)=>w-T).forEach(w=>{if(new Date(o.year,o.month,w).getTime()<g)return;const x=i.days[w];x&&Array.isArray(x.services)&&x.services.length&&m.push(...ft(o.year,o.month,w,x.services))}),m}function S(m,y,g){return`<button type="button" class="icon-btn ${m}" data-alarm-day="${y}" title="Добавить в календарь" aria-label="${g||"Добавить в календарь"}">${Kt}</button>`}async function L(m,y){const g=i&&i.days?i.days[m]:null;if(!g||!Array.isArray(g.services)||!g.services.length)return;const w=ft(o.year,o.month,m,g.services);if(!(!w.length||!await ze())){y&&(y.disabled=!0);try{const x=Be(w),I=`sluzhba-${o.year}-${b(o.month+1)}-${b(m)}.ics`,B=Fe(x,I),C=await Ue(B,{title:"Богослужение",text:"Богослужение",downloadName:I});je(C,{calendar:!0})}catch(x){console.error("[Calendar] Не удалось собрать .ics дня:",x),Q("Не удалось сохранить файл")}finally{y&&(y.disabled=!1)}}}async function k(){const m=E();if(!(!m.length||!await ze())){h&&(h.disabled=!0);try{const g=Be(m),w=`raspisanie-${o.year}-${b(o.month+1)}.ics`,T=Fe(g,w),x=await Ue(T,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:w});je(x,{calendar:!0})}catch(g){console.error("[Calendar] Не удалось собрать .ics месяца:",g),Q("Не удалось сохранить файл")}finally{h&&(h.disabled=!$())}}}async function A(){if(l.innerHTML='<p class="cal-loading">Загрузка…</p>',u.textContent=`${St[o.month]} ${o.year}`,i=await Oe(o.year,o.month),i&&i.month&&(u.textContent=i.month),h&&(h.disabled=!$()),i&&i.days){const m=new Date;if(m.getFullYear()===o.year&&m.getMonth()===o.month)s=m.getDate();else{const g=Object.keys(i.days).map(Number).sort((w,T)=>w-T);s=g.length?g[0]:1}}else s=null;_()}function _(){if(!i||!i.days){l.innerHTML=`<div class="cal-empty">Расписание на ${St[o.month].toLowerCase()} ${o.year} пока не опубликовано.</div>`;return}o.view==="days"?ot():Nn()}function M(){return!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches)}function D(m=!0){const y=l.querySelector(".calendar-grid-with-weeks");if(!y)return;const g=y.querySelector(".calendar-weeks-viewport"),w=y.querySelector(".calendar-weeks"),T=w&&w.children[c];if(!g||!w||!T)return;if(!M()){g.style.height="",w.style.transform="";return}const x=o.weekOnly;if(!x&&!m){g.style.height="",w.style.transform="";return}const I=x?T.offsetHeight:w.offsetHeight;m||(g.style.transition="none"),m&&x&&!g.style.height&&(g.style.height=`${w.offsetHeight}px`,g.getBoundingClientRect()),g.style.height=`${I}px`,w.style.transform=`translateY(${x?-T.offsetTop:0}px)`,m||requestAnimationFrame(()=>{g.style.transition=""})}function q(m){if(m===o.weekOnly)return;o.weekOnly=m;const y=l.querySelector(".calendar-grid-with-weeks");y&&y.classList.toggle("is-week",m);const g=l.querySelector("#calWeekToggle");if(g){g.setAttribute("aria-expanded",m?"false":"true"),g.setAttribute("aria-label",m?"Показать весь месяц":"Свернуть календарь до недели");const w=g.querySelector(".cal-week-toggle-icon path");w&&w.setAttribute("d",m?Et:$t)}D(!0)}function P(m){const w=(7-new Date(o.year,o.month,m).getDay())%7;return m+w}function ge(m){const y=ye(P(m));return y?y.replace("-я",""):""}function ye(m){if(!i.weeks)return"";const y=i.weeks[m];if(!y)return"";const g=y.match(/(\d+)-я/);return g?`${g[1]}-я`:""}function Cn(m){if(!i.weeks)return"";const y=i.weeks[P(m)];return y?y.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function In(){var w;const m=new Date;if(m.getFullYear()!==o.year||m.getMonth()!==o.month)return null;const y=Object.keys(i.days).map(Number).filter(T=>Array.isArray(i.days[T].services)&&i.days[T].services.length).sort((T,x)=>T-x);if(!y.length)return null;const g=m.getDate();return y.includes(g)?g:(w=y.find(T=>T>g))!=null?w:y[y.length-1]}function Dn(m,y){const w=new Date(o.year,o.month,m).getDay();let T="day-cell";(w===0||w===6)&&(T+=" weekend"),w===0&&(T+=" sunday");const x=i.days[m];x&&x.type==="feast"&&(T+=" feast-day"),m===y&&(T+=" today"),s===m&&(T+=" selected");let I=`<div class="${T}" data-day="${m}">`;return I+=`<div class="day-number">${m}</div>`,x&&x.services&&(I+='<div class="day-services">',x.services.forEach(B=>{let C="dot-default",N="М";B.includes("Литургия")?(C="dot-liturgy",N="Л"):B.includes("Всенощное")?(C="dot-vigil",N="В"):B.includes("Заупокойная")&&(C="dot-default",N="З");const O=B.match(/\d{1,2}:\d{2}/),H=O?O[0]:"";I+=`<div class="service-item"><span class="dot ${C}"></span><span class="service-time">${H}<span class="service-abbr"> ${N}</span></span></div>`}),I+="</div>"),I+="</div>",I}function Nn(){const m=o.year,y=o.month,g=new Date(m,y+1,0).getDate(),w=new Date(m,y,1).getDay(),T=w===0?6:w-1,x=new Date,I=x.getFullYear()===m&&x.getMonth()===y?x.getDate():null,B=kt.map((R,z)=>`<div class="weekday${z>=5?" weekend":""}">${R}</div>`).join(""),C=T+g,N=Math.ceil(C/7),O=new Date(m,y,0).getDate();let H="";for(let R=0;R<N;R++){let z="";for(let Y=0;Y<7;Y++){const F=R*7+Y-T+1;if(F>=1&&F<=g)z+=Dn(F,I);else{const xe=F<1?-1:1,se=F<1?O+F:F-g,J=new Date(m,y+xe,se),te=`Перейти к ${se} ${De[J.getMonth()]} ${J.getFullYear()}`;z+=`<div class="day-cell day-cell--other" data-month-shift="${xe}" role="button" tabindex="0" aria-label="${te}"><div class="day-number">${se}</div></div>`}}H+=`<div class="calendar-week">${z}</div>`}c=s?Math.floor((T+s-1)/7):0,l.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${o.weekOnly?" is-week":""}">
                        <div class="calendar-weekdays">${B}</div>
                        <div class="calendar-weeks-viewport">
                            <div class="calendar-weeks">${H}</div>
                        </div>
                    </div>
                    <button class="cal-week-toggle" type="button" id="calWeekToggle"
                            aria-expanded="${o.weekOnly?"false":"true"}"
                            aria-label="${o.weekOnly?"Показать весь месяц":"Свернуть календарь до недели"}">
                        <svg class="cal-week-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true" focusable="false">
                            <path d="${o.weekOnly?Et:$t}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,rt(l.querySelector("#selected-day-card-container")),_n();const W=l.querySelector(".calendar-weeks");W&&W.children[c]&&W.children[c].classList.add("is-active"),l.querySelectorAll(".day-cell[data-day]").forEach(R=>{R.addEventListener("click",()=>{nt(parseInt(R.dataset.day,10))})});const V=l.querySelector(".calendar-weeks-viewport");V&&V.addEventListener("transitionend",R=>{R.propertyName==="height"&&!o.weekOnly&&(V.style.height="")}),D(!1);const j=l.querySelector("#calWeekToggle");j&&j.addEventListener("click",()=>q(!o.weekOnly)),l.querySelectorAll(".day-cell--other[data-month-shift]").forEach(R=>{const z=Number(R.dataset.monthShift),Y=()=>p(z);R.addEventListener("click",Y),R.addEventListener("keydown",F=>{(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),Y())})})}function _n(){if(d)return;const m=l.querySelector("#selected-day-card-container");if(!m)return;d=!0;let y=0,g=0,w=!1,T=!1;const x=N=>{if(N.touches.length!==1){w=!1;return}const O=N.touches[0];y=O.clientX,g=O.clientY,w=!0,T=!1},I=N=>{if(!w||N.touches.length!==1)return;const O=N.touches[0],H=O.clientX-y,W=O.clientY-g;Math.abs(W)>Math.abs(H)&&Math.abs(W)>10&&(w=!1)},B=N=>{if(!w||T)return;const O=N.changedTouches[0];if(w=!1,!O)return;const H=O.clientX-y,W=O.clientY-g;if(Math.abs(H)<60||Math.abs(H)<Math.abs(W)*1.4)return;const V=N.target;V&&V.closest&&V.closest("a, button")||(T=!0,H<0?tt(1):tt(-1),setTimeout(()=>{T=!1},350))},C=()=>{w=!1};m.addEventListener("touchstart",x,{passive:!0}),m.addEventListener("touchmove",I,{passive:!0}),m.addEventListener("touchend",B),m.addEventListener("touchcancel",C)}function tt(m){if(!i||!i.days)return;const y=new Date(o.year,o.month+1,0).getDate(),w=(s!=null?s:1)+m;w<1||w>y||nt(w)}function nt(m){if(!i||!i.days)return;s=m,l.querySelectorAll(".day-cell[data-day]").forEach(T=>{T.classList.toggle("selected",Number(T.dataset.day)===m)});const y=l.querySelector(".calendar-weeks"),g=l.querySelector(`.day-cell[data-day="${m}"]`),w=g?g.closest(".calendar-week"):null;if(y&&w){const T=Array.prototype.indexOf.call(y.children,w);T>=0&&T!==c&&(c=T,[...y.children].forEach((x,I)=>x.classList.toggle("is-active",I===T)),D(!1))}rt(l.querySelector("#selected-day-card-container"))}function rt(m,{animate:y=!0}={}){const g=s!=null?i.days[s]:null;let w=m.querySelector(".selected-day-card");const T=!w;w||(w=document.createElement("div"),w.className="selected-day-card");let x="";if(!g)x=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const I=new Date(o.year,o.month,s);let B="";Array.isArray(g.services)&&g.services.forEach(j=>{const R=j.match(/\d{1,2}:\d{2}/),z=R?R[0]:"",Y=(R?j.replace(R[0],""):j).trim();B+=`
                        <div class="card-service-item">
                            <span class="dot ${at(j)}"></span>
                            <span class="card-service-name">${Y}</span>
                            ${z?`<span class="card-service-time">${z}</span>`:""}
                        </div>`});const C=ge(s)?`Неделя ${ge(s)}-я`:"",N=C?`<div class="card-week">${C}</div>`:"",O=g.saint?`<div class="card-saint">${g.saint}</div>`:"";let H="";g.notes&&g.notes.length>0&&(H=`<div class="card-notes">${g.notes.map(j=>`<p>${j}</p>`).join("")}</div>`);const V=v(s,g.services)?S("card-alarm-btn",s,"Добавить службы дня в календарь"):"";x=`
                <div class="card-header">
                    <div class="card-header-main">
                        <div class="card-date">${s} ${De[o.month]}</div>
                        <div class="card-weekday">${Ya[I.getDay()]}</div>
                    </div>
                    ${V}
                </div>
                <div class="card-body">
                    <div class="card-services">${B}</div>
                    ${N}
                    ${O}
                    ${H}
                </div>`}w.innerHTML=x,w.querySelectorAll(".card-alarm-btn").forEach(I=>{I.addEventListener("click",()=>L(Number(I.dataset.alarmDay),I))}),T&&(m.innerHTML="",m.appendChild(w)),y?w.classList.contains("visible")||requestAnimationFrame(()=>w.classList.add("visible")):w.classList.add("visible")}function at(m){return m.includes("Литургия")?"dot-liturgy":m.includes("Всенощное")?"dot-vigil":"dot-default"}const Rn=7;function ot(){const m=new Date(o.year,o.month+1,0).getDate(),y=In(),g=Object.keys(i.days).map(Number).filter(C=>C>=1&&C<=m).sort((C,N)=>C-N),w=g.length>Rn,T=new Date,x=new Date(T.getFullYear(),T.getMonth(),T.getDate());let I=`<div class="schedule-list${o.expanded?" is-expanded":""}">`;g.forEach(C=>{const N=i.days[C];if(!N)return;const O=new Date(o.year,o.month,C),H=kt[(O.getDay()+6)%7],W=N.type==="feast",V=O.getDay()===0,j=C===y,R=Cn(C),z=O<x,Y=Array.isArray(N.services)?N.services:[],F=Y.map(te=>{const ve=te.match(/\d{1,2}:\d{2}/),it=ve?ve[0]:"",qn=(ve?te.replace(ve[0],""):te).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${at(te)}"></span>
                        <span class="schedule-service-name">${qn}</span>
                        ${it?`<span class="schedule-service-time">${it}</span>`:""}
                    </div>`}).join(""),se=v(C,Y)?S("schedule-alarm-btn",C,`Добавить службы ${C} ${De[o.month]} в календарь`):"",J=["schedule-row"];W&&J.push("feast-day"),V&&J.push("sunday"),j?J.push("current-day"):z&&J.push("is-past"),I+=`
                <div class="${J.join(" ")}" data-day="${C}"${j?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(C).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${H})</span>
                        ${se}
                    </div>
                    <div class="schedule-saints">
                        ${R?`<div class="schedule-week">${R}</div>`:""}
                        ${N.saint||""}
                    </div>
                    <div class="schedule-services">${F}</div>
                </div>`}),I+="</div>",w&&(I+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${o.expanded}">
                        ${o.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),l.innerHTML=I;const B=l.querySelector("#scheduleExpand");B&&B.addEventListener("click",()=>{o.expanded=!o.expanded,ot()}),l.querySelectorAll(".schedule-alarm-btn").forEach(C=>{C.addEventListener("click",N=>{N.stopPropagation(),L(Number(C.dataset.alarmDay),C)})}),requestAnimationFrame(st)}function st(){if(o.view!=="days"||o.expanded)return;const m=l.querySelector(".schedule-list"),y=l.querySelector(".schedule-row.current-day");if(!m||!y)return;const g=m.getBoundingClientRect(),w=window.innerHeight||document.documentElement.clientHeight;if(!g.height||g.top>=w||g.bottom<=0)return;const T=y.getBoundingClientRect(),x=T.top-g.top+m.scrollTop-(m.clientHeight-T.height)/2,I=Math.max(0,m.scrollHeight-m.clientHeight),B=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);m.scrollTo({top:Math.max(0,Math.min(x,I)),behavior:B?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(y=>{y.some(g=>g.isIntersecting)&&requestAnimationFrame(st)},{threshold:.15}).observe(r),A()}async function Ka(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const d=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(n=d[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const r="toprotor@protonmail.com",a=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(Wt("./assets/icons/contacts-icons.svg","icon-vk"))})}const Xa={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Tt=50;async function Qa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Kn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,a)=>{const o=Xa[r.id]||"";return`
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
                        ${Za(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Ja(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const a=r.closest(".history-period"),o=r.closest(".history-period-media");o&&o.remove(),a&&a.classList.add("history-period--no-media")})})}}function Ja(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),a=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;o=s,t.forEach((d,l)=>{const u=l===s;d.classList.toggle("active",u),d.setAttribute("aria-pressed",u?"true":"false")}),n.forEach((d,l)=>{d.hidden=l!==s}),r&&(r.disabled=s===0),a&&(a.disabled=s===n.length-1);const c=t[s];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,c)=>{s.addEventListener("click",()=>i(c))}),r&&r.addEventListener("click",()=>i(o-1)),a&&a.addEventListener("click",()=>i(o+1)),r&&(r.disabled=o===0),a&&(a.disabled=o===n.length-1),n.forEach(s=>{let c=null,d=null;s.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,d=null;return}c=l.touches[0].clientX,d=l.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",l=>{if(c===null)return;const u=l.changedTouches&&l.changedTouches[0],f=u?u.clientX-c:0,h=u?u.clientY-d:0;c=null,d=null,!(Math.abs(h)>Math.abs(f))&&(f<=-Tt?i(o+1):f>=Tt&&i(o-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{c=null,d=null},{passive:!0})})}function Za(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function eo(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await er(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(o=>/настоятел/i.test(o.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${to(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${no(r)}
            </div>
        </article>
    `;const a=e.querySelector(".rector-photo img");a&&a.addEventListener("error",()=>{const o=document.createElement("div");o.className="rector-photo rector-photo--placeholder",o.textContent="✥";const i=a.closest(".rector-photo");i&&i.replaceWith(o)})}function to(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function no(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function ro(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Xn(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((a,o)=>(a.level||0)-(o.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(oo).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(a=>{a.addEventListener("error",()=>{const o=a.closest(".hierarchy-step-photo");o&&o.remove()})})}function ao(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function oo(e){const t=ao(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function so(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Qn(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],a=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const o=io(t.image);e.innerHTML=`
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
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const s=()=>{const c=i.closest(".patron-media");c&&c.remove()};if(i.complete&&i.naturalWidth===0){s();return}i.addEventListener("error",s)})}function io(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const co=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],lo={history:Qa,rector:eo,hierarchy:ro,patron:so};function uo(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${co.map(c=>`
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),a=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const d=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){d();return}c.addEventListener("error",d)});const i=()=>{r.hidden=!0,n.hidden=!1,delete a.dataset.tab,a.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=c=>{const d=lo[c];d&&(n.hidden=!0,r.hidden=!1,a.dataset.tab=c,a.innerHTML="",d(a),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>s(c.dataset.section))}),o.addEventListener("click",i)}async function ho(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ye(),Ut()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const a=r&&r.schedule_info,o=a&&a.title?String(a.title):"",i=a&&Array.isArray(a.items)?a.items.filter(c=>c&&(c.name||c.time)):[];o&&i.length&&`${o}${i.map(c=>{const d=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${d}${d&&l?" — ":""}${l}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function fo(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(a=>a&&typeof a.url=="string"&&a.url.trim()).map(a=>({label:typeof a.label=="string"&&a.label.trim()?a.label.trim():"Открыть 3D-тур",url:a.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function mo(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ye(),Ut()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const a=n.working_hours.map(k=>`<li>${k}</li>`).join(""),o=r&&r.schedule_info,i=o&&o.title?String(o.title):"",s=o&&Array.isArray(o.items)?o.items.filter(k=>k&&(k.name||k.time)):[],c=i&&s.length?`<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${i}</h3>
                                <ul class="contacts-schedule-list">
                                    ${s.map(k=>{const A=k.name?`<strong>${k.name}</strong>`:"",_=k.time?String(k.time):"";return`<li class="contacts-schedule-item">${A}${A&&_?" — ":""}${_}</li>`}).join("")}
                                </ul>
                            </div>`:"",d="55.828678, 38.201837",[l,u]=d.split(",").map(k=>k.trim()),f=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${d}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${d}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${u},${l}`}],h=fo(n),p=`
                        <div class="action-menu" id="directionsMenu">
                            <p class="action-menu-title">Как добраться</p>
                            <p class="action-menu-text action-route">${n.directions}</p>
                            <div class="action-options">
                                ${f.map(k=>`<a href="${k.url}" target="_blank" rel="noopener" class="action-option">${k.label}</a>`).join("")}
                            </div>
                        </div>`,b=h?`
                        <div class="action-menu" id="tourMenu">
                            <p class="action-menu-title">${h.title}</p>
                            <p class="action-menu-text">${h.description}</p>
                            <div class="action-options">
                                ${h.links.map(k=>`<a href="${k.url}" target="_blank" rel="noopener" class="action-option">${k.label}</a>`).join("")}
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
                                ${h?`<button type="button" class="action-btn" id="tourToggle" aria-expanded="false" aria-controls="tourMenu">
                                    <span>3D-тур</span>
                                    <span class="action-btn-caret" aria-hidden="true"></span>
                                </button>`:""}
                            </div>
                            ${p}
                            ${b}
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
    `;const v="./assets/icons/contacts-icons.svg",$=document.getElementById("social-vk");$&&$.appendChild(Wt(v,"icon-vk","icon-social-small"));const E=t.querySelector(".contacts-actions"),S=Array.from(t.querySelectorAll(".action-btn")),L=(k=null)=>{S.forEach(A=>{if(A===k)return;const _=document.getElementById(A.getAttribute("aria-controls"));_&&_.classList.remove("open"),A.classList.remove("is-open"),A.setAttribute("aria-expanded","false")})};S.forEach(k=>{const A=document.getElementById(k.getAttribute("aria-controls"));A&&k.addEventListener("click",_=>{_.stopPropagation();const M=!A.classList.contains("open");L(k),A.classList.toggle("open",M),k.classList.toggle("is-open",M),k.setAttribute("aria-expanded",String(M))})}),E&&document.addEventListener("click",k=>{E.contains(k.target)||L()}),document.addEventListener("keydown",k=>{k.key==="Escape"&&L()})}function We(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(s=>`<li>${s}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const a=n.querySelector(".modal-close"),o=n.querySelector(".info-btn"),i=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};a.addEventListener("click",i),o.addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}function po(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function go(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return po(t)}async function kn(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const a=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([a]),!0}catch{}return go(r)}const Z={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},yo="Скопировано",At=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Gt}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Сохранить как фото" aria-label="Сохранить цитату как фото">
            ${Yt}
        </button>
    </div>`;async function vo(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=s=>{var c,d;(c=s.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>bo(s,n)),(d=s.querySelector(".quote-share-btn"))==null||d.addEventListener("click",()=>ko(s))},a=s=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${At}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},r(c))},o=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${At}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${Z.text}</blockquote>
                <cite class="quote-fallback-source">${Z.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:Z.text,link:Z.link,title:Z.source}},r(s))};let i=null;try{i=await rr()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?a(i):o()}function bo(e,t){const n=wo(e,t),r=`<blockquote>${Mt(n.text)}</blockquote><p><em>${Mt(n.source)}</em></p>`,a=`> ${n.text}

_${n.source}_`;kn(r,a).then(o=>{Q(o?yo:"Не удалось скопировать")})}function wo(e,t){if(t&&t.isFallback)return{text:Z.text,source:Z.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",a="";if(n){const o=Array.from(n.children).filter(i=>(i.innerText||"").trim());o.length>=2?(r=o[0].innerText.trim(),a=o.slice(1).map(i=>i.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!a){const o=t&&t.data&&t.data.title;a=o&&o.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:a}}function Mt(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function ko(e){const t=e.querySelector(".quote-share-btn");t&&(t.disabled=!0);try{const{blob:n,file:r}=await yn(e,{filename:"цитата-дня.png"}),a=await bn(r,n,{title:"Цитата дня",text:"Цитата дня",downloadName:"цитата-дня.png"});wn(a)}catch(n){console.error("[Quote] Не удалось сделать скриншот:",n),Q("Не удалось создать картинку")}finally{t&&(t.disabled=!1)}}function So(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function Sn(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:a="",showButton:o=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||So(t.html,null),c=o&&!!s;return e.innerHTML=`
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
    `,!0}function $n(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function En(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:a="",text:o="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,d=!!(a||o),l=d?`
            <div class="azbyka-text azbyka-fallback">
                ${a?`<h3 class="azbyka-fallback-title">${a}</h3>`:""}
                ${o?`<p class="azbyka-fallback-text">${o}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,u=["azbyka-widget",d?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${u}">
            <div class="azbyka-label">${n}</div>
            ${l}
            ${s?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${c}
                    </a>
                </div>`:""}
        </div>
    `}const Ne="Вопрос дня",Lt={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function $o(e){const t=document.getElementById(e);if(!t)return;$n(t,Ne);let n=null;try{n=await ar()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){En(t,{label:Ne,modifier:"azbyka-question",heading:Lt.heading,text:Lt.text});return}Sn(t,n,{label:Ne,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const _e="Термин дня",xt={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Eo(e){const t=document.getElementById(e);if(!t)return;$n(t,_e);let n=null;try{n=await or()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){En(t,{label:_e,modifier:"azbyka-term",heading:xt.heading,text:xt.text});return}Sn(t,n,{label:_e,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const To="https://azbyka.ru/days/widgets/presentations.json",Ze="Святые дня",Ao=12e3;async function Mo(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${Ze}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await Lo(Ao),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");xo(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),Co(t)}}}async function Lo(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),a=await fetch(`${To}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!a.ok)throw new Error(`HTTP ${a.status}`);return await a.json()}finally{clearTimeout(n)}}function xo(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],a=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${Ze}</div>
        <div class="azbyka-saints-body">
            ${a?`<div class="days-image">${a}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const i=o.closest("a");o.alt=i&&i.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function Co(e){e.innerHTML=`
        <div class="azbyka-label">${Ze}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function Io(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function Do(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function No(e){const i=[],s=e.length;let c=0,d=128,l=72,u=e.lastIndexOf("-");u<0&&(u=0);for(let f=0;f<u;f++){const h=e.charCodeAt(f);if(h>=128)throw new Error("bad punycode");i.push(h)}for(let f=u>0?u+1:0;f<s;){const h=c;let p=1;for(let v=36;;v+=36){if(f>=s)throw new Error("bad punycode");const $=Io(e.charCodeAt(f++));if($<0)throw new Error("bad punycode digit");c+=$*p;const E=v<=l?1:v>=l+26?26:v-l;if($<E)break;p*=36-E}const b=i.length+1;l=Do(c-h,b,h===0),d+=Math.floor(c/b),c%=b,i.splice(c,0,d),c++}return i.map(f=>String.fromCodePoint(f)).join("")}function _o(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return No(t.slice(4))}catch{return t}}).join(".")}function Ro(){try{const e=location.origin,t=location.hostname,n=_o(t),r=e.replace(`://${t}`,`://${n}`),a=`${location.pathname}#services`;return{href:`${e}${a}`,display:`${r}${a}`}}catch{return{href:"#services",display:"#services"}}}const qo=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Oo=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Bo(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function Ho(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Bo(r)}`}const Po="Скопировано";function we(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Fo(e,t){const{href:n,display:r}=Ro(),a=e.map(d=>{const l=we(d.time||"—:—"),u=we(d.name||"Богослужение");return`<li>${l} — ${u}</li>`}).join(""),o=e.map(d=>{const l=d.time||"—:—",u=d.name||"Богослужение";return`• ${l} — ${u}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${we(t)}</strong></p><ul>${a}</ul></blockquote><p>Открыть календарь: <a href="${n}">${we(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${r}`;return{html:s,plain:c}}let le=null;function Uo(e,t,n){le&&(clearTimeout(le),le=null);let r=null;if(t.forEach(d=>{const l=String(d.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const u=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||u>r)&&(r=u)}),r===null)return;const a=Math.floor(r/60),o=r%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,a,o,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const c=Math.min(s+1e3,1440*60*1e3);le=setTimeout(()=>{le=null,Tn(e)},c)}async function Tn(e){var c,d,l;const t=document.getElementById(e);if(!t)return;const n=await jt(1);if(!n.length){t.innerHTML="";return}const r=n[0],a=`${Oo[r.date.getDay()]}, ${r.day} ${qo[r.monthIndex]||""}`,o=Ho(r.date),i=n.map(u=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${u.time||"—:—"}</span>
            <span class="mob-svc-name">${u.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${Gt}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${Yt}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Kt}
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
    `;const s=t.querySelector(".mob-nearest");(c=s.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:u,plain:f}=Fo(n,a);kn(u,f).then(h=>{Q(h?Po:"Не удалось скопировать")})}),(d=s.querySelector(".mob-photo-btn"))==null||d.addEventListener("click",async u=>{const f=u.currentTarget;f.disabled=!0;try{const{blob:h,file:p}=await yn(s,{filename:"ближайшая-служба.png"}),b=await bn(p,h,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});wn(b)}catch(h){console.error("[Nearest] Не удалось сделать скриншот:",h),Q("Не удалось создать картинку")}finally{f.disabled=!1}}),(l=s.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async u=>{const f=u.currentTarget,h=r.date.getFullYear(),p=n.map((v,$)=>({year:h,monthIndex:v.monthIndex,day:v.day,time:v.time,name:v.name||"Богослужение",index:$}));if(!(!p.length||!await ze())){f.disabled=!0;try{const v=Be(p),$=`sluzhba-${h}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,E=Fe(v,$),S=await Ue(E,{title:"Богослужение",text:"Богослужение",downloadName:$});je(S,{calendar:!0})}catch(v){console.error("[Nearest] Не удалось собрать .ics:",v),Q("Не удалось сохранить файл")}finally{f.disabled=!1}}}),Uo(e,n,r)}const jo={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},zo="Все";async function Wo(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const r=(await Gn()||[]).filter(u=>u&&u.src&&!u.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const a=[],o={};r.forEach(u=>{const f=u.category;!f||a.includes(f)||(a.push(f),o[f]=u.categoryLabel||jo[f]||f.replace(/_/g," "))});let i="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${a.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${Ct("all",zo,r.length,!0)}
                    ${a.map(u=>Ct(u,o[u],r.filter(f=>f.category===u).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${r.map(Vo).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const s=t.querySelector(".gallery-grid"),c=t.querySelector(".gallery-filters"),d=t.querySelector("[data-gallery-empty]"),l=()=>i==="all"?r:r.filter(u=>u.category===i);Yo({filters:c,grid:s,empty:d,getVisiblePhotos:l,setActiveCategory:u=>{i=u}}),Go(t),Ko({grid:s,photos:r,getVisiblePhotos:l})}function Ct(e,t,n,r=!1){return`
        <button type="button" class="gallery-filter${r?" active":""}"
                data-category="${e}" aria-pressed="${r?"true":"false"}">
            ${t} <span class="gallery-filter-count">${n}</span>
        </button>`}function Vo(e,t){const n=e.alt||"";return`
        <button type="button" class="gallery-item" data-category="${e.category||""}" data-index="${t}"
                aria-label="${n||"Открыть фотографию"}">
            <img src="${e.src}" alt="${n}" loading="lazy">
        </button>`}function Yo({filters:e,grid:t,empty:n,getVisiblePhotos:r,setActiveCategory:a}){e&&e.addEventListener("click",o=>{const i=o.target.closest(".gallery-filter");if(!i)return;const s=i.dataset.category||"all";a(s),e.querySelectorAll(".gallery-filter").forEach(c=>{const d=c===i;c.classList.toggle("active",d),c.setAttribute("aria-pressed",d?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(c=>{const d=s==="all"||c.dataset.category===s;c.hidden=!d}),n&&(n.hidden=r().length>0)})}function Go(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),a=document.createElement("span");a.className="gallery-item-placeholder",a.textContent="✥",t.replaceWith(a),r&&(r.dataset.broken="1",r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function Ko({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const a=r.querySelector(".gallery-lightbox-stage"),o=r.querySelector(".gallery-lightbox-img"),i=r.querySelector(".gallery-lightbox-caption"),s=r.querySelector(".gallery-lightbox-thumbs"),c=r.querySelector(".gallery-lightbox-close"),d=r.querySelector('[data-dir="prev"]'),l=r.querySelector('[data-dir="next"]');let u=[],f=0,h=!1,p=null,b=0;const v=()=>{s.innerHTML=u.map((M,D)=>{const P=M.alt||""||`Фото ${D+1} из ${u.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${D}"
                        aria-label="${P}">
                    <img src="${M.src}" alt="" loading="lazy">
                </button>`}).join("")},$=(M="smooth")=>{const D=s.querySelectorAll(".gallery-lightbox-thumb");D.forEach((P,ge)=>{const ye=ge===f;P.classList.toggle("active",ye),ye?P.setAttribute("aria-current","true"):P.removeAttribute("aria-current")});const q=D[f];q&&typeof q.scrollIntoView=="function"&&q.scrollIntoView({behavior:M,inline:"center",block:"nearest"})},E=({scroll:M="smooth"}={})=>{const D=u[f];if(!D)return;o.src=D.src;const q=D.alt||"";o.alt=q,i.textContent=q,i.hidden=!q;const P=u.length>1;d.hidden=!P,l.hidden=!P,s.hidden=!P,$(M)},S=M=>{u.length<=1||(f=(f+M+u.length)%u.length,E({scroll:"smooth"}))},L=(M,D)=>{u=n(),u.length&&(f=u.indexOf(t[M]),f<0&&(f=0),p=D||null,r.hidden=!1,h=!0,document.body.classList.add("gallery-lightbox-open"),v(),E({scroll:"auto"}),c.focus({preventScroll:!0}))},k=()=>{h&&(r.hidden=!0,h=!1,o.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"),p&&document.contains(p)&&p.focus({preventScroll:!0}),p=null)};e.addEventListener("click",M=>{const D=M.target.closest(".gallery-item");if(!D||D.dataset.broken==="1")return;const q=Number(D.dataset.index);Number.isInteger(q)&&L(q,D)}),s.addEventListener("click",M=>{const D=M.target.closest(".gallery-lightbox-thumb");if(!D)return;const q=Number(D.dataset.thumbIndex);!Number.isInteger(q)||q===f||(f=q,E({scroll:"smooth"}))}),c.addEventListener("click",k),d.addEventListener("click",()=>S(-1)),l.addEventListener("click",()=>S(1)),r.addEventListener("click",M=>{Date.now()-b<350||(M.target===r||M.target===a)&&k()});let A=null,_=null;a.addEventListener("touchstart",M=>{M.touches.length===1&&(A=M.touches[0].clientX,_=M.touches[0].clientY)},{passive:!0}),a.addEventListener("touchend",M=>{if(A===null)return;const D=M.changedTouches[0],q=D.clientX-A,P=D.clientY-_;A=null,_=null,!(Math.abs(q)<40||Math.abs(q)<=Math.abs(P))&&(b=Date.now(),S(q<0?1:-1))},{passive:!0}),document.addEventListener("keydown",M=>{h&&(M.key==="Escape"?k():M.key==="ArrowLeft"?S(-1):M.key==="ArrowRight"&&S(1))})}const It="install_prompt_shown";function Xo(e){try{return localStorage.getItem(e)}catch{return null}}function Qo(e,t){try{localStorage.setItem(e,t)}catch{}}function Jo(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Xo(It))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let a=null,o=null,i=!1;const s=document.createElement("div");s.className="install-prompt",document.body.appendChild(s);const c=()=>{i=!0,s.classList.remove("visible"),Qo(It,"true"),setTimeout(()=>s.remove(),300)},d=l=>{if(i||o===l)return;o=l;let u="",f="";n?(u='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',f='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(u="Нажмите кнопку ниже, чтобы установить приложение.",f=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(u="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",f='<button type="button" class="install-prompt-close">Понятно</button>')),s.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${u}</p>
                </div>
                <div class="install-prompt-actions">
                    ${f}
                </div>
            </div>
        `;const h=s.querySelector(".install-prompt-close");h&&h.addEventListener("click",c);const p=s.querySelector("#nativeInstallBtn");p&&p.addEventListener("click",async()=>{a&&(a.prompt(),await a.userChoice,a=null,c())}),setTimeout(()=>s.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),a=l,d("native")}),window.addEventListener("appinstalled",()=>{a=null,c()}),setTimeout(()=>{o||d("fallback")},2e3)}const An="weather_snow_cache",Zo=1800*1e3,es=5e3,ts=55.835,ns=38.185,rs=new Set([71,73,75,77,85,86]),as=`https://api.open-meteo.com/v1/forecast?latitude=${ts}&longitude=${ns}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let ke=null;function os(){try{const e=localStorage.getItem(An);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function ss(e){try{localStorage.setItem(An,JSON.stringify(e))}catch{}}async function is(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},es);try{const n=await fetch(as,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),a=r&&r.current;if(!a)throw new Error("в ответе нет блока current");const o=Number(a.weather_code),i=Number(a.snowfall||0);return rs.has(o)||i>0}finally{clearTimeout(t)}}async function cs(){const e=os();return e&&Date.now()-e.ts<Zo?e.snowing:(ke||(ke=is().then(t=>(ss({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{ke=null})),ke)}const Dt="snow-layer",ls="snowflake",ds=26,us=14,Mn="(max-width: 767px)",Ve="snow_override";let G=null,Nt=!1,_t=0,Re=null;function hs(e){try{return localStorage.getItem(e)}catch{return null}}function Rt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function fs(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function et(){return!!(window.matchMedia&&window.matchMedia(Mn).matches)}function Ln(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function ms(){return et()?us:ds}function xn(){const e=hs(Ve);return e==="on"||e==="off"?e:null}function ae(e){e==="on"||e==="off"?Rt(Ve,e):Rt(Ve,null)}function ps(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?ae("on"):["0","false","off","no"].includes(t)?ae("off"):ae(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function gs(){return Re||(Re=cs()),Re}function ys(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function vs(e){const t=document.createElement("span");t.className=ls;const n=(e+1)*7919,r=u=>ys(n+u),a=3+Math.round(r(1)*4),o=r(2)*100,i=9+r(3)*10,s=-(r(4)*19),c=Math.round(r(5)*60-30),d=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${a}px`,t.style.height=`${a}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",d.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function bs(){if(G||document.querySelector(`.${Dt}`))return;G=document.createElement("div"),G.className=Dt,G.setAttribute("aria-hidden","true");const e=ms();for(let t=0;t<e;t+=1)G.appendChild(vs(t));document.body.appendChild(G)}function ws(){G&&(G.remove(),G=null)}async function ks(){if(fs())return!1;const e=xn();if(e==="on")return!0;if(e==="off"||!me()||!et()||!Ln())return!1;const t=await gs();return t===null?!0:t}async function qt(){const e=_t+=1,t=await ks();e===_t&&(t?bs():ws())}function Se(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>qt()):setTimeout(()=>qt(),0)}function Ss(){if(!Nt){if(Nt=!0,ps(),window.addEventListener("hashchange",Se),window.matchMedia){const e=window.matchMedia(Mn);e.addEventListener?e.addEventListener("change",Se):e.addListener&&e.addListener(Se)}Se()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{ae("on"),window.location.reload()},off:()=>{ae("off"),window.location.reload()},auto:()=>{ae(null),window.location.reload()},state:()=>({override:xn(),winter:me(),mobile:et(),home:Ln(),layer:!!G})});const $s=["home","services","calendar","church","gallery","contacts"];function Es(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":$s.includes(t)?t:"home"}let Ot=!1;function Bt(){const e=Es();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!Ot&&(Ot=!0,Wo("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;Yn(),Ss(),jn("header-root"),hr("hero-root"),kr("mobile-nav-root"),vo("azbyka-quote-root"),Tn("home-nearest-root"),$o("azbyka-question-root"),Eo("azbyka-term-root"),Mo("azbyka-saints-root"),ho("church-intro"),uo("church-root"),mo("contacts-root"),Sr("services-welcome-root",!0),Ga("calendar-root",e.getFullYear(),e.getMonth()),Ka("footer-root"),window.addEventListener("hashchange",Bt),Bt(),Jo(),await Ts()});async function Ts(){if(!localStorage.getItem("welcome_shown")){We({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await ut();r&&localStorage.setItem("app_version",r.version);return}const t=await ut();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(We({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await As()}async function As(){const e=await Zn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),a=t.find(o=>{if(!o||o.enabled===!1||o.id&&n.includes(o.id))return!1;if(o.until){const i=Date.parse(o.until);if(!Number.isNaN(i)&&r>i)return!1}return!0});a&&(We({type:a.type||"announcement",title:a.title,message:a.message,items:a.items,buttonText:a.buttonText,thanksText:a.thanksText}),a.id&&(n.push(a.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
