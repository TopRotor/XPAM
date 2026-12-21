(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();function On(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Bn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function dt(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const Hn=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,Pn=`<img class="brand-symbol" src="${Hn}" alt="" aria-hidden="true">`,Fn=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Un=Fn.filter(e=>e.page!=="calendar");function jn(e){const t=document.getElementById(e);if(!t)return;On(),t.innerHTML=`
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
    `;const n=document.getElementById("themeToggle"),r=a=>{const o=a==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};r(dt()),n.addEventListener("click",()=>{r(Bn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(dt())})}const Be="season_override",zn=[11,0,1];function Wn(e){try{return localStorage.getItem(e)}catch{return null}}function ut(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Ut(e=new Date){return zn.includes(e.getMonth())?"winter":"summer"}function jt(){const e=Wn(Be);return e==="winter"||e==="summer"?e:null}function oe(e){e==="winter"||e==="summer"?ut(Be,e):ut(Be,null)}function Vn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?oe("winter"):["0","false","off","no"].includes(t)?oe("summer"):oe(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function ve(){return(jt()||Ut())==="winter"}function Yn(){Vn();const e=ve();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{oe("winter"),window.location.reload()},off:()=>{oe("summer"),window.location.reload()},auto:()=>{oe(null),window.location.reload()},state:()=>({winter:ve(),dateSeason:Ut(),override:jt()})});const De=new Map;async function J(e){if(De.has(e))return De.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const n=await t.json();return De.set(e,n),n}async function Gn(){try{const e=await J("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Kn(){try{const e=await J("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Xn(){try{const e=await J("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function Qn(){try{return await J("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function Jn(e){return String(e).padStart(2,"0")}const ht=new Set;async function He(e,t){const n=new Date,r=Number.isInteger(e)?e:n.getFullYear(),a=Number.isInteger(t)?t:n.getMonth(),o=[`./data/schedule/${r}/${Jn(a+1)}.json`,`./data/schedule/${r}/${a+1}.json`];for(const i of o)if(!ht.has(i))try{const s=await J(i);return s&&s.year===void 0&&(s.year=r),s&&s.monthIndex===void 0&&(s.monthIndex=a),s}catch{ht.add(i)}return null}async function zt(){try{return await J("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function Ke(){try{return await J("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function ft(){try{return await J("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function Zn(){try{const e=await J("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function er(){try{const e=await J("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Wt(e=3,t=new Date){const n=h=>{const f=String(h==null?"":h).match(/(\d{1,2}):(\d{2})/);return f?parseInt(f[1],10)*60+parseInt(f[2],10):null},r=(h,f,p)=>{const{year:b,monthIndex:v}=h,S=new Date(b,v,f);return(p.services||[]).map($=>{const k=$.match(/(\d{1,2}:\d{2})/);return{date:S,day:f,monthIndex:v,time:k?k[1]:"",name:(k?$.replace(k[0],""):$).trim(),saint:p.saint||""}})},a=(h,f,p)=>{const{year:b,monthIndex:v}=h;let S=null;if((p.services||[]).forEach(C=>{const A=n(C);A!=null&&(S===null||A>S)&&(S=A)}),S===null)return new Date(b,v,f+1,0,0,0,0).getTime();const $=Math.floor(S/60),k=S%60;return new Date(b,v,f,$,k,0,0).getTime()+36e5},o=h=>Object.keys(h.days).map(Number).sort((f,p)=>f-p).filter(f=>{const p=h.days[f];return!p||!Array.isArray(p.services)||!p.services.length?!1:t.getTime()<a(h,f,p)}),i=(h,f,p)=>{const b=[];let v=0;for(const S of f){const $=h.days[S];if(!(!$||!Array.isArray($.services)||!$.services.length)&&(b.push(...r(h,S,$)),v+=1,v>=p))break}return b},s=await He();if(s&&s.days){const h=o(s);if(h.length){const f=i(s,h,e);if(f.length)return f}}const c=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let d=c.year,l=c.monthIndex+1;l>11&&(l=0,d+=1);const u=await He(d,l);if(u&&u.days){const h=o(u);if(h.length){const f=i(u,h,e);if(f.length)return f}}if(s&&s.days){const h=Object.keys(s.days).map(Number).sort((f,p)=>f-p);return i(s,h,e)}return[]}const tr="https://azbyka.ru/wp-json/az/v1",nr=12e3;async function Xe(e){const t=new AbortController,n=setTimeout(()=>t.abort(),nr);try{const r=await fetch(`${tr}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const a=await r.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function rr(){return Xe("bquote-of-day")}function ar(){return Xe("question-of-day")}function or(){return Xe("term-of-day")}const sr="./images/common/hero.jpg",ir="./images/common/hero_winter.jpg";function Vt(e=ve()){return e?ir:sr}function Yt(e,t,n=""){const r="http://www.w3.org/2000/svg",a=document.createElementNS(r,"svg");n&&a.setAttribute("class",n),a.setAttribute("aria-hidden","true"),a.setAttribute("focusable","false");const o=document.createElementNS(r,"use");return o.setAttribute("href",`${e}#${t}`),a.appendChild(o),a}const Gt=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Kt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,Xt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Qt=`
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
    </svg>`,lr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Gt}</svg>`,dr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],ur=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function hr(e){const t=document.getElementById(e);if(!t)return;const n=Vt();let r=[];try{r=await Wt(1)}catch{r=[]}const a=r.length?r[0]:null,o=a?`${dr[a.date.getDay()]}, ${a.day} ${ur[a.monthIndex]}`:"",i=r.length===1?`<div class="note-time">${a.time||"—:—"}</div>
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
    `;const s=t.querySelector(".hero");s&&fr(s,n);const c=t.querySelector(".hero h1");c&&mr(c)}function fr(e,t){const n=o=>{const i=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},r=Vt(!1);if(n(t),t===r)return;const a=new Image;a.onerror=()=>n(r),a.src=new URL(t,document.baseURI).href}function mr(e){function t(){e.style.fontSize="";const a=e.parentElement,o=a?a.clientWidth:e.clientWidth;if(!o)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>o+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const pr=new URL("./assets/icons/chram.png",document.baseURI).href,me={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${Gt}</svg>`,services:`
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
        </svg>`},gr=[{href:"#home",page:"home",label:"Главная",icon:me.home},{href:"#services",page:"services",label:"Службы",icon:me.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:me.calendar},{href:"#church",page:"church",label:"О храме",icon:me.about}],yr=gr.filter(e=>e.page!=="calendar"),vr=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],br=["gallery","contacts"];function wr(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function kr(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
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
                <span class="mobile-nav-icon mobile-more-icon">${me.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),a=document.getElementById("mobileMoreBackdrop"),o=()=>{const s=n.classList.contains("open"),c=br.includes(wr());r.classList.toggle("active",s||c),r.setAttribute("aria-expanded",String(s)),a&&a.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),o()};r.addEventListener("click",()=>{n.classList.toggle("open"),o()}),a&&a.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),Ke().then(s=>{const c=s&&s.social&&s.social.vk;if(!c)return;const d=document.createElement("a");d.href=c,d.textContent="Группа ВКонтакте",d.target="_blank",d.rel="noopener noreferrer",d.addEventListener("click",i),n.appendChild(d)}).catch(()=>{}),window.addEventListener("hashchange",i),o()}function Sr(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,a=new Date().getHours();let o="Добро пожаловать";a>=5&&a<12?o="Доброе утро":a>=12&&a<18?o="Добрый день":o="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],d=`${i.getDate()} ${c[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${d}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const $r=180,Er=60,Tr="Храм Георгия Победоносца, Монино",Lr="-//Храм Георгия Победоносца в Монино//Расписание//RU";function ue(e){return String(e).padStart(2,"0")}function he(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function mt(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function Ar(e){if(mt(e)<=75)return e;const t=[];let n="",r=0;for(const a of e){const o=mt(a);r+o>75&&n?(t.push(n),n=" "+a,r=1+o):(n+=a,r+=o)}return n&&t.push(n),t.join(`\r
`)}function Te(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+ue(t.getUTCMonth()+1)+ue(t.getUTCDate())+"T"+ue(t.getUTCHours())+ue(t.getUTCMinutes())+ue(t.getUTCSeconds())+"Z"}function Ae(e,t,n,r){const a=String(r||"").match(/(\d{1,2}):(\d{2})/),o=a?parseInt(a[1],10):0,i=a?parseInt(a[2],10):0,s=Date.UTC(e,t,n,o,i,0,0)-$r*60*1e3;return new Date(s)}function Jt(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",a=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:a}}function pt(e,t,n,r,a={}){const o=Date.now(),i=a.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((s,c)=>{const{time:d,name:l}=Jt(s),u=Ae(e,t,n,d);return{year:e,monthIndex:t,day:n,time:d,name:l,index:c,location:a.location,description:a.description,_startMs:u.getTime()}}).filter(s=>!i||s._startMs>o).map(({_startMs:s,...c})=>c)}function Mr(e,t,n){const r=e.time||"",a=e.name||"Богослужение",o=e.location||Tr,i=Ae(e.year,e.monthIndex,e.day,r),s=new Date(i.getTime()+Er*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${Te(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${Te(i)}`,`DTEND:${Te(s)}`,`SUMMARY:${he(a)}`,`DESCRIPTION:${he(e.description||a)}`,`LOCATION:${he(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${he(a)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${he(a)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Pe(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=Te(n),a=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${Lr}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{Ae(i.year,i.monthIndex,i.day,i.time||"").getTime()<=a||o.push(...Mr(i,r,s))}),o.push("END:VCALENDAR"),o.map(Ar).join(`\r
`)+`\r
`}function xr(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const Zt=112,en=72,tn=89,nn=115;let Ne;function Cr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Ir(e){let t=-1;Ne||(Ne=Cr());for(let n=0;n<e.length;n++)t=Ne[(t^e[n])&255]^t>>>8;return t^-1}function Dr(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===Zt&&e[n-2]===en&&e[n-1]===tn&&e[n]===nn)return n-3;return 0}function Nr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=Zt,r[1]=en,r[2]=tn,r[3]=nn,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const a=Ir(r),o=new Uint8Array(4);if(o[0]=a>>>24,o[1]=a>>>16,o[2]=a>>>8,o[3]=a&255,n){const i=Dr(e);return e.set(r,i),e.set(o,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(r,37),s.set(o,50),s}}const rn="[modern-screenshot]",re=typeof window!="undefined",_r=re&&"Worker"in window,Rr=re&&"atob"in window;var Ft;const Qe=re?(Ft=window.navigator)==null?void 0:Ft.userAgent:"",an=Qe.includes("Chrome"),Le=Qe.includes("AppleWebKit")&&!an,Je=Qe.includes("Firefox"),qr=e=>e&&"__CONTEXT__"in e,Or=e=>e.constructor.name==="CSSFontFaceRule",Br=e=>e.constructor.name==="CSSImportRule",Hr=e=>e.constructor.name==="CSSLayerBlockRule",Q=e=>e.nodeType===1,be=e=>typeof e.className=="object",on=e=>e.tagName==="image",Pr=e=>e.tagName==="use",pe=e=>Q(e)&&typeof e.style!="undefined"&&!be(e),Fr=e=>e.nodeType===8,Ur=e=>e.nodeType===3,ce=e=>e.tagName==="IMG",Me=e=>e.tagName==="VIDEO",jr=e=>e.tagName==="CANVAS",zr=e=>e.tagName==="TEXTAREA",Wr=e=>e.tagName==="INPUT",Vr=e=>e.tagName==="STYLE",Yr=e=>e.tagName==="SCRIPT",Gr=e=>e.tagName==="SELECT",Kr=e=>e.tagName==="SLOT",Xr=e=>e.tagName==="IFRAME",Qr=(...e)=>console.warn(rn,...e);function Jr(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const Fe=e=>e.startsWith("data:");function sn(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(re&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!re)return e;const n=xe().implementation.createHTMLDocument(),r=n.createElement("base"),a=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(a),t&&(r.href=t),a.href=e,a.href}function xe(e){var t;return(t=e&&Q(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Ce="http://www.w3.org/2000/svg";function Zr(e,t,n){const r=xe(n).createElementNS(Ce,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function ea(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function ta(e,t="image/png",n=1){try{return await new Promise((r,a)=>{e.toBlob(o=>{o?r(o):a(new Error("Blob is null"))},t,n)})}catch(r){if(Rr)return na(e.toDataURL(t,n));throw r}}function na(e){var s,c;const[t,n]=e.split(","),r=(c=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?c:void 0,a=window.atob(n),o=a.length,i=new Uint8Array(o);for(let d=0;d<o;d+=1)i[d]=a.charCodeAt(d);return new Blob([i],{type:r})}function cn(e,t){return new Promise((n,r)=>{const a=new FileReader;a.onload=()=>n(a.result),a.onerror=()=>r(a.error),a.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?a.readAsDataURL(e):t==="arrayBuffer"&&a.readAsArrayBuffer(e)})}const ra=e=>cn(e,"dataUrl"),aa=e=>cn(e,"arrayBuffer");function se(e,t){const n=xe(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function ge(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:a,onError:o,onWarn:i}=t!=null?t:{},s=typeof e=="string"?se(e,xe(a)):e;let c=null,d=null;function l(){n(s),c&&clearTimeout(c),d==null||d()}if(r&&(c=setTimeout(l,r)),Me(s)){const u=s.currentSrc||s.src;if(!u)return s.poster?ge(s.poster,t).then(n):l();if(s.readyState>=2)return l();const h=l,f=p=>{i==null||i("Failed video load",u,p),o==null||o(p),l()};d=()=>{s.removeEventListener("loadeddata",h),s.removeEventListener("error",f)},s.addEventListener("loadeddata",h,{once:!0}),s.addEventListener("error",f,{once:!0})}else{const u=on(s)?s.href.baseVal:s.currentSrc||s.src;if(!u)return l();const h=async()=>{if(ce(s)&&"decode"in s)try{await s.decode()}catch(p){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||u,p)}l()},f=p=>{i==null||i("Failed image load",s.dataset.originalSrc||u,p),l()};if(ce(s)&&s.complete)return h();d=()=>{s.removeEventListener("load",h),s.removeEventListener("error",f)},s.addEventListener("load",h,{once:!0}),s.addEventListener("error",f,{once:!0})}})}async function oa(e,t){pe(e)&&(ce(e)||Me(e)?await ge(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>ge(r,t)))))}const ln=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function dn(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let gt=0;function sa(e){const t=`${rn}[#${gt}]`;return gt++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&Qr(...n)}}function ia(e){return{cache:e?"no-cache":"force-cache"}}async function Ze(e,t){return qr(e)?e:ca(e,{...t,autoDestruct:!0})}async function ca(e,t){var f,p,b,v,S;const{scale:n=1,workerUrl:r,workerNumber:a=1}=t||{},o=!!(t!=null&&t.debug),i=(f=t==null?void 0:t.features)!=null?f:!0,s=(p=e.ownerDocument)!=null?p:re?window.document:void 0,c=(v=(b=e.ownerDocument)==null?void 0:b.defaultView)!=null?v:re?window:void 0,d=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:ia((S=t==null?void 0:t.fetch)==null?void 0:S.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:a,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:sa(o),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:un(s),svgDefsElement:s==null?void 0:s.createElementNS(Ce,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:_r&&r&&a?a:0})].map(()=>{try{const $=new Worker(r);return $.onmessage=async k=>{var A,q,T,D;const{url:x,result:C}=k.data;C?(q=(A=d.get(x))==null?void 0:A.resolve)==null||q.call(A,C):(D=(T=d.get(x))==null?void 0:T.reject)==null||D.call(T,new Error(`Error receiving message from worker: ${x}`))},$.onmessageerror=k=>{var C,A;const{url:x}=k.data;(A=(C=d.get(x))==null?void 0:C.reject)==null||A.call(C,new Error(`Error receiving message from worker: ${x}`))},$}catch($){return l.log.warn("Failed to new Worker",$),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[Jr(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:d,drawImageCount:0,tasks:[],features:i,isEnable:$=>{var k,x;return $==="restoreScrollPosition"?typeof i=="boolean"?!1:(k=i[$])!=null?k:!1:typeof i=="boolean"?i:(x=i[$])!=null?x:!0},shadowRoots:[]};l.log.time("wait until load"),await oa(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:u,height:h}=la(e,l);return l.width=u,l.height=h,l}function un(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function la(e,t){let{width:n,height:r}=t;if(Q(e)&&(!n||!r)){const a=e.getBoundingClientRect();n=n||a.width||Number(e.getAttribute("width"))||0,r=r||a.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function da(e,t){const{log:n,timeout:r,drawImageCount:a,drawImageInterval:o}=t;n.time("image to canvas");const i=await ge(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=ua(e.ownerDocument,t),d=()=>{try{c==null||c.drawImage(i,0,0,s.width,s.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(d(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<a;l++)await new Promise(u=>{setTimeout(()=>{c==null||c.clearRect(0,0,s.width,s.height),d(),u()},l+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function ua(e,t){const{width:n,height:r,scale:a,backgroundColor:o,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*a),s.height=Math.floor(r*a),s.style.width=`${n}px`,s.style.height=`${r}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const c=s.getContext("2d");return c&&o&&(c.fillStyle=o,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function hn(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return se(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),r=e.getContext("2d"),a=n.getContext("2d");try{return r&&a&&a.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function ha(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return et(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function fa(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function ma(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return se(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let a=!0;if(await ge(n,{onError:()=>a=!1,onWarn:t.log.warn}),!a)return e.poster?se(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const o=r.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const i=o.getContext("2d");i&&i.drawImage(n,0,0,o.width,o.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?se(e.poster,e.ownerDocument):n}return hn(o,t)}return n}function pa(e,t){return jr(e)?hn(e,t):Xr(e)?ha(e,t):ce(e)?fa(e):Me(e)?ma(e,t):e.cloneNode(!1)}function ga(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${ln()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const ya=["width","height","-webkit-text-fill-color"],va=["stroke","fill"];function fn(e,t,n){const{defaultComputedStyles:r}=n,a=e.nodeName.toLowerCase(),o=be(e)&&a!=="svg",i=o?va.map(b=>[b,e.getAttribute(b)]).filter(([,b])=>b!==null):[],s=[o&&"svg",a,i.map((b,v)=>`${b}=${v}`).join(","),t].filter(Boolean).join(":");if(r.has(s))return r.get(s);const c=ga(n),d=c==null?void 0:c.contentWindow;if(!d)return new Map;const l=d==null?void 0:d.document;let u,h;o?(u=l.createElementNS(Ce,"svg"),h=u.ownerDocument.createElementNS(u.namespaceURI,a),i.forEach(([b,v])=>{h.setAttributeNS(null,b,v)}),u.appendChild(h)):u=h=l.createElement(a),h.textContent=" ",l.body.appendChild(u);const f=d.getComputedStyle(h,t),p=new Map;for(let b=f.length,v=0;v<b;v++){const S=f.item(v);ya.includes(S)||p.set(S,f.getPropertyValue(S))}return l.body.removeChild(u),r.set(s,p),p}function mn(e,t,n){var s;const r=new Map,a=[],o=new Map;if(n)for(const c of n)i(c);else for(let c=e.length,d=0;d<c;d++){const l=e.item(d);i(l)}for(let c=a.length,d=0;d<c;d++)(s=o.get(a[d]))==null||s.forEach((l,u)=>r.set(u,l));function i(c){const d=e.getPropertyValue(c),l=e.getPropertyPriority(c),u=c.lastIndexOf("-"),h=u>-1?c.substring(0,u):void 0;if(h){let f=o.get(h);f||(f=new Map,o.set(h,f)),f.set(c,[d,l])}t.get(c)===d&&!l||(h?a.push(h):r.set(c,[d,l]))}return r}function ba(e,t,n,r){var u,h,f,p;const{ownerWindow:a,includeStyleProperties:o,currentParentNodeStyle:i}=r,s=t.style,c=a.getComputedStyle(e),d=fn(e,null,r);i==null||i.forEach((b,v)=>{d.delete(v)});const l=mn(c,d,o);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((u=l.get("background-clip"))==null?void 0:u[0])==="text"&&t.classList.add("______background-clip--text"),an&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((h=l.get("overflow-x"))==null?void 0:h[0])==="hidden"||((f=l.get("overflow-y"))==null?void 0:f[0])==="hidden")&&((p=l.get("text-overflow"))==null?void 0:p[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let b=s.length,v=0;v<b;v++)s.removeProperty(s.item(v));return l.forEach(([b,v],S)=>{s.setProperty(S,b,v)}),l}function wa(e,t){(zr(e)||Wr(e)||Gr(e))&&t.setAttribute("value",e.value)}const ka=["::before","::after"],Sa=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function $a(e,t,n,r,a){const{ownerWindow:o,svgStyleElement:i,svgStyles:s,currentNodeStyle:c}=r;if(!i||!o)return;function d(l){var k;const u=o.getComputedStyle(e,l);let h=u.getPropertyValue("content");if(!h||h==="none")return;a==null||a(h),h=h.replace(/(')|(")|(counter\(.+\))/g,"");const f=[ln()],p=fn(e,l,r);c==null||c.forEach((x,C)=>{p.delete(C)});const b=mn(u,p,r.includeStyleProperties);b.delete("content"),b.delete("-webkit-locale"),((k=b.get("background-clip"))==null?void 0:k[0])==="text"&&t.classList.add("______background-clip--text");const v=[`content: '${h}';`];if(b.forEach(([x,C],A)=>{v.push(`${A}: ${x}${C?" !important":""};`)}),v.length===1)return;try{t.className=[t.className,...f].join(" ")}catch(x){r.log.warn("Failed to copyPseudoClass",x);return}const S=v.join(`
  `);let $=s.get(S);$||($=[],s.set(S,$)),$.push(`.${f[0]}${l}`)}ka.forEach(d),n&&Sa.forEach(d)}const yt=new Set(["symbol"]);async function vt(e,t,n,r,a){if(Q(n)&&(Vr(n)||Yr(n))||r.filter&&!r.filter(n))return;yt.has(t.nodeName)||yt.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const o=await et(n,r,!1,a);r.isEnable("restoreScrollPosition")&&Ea(e,o),t.appendChild(o)}async function bt(e,t,n,r){var o;let a=e.firstChild;Q(e)&&e.shadowRoot&&(a=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=a;i;i=i.nextSibling)if(!Fr(i))if(Q(i)&&Kr(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let c=0;c<s.length;c++)await vt(e,t,s[c],n,r)}else await vt(e,t,i,n,r)}function Ea(e,t){if(!pe(e)||!pe(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:a}=t.style,o=new DOMMatrix(a),{a:i,b:s,c,d}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-r,-n),o.a=i,o.b=s,o.c=c,o.d=d,t.style.transform=o.toString()}function Ta(e,t){const{backgroundColor:n,width:r,height:a,style:o}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),r&&i.setProperty("width",`${r}px`,"important"),a&&i.setProperty("height",`${a}px`,"important"),o)for(const s in o)i[s]=o[s]}const La=/^[\w-:]+$/;async function et(e,t,n=!1,r){var d,l,u,h;const{ownerDocument:a,ownerWindow:o,fontFamilies:i,onCloneEachNode:s}=t;if(a&&Ur(e))return r&&/\S/.test(e.data)&&r(e.data),a.createTextNode(e.data);if(a&&o&&Q(e)&&(pe(e)||be(e))){const f=await pa(e,t);if(t.isEnable("removeAbnormalAttributes")){const k=f.getAttributeNames();for(let x=k.length,C=0;C<x;C++){const A=k[C];La.test(A)||f.removeAttribute(A)}}const p=t.currentNodeStyle=ba(e,f,n,t);n&&Ta(f,t);let b=!1;if(t.isEnable("copyScrollbar")){const k=[(d=p.get("overflow-x"))==null?void 0:d[0],(l=p.get("overflow-y"))==null?void 0:l[0]];b=k.includes("scroll")||(k.includes("auto")||k.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const v=(u=p.get("text-transform"))==null?void 0:u[0],S=dn((h=p.get("font-family"))==null?void 0:h[0]),$=S?k=>{v==="uppercase"?k=k.toUpperCase():v==="lowercase"?k=k.toLowerCase():v==="capitalize"&&(k=k[0].toUpperCase()+k.substring(1)),S.forEach(x=>{let C=i.get(x);C||i.set(x,C=new Set),k.split("").forEach(A=>C.add(A))})}:void 0;return $a(e,f,b,t,$),wa(e,f),Me(e)||await bt(e,f,t,$),await(s==null?void 0:s(f)),f}const c=e.cloneNode(!1);return await bt(e,c,t),await(s==null?void 0:s(c)),c}function Aa(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Ma(e){const{url:t,timeout:n,responseType:r,...a}=e,o=new AbortController,i=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...a}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(r){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(ra);default:return s.text()}}).finally(()=>clearTimeout(i))}function ye(e,t){const{url:n,requestType:r="text",responseType:a="text",imageDom:o}=t;let i=n;const{timeout:s,acceptOfImage:c,requests:d,fetchFn:l,fetch:{requestInit:u,bypassingCache:h,placeholderImage:f},font:p,workers:b,fontFamilies:v}=e;r==="image"&&(Le||Je)&&e.drawImageCount++;let S=d.get(n);if(!S){h&&h instanceof RegExp&&h.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const $=r.startsWith("font")&&p&&p.minify,k=new Set;$&&r.split(";")[1].split(",").forEach(q=>{v.has(q)&&v.get(q).forEach(T=>k.add(T))});const x=$&&k.size,C={url:i,timeout:s,responseType:x?"arrayBuffer":a,headers:r==="image"?{accept:c}:void 0,...u};S={type:r,resolve:void 0,reject:void 0,response:null},S.response=(async()=>{if(l&&r==="image"){const A=await l(n);if(A)return A}return!Le&&n.startsWith("http")&&b.length?new Promise((A,q)=>{b[d.size&b.length-1].postMessage({rawUrl:n,...C}),S.resolve=A,S.reject=q}):Ma(C)})().catch(A=>{if(d.delete(n),r==="image"&&f)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof f=="string"?f:f(o);throw A}),d.set(n,S)}return S.response}async function pn(e,t,n,r){if(!gn(e))return e;for(const[a,o]of xa(e,t))try{const i=await ye(n,{url:o,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(Ca(a),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",a,i)}return e}function gn(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const yn=/url\((['"]?)([^'"]+?)\1\)/g;function xa(e,t){const n=[];return e.replace(yn,(r,a,o)=>(n.push([o,sn(o,t)]),r)),n.filter(([r])=>!Fe(r))}function Ca(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Ia=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Da(e,t){return Ia.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((Le||Je)&&t.drawImageCount++,pn(r,null,t,!0).then(a=>{!a||r===a||e.setProperty(n,a,e.getPropertyPriority(n))}))}).filter(Boolean)}function Na(e,t){if(ce(e)){const n=e.currentSrc||e.src;if(!Fe(n))return[ye(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(Le||Je)&&t.drawImageCount++}else if(be(e)&&!Fe(e.href.baseVal)){const n=e.href.baseVal;return[ye(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function _a(e,t){var s;const{ownerDocument:n,svgDefsElement:r}=t,a=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!a)return[];const[o,i]=a.split("#");if(i){const c=`#${i}`,d=t.shadowRoots.reduce((l,u)=>l!=null?l:u.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(o&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(d)return r==null||r.appendChild(d.cloneNode(!0)),[];if(o)return[ye(t,{url:o,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function vn(e,t){const{tasks:n}=t;Q(e)&&((ce(e)||on(e))&&n.push(...Na(e,t)),Pr(e)&&n.push(..._a(e,t))),pe(e)&&n.push(...Da(e.style,t)),e.childNodes.forEach(r=>{vn(r,t)})}async function Ra(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:a,fontCssTexts:o,tasks:i,font:s}=t;if(!(!n||!r||!a.size))if(s&&s.cssText){const c=kt(s.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(f=>{try{return"cssRules"in f&&!!f.cssRules.length}catch(p){return t.log.warn(`Error while reading CSS rules from ${f.href}`,p),!1}}),d=n.implementation.createHTMLDocument(""),l=d.createElement("style");d.head.appendChild(l);const u=l.sheet;await Promise.all(c.flatMap(f=>Array.from(f.cssRules).map(async p=>{if(Br(p)){const b=p.href;let v="";try{v=await ye(t,{url:b,requestType:"text",responseType:"text"})}catch($){t.log.warn(`Error fetch remote css import from ${b}`,$)}const S=v.replace(yn,($,k,x)=>$.replace(x,sn(x,b)));for(const $ of Oa(S))try{u.insertRule($,u.cssRules.length)}catch(k){t.log.warn("Error inserting rule from remote css import",{rule:$,error:k})}}}))),u.cssRules.length&&c.push(u);const h=[];c.forEach(f=>{Ue(f.cssRules,h)}),h.filter(f=>{var p;return Or(f)&&gn(f.style.getPropertyValue("src"))&&((p=dn(f.style.getPropertyValue("font-family")))==null?void 0:p.some(b=>a.has(b)))}).forEach(f=>{const p=f,b=o.get(p.cssText);b?r.appendChild(n.createTextNode(`${b}
`)):i.push(pn(p.cssText,p.parentStyleSheet?p.parentStyleSheet.href:null,t).then(v=>{v=kt(v,t),o.set(p.cssText,v),r.appendChild(n.createTextNode(`${v}
`))}))})}}const qa=/(\/\*[\s\S]*?\*\/)/g,wt=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Oa(e){if(e==null)return[];const t=[];let n=e.replace(qa,"");for(;;){const o=wt.exec(n);if(!o)break;t.push(o[0])}n=n.replace(wt,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,a=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=r.exec(n);if(o)a.lastIndex=r.lastIndex;else if(o=a.exec(n),o)r.lastIndex=a.lastIndex;else break;t.push(o[0])}return t}const Ba=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Ha=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function kt(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(Ha,a=>{for(;;){const[o,,i]=Ba.exec(a)||[];if(!i)return"";if(i===r)return`src: ${o};`}}):e}function Ue(e,t=[]){for(const n of Array.from(e))Hr(n)?t.push(...Ue(n.cssRules)):"cssRules"in n?Ue(n.cssRules,t):t.push(n);return t}const Pa=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Fa(e){return Pa.test(e.innerHTML)}async function Ua(e,t){const n=await Ze(e,t);if(Q(n.node)&&be(n.node)&&!Fa(n.node))return n.node;const{ownerDocument:r,log:a,tasks:o,svgStyleElement:i,svgDefsElement:s,svgStyles:c,font:d,progress:l,autoDestruct:u,onCloneNode:h,onEmbedNode:f,onCreateForeignObjectSvg:p}=n;a.time("clone node");const b=await et(n.node,n,!0);if(i&&r){let x="";c.forEach((C,A)=>{x+=`${C.join(`,
`)} {
  ${A}
}
`}),i.appendChild(r.createTextNode(x))}a.timeEnd("clone node"),await(h==null?void 0:h(b)),d!==!1&&Q(b)&&(a.time("embed web font"),await Ra(b,n),a.timeEnd("embed web font")),a.time("embed node"),vn(b,n);const v=o.length;let S=0;const $=async()=>{for(;;){const x=o.pop();if(!x)break;try{await x}catch(C){n.log.warn("Failed to run task",C)}l==null||l(++S,v)}};l==null||l(S,v),await Promise.all([...Array.from({length:4})].map($)),a.timeEnd("embed node"),await(f==null?void 0:f(b));const k=ja(b,n);return s&&k.insertBefore(s,k.children[0]),i&&k.insertBefore(i,k.children[0]),u&&Aa(n),await(p==null?void 0:p(k)),k}function ja(e,t){const{width:n,height:r}=t,a=Zr(n,r,e.ownerDocument),o=a.ownerDocument.createElementNS(a.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),a.appendChild(o),a}async function za(e,t){var i;const n=await Ze(e,t),r=await Ua(n),a=ea(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=un(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(Ce,"defs"),n.svgStyles.clear());const o=se(a,r.ownerDocument);return await da(o,n)}async function Wa(e,t){const n=await Ze(e,t),{log:r,type:a,quality:o,dpi:i}=n,s=await za(n);r.time("canvas to blob");const c=await ta(s,a,o);if(["image/png","image/jpeg"].includes(a)&&i){const d=await aa(c.slice(0,33));let l=new Uint8Array(d);return a==="image/png"?l=Nr(l,i):a==="image/jpeg"&&(l=xr(l,i)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:a})}return r.timeEnd("canvas to blob"),c}let z=null,St=null;function ee(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!z||!document.body.contains(z))&&(z=document.createElement("div"),z.id="app-toast",z.className="app-toast",z.setAttribute("role","status"),z.setAttribute("aria-live","polite"),document.body.appendChild(z)),z.textContent=n,z.offsetWidth,z.classList.add("visible"),clearTimeout(St),St=setTimeout(()=>{z&&z.classList.remove("visible")},t))}function je(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function Va(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function bn(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),a=Math.max(1,Math.round(r.width||e.offsetWidth||0)),o=Math.max(1,Math.round(r.height||e.offsetHeight||0)),s=await Wa(e,{width:a,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([s],t,{type:"image/png"});return{blob:s,file:c}}function wn(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function ze(e,{title:t="",text:n="",downloadName:r}={}){const a=r||e.name||"file";if(Va())try{const i=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(wn(e,a),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function kn(e,t,{title:n="",text:r="",downloadName:a}={}){const o=a||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return wn(t,o),"downloaded"}catch{return"failed"}}function We(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&ee(r)}function Sn(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&ee(n)}let ke=null;function Ve(e={}){return ke&&ke(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",a=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${a}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const c=u=>{s||(s=!0,ke=null,n.classList.remove("visible"),document.removeEventListener("keydown",d),setTimeout(()=>n.remove(),200),t(u))},d=u=>{u.key==="Escape"?c(!1):u.key==="Enter"&&(u.preventDefault(),c(!0))};ke=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",u=>{u.target===n&&c(!1)}),document.addEventListener("keydown",d);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const $t=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Ya=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],_e=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Et=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],Tt="M6 15l6-6 6 6",Lt="M6 9l6 6 6-6";async function Ga(e,t,n){const r=document.getElementById(e);if(!r)return;const a=new Date,o={year:Number.isInteger(t)?t:a.getFullYear(),month:Number.isInteger(n)?n:a.getMonth(),view:"days",expanded:!1,weekOnly:!1};let i=null,s=null,c=0,d=!1;r.innerHTML=`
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
        </div>`;const l=r.querySelector("#calendar-content"),u=r.querySelector("#calMonth"),h=r.querySelectorAll(".view-btn"),f=r.querySelector("#calAddAll");h.forEach(m=>m.addEventListener("click",()=>{o.view=m.dataset.view,h.forEach(y=>{const g=y===m;y.classList.toggle("active",g),y.setAttribute("aria-pressed",g?"true":"false")}),q()})),r.querySelector("#calPrev").addEventListener("click",()=>p(-1)),r.querySelector("#calNext").addEventListener("click",()=>p(1)),f&&f.addEventListener("click",C);function p(m){let y=o.month+m,g=o.year;y<0?(y=11,g-=1):y>11&&(y=0,g+=1),o.month=y,o.year=g,o.expanded=!1,A()}function b(m){return String(m).padStart(2,"0")}function v(m,y){if(!Array.isArray(y)||!y.length)return!1;const g=Date.now();return y.some(w=>{const{time:E}=Jt(w);return Ae(o.year,o.month,m,E).getTime()>g})}function S(){return!i||!i.days?!1:Object.keys(i.days).some(m=>{const y=i.days[m];return y&&v(Number(m),y.services)})}function $(){const m=[];if(!i||!i.days)return m;const y=new Date,g=new Date(y.getFullYear(),y.getMonth(),y.getDate()).getTime();return Object.keys(i.days).map(Number).sort((w,E)=>w-E).forEach(w=>{if(new Date(o.year,o.month,w).getTime()<g)return;const M=i.days[w];M&&Array.isArray(M.services)&&M.services.length&&m.push(...pt(o.year,o.month,w,M.services))}),m}function k(m,y,g){return`<button type="button" class="icon-btn ${m}" data-alarm-day="${y}" title="Добавить в календарь" aria-label="${g||"Добавить в календарь"}">${Qt}</button>`}async function x(m,y){const g=i&&i.days?i.days[m]:null;if(!g||!Array.isArray(g.services)||!g.services.length)return;const w=pt(o.year,o.month,m,g.services);if(!(!w.length||!await Ve())){y&&(y.disabled=!0);try{const M=Pe(w),N=`sluzhba-${o.year}-${b(o.month+1)}-${b(m)}.ics`,H=je(M,N),I=await ze(H,{title:"Богослужение",text:"Богослужение",downloadName:N});We(I,{calendar:!0})}catch(M){console.error("[Calendar] Не удалось собрать .ics дня:",M),ee("Не удалось сохранить файл")}finally{y&&(y.disabled=!1)}}}async function C(){const m=$();if(!(!m.length||!await Ve())){f&&(f.disabled=!0);try{const g=Pe(m),w=`raspisanie-${o.year}-${b(o.month+1)}.ics`,E=je(g,w),M=await ze(E,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:w});We(M,{calendar:!0})}catch(g){console.error("[Calendar] Не удалось собрать .ics месяца:",g),ee("Не удалось сохранить файл")}finally{f&&(f.disabled=!S())}}}async function A(){if(l.innerHTML='<p class="cal-loading">Загрузка…</p>',u.textContent=`${Et[o.month]} ${o.year}`,i=await He(o.year,o.month),i&&i.month&&(u.textContent=i.month),f&&(f.disabled=!S()),i&&i.days){const m=new Date;if(m.getFullYear()===o.year&&m.getMonth()===o.month)s=m.getDate();else{const g=Object.keys(i.days).map(Number).sort((w,E)=>w-E);s=g.length?g[0]:1}}else s=null;q()}function q(){if(!i||!i.days){l.innerHTML=`<div class="cal-empty">Расписание на ${Et[o.month].toLowerCase()} ${o.year} пока не опубликовано.</div>`;return}o.view==="days"?it():Nn()}function T(){return!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches)}function D(m=!0){const y=l.querySelector(".calendar-grid-with-weeks");if(!y)return;const g=y.querySelector(".calendar-weeks-viewport"),w=y.querySelector(".calendar-weeks"),E=w&&w.children[c];if(!g||!w||!E)return;if(!T()){g.style.height="",w.style.transform="";return}const M=o.weekOnly;if(!M&&!m){g.style.height="",w.style.transform="";return}const N=M?E.offsetHeight:w.offsetHeight;m||(g.style.transition="none"),m&&M&&!g.style.height&&(g.style.height=`${w.offsetHeight}px`,g.getBoundingClientRect()),g.style.height=`${N}px`,w.style.transform=`translateY(${M?-E.offsetTop:0}px)`,m||requestAnimationFrame(()=>{g.style.transition=""})}function R(m){if(m===o.weekOnly)return;o.weekOnly=m;const y=l.querySelector(".calendar-grid-with-weeks");y&&y.classList.toggle("is-week",m);const g=l.querySelector("#calWeekToggle");if(g){g.setAttribute("aria-expanded",m?"false":"true"),g.setAttribute("aria-label",m?"Показать весь месяц":"Свернуть календарь до недели");const w=g.querySelector(".cal-week-toggle-icon path");w&&w.setAttribute("d",m?Lt:Tt)}D(!0)}function P(m){const w=(7-new Date(o.year,o.month,m).getDay())%7;return m+w}function L(m){const y=F(P(m));return y?y.replace("-я",""):""}function F(m){if(!i.weeks)return"";const y=i.weeks[m];if(!y)return"";const g=y.match(/(\d+)-я/);return g?`${g[1]}-я`:""}function Z(m){if(!i.weeks)return"";const y=i.weeks[P(m)];return y?y.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function le(){var w;const m=new Date;if(m.getFullYear()!==o.year||m.getMonth()!==o.month)return null;const y=Object.keys(i.days).map(Number).filter(E=>Array.isArray(i.days[E].services)&&i.days[E].services.length).sort((E,M)=>E-M);if(!y.length)return null;const g=m.getDate();return y.includes(g)?g:(w=y.find(E=>E>g))!=null?w:y[y.length-1]}function Dn(m,y){const w=new Date(o.year,o.month,m).getDay();let E="day-cell";(w===0||w===6)&&(E+=" weekend"),w===0&&(E+=" sunday");const M=i.days[m];M&&M.type==="feast"&&(E+=" feast-day"),m===y&&(E+=" today"),s===m&&(E+=" selected");let N=`<div class="${E}" data-day="${m}">`;return N+=`<div class="day-number">${m}</div>`,M&&M.services&&(N+='<div class="day-services">',M.services.forEach(H=>{let I="dot-default",_="М";H.includes("Литургия")?(I="dot-liturgy",_="Л"):H.includes("Всенощное")?(I="dot-vigil",_="В"):H.includes("Заупокойная")&&(I="dot-default",_="З");const B=H.match(/\d{1,2}:\d{2}/),U=B?B[0]:"";N+=`<div class="service-item"><span class="dot ${I}"></span><span class="service-time">${U}<span class="service-abbr"> ${_}</span></span></div>`}),N+="</div>"),N+="</div>",N}function Nn(){const m=o.year,y=o.month,g=new Date(m,y+1,0).getDate(),w=new Date(m,y,1).getDay(),E=w===0?6:w-1,M=new Date,N=M.getFullYear()===m&&M.getMonth()===y?M.getDate():null,H=$t.map((O,V)=>`<div class="weekday${V>=5?" weekend":""}">${O}</div>`).join(""),I=E+g,_=Math.ceil(I/7),B=new Date(m,y,0).getDate();let U="";for(let O=0;O<_;O++){let V="";for(let K=0;K<7;K++){const j=O*7+K-E+1;if(j>=1&&j<=g)V+=Dn(j,N);else{const Ie=j<1?-1:1,de=j<1?B+j:j-g,te=new Date(m,y+Ie,de),ae=`Перейти к ${de} ${_e[te.getMonth()]} ${te.getFullYear()}`;V+=`<div class="day-cell day-cell--other" data-month-shift="${Ie}" role="button" tabindex="0" aria-label="${ae}"><div class="day-number">${de}</div></div>`}}U+=`<div class="calendar-week">${V}</div>`}c=s?Math.floor((E+s-1)/7):0,l.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${o.weekOnly?" is-week":""}">
                        <div class="calendar-weekdays">${H}</div>
                        <div class="calendar-weeks-viewport">
                            <div class="calendar-weeks">${U}</div>
                        </div>
                    </div>
                    <button class="cal-week-toggle" type="button" id="calWeekToggle"
                            aria-expanded="${o.weekOnly?"false":"true"}"
                            aria-label="${o.weekOnly?"Показать весь месяц":"Свернуть календарь до недели"}">
                        <svg class="cal-week-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true" focusable="false">
                            <path d="${o.weekOnly?Lt:Tt}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,ot(l.querySelector("#selected-day-card-container")),_n();const Y=l.querySelector(".calendar-weeks");Y&&Y.children[c]&&Y.children[c].classList.add("is-active"),l.querySelectorAll(".day-cell[data-day]").forEach(O=>{O.addEventListener("click",()=>{at(parseInt(O.dataset.day,10))})});const G=l.querySelector(".calendar-weeks-viewport");G&&G.addEventListener("transitionend",O=>{O.propertyName==="height"&&!o.weekOnly&&(G.style.height="")}),D(!1);const W=l.querySelector("#calWeekToggle");W&&W.addEventListener("click",()=>R(!o.weekOnly)),l.querySelectorAll(".day-cell--other[data-month-shift]").forEach(O=>{const V=Number(O.dataset.monthShift),K=()=>p(V);O.addEventListener("click",K),O.addEventListener("keydown",j=>{(j.key==="Enter"||j.key===" ")&&(j.preventDefault(),K())})})}function _n(){if(d)return;const m=l.querySelector("#selected-day-card-container");if(!m)return;d=!0;let y=0,g=0,w=!1,E=!1;const M=_=>{if(_.touches.length!==1){w=!1;return}const B=_.touches[0];y=B.clientX,g=B.clientY,w=!0,E=!1},N=_=>{if(!w||_.touches.length!==1)return;const B=_.touches[0],U=B.clientX-y,Y=B.clientY-g;Math.abs(Y)>Math.abs(U)&&Math.abs(Y)>10&&(w=!1)},H=_=>{if(!w||E)return;const B=_.changedTouches[0];if(w=!1,!B)return;const U=B.clientX-y,Y=B.clientY-g;if(Math.abs(U)<60||Math.abs(U)<Math.abs(Y)*1.4)return;const G=_.target;G&&G.closest&&G.closest("a, button")||(E=!0,U<0?rt(1):rt(-1),setTimeout(()=>{E=!1},350))},I=()=>{w=!1};m.addEventListener("touchstart",M,{passive:!0}),m.addEventListener("touchmove",N,{passive:!0}),m.addEventListener("touchend",H),m.addEventListener("touchcancel",I)}function rt(m){if(!i||!i.days)return;const y=new Date(o.year,o.month+1,0).getDate(),w=(s!=null?s:1)+m;w<1||w>y||at(w)}function at(m){if(!i||!i.days)return;s=m,l.querySelectorAll(".day-cell[data-day]").forEach(E=>{E.classList.toggle("selected",Number(E.dataset.day)===m)});const y=l.querySelector(".calendar-weeks"),g=l.querySelector(`.day-cell[data-day="${m}"]`),w=g?g.closest(".calendar-week"):null;if(y&&w){const E=Array.prototype.indexOf.call(y.children,w);E>=0&&E!==c&&(c=E,[...y.children].forEach((M,N)=>M.classList.toggle("is-active",N===E)),D(!1))}ot(l.querySelector("#selected-day-card-container"))}function ot(m,{animate:y=!0}={}){const g=s!=null?i.days[s]:null;let w=m.querySelector(".selected-day-card");const E=!w;w||(w=document.createElement("div"),w.className="selected-day-card");let M="";if(!g)M=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const N=new Date(o.year,o.month,s);let H="";Array.isArray(g.services)&&g.services.forEach(W=>{const O=W.match(/\d{1,2}:\d{2}/),V=O?O[0]:"",K=(O?W.replace(O[0],""):W).trim();H+=`
                        <div class="card-service-item">
                            <span class="dot ${st(W)}"></span>
                            <span class="card-service-name">${K}</span>
                            ${V?`<span class="card-service-time">${V}</span>`:""}
                        </div>`});const I=L(s)?`Неделя ${L(s)}-я`:"",_=I?`<div class="card-week">${I}</div>`:"",B=g.saint?`<div class="card-saint">${g.saint}</div>`:"";let U="";g.notes&&g.notes.length>0&&(U=`<div class="card-notes">${g.notes.map(W=>`<p>${W}</p>`).join("")}</div>`);const G=v(s,g.services)?k("card-alarm-btn",s,"Добавить службы дня в календарь"):"";M=`
                <div class="card-header">
                    <div class="card-header-main">
                        <div class="card-date">${s} ${_e[o.month]}</div>
                        <div class="card-weekday">${Ya[N.getDay()]}</div>
                    </div>
                    ${G}
                </div>
                <div class="card-body">
                    <div class="card-services">${H}</div>
                    ${_}
                    ${B}
                    ${U}
                </div>`}w.innerHTML=M,w.querySelectorAll(".card-alarm-btn").forEach(N=>{N.addEventListener("click",()=>x(Number(N.dataset.alarmDay),N))}),E&&(m.innerHTML="",m.appendChild(w)),y?w.classList.contains("visible")||requestAnimationFrame(()=>w.classList.add("visible")):w.classList.add("visible")}function st(m){return m.includes("Литургия")?"dot-liturgy":m.includes("Всенощное")?"dot-vigil":"dot-default"}const Rn=7;function it(){const m=new Date(o.year,o.month+1,0).getDate(),y=le(),g=Object.keys(i.days).map(Number).filter(I=>I>=1&&I<=m).sort((I,_)=>I-_),w=g.length>Rn,E=new Date,M=new Date(E.getFullYear(),E.getMonth(),E.getDate());let N=`<div class="schedule-list${o.expanded?" is-expanded":""}">`;g.forEach(I=>{const _=i.days[I];if(!_)return;const B=new Date(o.year,o.month,I),U=$t[(B.getDay()+6)%7],Y=_.type==="feast",G=B.getDay()===0,W=I===y,O=Z(I),V=B<M,K=Array.isArray(_.services)?_.services:[],j=K.map(ae=>{const we=ae.match(/\d{1,2}:\d{2}/),lt=we?we[0]:"",qn=(we?ae.replace(we[0],""):ae).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${st(ae)}"></span>
                        <span class="schedule-service-name">${qn}</span>
                        ${lt?`<span class="schedule-service-time">${lt}</span>`:""}
                    </div>`}).join(""),de=v(I,K)?k("schedule-alarm-btn",I,`Добавить службы ${I} ${_e[o.month]} в календарь`):"",te=["schedule-row"];Y&&te.push("feast-day"),G&&te.push("sunday"),W?te.push("current-day"):V&&te.push("is-past"),N+=`
                <div class="${te.join(" ")}" data-day="${I}"${W?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(I).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${U})</span>
                        ${de}
                    </div>
                    <div class="schedule-saints">
                        ${O?`<div class="schedule-week">${O}</div>`:""}
                        ${_.saint||""}
                    </div>
                    <div class="schedule-services">${j}</div>
                </div>`}),N+="</div>",w&&(N+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${o.expanded}">
                        ${o.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),l.innerHTML=N;const H=l.querySelector("#scheduleExpand");H&&H.addEventListener("click",()=>{o.expanded=!o.expanded,it()}),l.querySelectorAll(".schedule-alarm-btn").forEach(I=>{I.addEventListener("click",_=>{_.stopPropagation(),x(Number(I.dataset.alarmDay),I)})}),requestAnimationFrame(ct)}function ct(){if(o.view!=="days"||o.expanded)return;const m=l.querySelector(".schedule-list"),y=l.querySelector(".schedule-row.current-day");if(!m||!y)return;const g=m.getBoundingClientRect(),w=window.innerHeight||document.documentElement.clientHeight;if(!g.height||g.top>=w||g.bottom<=0)return;const E=y.getBoundingClientRect(),M=E.top-g.top+m.scrollTop-(m.clientHeight-E.height)/2,N=Math.max(0,m.scrollHeight-m.clientHeight),H=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);m.scrollTo({top:Math.max(0,Math.min(M,N)),behavior:H?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(y=>{y.some(g=>g.isIntersecting)&&requestAnimationFrame(ct)},{threshold:.15}).observe(r),A()}async function Ka(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const d=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(n=d[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const r="toprotor@protonmail.com",a=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(Yt("./assets/icons/contacts-icons.svg","icon-vk"))})}const Xa={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},At=50;async function Qa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Kn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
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
    `,Ja(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const a=r.closest(".history-period"),o=r.closest(".history-period-media");o&&o.remove(),a&&a.classList.add("history-period--no-media")})})}}function Ja(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),a=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;o=s,t.forEach((d,l)=>{const u=l===s;d.classList.toggle("active",u),d.setAttribute("aria-pressed",u?"true":"false")}),n.forEach((d,l)=>{d.hidden=l!==s}),r&&(r.disabled=s===0),a&&(a.disabled=s===n.length-1);const c=t[s];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,c)=>{s.addEventListener("click",()=>i(c))}),r&&r.addEventListener("click",()=>i(o-1)),a&&a.addEventListener("click",()=>i(o+1)),r&&(r.disabled=o===0),a&&(a.disabled=o===n.length-1),n.forEach(s=>{let c=null,d=null;s.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,d=null;return}c=l.touches[0].clientX,d=l.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",l=>{if(c===null)return;const u=l.changedTouches&&l.changedTouches[0],h=u?u.clientX-c:0,f=u?u.clientY-d:0;c=null,d=null,!(Math.abs(f)>Math.abs(h))&&(h<=-At?i(o+1):h>=At&&i(o-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{c=null,d=null},{passive:!0})})}function Za(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),a=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const d=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){d();return}c.addEventListener("error",d)});const i=()=>{r.hidden=!0,n.hidden=!1,delete a.dataset.tab,a.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=c=>{const d=lo[c];d&&(n.hidden=!0,r.hidden=!1,a.dataset.tab=c,a.innerHTML="",d(a),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>s(c.dataset.section))}),o.addEventListener("click",i)}async function ho(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ke(),zt()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const a=r&&r.schedule_info,o=a&&a.title?String(a.title):"",i=a&&Array.isArray(a.items)?a.items.filter(c=>c&&(c.name||c.time)):[];o&&i.length&&`${o}${i.map(c=>{const d=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${d}${d&&l?" — ":""}${l}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function fo(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(a=>a&&typeof a.url=="string"&&a.url.trim()).map(a=>({label:typeof a.label=="string"&&a.label.trim()?a.label.trim():"Открыть 3D-тур",url:a.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function mo(e){var P;const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ke(),zt()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const a=n.working_hours.map(L=>`<li>${L}</li>`).join(""),o=r&&r.schedule_info,i=o&&o.title?String(o.title):"",s=o&&Array.isArray(o.items)?o.items.filter(L=>L&&(L.name||L.time)):[],c=i&&s.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${i}</h3>
                <ul class="contacts-schedule-list">
                    ${s.map(L=>{const F=L.name?`<strong>${L.name}</strong>`:"",Z=L.time?String(L.time):"";return`<li class="contacts-schedule-item">${F}${F&&Z?" — ":""}${Z}</li>`}).join("")}
                </ul>
            </div>`:"",d="55.828678, 38.201837",[l,u]=d.split(",").map(L=>L.trim()),h=`https://yandex.ru/map-widget/v1/?ll=${u}%2C${l}&z=16&pt=${u},${l}&l=map`,f=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${d}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${d}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${u},${l}`}],p=fo(n),b=`
        <div class="contacts-map">
            <div class="contacts-map-frame">
                <iframe
                    src="${h}"
                    loading="lazy"
                    title="Храм Георгия Победоносца в Монино на карте"
                    referrerpolicy="no-referrer-when-downgrade"
                    allowfullscreen
                ></iframe>
            </div>
            <div class="contacts-map-actions">
                <a href="https://yandex.ru/maps/?pt=${u},${l}&z=16&l=map"
                   target="_blank" rel="noopener"
                   class="map-open-btn">
                    <span class="map-open-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/>
                            <circle cx="12" cy="9" r="2.5"/>
                        </svg>
                    </span>
                    В Карты →
                </a>
                <button type="button" class="map-route-btn" id="routeBtn"
                        aria-haspopup="dialog" aria-expanded="false" aria-controls="routeSheet">
                    <span class="map-route-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z"/>
                            <path d="M9 4v16M15 6v16"/>
                        </svg>
                    </span>
                    Маршрут
                </button>
            </div>
        </div>`,v=`
        <div class="route-sheet" id="routeSheet" role="dialog" aria-modal="true" aria-label="Открыть маршрут" hidden>
            <div class="route-sheet-backdrop" data-close-route></div>
            <div class="route-sheet-panel" role="document">
                <div class="route-sheet-handle" aria-hidden="true"></div>
                <h3 class="route-sheet-title">Открыть маршрут</h3>
                <div class="route-sheet-options">
                    ${f.map(L=>`
                        <a href="${L.url}" target="_blank" rel="noopener" class="route-option">
                            ${L.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,S=p?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${p.title}</p>
            <p class="action-menu-text">${p.description}</p>
            <div class="action-options">
                ${p.links.map(L=>`<a href="${L.url}" target="_blank" rel="noopener" class="action-option">${L.label}</a>`).join("")}
            </div>
        </div>`:"";t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${n.title}</h2>

                <!-- Адрес и карта — в начале страницы -->
                <div class="contacts-location">
                    <h3 class="contacts-section-title">Адрес храма</h3>
                    <p class="contacts-address">${n.address}</p>
                    ${b}
                    ${p?`
                    <div class="contacts-actions">
                        <div class="contacts-actions-btns">
                            <button type="button" class="action-btn" id="tourToggle" aria-expanded="false" aria-controls="tourMenu">
                                <span>Виртуальный 3D-тур</span>
                                <span class="action-btn-caret" aria-hidden="true"></span>
                            </button>
                        </div>
                        ${S}
                    </div>`:""}
                </div>

                <div class="contacts-details-grid">
                    <section class="contacts-detail-card">
                        <h3 class="contacts-section-title">Связаться с храмом</h3>
                        <div class="contacts-info">
                            ${n.phone?`
                            <div class="info-row">
                                <span class="info-label">Телефон</span>
                                <a class="highlight-phone" href="tel:${n.phone.replace(/[^0-9+]/g,"")}">${n.phone}</a>
                            </div>`:""}
                            ${n.email?`
                            <div class="info-row">
                                <span class="info-label">Электронная почта</span>
                                <p><a href="mailto:${n.email}">${n.email}</a></p>
                            </div>`:""}
                            ${(P=n.social)!=null&&P.vk?`
                            <div class="info-row info-social-row">
                                <span class="info-label">Официальная группа</span>
                                <a href="${n.social.vk}" target="_blank" rel="noopener" class="social-link" aria-label="ВКонтакте">
                                    <span class="social-link-icon" id="social-vk"></span>
                                    <span class="social-link-text">ВКонтакте</span>
                                </a>
                            </div>`:""}
                        </div>
                    </section>
                    <section class="contacts-detail-card">
                        <h3 class="contacts-section-title">Режим работы</h3>
                        <ul class="info-hours">${a}</ul>
                        ${c}
                    </section>
                </div>

                <details class="contacts-requisites">
                    <summary>Реквизиты для пожертвований</summary>
                    <div class="requisites-content">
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
                </details>
            </div>
        </section>
        ${v}
    `;const $="./assets/icons/contacts-icons.svg",k=document.getElementById("social-vk");k&&k.appendChild(Yt($,"icon-vk","icon-social-small"));const x=t.querySelector(".contacts-actions"),C=Array.from(t.querySelectorAll(".action-btn")),A=(L=null)=>{C.forEach(F=>{if(F===L)return;const Z=document.getElementById(F.getAttribute("aria-controls"));Z&&Z.classList.remove("open"),F.classList.remove("is-open"),F.setAttribute("aria-expanded","false")})};C.forEach(L=>{const F=document.getElementById(L.getAttribute("aria-controls"));F&&L.addEventListener("click",Z=>{Z.stopPropagation();const le=!F.classList.contains("open");A(L),F.classList.toggle("open",le),L.classList.toggle("is-open",le),L.setAttribute("aria-expanded",String(le))})}),x&&document.addEventListener("click",L=>{x.contains(L.target)||A()}),document.addEventListener("keydown",L=>{L.key==="Escape"&&A()});const q=t.querySelector("#routeBtn"),T=t.querySelector("#routeSheet"),D=()=>{T&&(T.hidden=!1,requestAnimationFrame(()=>T.classList.add("open")),q&&q.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},R=()=>{T&&(T.classList.remove("open"),q&&q.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{T&&!T.classList.contains("open")&&(T.hidden=!0)},250))};q==null||q.addEventListener("click",L=>{L.stopPropagation(),D()}),t.querySelectorAll("[data-close-route]").forEach(L=>{L.addEventListener("click",R)}),document.addEventListener("keydown",L=>{L.key==="Escape"&&T&&!T.hidden&&R()})}function Ye(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(s=>`<li>${s}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const a=n.querySelector(".modal-close"),o=n.querySelector(".info-btn"),i=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};a.addEventListener("click",i),o.addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}function po(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function go(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return po(t)}async function $n(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const a=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([a]),!0}catch{}return go(r)}const ne={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},yo="Скопировано",Mt=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Xt}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Сохранить как фото" aria-label="Сохранить цитату как фото">
            ${Kt}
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
                ${Mt}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},r(c))},o=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Mt}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${ne.text}</blockquote>
                <cite class="quote-fallback-source">${ne.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:ne.text,link:ne.link,title:ne.source}},r(s))};let i=null;try{i=await rr()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?a(i):o()}function bo(e,t){const n=wo(e,t),r=`<blockquote>${xt(n.text)}</blockquote><p><em>${xt(n.source)}</em></p>`,a=`> ${n.text}

_${n.source}_`;$n(r,a).then(o=>{ee(o?yo:"Не удалось скопировать")})}function wo(e,t){if(t&&t.isFallback)return{text:ne.text,source:ne.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",a="";if(n){const o=Array.from(n.children).filter(i=>(i.innerText||"").trim());o.length>=2?(r=o[0].innerText.trim(),a=o.slice(1).map(i=>i.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!a){const o=t&&t.data&&t.data.title;a=o&&o.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:a}}function xt(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function ko(e){const t=e.querySelector(".quote-share-btn");t&&(t.disabled=!0);try{const{blob:n,file:r}=await bn(e,{filename:"цитата-дня.png"}),a=await kn(r,n,{title:"Цитата дня",text:"Цитата дня",downloadName:"цитата-дня.png"});Sn(a)}catch(n){console.error("[Quote] Не удалось сделать скриншот:",n),ee("Не удалось создать картинку")}finally{t&&(t.disabled=!1)}}function So(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function En(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:a="",showButton:o=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||So(t.html,null),c=o&&!!s;return e.innerHTML=`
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
    `,!0}function Tn(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Ln(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:a="",text:o="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,d=!!(a||o),l=d?`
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
    `}const Re="Вопрос дня",Ct={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function $o(e){const t=document.getElementById(e);if(!t)return;Tn(t,Re);let n=null;try{n=await ar()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){Ln(t,{label:Re,modifier:"azbyka-question",heading:Ct.heading,text:Ct.text});return}En(t,n,{label:Re,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const qe="Термин дня",It={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Eo(e){const t=document.getElementById(e);if(!t)return;Tn(t,qe);let n=null;try{n=await or()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){Ln(t,{label:qe,modifier:"azbyka-term",heading:It.heading,text:It.text});return}En(t,n,{label:qe,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const To="https://azbyka.ru/days/widgets/presentations.json",tt="Святые дня",Lo=12e3;async function Ao(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${tt}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await Mo(Lo),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");xo(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),Co(t)}}}async function Mo(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),a=await fetch(`${To}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!a.ok)throw new Error(`HTTP ${a.status}`);return await a.json()}finally{clearTimeout(n)}}function xo(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],a=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${tt}</div>
        <div class="azbyka-saints-body">
            ${a?`<div class="days-image">${a}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const i=o.closest("a");o.alt=i&&i.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function Co(e){e.innerHTML=`
        <div class="azbyka-label">${tt}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function Io(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function Do(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function No(e){const i=[],s=e.length;let c=0,d=128,l=72,u=e.lastIndexOf("-");u<0&&(u=0);for(let h=0;h<u;h++){const f=e.charCodeAt(h);if(f>=128)throw new Error("bad punycode");i.push(f)}for(let h=u>0?u+1:0;h<s;){const f=c;let p=1;for(let v=36;;v+=36){if(h>=s)throw new Error("bad punycode");const S=Io(e.charCodeAt(h++));if(S<0)throw new Error("bad punycode digit");c+=S*p;const $=v<=l?1:v>=l+26?26:v-l;if(S<$)break;p*=36-$}const b=i.length+1;l=Do(c-f,b,f===0),d+=Math.floor(c/b),c%=b,i.splice(c,0,d),c++}return i.map(h=>String.fromCodePoint(h)).join("")}function _o(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return No(t.slice(4))}catch{return t}}).join(".")}function Ro(){try{const e=location.origin,t=location.hostname,n=_o(t),r=e.replace(`://${t}`,`://${n}`),a=`${location.pathname}#services`;return{href:`${e}${a}`,display:`${r}${a}`}}catch{return{href:"#services",display:"#services"}}}const qo=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Oo=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Bo(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function Ho(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Bo(r)}`}const Po="Скопировано";function Se(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Fo(e,t){const{href:n,display:r}=Ro(),a=e.map(d=>{const l=Se(d.time||"—:—"),u=Se(d.name||"Богослужение");return`<li>${l} — ${u}</li>`}).join(""),o=e.map(d=>{const l=d.time||"—:—",u=d.name||"Богослужение";return`• ${l} — ${u}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${Se(t)}</strong></p><ul>${a}</ul></blockquote><p>Открыть календарь: <a href="${n}">${Se(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${r}`;return{html:s,plain:c}}let fe=null;function Uo(e,t,n){fe&&(clearTimeout(fe),fe=null);let r=null;if(t.forEach(d=>{const l=String(d.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const u=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||u>r)&&(r=u)}),r===null)return;const a=Math.floor(r/60),o=r%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,a,o,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const c=Math.min(s+1e3,1440*60*1e3);fe=setTimeout(()=>{fe=null,An(e)},c)}async function An(e){var c,d,l;const t=document.getElementById(e);if(!t)return;const n=await Wt(1);if(!n.length){t.innerHTML="";return}const r=n[0],a=`${Oo[r.date.getDay()]}, ${r.day} ${qo[r.monthIndex]||""}`,o=Ho(r.date),i=n.map(u=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${u.time||"—:—"}</span>
            <span class="mob-svc-name">${u.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${Xt}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${Kt}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Qt}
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
    `;const s=t.querySelector(".mob-nearest");(c=s.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:u,plain:h}=Fo(n,a);$n(u,h).then(f=>{ee(f?Po:"Не удалось скопировать")})}),(d=s.querySelector(".mob-photo-btn"))==null||d.addEventListener("click",async u=>{const h=u.currentTarget;h.disabled=!0;try{const{blob:f,file:p}=await bn(s,{filename:"ближайшая-служба.png"}),b=await kn(p,f,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});Sn(b)}catch(f){console.error("[Nearest] Не удалось сделать скриншот:",f),ee("Не удалось создать картинку")}finally{h.disabled=!1}}),(l=s.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async u=>{const h=u.currentTarget,f=r.date.getFullYear(),p=n.map((v,S)=>({year:f,monthIndex:v.monthIndex,day:v.day,time:v.time,name:v.name||"Богослужение",index:S}));if(!(!p.length||!await Ve())){h.disabled=!0;try{const v=Pe(p),S=`sluzhba-${f}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,$=je(v,S),k=await ze($,{title:"Богослужение",text:"Богослужение",downloadName:S});We(k,{calendar:!0})}catch(v){console.error("[Nearest] Не удалось собрать .ics:",v),ee("Не удалось сохранить файл")}finally{h.disabled=!1}}}),Uo(e,n,r)}const jo={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},zo="Все";async function Wo(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const r=(await Gn()||[]).filter(u=>u&&u.src&&!u.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const a=[],o={};r.forEach(u=>{const h=u.category;!h||a.includes(h)||(a.push(h),o[h]=u.categoryLabel||jo[h]||h.replace(/_/g," "))});let i="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${a.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${Dt("all",zo,r.length,!0)}
                    ${a.map(u=>Dt(u,o[u],r.filter(h=>h.category===u).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${r.map(Vo).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const s=t.querySelector(".gallery-grid"),c=t.querySelector(".gallery-filters"),d=t.querySelector("[data-gallery-empty]"),l=()=>i==="all"?r:r.filter(u=>u.category===i);Yo({filters:c,grid:s,empty:d,getVisiblePhotos:l,setActiveCategory:u=>{i=u}}),Go(t),Ko({grid:s,photos:r,getVisiblePhotos:l})}function Dt(e,t,n,r=!1){return`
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
    `,document.body.appendChild(r);const a=r.querySelector(".gallery-lightbox-stage"),o=r.querySelector(".gallery-lightbox-img"),i=r.querySelector(".gallery-lightbox-caption"),s=r.querySelector(".gallery-lightbox-thumbs"),c=r.querySelector(".gallery-lightbox-close"),d=r.querySelector('[data-dir="prev"]'),l=r.querySelector('[data-dir="next"]');let u=[],h=0,f=!1,p=null,b=0;const v=()=>{s.innerHTML=u.map((T,D)=>{const P=T.alt||""||`Фото ${D+1} из ${u.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${D}"
                        aria-label="${P}">
                    <img src="${T.src}" alt="" loading="lazy">
                </button>`}).join("")},S=(T="smooth")=>{const D=s.querySelectorAll(".gallery-lightbox-thumb");D.forEach((P,L)=>{const F=L===h;P.classList.toggle("active",F),F?P.setAttribute("aria-current","true"):P.removeAttribute("aria-current")});const R=D[h];R&&typeof R.scrollIntoView=="function"&&R.scrollIntoView({behavior:T,inline:"center",block:"nearest"})},$=({scroll:T="smooth"}={})=>{const D=u[h];if(!D)return;o.src=D.src;const R=D.alt||"";o.alt=R,i.textContent=R,i.hidden=!R;const P=u.length>1;d.hidden=!P,l.hidden=!P,s.hidden=!P,S(T)},k=T=>{u.length<=1||(h=(h+T+u.length)%u.length,$({scroll:"smooth"}))},x=(T,D)=>{u=n(),u.length&&(h=u.indexOf(t[T]),h<0&&(h=0),p=D||null,r.hidden=!1,f=!0,document.body.classList.add("gallery-lightbox-open"),v(),$({scroll:"auto"}),c.focus({preventScroll:!0}))},C=()=>{f&&(r.hidden=!0,f=!1,o.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"),p&&document.contains(p)&&p.focus({preventScroll:!0}),p=null)};e.addEventListener("click",T=>{const D=T.target.closest(".gallery-item");if(!D||D.dataset.broken==="1")return;const R=Number(D.dataset.index);Number.isInteger(R)&&x(R,D)}),s.addEventListener("click",T=>{const D=T.target.closest(".gallery-lightbox-thumb");if(!D)return;const R=Number(D.dataset.thumbIndex);!Number.isInteger(R)||R===h||(h=R,$({scroll:"smooth"}))}),c.addEventListener("click",C),d.addEventListener("click",()=>k(-1)),l.addEventListener("click",()=>k(1)),r.addEventListener("click",T=>{Date.now()-b<350||(T.target===r||T.target===a)&&C()});let A=null,q=null;a.addEventListener("touchstart",T=>{T.touches.length===1&&(A=T.touches[0].clientX,q=T.touches[0].clientY)},{passive:!0}),a.addEventListener("touchend",T=>{if(A===null)return;const D=T.changedTouches[0],R=D.clientX-A,P=D.clientY-q;A=null,q=null,!(Math.abs(R)<40||Math.abs(R)<=Math.abs(P))&&(b=Date.now(),k(R<0?1:-1))},{passive:!0}),document.addEventListener("keydown",T=>{f&&(T.key==="Escape"?C():T.key==="ArrowLeft"?k(-1):T.key==="ArrowRight"&&k(1))})}const Nt="install_prompt_shown";function Xo(e){try{return localStorage.getItem(e)}catch{return null}}function Qo(e,t){try{localStorage.setItem(e,t)}catch{}}function Jo(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Xo(Nt))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let a=null,o=null,i=!1;const s=document.createElement("div");s.className="install-prompt",document.body.appendChild(s);const c=()=>{i=!0,s.classList.remove("visible"),Qo(Nt,"true"),setTimeout(()=>s.remove(),300)},d=l=>{if(i||o===l)return;o=l;let u="",h="";n?(u='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',h='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(u="Нажмите кнопку ниже, чтобы установить приложение.",h=`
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
        `;const f=s.querySelector(".install-prompt-close");f&&f.addEventListener("click",c);const p=s.querySelector("#nativeInstallBtn");p&&p.addEventListener("click",async()=>{a&&(a.prompt(),await a.userChoice,a=null,c())}),setTimeout(()=>s.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),a=l,d("native")}),window.addEventListener("appinstalled",()=>{a=null,c()}),setTimeout(()=>{o||d("fallback")},2e3)}const Mn="weather_snow_cache",Zo=1800*1e3,es=5e3,ts=55.835,ns=38.185,rs=new Set([71,73,75,77,85,86]),as=`https://api.open-meteo.com/v1/forecast?latitude=${ts}&longitude=${ns}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let $e=null;function os(){try{const e=localStorage.getItem(Mn);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function ss(e){try{localStorage.setItem(Mn,JSON.stringify(e))}catch{}}async function is(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},es);try{const n=await fetch(as,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),a=r&&r.current;if(!a)throw new Error("в ответе нет блока current");const o=Number(a.weather_code),i=Number(a.snowfall||0);return rs.has(o)||i>0}finally{clearTimeout(t)}}async function cs(){const e=os();return e&&Date.now()-e.ts<Zo?e.snowing:($e||($e=is().then(t=>(ss({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{$e=null})),$e)}const _t="snow-layer",ls="snowflake",ds=26,us=14,xn="(max-width: 767px)",Ge="snow_override";let X=null,Rt=!1,qt=0,Oe=null;function hs(e){try{return localStorage.getItem(e)}catch{return null}}function Ot(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function fs(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function nt(){return!!(window.matchMedia&&window.matchMedia(xn).matches)}function Cn(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function ms(){return nt()?us:ds}function In(){const e=hs(Ge);return e==="on"||e==="off"?e:null}function ie(e){e==="on"||e==="off"?Ot(Ge,e):Ot(Ge,null)}function ps(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?ie("on"):["0","false","off","no"].includes(t)?ie("off"):ie(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function gs(){return Oe||(Oe=cs()),Oe}function ys(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function vs(e){const t=document.createElement("span");t.className=ls;const n=(e+1)*7919,r=u=>ys(n+u),a=3+Math.round(r(1)*4),o=r(2)*100,i=9+r(3)*10,s=-(r(4)*19),c=Math.round(r(5)*60-30),d=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${a}px`,t.style.height=`${a}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",d.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function bs(){if(X||document.querySelector(`.${_t}`))return;X=document.createElement("div"),X.className=_t,X.setAttribute("aria-hidden","true");const e=ms();for(let t=0;t<e;t+=1)X.appendChild(vs(t));document.body.appendChild(X)}function ws(){X&&(X.remove(),X=null)}async function ks(){if(fs())return!1;const e=In();if(e==="on")return!0;if(e==="off"||!ve()||!nt()||!Cn())return!1;const t=await gs();return t===null?!0:t}async function Bt(){const e=qt+=1,t=await ks();e===qt&&(t?bs():ws())}function Ee(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Bt()):setTimeout(()=>Bt(),0)}function Ss(){if(!Rt){if(Rt=!0,ps(),window.addEventListener("hashchange",Ee),window.matchMedia){const e=window.matchMedia(xn);e.addEventListener?e.addEventListener("change",Ee):e.addListener&&e.addListener(Ee)}Ee()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{ie("on"),window.location.reload()},off:()=>{ie("off"),window.location.reload()},auto:()=>{ie(null),window.location.reload()},state:()=>({override:In(),winter:ve(),mobile:nt(),home:Cn(),layer:!!X})});const $s=["home","services","calendar","church","gallery","contacts"];function Es(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":$s.includes(t)?t:"home"}let Ht=!1;function Pt(){const e=Es();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!Ht&&(Ht=!0,Wo("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;Yn(),Ss(),jn("header-root"),hr("hero-root"),kr("mobile-nav-root"),vo("azbyka-quote-root"),An("home-nearest-root"),$o("azbyka-question-root"),Eo("azbyka-term-root"),Ao("azbyka-saints-root"),ho("church-intro"),uo("church-root"),mo("contacts-root"),Sr("services-welcome-root",!0),Ga("calendar-root",e.getFullYear(),e.getMonth()),Ka("footer-root"),window.addEventListener("hashchange",Pt),Pt(),Jo(),await Ts()});async function Ts(){if(!localStorage.getItem("welcome_shown")){Ye({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await ft();r&&localStorage.setItem("app_version",r.version);return}const t=await ft();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(Ye({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Ls()}async function Ls(){const e=await Zn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),a=t.find(o=>{if(!o||o.enabled===!1||o.id&&n.includes(o.id))return!1;if(o.until){const i=Date.parse(o.until);if(!Number.isNaN(i)&&r>i)return!1}return!0});a&&(Ye({type:a.type||"announcement",title:a.title,message:a.message,items:a.items,buttonText:a.buttonText,thanksText:a.thanksText}),a.id&&(n.push(a.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
