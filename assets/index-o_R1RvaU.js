(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();function Pn(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Fn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function ht(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const Un=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,jn=`<img class="brand-symbol" src="${Un}" alt="" aria-hidden="true">`,zn=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Wn=zn.filter(e=>e.page!=="calendar");function Vn(e){const t=document.getElementById(e);if(!t)return;Pn(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${jn}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Wn.map(a=>`<a href="${a.href}" data-page="${a.page}" class="${a.page==="home"?"active":""}">${a.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=a=>{const o=a==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};r(ht()),n.addEventListener("click",()=>{r(Fn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(ht())})}const Pe="season_override",Yn=[11,0,1];function Gn(e){try{return localStorage.getItem(e)}catch{return null}}function ft(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function zt(e=new Date){return Yn.includes(e.getMonth())?"winter":"summer"}function Wt(){const e=Gn(Pe);return e==="winter"||e==="summer"?e:null}function se(e){e==="winter"||e==="summer"?ft(Pe,e):ft(Pe,null)}function Kn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?se("winter"):["0","false","off","no"].includes(t)?se("summer"):se(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function ve(){return(Wt()||zt())==="winter"}function Xn(){Kn();const e=ve();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{se("winter"),window.location.reload()},off:()=>{se("summer"),window.location.reload()},auto:()=>{se(null),window.location.reload()},state:()=>({winter:ve(),dateSeason:zt(),override:Wt()})});const _e=new Map;async function ee(e){if(_e.has(e))return _e.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const n=await t.json();return _e.set(e,n),n}async function Qn(){try{const e=await ee("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Jn(){try{const e=await ee("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Zn(){try{const e=await ee("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function er(){try{return await ee("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function tr(e){return String(e).padStart(2,"0")}const mt=new Set;async function Fe(e,t){const n=new Date,r=Number.isInteger(e)?e:n.getFullYear(),a=Number.isInteger(t)?t:n.getMonth(),o=[`./data/schedule/${r}/${tr(a+1)}.json`,`./data/schedule/${r}/${a+1}.json`];for(const i of o)if(!mt.has(i))try{const s=await ee(i);return s&&s.year===void 0&&(s.year=r),s&&s.monthIndex===void 0&&(s.monthIndex=a),s}catch{mt.add(i)}return null}async function Vt(){try{return await ee("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function Qe(){try{return await ee("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function pt(){try{return await ee("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function nr(){try{const e=await ee("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function rr(){try{const e=await ee("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Yt(e=3,t=new Date){const n=h=>{const u=String(h==null?"":h).match(/(\d{1,2}):(\d{2})/);return u?parseInt(u[1],10)*60+parseInt(u[2],10):null},r=(h,u,f)=>{const{year:p,monthIndex:y}=h,k=new Date(p,y,u);return(f.services||[]).map(T=>{const $=T.match(/(\d{1,2}:\d{2})/);return{date:k,day:u,monthIndex:y,time:$?$[1]:"",name:($?T.replace($[0],""):T).trim(),saint:f.saint||""}})},a=(h,u,f)=>{const{year:p,monthIndex:y}=h;let k=null;if((f.services||[]).forEach(C=>{const x=n(C);x!=null&&(k===null||x>k)&&(k=x)}),k===null)return new Date(p,y,u+1,0,0,0,0).getTime();const T=Math.floor(k/60),$=k%60;return new Date(p,y,u,T,$,0,0).getTime()+36e5},o=h=>Object.keys(h.days).map(Number).sort((u,f)=>u-f).filter(u=>{const f=h.days[u];return!f||!Array.isArray(f.services)||!f.services.length?!1:t.getTime()<a(h,u,f)}),i=(h,u,f)=>{const p=[];let y=0;for(const k of u){const T=h.days[k];if(!(!T||!Array.isArray(T.services)||!T.services.length)&&(p.push(...r(h,k,T)),y+=1,y>=f))break}return p},s=await Fe();if(s&&s.days){const h=o(s);if(h.length){const u=i(s,h,e);if(u.length)return u}}const c=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let d=c.year,l=c.monthIndex+1;l>11&&(l=0,d+=1);const m=await Fe(d,l);if(m&&m.days){const h=o(m);if(h.length){const u=i(m,h,e);if(u.length)return u}}if(s&&s.days){const h=Object.keys(s.days).map(Number).sort((u,f)=>u-f);return i(s,h,e)}return[]}const ar="https://azbyka.ru/wp-json/az/v1",or=12e3;async function Je(e){const t=new AbortController,n=setTimeout(()=>t.abort(),or);try{const r=await fetch(`${ar}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const a=await r.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function sr(){return Je("bquote-of-day")}function ir(){return Je("question-of-day")}function cr(){return Je("term-of-day")}const lr="./images/common/hero.jpg",dr="./images/common/hero_winter.jpg";function Gt(e=ve()){return e?dr:lr}function Kt(e,t,n=""){const r="http://www.w3.org/2000/svg",a=document.createElementNS(r,"svg");n&&a.setAttribute("class",n),a.setAttribute("aria-hidden","true"),a.setAttribute("focusable","false");const o=document.createElementNS(r,"use");return o.setAttribute("href",`${e}#${t}`),a.appendChild(o),a}const Xt=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Qt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,Jt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Zt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,ur=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,hr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Xt}</svg>`,fr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],mr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function pr(e){const t=document.getElementById(e);if(!t)return;const n=Gt();let r=[];try{r=await Yt(1)}catch{r=[]}const a=r.length?r[0]:null,o=a?`${fr[a.date.getDay()]}, ${a.day} ${mr[a.monthIndex]}`:"",i=r.length===1?`<div class="note-time">${a.time||"—:—"}</div>
           <div class="note-type">${a.name}</div>`:`<ul class="note-services">
               ${r.map(d=>`
                   <li class="note-service">
                       <span class="note-service-time">${d.time||"—:—"}</span>
                       <span class="note-service-name">${d.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${hr}<span>Русская православная церковь</span></div>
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
    `;const s=t.querySelector(".hero");s&&gr(s,n);const c=t.querySelector(".hero h1");c&&yr(c)}function gr(e,t){const n=o=>{const i=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},r=Gt(!1);if(n(t),t===r)return;const a=new Image;a.onerror=()=>n(r),a.src=new URL(t,document.baseURI).href}function yr(e){function t(){e.style.fontSize="";const a=e.parentElement,o=a?a.clientWidth:e.clientWidth;if(!o)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>o+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const br=new URL("./assets/icons/chram.png",document.baseURI).href,pe={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${Xt}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${br}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},vr=[{href:"#home",page:"home",label:"Главная",icon:pe.home},{href:"#services",page:"services",label:"Службы",icon:pe.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:pe.calendar},{href:"#church",page:"church",label:"О храме",icon:pe.about}],wr=vr.filter(e=>e.page!=="calendar"),kr=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],Sr=["gallery","contacts"];function $r(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function Er(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${kr.map(s=>`<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${wr.map(s=>`
                <a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${s.icon}</span>
                    <span class="mobile-nav-label">${s.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${pe.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),a=document.getElementById("mobileMoreBackdrop"),o=()=>{const s=n.classList.contains("open"),c=Sr.includes($r());r.classList.toggle("active",s||c),r.setAttribute("aria-expanded",String(s)),a&&a.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),o()};r.addEventListener("click",()=>{n.classList.toggle("open"),o()}),a&&a.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),Qe().then(s=>{const c=s&&s.social&&s.social.vk;if(!c)return;const d=document.createElement("a");d.href=c,d.textContent="Группа ВКонтакте",d.target="_blank",d.rel="noopener noreferrer",d.addEventListener("click",i),n.appendChild(d)}).catch(()=>{}),window.addEventListener("hashchange",i),o()}function Tr(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,a=new Date().getHours();let o="Добро пожаловать";a>=5&&a<12?o="Доброе утро":a>=12&&a<18?o="Добрый день":o="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],d=`${i.getDate()} ${c[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${d}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Lr=180,Ar=60,Mr="Храм Георгия Победоносца, Монино",xr="-//Храм Георгия Победоносца в Монино//Расписание//RU";function he(e){return String(e).padStart(2,"0")}function fe(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function gt(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function Cr(e){if(gt(e)<=75)return e;const t=[];let n="",r=0;for(const a of e){const o=gt(a);r+o>75&&n?(t.push(n),n=" "+a,r=1+o):(n+=a,r+=o)}return n&&t.push(n),t.join(`\r
`)}function Ae(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+he(t.getUTCMonth()+1)+he(t.getUTCDate())+"T"+he(t.getUTCHours())+he(t.getUTCMinutes())+he(t.getUTCSeconds())+"Z"}function xe(e,t,n,r){const a=String(r||"").match(/(\d{1,2}):(\d{2})/),o=a?parseInt(a[1],10):0,i=a?parseInt(a[2],10):0,s=Date.UTC(e,t,n,o,i,0,0)-Lr*60*1e3;return new Date(s)}function en(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",a=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:a}}function yt(e,t,n,r,a={}){const o=Date.now(),i=a.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((s,c)=>{const{time:d,name:l}=en(s),m=xe(e,t,n,d);return{year:e,monthIndex:t,day:n,time:d,name:l,index:c,location:a.location,description:a.description,_startMs:m.getTime()}}).filter(s=>!i||s._startMs>o).map(({_startMs:s,...c})=>c)}function Ir(e,t,n){const r=e.time||"",a=e.name||"Богослужение",o=e.location||Mr,i=xe(e.year,e.monthIndex,e.day,r),s=new Date(i.getTime()+Ar*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${Ae(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${Ae(i)}`,`DTEND:${Ae(s)}`,`SUMMARY:${fe(a)}`,`DESCRIPTION:${fe(e.description||a)}`,`LOCATION:${fe(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${fe(a)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${fe(a)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Ue(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=Ae(n),a=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${xr}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{xe(i.year,i.monthIndex,i.day,i.time||"").getTime()<=a||o.push(...Ir(i,r,s))}),o.push("END:VCALENDAR"),o.map(Cr).join(`\r
`)+`\r
`}function Dr(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const tn=112,nn=72,rn=89,an=115;let Re;function Nr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function _r(e){let t=-1;Re||(Re=Nr());for(let n=0;n<e.length;n++)t=Re[(t^e[n])&255]^t>>>8;return t^-1}function Rr(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===tn&&e[n-2]===nn&&e[n-1]===rn&&e[n]===an)return n-3;return 0}function qr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=tn,r[1]=nn,r[2]=rn,r[3]=an,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const a=_r(r),o=new Uint8Array(4);if(o[0]=a>>>24,o[1]=a>>>16,o[2]=a>>>8,o[3]=a&255,n){const i=Rr(e);return e.set(r,i),e.set(o,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(r,37),s.set(o,50),s}}const on="[modern-screenshot]",ae=typeof window!="undefined",Or=ae&&"Worker"in window,Br=ae&&"atob"in window;var jt;const Ze=ae?(jt=window.navigator)==null?void 0:jt.userAgent:"",sn=Ze.includes("Chrome"),Me=Ze.includes("AppleWebKit")&&!sn,et=Ze.includes("Firefox"),Hr=e=>e&&"__CONTEXT__"in e,Pr=e=>e.constructor.name==="CSSFontFaceRule",Fr=e=>e.constructor.name==="CSSImportRule",Ur=e=>e.constructor.name==="CSSLayerBlockRule",Z=e=>e.nodeType===1,we=e=>typeof e.className=="object",cn=e=>e.tagName==="image",jr=e=>e.tagName==="use",ge=e=>Z(e)&&typeof e.style!="undefined"&&!we(e),zr=e=>e.nodeType===8,Wr=e=>e.nodeType===3,le=e=>e.tagName==="IMG",Ce=e=>e.tagName==="VIDEO",Vr=e=>e.tagName==="CANVAS",Yr=e=>e.tagName==="TEXTAREA",Gr=e=>e.tagName==="INPUT",Kr=e=>e.tagName==="STYLE",Xr=e=>e.tagName==="SCRIPT",Qr=e=>e.tagName==="SELECT",Jr=e=>e.tagName==="SLOT",Zr=e=>e.tagName==="IFRAME",ea=(...e)=>console.warn(on,...e);function ta(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const je=e=>e.startsWith("data:");function ln(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(ae&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!ae)return e;const n=Ie().implementation.createHTMLDocument(),r=n.createElement("base"),a=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(a),t&&(r.href=t),a.href=e,a.href}function Ie(e){var t;return(t=e&&Z(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const De="http://www.w3.org/2000/svg";function na(e,t,n){const r=Ie(n).createElementNS(De,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function ra(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function aa(e,t="image/png",n=1){try{return await new Promise((r,a)=>{e.toBlob(o=>{o?r(o):a(new Error("Blob is null"))},t,n)})}catch(r){if(Br)return oa(e.toDataURL(t,n));throw r}}function oa(e){var s,c;const[t,n]=e.split(","),r=(c=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?c:void 0,a=window.atob(n),o=a.length,i=new Uint8Array(o);for(let d=0;d<o;d+=1)i[d]=a.charCodeAt(d);return new Blob([i],{type:r})}function dn(e,t){return new Promise((n,r)=>{const a=new FileReader;a.onload=()=>n(a.result),a.onerror=()=>r(a.error),a.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?a.readAsDataURL(e):t==="arrayBuffer"&&a.readAsArrayBuffer(e)})}const sa=e=>dn(e,"dataUrl"),ia=e=>dn(e,"arrayBuffer");function ie(e,t){const n=Ie(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function ye(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:a,onError:o,onWarn:i}=t!=null?t:{},s=typeof e=="string"?ie(e,Ie(a)):e;let c=null,d=null;function l(){n(s),c&&clearTimeout(c),d==null||d()}if(r&&(c=setTimeout(l,r)),Ce(s)){const m=s.currentSrc||s.src;if(!m)return s.poster?ye(s.poster,t).then(n):l();if(s.readyState>=2)return l();const h=l,u=f=>{i==null||i("Failed video load",m,f),o==null||o(f),l()};d=()=>{s.removeEventListener("loadeddata",h),s.removeEventListener("error",u)},s.addEventListener("loadeddata",h,{once:!0}),s.addEventListener("error",u,{once:!0})}else{const m=cn(s)?s.href.baseVal:s.currentSrc||s.src;if(!m)return l();const h=async()=>{if(le(s)&&"decode"in s)try{await s.decode()}catch(f){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||m,f)}l()},u=f=>{i==null||i("Failed image load",s.dataset.originalSrc||m,f),l()};if(le(s)&&s.complete)return h();d=()=>{s.removeEventListener("load",h),s.removeEventListener("error",u)},s.addEventListener("load",h,{once:!0}),s.addEventListener("error",u,{once:!0})}})}async function ca(e,t){ge(e)&&(le(e)||Ce(e)?await ye(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>ye(r,t)))))}const un=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function hn(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let bt=0;function la(e){const t=`${on}[#${bt}]`;return bt++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&ea(...n)}}function da(e){return{cache:e?"no-cache":"force-cache"}}async function tt(e,t){return Hr(e)?e:ua(e,{...t,autoDestruct:!0})}async function ua(e,t){var u,f,p,y,k;const{scale:n=1,workerUrl:r,workerNumber:a=1}=t||{},o=!!(t!=null&&t.debug),i=(u=t==null?void 0:t.features)!=null?u:!0,s=(f=e.ownerDocument)!=null?f:ae?window.document:void 0,c=(y=(p=e.ownerDocument)==null?void 0:p.defaultView)!=null?y:ae?window:void 0,d=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:da((k=t==null?void 0:t.fetch)==null?void 0:k.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:a,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:la(o),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:fn(s),svgDefsElement:s==null?void 0:s.createElementNS(De,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:Or&&r&&a?a:0})].map(()=>{try{const T=new Worker(r);return T.onmessage=async $=>{var x,O,q,A;const{url:L,result:C}=$.data;C?(O=(x=d.get(L))==null?void 0:x.resolve)==null||O.call(x,C):(A=(q=d.get(L))==null?void 0:q.reject)==null||A.call(q,new Error(`Error receiving message from worker: ${L}`))},T.onmessageerror=$=>{var C,x;const{url:L}=$.data;(x=(C=d.get(L))==null?void 0:C.reject)==null||x.call(C,new Error(`Error receiving message from worker: ${L}`))},T}catch(T){return l.log.warn("Failed to new Worker",T),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[ta(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:d,drawImageCount:0,tasks:[],features:i,isEnable:T=>{var $,L;return T==="restoreScrollPosition"?typeof i=="boolean"?!1:($=i[T])!=null?$:!1:typeof i=="boolean"?i:(L=i[T])!=null?L:!0},shadowRoots:[]};l.log.time("wait until load"),await ca(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:m,height:h}=ha(e,l);return l.width=m,l.height=h,l}function fn(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function ha(e,t){let{width:n,height:r}=t;if(Z(e)&&(!n||!r)){const a=e.getBoundingClientRect();n=n||a.width||Number(e.getAttribute("width"))||0,r=r||a.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function fa(e,t){const{log:n,timeout:r,drawImageCount:a,drawImageInterval:o}=t;n.time("image to canvas");const i=await ye(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=ma(e.ownerDocument,t),d=()=>{try{c==null||c.drawImage(i,0,0,s.width,s.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(d(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<a;l++)await new Promise(m=>{setTimeout(()=>{c==null||c.clearRect(0,0,s.width,s.height),d(),m()},l+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function ma(e,t){const{width:n,height:r,scale:a,backgroundColor:o,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*a),s.height=Math.floor(r*a),s.style.width=`${n}px`,s.style.height=`${r}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const c=s.getContext("2d");return c&&o&&(c.fillStyle=o,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function mn(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return ie(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),r=e.getContext("2d"),a=n.getContext("2d");try{return r&&a&&a.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function pa(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return nt(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function ga(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function ya(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return ie(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let a=!0;if(await ye(n,{onError:()=>a=!1,onWarn:t.log.warn}),!a)return e.poster?ie(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const o=r.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const i=o.getContext("2d");i&&i.drawImage(n,0,0,o.width,o.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?ie(e.poster,e.ownerDocument):n}return mn(o,t)}return n}function ba(e,t){return Vr(e)?mn(e,t):Zr(e)?pa(e,t):le(e)?ga(e):Ce(e)?ya(e,t):e.cloneNode(!1)}function va(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${un()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const wa=["width","height","-webkit-text-fill-color"],ka=["stroke","fill"];function pn(e,t,n){const{defaultComputedStyles:r}=n,a=e.nodeName.toLowerCase(),o=we(e)&&a!=="svg",i=o?ka.map(p=>[p,e.getAttribute(p)]).filter(([,p])=>p!==null):[],s=[o&&"svg",a,i.map((p,y)=>`${p}=${y}`).join(","),t].filter(Boolean).join(":");if(r.has(s))return r.get(s);const c=va(n),d=c==null?void 0:c.contentWindow;if(!d)return new Map;const l=d==null?void 0:d.document;let m,h;o?(m=l.createElementNS(De,"svg"),h=m.ownerDocument.createElementNS(m.namespaceURI,a),i.forEach(([p,y])=>{h.setAttributeNS(null,p,y)}),m.appendChild(h)):m=h=l.createElement(a),h.textContent=" ",l.body.appendChild(m);const u=d.getComputedStyle(h,t),f=new Map;for(let p=u.length,y=0;y<p;y++){const k=u.item(y);wa.includes(k)||f.set(k,u.getPropertyValue(k))}return l.body.removeChild(m),r.set(s,f),f}function gn(e,t,n){var s;const r=new Map,a=[],o=new Map;if(n)for(const c of n)i(c);else for(let c=e.length,d=0;d<c;d++){const l=e.item(d);i(l)}for(let c=a.length,d=0;d<c;d++)(s=o.get(a[d]))==null||s.forEach((l,m)=>r.set(m,l));function i(c){const d=e.getPropertyValue(c),l=e.getPropertyPriority(c),m=c.lastIndexOf("-"),h=m>-1?c.substring(0,m):void 0;if(h){let u=o.get(h);u||(u=new Map,o.set(h,u)),u.set(c,[d,l])}t.get(c)===d&&!l||(h?a.push(h):r.set(c,[d,l]))}return r}function Sa(e,t,n,r){var m,h,u,f;const{ownerWindow:a,includeStyleProperties:o,currentParentNodeStyle:i}=r,s=t.style,c=a.getComputedStyle(e),d=pn(e,null,r);i==null||i.forEach((p,y)=>{d.delete(y)});const l=gn(c,d,o);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((m=l.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text"),sn&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((h=l.get("overflow-x"))==null?void 0:h[0])==="hidden"||((u=l.get("overflow-y"))==null?void 0:u[0])==="hidden")&&((f=l.get("text-overflow"))==null?void 0:f[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let p=s.length,y=0;y<p;y++)s.removeProperty(s.item(y));return l.forEach(([p,y],k)=>{s.setProperty(k,p,y)}),l}function $a(e,t){(Yr(e)||Gr(e)||Qr(e))&&t.setAttribute("value",e.value)}const Ea=["::before","::after"],Ta=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function La(e,t,n,r,a){const{ownerWindow:o,svgStyleElement:i,svgStyles:s,currentNodeStyle:c}=r;if(!i||!o)return;function d(l){var $;const m=o.getComputedStyle(e,l);let h=m.getPropertyValue("content");if(!h||h==="none")return;a==null||a(h),h=h.replace(/(')|(")|(counter\(.+\))/g,"");const u=[un()],f=pn(e,l,r);c==null||c.forEach((L,C)=>{f.delete(C)});const p=gn(m,f,r.includeStyleProperties);p.delete("content"),p.delete("-webkit-locale"),(($=p.get("background-clip"))==null?void 0:$[0])==="text"&&t.classList.add("______background-clip--text");const y=[`content: '${h}';`];if(p.forEach(([L,C],x)=>{y.push(`${x}: ${L}${C?" !important":""};`)}),y.length===1)return;try{t.className=[t.className,...u].join(" ")}catch(L){r.log.warn("Failed to copyPseudoClass",L);return}const k=y.join(`
  `);let T=s.get(k);T||(T=[],s.set(k,T)),T.push(`.${u[0]}${l}`)}Ea.forEach(d),n&&Ta.forEach(d)}const vt=new Set(["symbol"]);async function wt(e,t,n,r,a){if(Z(n)&&(Kr(n)||Xr(n))||r.filter&&!r.filter(n))return;vt.has(t.nodeName)||vt.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const o=await nt(n,r,!1,a);r.isEnable("restoreScrollPosition")&&Aa(e,o),t.appendChild(o)}async function kt(e,t,n,r){var o;let a=e.firstChild;Z(e)&&e.shadowRoot&&(a=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=a;i;i=i.nextSibling)if(!zr(i))if(Z(i)&&Jr(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let c=0;c<s.length;c++)await wt(e,t,s[c],n,r)}else await wt(e,t,i,n,r)}function Aa(e,t){if(!ge(e)||!ge(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:a}=t.style,o=new DOMMatrix(a),{a:i,b:s,c,d}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-r,-n),o.a=i,o.b=s,o.c=c,o.d=d,t.style.transform=o.toString()}function Ma(e,t){const{backgroundColor:n,width:r,height:a,style:o}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),r&&i.setProperty("width",`${r}px`,"important"),a&&i.setProperty("height",`${a}px`,"important"),o)for(const s in o)i[s]=o[s]}const xa=/^[\w-:]+$/;async function nt(e,t,n=!1,r){var d,l,m,h;const{ownerDocument:a,ownerWindow:o,fontFamilies:i,onCloneEachNode:s}=t;if(a&&Wr(e))return r&&/\S/.test(e.data)&&r(e.data),a.createTextNode(e.data);if(a&&o&&Z(e)&&(ge(e)||we(e))){const u=await ba(e,t);if(t.isEnable("removeAbnormalAttributes")){const $=u.getAttributeNames();for(let L=$.length,C=0;C<L;C++){const x=$[C];xa.test(x)||u.removeAttribute(x)}}const f=t.currentNodeStyle=Sa(e,u,n,t);n&&Ma(u,t);let p=!1;if(t.isEnable("copyScrollbar")){const $=[(d=f.get("overflow-x"))==null?void 0:d[0],(l=f.get("overflow-y"))==null?void 0:l[0]];p=$.includes("scroll")||($.includes("auto")||$.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const y=(m=f.get("text-transform"))==null?void 0:m[0],k=hn((h=f.get("font-family"))==null?void 0:h[0]),T=k?$=>{y==="uppercase"?$=$.toUpperCase():y==="lowercase"?$=$.toLowerCase():y==="capitalize"&&($=$[0].toUpperCase()+$.substring(1)),k.forEach(L=>{let C=i.get(L);C||i.set(L,C=new Set),$.split("").forEach(x=>C.add(x))})}:void 0;return La(e,u,p,t,T),$a(e,u),Ce(e)||await kt(e,u,t,T),await(s==null?void 0:s(u)),u}const c=e.cloneNode(!1);return await kt(e,c,t),await(s==null?void 0:s(c)),c}function Ca(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Ia(e){const{url:t,timeout:n,responseType:r,...a}=e,o=new AbortController,i=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...a}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(r){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(sa);default:return s.text()}}).finally(()=>clearTimeout(i))}function be(e,t){const{url:n,requestType:r="text",responseType:a="text",imageDom:o}=t;let i=n;const{timeout:s,acceptOfImage:c,requests:d,fetchFn:l,fetch:{requestInit:m,bypassingCache:h,placeholderImage:u},font:f,workers:p,fontFamilies:y}=e;r==="image"&&(Me||et)&&e.drawImageCount++;let k=d.get(n);if(!k){h&&h instanceof RegExp&&h.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const T=r.startsWith("font")&&f&&f.minify,$=new Set;T&&r.split(";")[1].split(",").forEach(O=>{y.has(O)&&y.get(O).forEach(q=>$.add(q))});const L=T&&$.size,C={url:i,timeout:s,responseType:L?"arrayBuffer":a,headers:r==="image"?{accept:c}:void 0,...m};k={type:r,resolve:void 0,reject:void 0,response:null},k.response=(async()=>{if(l&&r==="image"){const x=await l(n);if(x)return x}return!Me&&n.startsWith("http")&&p.length?new Promise((x,O)=>{p[d.size&p.length-1].postMessage({rawUrl:n,...C}),k.resolve=x,k.reject=O}):Ia(C)})().catch(x=>{if(d.delete(n),r==="image"&&u)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof u=="string"?u:u(o);throw x}),d.set(n,k)}return k.response}async function yn(e,t,n,r){if(!bn(e))return e;for(const[a,o]of Da(e,t))try{const i=await be(n,{url:o,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(Na(a),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",a,i)}return e}function bn(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const vn=/url\((['"]?)([^'"]+?)\1\)/g;function Da(e,t){const n=[];return e.replace(vn,(r,a,o)=>(n.push([o,ln(o,t)]),r)),n.filter(([r])=>!je(r))}function Na(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const _a=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Ra(e,t){return _a.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((Me||et)&&t.drawImageCount++,yn(r,null,t,!0).then(a=>{!a||r===a||e.setProperty(n,a,e.getPropertyPriority(n))}))}).filter(Boolean)}function qa(e,t){if(le(e)){const n=e.currentSrc||e.src;if(!je(n))return[be(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(Me||et)&&t.drawImageCount++}else if(we(e)&&!je(e.href.baseVal)){const n=e.href.baseVal;return[be(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function Oa(e,t){var s;const{ownerDocument:n,svgDefsElement:r}=t,a=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!a)return[];const[o,i]=a.split("#");if(i){const c=`#${i}`,d=t.shadowRoots.reduce((l,m)=>l!=null?l:m.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(o&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(d)return r==null||r.appendChild(d.cloneNode(!0)),[];if(o)return[be(t,{url:o,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function wn(e,t){const{tasks:n}=t;Z(e)&&((le(e)||cn(e))&&n.push(...qa(e,t)),jr(e)&&n.push(...Oa(e,t))),ge(e)&&n.push(...Ra(e.style,t)),e.childNodes.forEach(r=>{wn(r,t)})}async function Ba(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:a,fontCssTexts:o,tasks:i,font:s}=t;if(!(!n||!r||!a.size))if(s&&s.cssText){const c=$t(s.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(u=>{try{return"cssRules"in u&&!!u.cssRules.length}catch(f){return t.log.warn(`Error while reading CSS rules from ${u.href}`,f),!1}}),d=n.implementation.createHTMLDocument(""),l=d.createElement("style");d.head.appendChild(l);const m=l.sheet;await Promise.all(c.flatMap(u=>Array.from(u.cssRules).map(async f=>{if(Fr(f)){const p=f.href;let y="";try{y=await be(t,{url:p,requestType:"text",responseType:"text"})}catch(T){t.log.warn(`Error fetch remote css import from ${p}`,T)}const k=y.replace(vn,(T,$,L)=>T.replace(L,ln(L,p)));for(const T of Pa(k))try{m.insertRule(T,m.cssRules.length)}catch($){t.log.warn("Error inserting rule from remote css import",{rule:T,error:$})}}}))),m.cssRules.length&&c.push(m);const h=[];c.forEach(u=>{ze(u.cssRules,h)}),h.filter(u=>{var f;return Pr(u)&&bn(u.style.getPropertyValue("src"))&&((f=hn(u.style.getPropertyValue("font-family")))==null?void 0:f.some(p=>a.has(p)))}).forEach(u=>{const f=u,p=o.get(f.cssText);p?r.appendChild(n.createTextNode(`${p}
`)):i.push(yn(f.cssText,f.parentStyleSheet?f.parentStyleSheet.href:null,t).then(y=>{y=$t(y,t),o.set(f.cssText,y),r.appendChild(n.createTextNode(`${y}
`))}))})}}const Ha=/(\/\*[\s\S]*?\*\/)/g,St=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Pa(e){if(e==null)return[];const t=[];let n=e.replace(Ha,"");for(;;){const o=St.exec(n);if(!o)break;t.push(o[0])}n=n.replace(St,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,a=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=r.exec(n);if(o)a.lastIndex=r.lastIndex;else if(o=a.exec(n),o)r.lastIndex=a.lastIndex;else break;t.push(o[0])}return t}const Fa=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Ua=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function $t(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(Ua,a=>{for(;;){const[o,,i]=Fa.exec(a)||[];if(!i)return"";if(i===r)return`src: ${o};`}}):e}function ze(e,t=[]){for(const n of Array.from(e))Ur(n)?t.push(...ze(n.cssRules)):"cssRules"in n?ze(n.cssRules,t):t.push(n);return t}const ja=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function za(e){return ja.test(e.innerHTML)}async function Wa(e,t){const n=await tt(e,t);if(Z(n.node)&&we(n.node)&&!za(n.node))return n.node;const{ownerDocument:r,log:a,tasks:o,svgStyleElement:i,svgDefsElement:s,svgStyles:c,font:d,progress:l,autoDestruct:m,onCloneNode:h,onEmbedNode:u,onCreateForeignObjectSvg:f}=n;a.time("clone node");const p=await nt(n.node,n,!0);if(i&&r){let L="";c.forEach((C,x)=>{L+=`${C.join(`,
`)} {
  ${x}
}
`}),i.appendChild(r.createTextNode(L))}a.timeEnd("clone node"),await(h==null?void 0:h(p)),d!==!1&&Z(p)&&(a.time("embed web font"),await Ba(p,n),a.timeEnd("embed web font")),a.time("embed node"),wn(p,n);const y=o.length;let k=0;const T=async()=>{for(;;){const L=o.pop();if(!L)break;try{await L}catch(C){n.log.warn("Failed to run task",C)}l==null||l(++k,y)}};l==null||l(k,y),await Promise.all([...Array.from({length:4})].map(T)),a.timeEnd("embed node"),await(u==null?void 0:u(p));const $=Va(p,n);return s&&$.insertBefore(s,$.children[0]),i&&$.insertBefore(i,$.children[0]),m&&Ca(n),await(f==null?void 0:f($)),$}function Va(e,t){const{width:n,height:r}=t,a=na(n,r,e.ownerDocument),o=a.ownerDocument.createElementNS(a.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),a.appendChild(o),a}async function Ya(e,t){var i;const n=await tt(e,t),r=await Wa(n),a=ra(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=fn(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(De,"defs"),n.svgStyles.clear());const o=ie(a,r.ownerDocument);return await fa(o,n)}async function Ga(e,t){const n=await tt(e,t),{log:r,type:a,quality:o,dpi:i}=n,s=await Ya(n);r.time("canvas to blob");const c=await aa(s,a,o);if(["image/png","image/jpeg"].includes(a)&&i){const d=await ia(c.slice(0,33));let l=new Uint8Array(d);return a==="image/png"?l=qr(l,i):a==="image/jpeg"&&(l=Dr(l,i)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:a})}return r.timeEnd("canvas to blob"),c}let z=null,Et=null;function te(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!z||!document.body.contains(z))&&(z=document.createElement("div"),z.id="app-toast",z.className="app-toast",z.setAttribute("role","status"),z.setAttribute("aria-live","polite"),document.body.appendChild(z)),z.textContent=n,z.offsetWidth,z.classList.add("visible"),clearTimeout(Et),Et=setTimeout(()=>{z&&z.classList.remove("visible")},t))}function We(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function Ka(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function kn(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),a=Math.max(1,Math.round(r.width||e.offsetWidth||0)),o=Math.max(1,Math.round(r.height||e.offsetHeight||0)),s=await Ga(e,{width:a,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([s],t,{type:"image/png"});return{blob:s,file:c}}function Sn(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Ve(e,{title:t="",text:n="",downloadName:r}={}){const a=r||e.name||"file";if(Ka())try{const i=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(Sn(e,a),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function $n(e,t,{title:n="",text:r="",downloadName:a}={}){const o=a||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return Sn(t,o),"downloaded"}catch{return"failed"}}function Ye(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&te(r)}function En(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&te(n)}let Se=null;function Ge(e={}){return Se&&Se(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",a=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${a}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const c=m=>{s||(s=!0,Se=null,n.classList.remove("visible"),document.removeEventListener("keydown",d),setTimeout(()=>n.remove(),200),t(m))},d=m=>{m.key==="Escape"?c(!1):m.key==="Enter"&&(m.preventDefault(),c(!0))};Se=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",m=>{m.target===n&&c(!1)}),document.addEventListener("keydown",d);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const Tt=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Xa=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],qe=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Lt=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],At="M6 15l6-6 6 6",Mt="M6 9l6 6 6-6";async function Qa(e,t,n){const r=document.getElementById(e);if(!r)return;const a=new Date,o={year:Number.isInteger(t)?t:a.getFullYear(),month:Number.isInteger(n)?n:a.getMonth(),view:"days",expanded:!1,weekOnly:!1};let i=null,s=null,c=0,d=!1;r.innerHTML=`
        <div class="calendar-section" id="schedule">
            <div class="calendar-header">
                <div class="cal-nav">
                    <button class="cal-nav-btn" id="calPrev" type="button" aria-label="Предыдущий месяц">‹</button>
                    <h2 class="cal-month-label" id="calMonth"></h2>
                    <button class="cal-nav-btn" id="calNext" type="button" aria-label="Следующий месяц">›</button>
                    <button type="button" class="icon-btn calendar-export-icon" id="calAddAll"
                            title="Добавить всё в календарь" aria-label="Добавить всё в календарь" disabled>
                        ${ur}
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
        </div>`;const l=r.querySelector("#calendar-content"),m=r.querySelector("#calMonth"),h=r.querySelectorAll(".view-btn"),u=r.querySelector("#calAddAll");h.forEach(g=>g.addEventListener("click",()=>{o.view=g.dataset.view,h.forEach(v=>{const b=v===g;v.classList.toggle("active",b),v.setAttribute("aria-pressed",b?"true":"false")}),O()})),r.querySelector("#calPrev").addEventListener("click",()=>f(-1)),r.querySelector("#calNext").addEventListener("click",()=>f(1)),u&&u.addEventListener("click",C);function f(g){let v=o.month+g,b=o.year;v<0?(v=11,b-=1):v>11&&(v=0,b+=1),o.month=v,o.year=b,o.expanded=!1,x()}function p(g){return String(g).padStart(2,"0")}function y(g,v){if(!Array.isArray(v)||!v.length)return!1;const b=Date.now();return v.some(w=>{const{time:E}=en(w);return xe(o.year,o.month,g,E).getTime()>b})}function k(){return!i||!i.days?!1:Object.keys(i.days).some(g=>{const v=i.days[g];return v&&y(Number(g),v.services)})}function T(){const g=[];if(!i||!i.days)return g;const v=new Date,b=new Date(v.getFullYear(),v.getMonth(),v.getDate()).getTime();return Object.keys(i.days).map(Number).sort((w,E)=>w-E).forEach(w=>{if(new Date(o.year,o.month,w).getTime()<b)return;const M=i.days[w];M&&Array.isArray(M.services)&&M.services.length&&g.push(...yt(o.year,o.month,w,M.services))}),g}function $(g,v,b){return`<button type="button" class="icon-btn ${g}" data-alarm-day="${v}" title="Добавить в календарь" aria-label="${b||"Добавить в календарь"}">${Zt}</button>`}async function L(g,v){const b=i&&i.days?i.days[g]:null;if(!b||!Array.isArray(b.services)||!b.services.length)return;const w=yt(o.year,o.month,g,b.services);if(!(!w.length||!await Ge())){v&&(v.disabled=!0);try{const M=Ue(w),_=`sluzhba-${o.year}-${p(o.month+1)}-${p(g)}.ics`,P=We(M,_),D=await Ve(P,{title:"Богослужение",text:"Богослужение",downloadName:_});Ye(D,{calendar:!0})}catch(M){console.error("[Calendar] Не удалось собрать .ics дня:",M),te("Не удалось сохранить файл")}finally{v&&(v.disabled=!1)}}}async function C(){const g=T();if(!(!g.length||!await Ge())){u&&(u.disabled=!0);try{const b=Ue(g),w=`raspisanie-${o.year}-${p(o.month+1)}.ics`,E=We(b,w),M=await Ve(E,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:w});Ye(M,{calendar:!0})}catch(b){console.error("[Calendar] Не удалось собрать .ics месяца:",b),te("Не удалось сохранить файл")}finally{u&&(u.disabled=!k())}}}async function x(){if(l.innerHTML='<p class="cal-loading">Загрузка…</p>',m.textContent=`${Lt[o.month]} ${o.year}`,i=await Fe(o.year,o.month),i&&i.month&&(m.textContent=i.month),u&&(u.disabled=!k()),i&&i.days){const g=new Date;if(g.getFullYear()===o.year&&g.getMonth()===o.month)s=g.getDate();else{const b=Object.keys(i.days).map(Number).sort((w,E)=>w-E);s=b.length?b[0]:1}}else s=null;O()}function O(){if(!i||!i.days){l.innerHTML=`<div class="cal-empty">Расписание на ${Lt[o.month].toLowerCase()} ${o.year} пока не опубликовано.</div>`;return}o.view==="days"?lt():qn()}function q(){return!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches)}function A(g=!0){const v=l.querySelector(".calendar-grid-with-weeks");if(!v)return;const b=v.querySelector(".calendar-weeks-viewport"),w=v.querySelector(".calendar-weeks"),E=w&&w.children[c];if(!b||!w||!E)return;if(!q()){b.style.height="",w.style.transform="";return}const M=o.weekOnly;if(!M&&!g){b.style.height="",w.style.transform="";return}const _=M?E.offsetHeight:w.offsetHeight;g||(b.style.transition="none"),g&&M&&!b.style.height&&(b.style.height=`${w.offsetHeight}px`,b.getBoundingClientRect()),b.style.height=`${_}px`,w.style.transform=`translateY(${M?-E.offsetTop:0}px)`,g||requestAnimationFrame(()=>{b.style.transition=""})}function N(g){if(g===o.weekOnly)return;o.weekOnly=g;const v=l.querySelector(".calendar-grid-with-weeks");v&&v.classList.toggle("is-week",g);const b=l.querySelector("#calWeekToggle");if(b){b.setAttribute("aria-expanded",g?"false":"true"),b.setAttribute("aria-label",g?"Показать весь месяц":"Свернуть календарь до недели");const w=b.querySelector(".cal-week-toggle-icon path");w&&w.setAttribute("d",g?Mt:At)}A(!0)}function I(g){const w=(7-new Date(o.year,o.month,g).getDay())%7;return g+w}function S(g){const v=F(I(g));return v?v.replace("-я",""):""}function F(g){if(!i.weeks)return"";const v=i.weeks[g];if(!v)return"";const b=v.match(/(\d+)-я/);return b?`${b[1]}-я`:""}function W(g){if(!i.weeks)return"";const v=i.weeks[I(g)];return v?v.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function de(){var w;const g=new Date;if(g.getFullYear()!==o.year||g.getMonth()!==o.month)return null;const v=Object.keys(i.days).map(Number).filter(E=>Array.isArray(i.days[E].services)&&i.days[E].services.length).sort((E,M)=>E-M);if(!v.length)return null;const b=g.getDate();return v.includes(b)?b:(w=v.find(E=>E>b))!=null?w:v[v.length-1]}function Rn(g,v){const w=new Date(o.year,o.month,g).getDay();let E="day-cell";(w===0||w===6)&&(E+=" weekend"),w===0&&(E+=" sunday");const M=i.days[g];M&&M.type==="feast"&&(E+=" feast-day"),g===v&&(E+=" today"),s===g&&(E+=" selected");let _=`<div class="${E}" data-day="${g}">`;return _+=`<div class="day-number">${g}</div>`,M&&M.services&&(_+='<div class="day-services">',M.services.forEach(P=>{let D="dot-default",R="М";P.includes("Литургия")?(D="dot-liturgy",R="Л"):P.includes("Всенощное")?(D="dot-vigil",R="В"):P.includes("Заупокойная")&&(D="dot-default",R="З");const H=P.match(/\d{1,2}:\d{2}/),U=H?H[0]:"";_+=`<div class="service-item"><span class="dot ${D}"></span><span class="service-time">${U}<span class="service-abbr"> ${R}</span></span></div>`}),_+="</div>"),_+="</div>",_}function qn(){const g=o.year,v=o.month,b=new Date(g,v+1,0).getDate(),w=new Date(g,v,1).getDay(),E=w===0?6:w-1,M=new Date,_=M.getFullYear()===g&&M.getMonth()===v?M.getDate():null,P=Tt.map((B,Y)=>`<div class="weekday${Y>=5?" weekend":""}">${B}</div>`).join(""),D=E+b,R=Math.ceil(D/7),H=new Date(g,v,0).getDate();let U="";for(let B=0;B<R;B++){let Y="";for(let X=0;X<7;X++){const j=B*7+X-E+1;if(j>=1&&j<=b)Y+=Rn(j,_);else{const Ne=j<1?-1:1,ue=j<1?H+j:j-b,ne=new Date(g,v+Ne,ue),oe=`Перейти к ${ue} ${qe[ne.getMonth()]} ${ne.getFullYear()}`;Y+=`<div class="day-cell day-cell--other" data-month-shift="${Ne}" role="button" tabindex="0" aria-label="${oe}"><div class="day-number">${ue}</div></div>`}}U+=`<div class="calendar-week">${Y}</div>`}c=s?Math.floor((E+s-1)/7):0,l.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${o.weekOnly?" is-week":""}">
                        <div class="calendar-weekdays">${P}</div>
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
                            <path d="${o.weekOnly?Mt:At}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,it(l.querySelector("#selected-day-card-container")),On();const G=l.querySelector(".calendar-weeks");G&&G.children[c]&&G.children[c].classList.add("is-active"),l.querySelectorAll(".day-cell[data-day]").forEach(B=>{B.addEventListener("click",()=>{st(parseInt(B.dataset.day,10))})});const K=l.querySelector(".calendar-weeks-viewport");K&&K.addEventListener("transitionend",B=>{B.propertyName==="height"&&!o.weekOnly&&(K.style.height="")}),A(!1);const V=l.querySelector("#calWeekToggle");V&&V.addEventListener("click",()=>N(!o.weekOnly)),l.querySelectorAll(".day-cell--other[data-month-shift]").forEach(B=>{const Y=Number(B.dataset.monthShift),X=()=>f(Y);B.addEventListener("click",X),B.addEventListener("keydown",j=>{(j.key==="Enter"||j.key===" ")&&(j.preventDefault(),X())})})}function On(){if(d)return;const g=l.querySelector("#selected-day-card-container");if(!g)return;d=!0;let v=0,b=0,w=!1,E=!1;const M=R=>{if(R.touches.length!==1){w=!1;return}const H=R.touches[0];v=H.clientX,b=H.clientY,w=!0,E=!1},_=R=>{if(!w||R.touches.length!==1)return;const H=R.touches[0],U=H.clientX-v,G=H.clientY-b;Math.abs(G)>Math.abs(U)&&Math.abs(G)>10&&(w=!1)},P=R=>{if(!w||E)return;const H=R.changedTouches[0];if(w=!1,!H)return;const U=H.clientX-v,G=H.clientY-b;if(Math.abs(U)<60||Math.abs(U)<Math.abs(G)*1.4)return;const K=R.target;K&&K.closest&&K.closest("a, button")||(E=!0,U<0?ot(1):ot(-1),setTimeout(()=>{E=!1},350))},D=()=>{w=!1};g.addEventListener("touchstart",M,{passive:!0}),g.addEventListener("touchmove",_,{passive:!0}),g.addEventListener("touchend",P),g.addEventListener("touchcancel",D)}function ot(g){if(!i||!i.days)return;const v=new Date(o.year,o.month+1,0).getDate(),w=(s!=null?s:1)+g;w<1||w>v||st(w)}function st(g){if(!i||!i.days)return;s=g,l.querySelectorAll(".day-cell[data-day]").forEach(E=>{E.classList.toggle("selected",Number(E.dataset.day)===g)});const v=l.querySelector(".calendar-weeks"),b=l.querySelector(`.day-cell[data-day="${g}"]`),w=b?b.closest(".calendar-week"):null;if(v&&w){const E=Array.prototype.indexOf.call(v.children,w);E>=0&&E!==c&&(c=E,[...v.children].forEach((M,_)=>M.classList.toggle("is-active",_===E)),A(!1))}it(l.querySelector("#selected-day-card-container"))}function it(g,{animate:v=!0}={}){const b=s!=null?i.days[s]:null;let w=g.querySelector(".selected-day-card");const E=!w;w||(w=document.createElement("div"),w.className="selected-day-card");let M="";if(!b)M=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const _=new Date(o.year,o.month,s);let P="";Array.isArray(b.services)&&b.services.forEach(V=>{const B=V.match(/\d{1,2}:\d{2}/),Y=B?B[0]:"",X=(B?V.replace(B[0],""):V).trim();P+=`
                        <div class="card-service-item">
                            <span class="dot ${ct(V)}"></span>
                            <span class="card-service-name">${X}</span>
                            ${Y?`<span class="card-service-time">${Y}</span>`:""}
                        </div>`});const D=S(s)?`Неделя ${S(s)}-я`:"",R=D?`<div class="card-week">${D}</div>`:"",H=b.saint?`<div class="card-saint">${b.saint}</div>`:"";let U="";b.notes&&b.notes.length>0&&(U=`<div class="card-notes">${b.notes.map(V=>`<p>${V}</p>`).join("")}</div>`);const K=y(s,b.services)?$("card-alarm-btn",s,"Добавить службы дня в календарь"):"";M=`
                <div class="card-header">
                    <div class="card-header-main">
                        <div class="card-date">${s} ${qe[o.month]}</div>
                        <div class="card-weekday">${Xa[_.getDay()]}</div>
                    </div>
                    ${K}
                </div>
                <div class="card-body">
                    <div class="card-services">${P}</div>
                    ${R}
                    ${H}
                    ${U}
                </div>`}w.innerHTML=M,w.querySelectorAll(".card-alarm-btn").forEach(_=>{_.addEventListener("click",()=>L(Number(_.dataset.alarmDay),_))}),E&&(g.innerHTML="",g.appendChild(w)),v?w.classList.contains("visible")||requestAnimationFrame(()=>w.classList.add("visible")):w.classList.add("visible")}function ct(g){return g.includes("Литургия")?"dot-liturgy":g.includes("Всенощное")?"dot-vigil":"dot-default"}const Bn=7;function lt(){const g=new Date(o.year,o.month+1,0).getDate(),v=de(),b=Object.keys(i.days).map(Number).filter(D=>D>=1&&D<=g).sort((D,R)=>D-R),w=b.length>Bn,E=new Date,M=new Date(E.getFullYear(),E.getMonth(),E.getDate());let _=`<div class="schedule-list${o.expanded?" is-expanded":""}">`;b.forEach(D=>{const R=i.days[D];if(!R)return;const H=new Date(o.year,o.month,D),U=Tt[(H.getDay()+6)%7],G=R.type==="feast",K=H.getDay()===0,V=D===v,B=W(D),Y=H<M,X=Array.isArray(R.services)?R.services:[],j=X.map(oe=>{const ke=oe.match(/\d{1,2}:\d{2}/),ut=ke?ke[0]:"",Hn=(ke?oe.replace(ke[0],""):oe).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${ct(oe)}"></span>
                        <span class="schedule-service-name">${Hn}</span>
                        ${ut?`<span class="schedule-service-time">${ut}</span>`:""}
                    </div>`}).join(""),ue=y(D,X)?$("schedule-alarm-btn",D,`Добавить службы ${D} ${qe[o.month]} в календарь`):"",ne=["schedule-row"];G&&ne.push("feast-day"),K&&ne.push("sunday"),V?ne.push("current-day"):Y&&ne.push("is-past"),_+=`
                <div class="${ne.join(" ")}" data-day="${D}"${V?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(D).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${U})</span>
                        ${ue}
                    </div>
                    <div class="schedule-saints">
                        ${B?`<div class="schedule-week">${B}</div>`:""}
                        ${R.saint||""}
                    </div>
                    <div class="schedule-services">${j}</div>
                </div>`}),_+="</div>",w&&(_+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${o.expanded}">
                        ${o.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),l.innerHTML=_;const P=l.querySelector("#scheduleExpand");P&&P.addEventListener("click",()=>{o.expanded=!o.expanded,lt()}),l.querySelectorAll(".schedule-alarm-btn").forEach(D=>{D.addEventListener("click",R=>{R.stopPropagation(),L(Number(D.dataset.alarmDay),D)})}),requestAnimationFrame(dt)}function dt(){if(o.view!=="days"||o.expanded)return;const g=l.querySelector(".schedule-list"),v=l.querySelector(".schedule-row.current-day");if(!g||!v)return;const b=g.getBoundingClientRect(),w=window.innerHeight||document.documentElement.clientHeight;if(!b.height||b.top>=w||b.bottom<=0)return;const E=v.getBoundingClientRect(),M=E.top-b.top+g.scrollTop-(g.clientHeight-E.height)/2,_=Math.max(0,g.scrollHeight-g.clientHeight),P=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);g.scrollTo({top:Math.max(0,Math.min(M,_)),behavior:P?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(v=>{v.some(b=>b.isIntersecting)&&requestAnimationFrame(dt)},{threshold:.15}).observe(r),x()}async function Ja(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const d=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(n=d[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const r="toprotor@protonmail.com",a=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(Kt("./assets/icons/contacts-icons.svg","icon-vk"))})}const Za={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},xt=50;async function eo(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Jn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,a)=>{const o=Za[r.id]||"";return`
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
                        ${no(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,to(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const a=r.closest(".history-period"),o=r.closest(".history-period-media");o&&o.remove(),a&&a.classList.add("history-period--no-media")})})}}function to(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),a=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;o=s,t.forEach((d,l)=>{const m=l===s;d.classList.toggle("active",m),d.setAttribute("aria-pressed",m?"true":"false")}),n.forEach((d,l)=>{d.hidden=l!==s}),r&&(r.disabled=s===0),a&&(a.disabled=s===n.length-1);const c=t[s];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,c)=>{s.addEventListener("click",()=>i(c))}),r&&r.addEventListener("click",()=>i(o-1)),a&&a.addEventListener("click",()=>i(o+1)),r&&(r.disabled=o===0),a&&(a.disabled=o===n.length-1),n.forEach(s=>{let c=null,d=null;s.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,d=null;return}c=l.touches[0].clientX,d=l.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",l=>{if(c===null)return;const m=l.changedTouches&&l.changedTouches[0],h=m?m.clientX-c:0,u=m?m.clientY-d:0;c=null,d=null,!(Math.abs(u)>Math.abs(h))&&(h<=-xt?i(o+1):h>=xt&&i(o-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{c=null,d=null},{passive:!0})})}function no(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function ro(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await rr(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(o=>/настоятел/i.test(o.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${ao(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${oo(r)}
            </div>
        </article>
    `;const a=e.querySelector(".rector-photo img");a&&a.addEventListener("error",()=>{const o=document.createElement("div");o.className="rector-photo rector-photo--placeholder",o.textContent="✥";const i=a.closest(".rector-photo");i&&i.replaceWith(o)})}function ao(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function oo(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function so(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Zn(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((a,o)=>(a.level||0)-(o.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(co).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(a=>{a.addEventListener("error",()=>{const o=a.closest(".hierarchy-step-photo");o&&o.remove()})})}function io(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function co(e){const t=io(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function lo(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await er(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],a=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const o=uo(t.image);e.innerHTML=`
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
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const s=()=>{const c=i.closest(".patron-media");c&&c.remove()};if(i.complete&&i.naturalWidth===0){s();return}i.addEventListener("error",s)})}function uo(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const ho=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],fo={history:eo,rector:ro,hierarchy:so,patron:lo};function mo(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${ho.map(c=>`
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),a=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const d=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){d();return}c.addEventListener("error",d)});const i=()=>{r.hidden=!0,n.hidden=!1,delete a.dataset.tab,a.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=c=>{const d=fo[c];d&&(n.hidden=!0,r.hidden=!1,a.dataset.tab=c,a.innerHTML="",d(a),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>s(c.dataset.section))}),o.addEventListener("click",i)}async function po(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Qe(),Vt()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const a=r&&r.schedule_info,o=a&&a.title?String(a.title):"",i=a&&Array.isArray(a.items)?a.items.filter(c=>c&&(c.name||c.time)):[];o&&i.length&&`${o}${i.map(c=>{const d=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${d}${d&&l?" — ":""}${l}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function go(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(a=>a&&typeof a.url=="string"&&a.url.trim()).map(a=>({label:typeof a.label=="string"&&a.label.trim()?a.label.trim():"Открыть 3D-тур",url:a.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function yo(e){var I;const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Qe(),Vt()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const a=n.working_hours.map(S=>`<li>${S}</li>`).join(""),o=r&&r.schedule_info,i=o&&o.title?String(o.title):"",s=o&&Array.isArray(o.items)?o.items.filter(S=>S&&(S.name||S.time)):[],c=i&&s.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${i}</h3>
                <ul class="contacts-schedule-list">
                    ${s.map(S=>{const F=S.name?`<strong>${S.name}</strong>`:"",W=S.time?String(S.time):"";return`<li class="contacts-schedule-item">${F}${F&&W?" — ":""}${W}</li>`}).join("")}
                </ul>
            </div>`:"",d="55.828678, 38.201837",[l,m]=d.split(",").map(S=>S.trim()),h=`https://yandex.ru/map-widget/v1/?ll=${m}%2C${l}&z=16&pt=${m},${l}&l=map`,u=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${d}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${d}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${m},${l}`}],f=go(n),p=`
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
                <a href="https://yandex.ru/maps/?pt=${m},${l}&z=16&l=map"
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
        </div>`,y=`
        <div class="route-sheet" id="routeSheet" role="dialog" aria-modal="true" aria-label="Открыть маршрут" hidden>
            <div class="route-sheet-backdrop" data-close-route></div>
            <div class="route-sheet-panel" role="document">
                <div class="route-sheet-handle" aria-hidden="true"></div>
                <h3 class="route-sheet-title">Открыть маршрут</h3>
                <div class="route-sheet-options">
                    ${u.map(S=>`
                        <a href="${S.url}" target="_blank" rel="noopener" class="route-option">
                            ${S.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,k=f?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${f.title}</p>
            <p class="action-menu-text">${f.description}</p>
            <div class="action-options">
                ${f.links.map(S=>`<a href="${S.url}" target="_blank" rel="noopener" class="action-option">${S.label}</a>`).join("")}
            </div>
        </div>`:"";t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${n.title}</h2>

                <!-- Адрес и карта — в начале страницы -->
                <div class="contacts-location">
                    <h3 class="contacts-section-title">Адрес храма</h3>
                    <p class="contacts-address">${n.address}</p>
                    ${p}
                    ${f?`
                    <div class="contacts-actions">
                        <div class="contacts-actions-btns">
                            <button type="button" class="action-btn" id="tourToggle" aria-expanded="false" aria-controls="tourMenu">
                                <span>Виртуальный 3D-тур</span>
                                <span class="action-btn-caret" aria-hidden="true"></span>
                            </button>
                        </div>
                        ${k}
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
                            ${(I=n.social)!=null&&I.vk?`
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
        ${y}
    `;const T="./assets/icons/contacts-icons.svg",$=document.getElementById("social-vk");$&&$.appendChild(Kt(T,"icon-vk","icon-social-small"));const L=t.querySelector(".contacts-actions"),C=Array.from(t.querySelectorAll(".action-btn")),x=(S=null)=>{C.forEach(F=>{if(F===S)return;const W=document.getElementById(F.getAttribute("aria-controls"));W&&W.classList.remove("open"),F.classList.remove("is-open"),F.setAttribute("aria-expanded","false")})};C.forEach(S=>{const F=document.getElementById(S.getAttribute("aria-controls"));F&&S.addEventListener("click",W=>{W.stopPropagation();const de=!F.classList.contains("open");x(S),F.classList.toggle("open",de),S.classList.toggle("is-open",de),S.setAttribute("aria-expanded",String(de))})}),L&&document.addEventListener("click",S=>{L.contains(S.target)||x()}),document.addEventListener("keydown",S=>{S.key==="Escape"&&x()});const O=t.querySelector("#routeBtn"),q=t.querySelector("#routeSheet"),A=()=>{q&&(q.hidden=!1,requestAnimationFrame(()=>q.classList.add("open")),O&&O.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},N=()=>{q&&(q.classList.remove("open"),O&&O.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{q&&!q.classList.contains("open")&&(q.hidden=!0)},250))};O==null||O.addEventListener("click",S=>{S.stopPropagation(),A()}),t.querySelectorAll("[data-close-route]").forEach(S=>{S.addEventListener("click",N)}),document.addEventListener("keydown",S=>{S.key==="Escape"&&q&&!q.hidden&&N()})}function Ke(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(s=>`<li>${s}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const a=n.querySelector(".modal-close"),o=n.querySelector(".info-btn"),i=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};a.addEventListener("click",i),o.addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}function bo(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function vo(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return bo(t)}async function Tn(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const a=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([a]),!0}catch{}return vo(r)}const re={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},wo="Скопировано",Ct=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Jt}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Сохранить как фото" aria-label="Сохранить цитату как фото">
            ${Qt}
        </button>
    </div>`;async function ko(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=s=>{var c,d;(c=s.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>So(s,n)),(d=s.querySelector(".quote-share-btn"))==null||d.addEventListener("click",()=>Eo(s))},a=s=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Ct}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},r(c))},o=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Ct}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${re.text}</blockquote>
                <cite class="quote-fallback-source">${re.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:re.text,link:re.link,title:re.source}},r(s))};let i=null;try{i=await sr()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?a(i):o()}function So(e,t){const n=$o(e,t),r=`<blockquote>${It(n.text)}</blockquote><p><em>${It(n.source)}</em></p>`,a=`> ${n.text}

_${n.source}_`;Tn(r,a).then(o=>{te(o?wo:"Не удалось скопировать")})}function $o(e,t){if(t&&t.isFallback)return{text:re.text,source:re.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",a="";if(n){const o=Array.from(n.children).filter(i=>(i.innerText||"").trim());o.length>=2?(r=o[0].innerText.trim(),a=o.slice(1).map(i=>i.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!a){const o=t&&t.data&&t.data.title;a=o&&o.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:a}}function It(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function Eo(e){const t=e.querySelector(".quote-share-btn");t&&(t.disabled=!0);try{const{blob:n,file:r}=await kn(e,{filename:"цитата-дня.png"}),a=await $n(r,n,{title:"Цитата дня",text:"Цитата дня",downloadName:"цитата-дня.png"});En(a)}catch(n){console.error("[Quote] Не удалось сделать скриншот:",n),te("Не удалось создать картинку")}finally{t&&(t.disabled=!1)}}function To(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function Ln(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:a="",showButton:o=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||To(t.html,null),c=o&&!!s;return e.innerHTML=`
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
    `,!0}function An(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Mn(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:a="",text:o="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,d=!!(a||o),l=d?`
            <div class="azbyka-text azbyka-fallback">
                ${a?`<h3 class="azbyka-fallback-title">${a}</h3>`:""}
                ${o?`<p class="azbyka-fallback-text">${o}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,m=["azbyka-widget",d?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${m}">
            <div class="azbyka-label">${n}</div>
            ${l}
            ${s?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${c}
                    </a>
                </div>`:""}
        </div>
    `}const Oe="Вопрос дня",Dt={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function Lo(e){const t=document.getElementById(e);if(!t)return;An(t,Oe);let n=null;try{n=await ir()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){Mn(t,{label:Oe,modifier:"azbyka-question",heading:Dt.heading,text:Dt.text});return}Ln(t,n,{label:Oe,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const Be="Термин дня",Nt={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Ao(e){const t=document.getElementById(e);if(!t)return;An(t,Be);let n=null;try{n=await cr()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){Mn(t,{label:Be,modifier:"azbyka-term",heading:Nt.heading,text:Nt.text});return}Ln(t,n,{label:Be,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Mo="https://azbyka.ru/days/widgets/presentations.json",rt="Святые дня",xo=12e3;async function Co(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${rt}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await Io(xo),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");Do(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),No(t)}}}async function Io(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),a=await fetch(`${Mo}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!a.ok)throw new Error(`HTTP ${a.status}`);return await a.json()}finally{clearTimeout(n)}}function Do(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],a=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${rt}</div>
        <div class="azbyka-saints-body">
            ${a?`<div class="days-image">${a}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const i=o.closest("a");o.alt=i&&i.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function No(e){e.innerHTML=`
        <div class="azbyka-label">${rt}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function _o(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function Ro(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function qo(e){const i=[],s=e.length;let c=0,d=128,l=72,m=e.lastIndexOf("-");m<0&&(m=0);for(let h=0;h<m;h++){const u=e.charCodeAt(h);if(u>=128)throw new Error("bad punycode");i.push(u)}for(let h=m>0?m+1:0;h<s;){const u=c;let f=1;for(let y=36;;y+=36){if(h>=s)throw new Error("bad punycode");const k=_o(e.charCodeAt(h++));if(k<0)throw new Error("bad punycode digit");c+=k*f;const T=y<=l?1:y>=l+26?26:y-l;if(k<T)break;f*=36-T}const p=i.length+1;l=Ro(c-u,p,u===0),d+=Math.floor(c/p),c%=p,i.splice(c,0,d),c++}return i.map(h=>String.fromCodePoint(h)).join("")}function Oo(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return qo(t.slice(4))}catch{return t}}).join(".")}function Bo(){try{const e=location.origin,t=location.hostname,n=Oo(t),r=e.replace(`://${t}`,`://${n}`),a=`${location.pathname}#services`;return{href:`${e}${a}`,display:`${r}${a}`}}catch{return{href:"#services",display:"#services"}}}const Ho=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Po=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Fo(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function Uo(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Fo(r)}`}const jo="Скопировано";function $e(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function zo(e,t){const{href:n,display:r}=Bo(),a=e.map(d=>{const l=$e(d.time||"—:—"),m=$e(d.name||"Богослужение");return`<li>${l} — ${m}</li>`}).join(""),o=e.map(d=>{const l=d.time||"—:—",m=d.name||"Богослужение";return`• ${l} — ${m}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${$e(t)}</strong></p><ul>${a}</ul></blockquote><p>Открыть календарь: <a href="${n}">${$e(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${r}`;return{html:s,plain:c}}let me=null;function Wo(e,t,n){me&&(clearTimeout(me),me=null);let r=null;if(t.forEach(d=>{const l=String(d.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const m=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||m>r)&&(r=m)}),r===null)return;const a=Math.floor(r/60),o=r%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,a,o,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const c=Math.min(s+1e3,1440*60*1e3);me=setTimeout(()=>{me=null,xn(e)},c)}async function xn(e){var c,d,l;const t=document.getElementById(e);if(!t)return;const n=await Yt(1);if(!n.length){t.innerHTML="";return}const r=n[0],a=`${Po[r.date.getDay()]}, ${r.day} ${Ho[r.monthIndex]||""}`,o=Uo(r.date),i=n.map(m=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${m.time||"—:—"}</span>
            <span class="mob-svc-name">${m.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${Jt}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${Qt}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Zt}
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
    `;const s=t.querySelector(".mob-nearest");(c=s.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:m,plain:h}=zo(n,a);Tn(m,h).then(u=>{te(u?jo:"Не удалось скопировать")})}),(d=s.querySelector(".mob-photo-btn"))==null||d.addEventListener("click",async m=>{const h=m.currentTarget;h.disabled=!0;try{const{blob:u,file:f}=await kn(s,{filename:"ближайшая-служба.png"}),p=await $n(f,u,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});En(p)}catch(u){console.error("[Nearest] Не удалось сделать скриншот:",u),te("Не удалось создать картинку")}finally{h.disabled=!1}}),(l=s.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async m=>{const h=m.currentTarget,u=r.date.getFullYear(),f=n.map((y,k)=>({year:u,monthIndex:y.monthIndex,day:y.day,time:y.time,name:y.name||"Богослужение",index:k}));if(!(!f.length||!await Ge())){h.disabled=!0;try{const y=Ue(f),k=`sluzhba-${u}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,T=We(y,k),$=await Ve(T,{title:"Богослужение",text:"Богослужение",downloadName:k});Ye($,{calendar:!0})}catch(y){console.error("[Nearest] Не удалось собрать .ics:",y),te("Не удалось сохранить файл")}finally{h.disabled=!1}}}),Wo(e,n,r)}const Vo={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Yo="Все",Q=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ee=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function Cn(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await Qn()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,Cn(e)};return}const r=(n||[]).filter(f=>f&&f.src&&!f.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const a=[],o=Object.create(null);r.forEach(f=>{const p=f.category;!p||a.includes(p)||(a.push(p),o[p]=f.categoryLabel||Vo[p]||p.replace(/_/g," "))});let i="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${a.length?`
                <div class="gallery-modes" role="group" aria-label="Режим просмотра">
                    <button type="button" class="gallery-filter active" data-mode="photos" aria-pressed="true">Все фотографии</button>
                    <button type="button" class="gallery-filter" data-mode="albums" aria-pressed="false">Альбомы</button>
                </div>
                <div class="gallery-grid gallery-albums" hidden>
                    ${a.map(f=>{const p=r.filter(y=>y.category===f);return`<button type="button" class="gallery-album" data-album="${Q(f)}"><img src="${Q(p[0].src)}" alt="" loading="lazy" decoding="async"><span>${Q(o[f])}<small>${p.length} фото</small></span></button>`}).join("")}
                </div>
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${_t("all",Yo,r.length,!0)}
                    ${a.map(f=>_t(f,o[f],r.filter(p=>p.category===f).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${r.map(Go).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const s=t.querySelector(".gallery-grid:not(.gallery-albums)"),c=t.querySelector(".gallery-filters"),d=t.querySelector("[data-gallery-empty]"),l=()=>i==="all"?r:r.filter(f=>f.category===i);Ko({filters:c,grid:s,empty:d,getVisiblePhotos:l,setActiveCategory:f=>{i=f}});const m=t.querySelector(".gallery-modes"),h=t.querySelector(".gallery-albums"),u=f=>{const p=f==="albums";h.hidden=!p,s.hidden=p,c.hidden=p,d.hidden=p||l().length>0,m.querySelectorAll("button").forEach(y=>{const k=y.dataset.mode===f;y.classList.toggle("active",k),y.setAttribute("aria-pressed",String(k))})};m&&h&&(m.addEventListener("click",f=>{const p=f.target.closest("[data-mode]");p&&(u(p.dataset.mode),p.dataset.mode==="photos"&&c.querySelector('[data-category="all"]').click())}),h.addEventListener("click",f=>{var y;const p=f.target.closest("[data-album]");p&&(u("photos"),(y=Array.from(c.querySelectorAll("button")).find(k=>k.dataset.category===p.dataset.album))==null||y.click())})),Xo(t),Qo({grid:s,photos:r,getVisiblePhotos:l})}function _t(e,t,n,r=!1){return`
        <button type="button" class="gallery-filter${r?" active":""}"
                data-category="${Q(e)}" aria-pressed="${r?"true":"false"}">
            ${Q(t)} <span class="gallery-filter-count">${n}</span>
        </button>`}function Go(e,t){const n=e.alt||"",r=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${Q(r)}" data-index="${t}"
                aria-label="${Q(n||"Открыть фотографию")}">
            <img src="${Q(e.src)}" alt="${Q(n)}" loading="lazy" decoding="async">
        </button>`}function Ko({filters:e,grid:t,empty:n,getVisiblePhotos:r,setActiveCategory:a}){e&&e.addEventListener("click",o=>{const i=o.target.closest(".gallery-filter");if(!i)return;const s=i.dataset.category||"all";a(s),e.querySelectorAll(".gallery-filter").forEach(c=>{const d=c===i;c.classList.toggle("active",d),c.setAttribute("aria-pressed",d?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(c=>{const d=s==="all"||c.dataset.category===s;c.hidden=!d}),n&&(n.hidden=r().length>0)})}function Xo(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),a=document.createElement("span");a.className="gallery-item-placeholder",a.textContent="✥",t.replaceWith(a),r&&(r.dataset.broken="1",r.disabled=!0,r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function Qo({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const a=r.querySelector(".gallery-lightbox-stage"),o=r.querySelector(".gallery-lightbox-img"),i=r.querySelector(".gallery-lightbox-counter"),s=r.querySelector(".gallery-lightbox-caption"),c=r.querySelector(".gallery-lightbox-thumbs"),d=r.querySelector(".gallery-lightbox-close"),l=r.querySelector('[data-dir="prev"]'),m=r.querySelector('[data-dir="next"]');let h=[],u=0,f=!1,p=null;o.addEventListener("error",()=>{f&&(o.hidden=!0,s.textContent="Не удалось загрузить фотографию",s.hidden=!1)});let y=0;const k=()=>{c.innerHTML=h.map((A,N)=>{const S=A.alt||""||`Фото ${N+1} из ${h.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${N}"
                        aria-label="${Q(S)}">
                    <img src="${Q(A.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},T=(A=Ee())=>{const N=c.querySelectorAll(".gallery-lightbox-thumb");N.forEach((S,F)=>{const W=F===u;S.classList.toggle("active",W),W?S.setAttribute("aria-current","true"):S.removeAttribute("aria-current")});const I=N[u];I&&typeof I.scrollIntoView=="function"&&I.scrollIntoView({behavior:A,inline:"center",block:"nearest"})},$=({scroll:A=Ee()}={})=>{const N=h[u];if(!N)return;o.hidden=!1,i.textContent=`${u+1} / ${h.length}`,o.src=N.src;const I=N.alt||"";o.alt=I,s.textContent=I,s.hidden=!I;const S=h.length>1;l.hidden=!S,m.hidden=!S,c.hidden=!S,T(A)},L=A=>{h.length<=1||(u=(u+A+h.length)%h.length,$({scroll:Ee()}))},C=(A,N)=>{h=n().filter(I=>{var S;return!((S=e.querySelector(`[data-index="${t.indexOf(I)}"]`))!=null&&S.disabled)}),h.length&&(u=h.indexOf(t[A]),u<0&&(u=0),p=N||null,r.hidden=!1,f=!0,document.body.classList.add("gallery-lightbox-open"),k(),$({scroll:"auto"}),d.focus({preventScroll:!0}))},x=()=>{f&&(r.hidden=!0,f=!1,o.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"),p&&document.contains(p)&&p.focus({preventScroll:!0}),p=null)};e.addEventListener("click",A=>{const N=A.target.closest(".gallery-item");if(!N||N.dataset.broken==="1")return;const I=Number(N.dataset.index);Number.isInteger(I)&&C(I,N)}),c.addEventListener("click",A=>{const N=A.target.closest(".gallery-lightbox-thumb");if(!N)return;const I=Number(N.dataset.thumbIndex);!Number.isInteger(I)||I===u||(u=I,$({scroll:Ee()}))}),d.addEventListener("click",x),l.addEventListener("click",()=>L(-1)),m.addEventListener("click",()=>L(1)),r.addEventListener("click",A=>{Date.now()-y<350||(A.target===r||A.target===a)&&x()});let O=null,q=null;a.addEventListener("touchstart",A=>{A.touches.length===1&&(O=A.touches[0].clientX,q=A.touches[0].clientY)},{passive:!0}),a.addEventListener("touchcancel",()=>{O=q=null}),a.addEventListener("touchend",A=>{if(O===null)return;const N=A.changedTouches[0],I=N.clientX-O,S=N.clientY-q;O=null,q=null,!(Math.abs(I)<40||Math.abs(I)<=Math.abs(S))&&(y=Date.now(),L(I<0?1:-1))},{passive:!0}),document.addEventListener("keydown",A=>{if(f)if(A.key==="Tab"){const N=[...r.querySelectorAll("button:not([disabled])")].filter(F=>F.getClientRects().length),I=N[0],S=N[N.length-1];A.shiftKey&&(document.activeElement===I||!r.contains(document.activeElement))?(A.preventDefault(),S==null||S.focus()):!A.shiftKey&&(document.activeElement===S||!r.contains(document.activeElement))&&(A.preventDefault(),I==null||I.focus())}else A.key==="Escape"?x():A.key==="ArrowLeft"?(A.preventDefault(),L(-1)):A.key==="ArrowRight"&&(A.preventDefault(),L(1))})}const Rt="install_prompt_shown";function Jo(e){try{return localStorage.getItem(e)}catch{return null}}function Zo(e,t){try{localStorage.setItem(e,t)}catch{}}function es(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Jo(Rt))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let a=null,o=null,i=!1;const s=document.createElement("div");s.className="install-prompt",document.body.appendChild(s);const c=()=>{i=!0,s.classList.remove("visible"),Zo(Rt,"true"),setTimeout(()=>s.remove(),300)},d=l=>{if(i||o===l)return;o=l;let m="",h="";n?(m='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',h='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(m="Нажмите кнопку ниже, чтобы установить приложение.",h=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(m="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",h='<button type="button" class="install-prompt-close">Понятно</button>')),s.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${m}</p>
                </div>
                <div class="install-prompt-actions">
                    ${h}
                </div>
            </div>
        `;const u=s.querySelector(".install-prompt-close");u&&u.addEventListener("click",c);const f=s.querySelector("#nativeInstallBtn");f&&f.addEventListener("click",async()=>{a&&(a.prompt(),await a.userChoice,a=null,c())}),setTimeout(()=>s.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),a=l,d("native")}),window.addEventListener("appinstalled",()=>{a=null,c()}),setTimeout(()=>{o||d("fallback")},2e3)}const In="weather_snow_cache",ts=1800*1e3,ns=5e3,rs=55.835,as=38.185,os=new Set([71,73,75,77,85,86]),ss=`https://api.open-meteo.com/v1/forecast?latitude=${rs}&longitude=${as}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let Te=null;function is(){try{const e=localStorage.getItem(In);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function cs(e){try{localStorage.setItem(In,JSON.stringify(e))}catch{}}async function ls(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},ns);try{const n=await fetch(ss,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),a=r&&r.current;if(!a)throw new Error("в ответе нет блока current");const o=Number(a.weather_code),i=Number(a.snowfall||0);return os.has(o)||i>0}finally{clearTimeout(t)}}async function ds(){const e=is();return e&&Date.now()-e.ts<ts?e.snowing:(Te||(Te=ls().then(t=>(cs({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{Te=null})),Te)}const qt="snow-layer",us="snowflake",hs=26,fs=14,Dn="(max-width: 767px)",Xe="snow_override";let J=null,Ot=!1,Bt=0,He=null;function ms(e){try{return localStorage.getItem(e)}catch{return null}}function Ht(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function ps(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function at(){return!!(window.matchMedia&&window.matchMedia(Dn).matches)}function Nn(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function gs(){return at()?fs:hs}function _n(){const e=ms(Xe);return e==="on"||e==="off"?e:null}function ce(e){e==="on"||e==="off"?Ht(Xe,e):Ht(Xe,null)}function ys(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?ce("on"):["0","false","off","no"].includes(t)?ce("off"):ce(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function bs(){return He||(He=ds()),He}function vs(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function ws(e){const t=document.createElement("span");t.className=us;const n=(e+1)*7919,r=m=>vs(n+m),a=3+Math.round(r(1)*4),o=r(2)*100,i=9+r(3)*10,s=-(r(4)*19),c=Math.round(r(5)*60-30),d=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${a}px`,t.style.height=`${a}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",d.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function ks(){if(J||document.querySelector(`.${qt}`))return;J=document.createElement("div"),J.className=qt,J.setAttribute("aria-hidden","true");const e=gs();for(let t=0;t<e;t+=1)J.appendChild(ws(t));document.body.appendChild(J)}function Ss(){J&&(J.remove(),J=null)}async function $s(){if(ps())return!1;const e=_n();if(e==="on")return!0;if(e==="off"||!ve()||!at()||!Nn())return!1;const t=await bs();return t===null?!0:t}async function Pt(){const e=Bt+=1,t=await $s();e===Bt&&(t?ks():Ss())}function Le(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Pt()):setTimeout(()=>Pt(),0)}function Es(){if(!Ot){if(Ot=!0,ys(),window.addEventListener("hashchange",Le),window.matchMedia){const e=window.matchMedia(Dn);e.addEventListener?e.addEventListener("change",Le):e.addListener&&e.addListener(Le)}Le()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{ce("on"),window.location.reload()},off:()=>{ce("off"),window.location.reload()},auto:()=>{ce(null),window.location.reload()},state:()=>({override:_n(),winter:ve(),mobile:at(),home:Nn(),layer:!!J})});const Ts=["home","services","calendar","church","gallery","contacts"];function Ls(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":Ts.includes(t)?t:"home"}let Ft=!1;function Ut(){const e=Ls();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!Ft&&(Ft=!0,Cn("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;Xn(),Es(),Vn("header-root"),pr("hero-root"),Er("mobile-nav-root"),ko("azbyka-quote-root"),xn("home-nearest-root"),Lo("azbyka-question-root"),Ao("azbyka-term-root"),Co("azbyka-saints-root"),po("church-intro"),mo("church-root"),yo("contacts-root"),Tr("services-welcome-root",!0),Qa("calendar-root",e.getFullYear(),e.getMonth()),Ja("footer-root"),window.addEventListener("hashchange",Ut),Ut(),es(),await As()});async function As(){if(!localStorage.getItem("welcome_shown")){Ke({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await pt();r&&localStorage.setItem("app_version",r.version);return}const t=await pt();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(Ke({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Ms()}async function Ms(){const e=await nr(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),a=t.find(o=>{if(!o||o.enabled===!1||o.id&&n.includes(o.id))return!1;if(o.until){const i=Date.parse(o.until);if(!Number.isNaN(i)&&r>i)return!1}return!0});a&&(Ke({type:a.type||"announcement",title:a.title,message:a.message,items:a.items,buttonText:a.buttonText,thanksText:a.thanksText}),a.id&&(n.push(a.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
