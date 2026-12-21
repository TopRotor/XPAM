(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();function Hn(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Pn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function ht(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const Fn=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,Un=`<img class="brand-symbol" src="${Fn}" alt="" aria-hidden="true">`,jn=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],zn=jn.filter(e=>e.page!=="calendar");function Wn(e){const t=document.getElementById(e);if(!t)return;Hn(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Un}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${zn.map(o=>`<a href="${o.href}" data-page="${o.page}" class="${o.page==="home"?"active":""}">${o.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=o=>{const a=o==="dark";n.setAttribute("aria-pressed",String(a)),n.setAttribute("aria-label",a?"Включить светлую тему":"Включить тёмную тему")};r(ht()),n.addEventListener("click",()=>{r(Pn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(ht())})}const Pe="season_override",Vn=[11,0,1];function Yn(e){try{return localStorage.getItem(e)}catch{return null}}function ft(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function jt(e=new Date){return Vn.includes(e.getMonth())?"winter":"summer"}function zt(){const e=Yn(Pe);return e==="winter"||e==="summer"?e:null}function se(e){e==="winter"||e==="summer"?ft(Pe,e):ft(Pe,null)}function Gn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?se("winter"):["0","false","off","no"].includes(t)?se("summer"):se(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function ve(){return(zt()||jt())==="winter"}function Kn(){Gn();const e=ve();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{se("winter"),window.location.reload()},off:()=>{se("summer"),window.location.reload()},auto:()=>{se(null),window.location.reload()},state:()=>({winter:ve(),dateSeason:jt(),override:zt()})});const _e=new Map;async function Z(e){if(_e.has(e))return _e.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const n=await t.json();return _e.set(e,n),n}async function Xn(){try{const e=await Z("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Qn(){try{const e=await Z("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Jn(){try{const e=await Z("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function Zn(){try{return await Z("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function er(e){return String(e).padStart(2,"0")}const mt=new Set;async function Fe(e,t){const n=new Date,r=Number.isInteger(e)?e:n.getFullYear(),o=Number.isInteger(t)?t:n.getMonth(),a=[`./data/schedule/${r}/${er(o+1)}.json`,`./data/schedule/${r}/${o+1}.json`];for(const i of a)if(!mt.has(i))try{const s=await Z(i);return s&&s.year===void 0&&(s.year=r),s&&s.monthIndex===void 0&&(s.monthIndex=o),s}catch{mt.add(i)}return null}async function Wt(){try{return await Z("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function Qe(){try{return await Z("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function pt(){try{return await Z("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function tr(){try{const e=await Z("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function nr(){try{const e=await Z("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Vt(e=3,t=new Date){const n=h=>{const u=String(h==null?"":h).match(/(\d{1,2}):(\d{2})/);return u?parseInt(u[1],10)*60+parseInt(u[2],10):null},r=(h,u,g)=>{const{year:v,monthIndex:m}=h,k=new Date(v,m,u);return(g.services||[]).map(S=>{const E=S.match(/(\d{1,2}:\d{2})/);return{date:k,day:u,monthIndex:m,time:E?E[1]:"",name:(E?S.replace(E[0],""):S).trim(),saint:g.saint||""}})},o=(h,u,g)=>{const{year:v,monthIndex:m}=h;let k=null;if((g.services||[]).forEach(C=>{const x=n(C);x!=null&&(k===null||x>k)&&(k=x)}),k===null)return new Date(v,m,u+1,0,0,0,0).getTime();const S=Math.floor(k/60),E=k%60;return new Date(v,m,u,S,E,0,0).getTime()+36e5},a=h=>Object.keys(h.days).map(Number).sort((u,g)=>u-g).filter(u=>{const g=h.days[u];return!g||!Array.isArray(g.services)||!g.services.length?!1:t.getTime()<o(h,u,g)}),i=(h,u,g)=>{const v=[];let m=0;for(const k of u){const S=h.days[k];if(!(!S||!Array.isArray(S.services)||!S.services.length)&&(v.push(...r(h,k,S)),m+=1,m>=g))break}return v},s=await Fe();if(s&&s.days){const h=a(s);if(h.length){const u=i(s,h,e);if(u.length)return u}}const c=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let d=c.year,l=c.monthIndex+1;l>11&&(l=0,d+=1);const f=await Fe(d,l);if(f&&f.days){const h=a(f);if(h.length){const u=i(f,h,e);if(u.length)return u}}if(s&&s.days){const h=Object.keys(s.days).map(Number).sort((u,g)=>u-g);return i(s,h,e)}return[]}const rr="https://azbyka.ru/wp-json/az/v1",ar=12e3;async function Je(e){const t=new AbortController,n=setTimeout(()=>t.abort(),ar);try{const r=await fetch(`${rr}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const o=await r.json();return!o||!o.html?null:{html:String(o.html),link:typeof o.link=="string"?o.link:null,title:typeof o.title=="string"?o.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function or(){return Je("bquote-of-day")}function sr(){return Je("question-of-day")}function ir(){return Je("term-of-day")}const cr="./images/common/hero.jpg",lr="./images/common/hero_winter.jpg";function Yt(e=ve()){return e?lr:cr}function Gt(e,t,n=""){const r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");n&&o.setAttribute("class",n),o.setAttribute("aria-hidden","true"),o.setAttribute("focusable","false");const a=document.createElementNS(r,"use");return a.setAttribute("href",`${e}#${t}`),o.appendChild(a),o}const Kt=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Xt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,Qt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Jt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,dr=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,ur=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Kt}</svg>`,hr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],fr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function mr(e){const t=document.getElementById(e);if(!t)return;const n=Yt();let r=[];try{r=await Vt(1)}catch{r=[]}const o=r.length?r[0]:null,a=o?`${hr[o.date.getDay()]}, ${o.day} ${fr[o.monthIndex]}`:"",i=r.length===1?`<div class="note-time">${o.time||"—:—"}</div>
           <div class="note-type">${o.name}</div>`:`<ul class="note-services">
               ${r.map(d=>`
                   <li class="note-service">
                       <span class="note-service-time">${d.time||"—:—"}</span>
                       <span class="note-service-name">${d.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${ur}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · рабочий посёлок Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${o?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${a}</div>
                    ${i}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const s=t.querySelector(".hero");s&&pr(s,n);const c=t.querySelector(".hero h1");c&&gr(c)}function pr(e,t){const n=a=>{const i=new URL(a,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},r=Yt(!1);if(n(t),t===r)return;const o=new Image;o.onerror=()=>n(r),o.src=new URL(t,document.baseURI).href}function gr(e){function t(){e.style.fontSize="";const o=e.parentElement,a=o?o.clientWidth:e.clientWidth;if(!a)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>a+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const yr=new URL("./assets/icons/chram.png",document.baseURI).href,pe={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${Kt}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${yr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},br=[{href:"#home",page:"home",label:"Главная",icon:pe.home},{href:"#services",page:"services",label:"Службы",icon:pe.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:pe.calendar},{href:"#church",page:"church",label:"О храме",icon:pe.about}],vr=br.filter(e=>e.page!=="calendar"),wr=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],kr=["gallery","contacts"];function Sr(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function $r(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${wr.map(s=>`<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${vr.map(s=>`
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
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),o=document.getElementById("mobileMoreBackdrop"),a=()=>{const s=n.classList.contains("open"),c=kr.includes(Sr());r.classList.toggle("active",s||c),r.setAttribute("aria-expanded",String(s)),o&&o.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),a()};r.addEventListener("click",()=>{n.classList.toggle("open"),a()}),o&&o.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),Qe().then(s=>{const c=s&&s.social&&s.social.vk;if(!c)return;const d=document.createElement("a");d.href=c,d.textContent="Группа ВКонтакте",d.target="_blank",d.rel="noopener noreferrer",d.addEventListener("click",i),n.appendChild(d)}).catch(()=>{}),window.addEventListener("hashchange",i),a()}function Er(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,o=new Date().getHours();let a="Добро пожаловать";o>=5&&o<12?a="Доброе утро":o>=12&&o<18?a="Добрый день":a="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],d=`${i.getDate()} ${c[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${d}</p>
            <h1 class="welcome-title">${a},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Tr=180,Lr=60,Mr="Храм Георгия Победоносца, Монино",Ar="-//Храм Георгия Победоносца в Монино//Расписание//RU";function he(e){return String(e).padStart(2,"0")}function fe(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function gt(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function xr(e){if(gt(e)<=75)return e;const t=[];let n="",r=0;for(const o of e){const a=gt(o);r+a>75&&n?(t.push(n),n=" "+o,r=1+a):(n+=o,r+=a)}return n&&t.push(n),t.join(`\r
`)}function Me(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+he(t.getUTCMonth()+1)+he(t.getUTCDate())+"T"+he(t.getUTCHours())+he(t.getUTCMinutes())+he(t.getUTCSeconds())+"Z"}function xe(e,t,n,r){const o=String(r||"").match(/(\d{1,2}):(\d{2})/),a=o?parseInt(o[1],10):0,i=o?parseInt(o[2],10):0,s=Date.UTC(e,t,n,a,i,0,0)-Tr*60*1e3;return new Date(s)}function Zt(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",o=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:o}}function yt(e,t,n,r,o={}){const a=Date.now(),i=o.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((s,c)=>{const{time:d,name:l}=Zt(s),f=xe(e,t,n,d);return{year:e,monthIndex:t,day:n,time:d,name:l,index:c,location:o.location,description:o.description,_startMs:f.getTime()}}).filter(s=>!i||s._startMs>a).map(({_startMs:s,...c})=>c)}function Cr(e,t,n){const r=e.time||"",o=e.name||"Богослужение",a=e.location||Mr,i=xe(e.year,e.monthIndex,e.day,r),s=new Date(i.getTime()+Lr*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${Me(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${Me(i)}`,`DTEND:${Me(s)}`,`SUMMARY:${fe(o)}`,`DESCRIPTION:${fe(e.description||o)}`,`LOCATION:${fe(a)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${fe(o)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${fe(o)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Ue(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=Me(n),o=n.getTime(),a=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${Ar}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{xe(i.year,i.monthIndex,i.day,i.time||"").getTime()<=o||a.push(...Cr(i,r,s))}),a.push("END:VCALENDAR"),a.map(xr).join(`\r
`)+`\r
`}function Ir(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const en=112,tn=72,nn=89,rn=115;let Re;function Dr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Nr(e){let t=-1;Re||(Re=Dr());for(let n=0;n<e.length;n++)t=Re[(t^e[n])&255]^t>>>8;return t^-1}function _r(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===en&&e[n-2]===tn&&e[n-1]===nn&&e[n]===rn)return n-3;return 0}function Rr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=en,r[1]=tn,r[2]=nn,r[3]=rn,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const o=Nr(r),a=new Uint8Array(4);if(a[0]=o>>>24,a[1]=o>>>16,a[2]=o>>>8,a[3]=o&255,n){const i=_r(e);return e.set(r,i),e.set(a,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(r,37),s.set(a,50),s}}const an="[modern-screenshot]",ae=typeof window!="undefined",qr=ae&&"Worker"in window,Or=ae&&"atob"in window;var Ut;const Ze=ae?(Ut=window.navigator)==null?void 0:Ut.userAgent:"",on=Ze.includes("Chrome"),Ae=Ze.includes("AppleWebKit")&&!on,et=Ze.includes("Firefox"),Br=e=>e&&"__CONTEXT__"in e,Hr=e=>e.constructor.name==="CSSFontFaceRule",Pr=e=>e.constructor.name==="CSSImportRule",Fr=e=>e.constructor.name==="CSSLayerBlockRule",J=e=>e.nodeType===1,we=e=>typeof e.className=="object",sn=e=>e.tagName==="image",Ur=e=>e.tagName==="use",ge=e=>J(e)&&typeof e.style!="undefined"&&!we(e),jr=e=>e.nodeType===8,zr=e=>e.nodeType===3,le=e=>e.tagName==="IMG",Ce=e=>e.tagName==="VIDEO",Wr=e=>e.tagName==="CANVAS",Vr=e=>e.tagName==="TEXTAREA",Yr=e=>e.tagName==="INPUT",Gr=e=>e.tagName==="STYLE",Kr=e=>e.tagName==="SCRIPT",Xr=e=>e.tagName==="SELECT",Qr=e=>e.tagName==="SLOT",Jr=e=>e.tagName==="IFRAME",Zr=(...e)=>console.warn(an,...e);function ea(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const je=e=>e.startsWith("data:");function cn(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(ae&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!ae)return e;const n=Ie().implementation.createHTMLDocument(),r=n.createElement("base"),o=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(o),t&&(r.href=t),o.href=e,o.href}function Ie(e){var t;return(t=e&&J(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const De="http://www.w3.org/2000/svg";function ta(e,t,n){const r=Ie(n).createElementNS(De,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function na(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function ra(e,t="image/png",n=1){try{return await new Promise((r,o)=>{e.toBlob(a=>{a?r(a):o(new Error("Blob is null"))},t,n)})}catch(r){if(Or)return aa(e.toDataURL(t,n));throw r}}function aa(e){var s,c;const[t,n]=e.split(","),r=(c=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?c:void 0,o=window.atob(n),a=o.length,i=new Uint8Array(a);for(let d=0;d<a;d+=1)i[d]=o.charCodeAt(d);return new Blob([i],{type:r})}function ln(e,t){return new Promise((n,r)=>{const o=new FileReader;o.onload=()=>n(o.result),o.onerror=()=>r(o.error),o.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?o.readAsDataURL(e):t==="arrayBuffer"&&o.readAsArrayBuffer(e)})}const oa=e=>ln(e,"dataUrl"),sa=e=>ln(e,"arrayBuffer");function ie(e,t){const n=Ie(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function ye(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:o,onError:a,onWarn:i}=t!=null?t:{},s=typeof e=="string"?ie(e,Ie(o)):e;let c=null,d=null;function l(){n(s),c&&clearTimeout(c),d==null||d()}if(r&&(c=setTimeout(l,r)),Ce(s)){const f=s.currentSrc||s.src;if(!f)return s.poster?ye(s.poster,t).then(n):l();if(s.readyState>=2)return l();const h=l,u=g=>{i==null||i("Failed video load",f,g),a==null||a(g),l()};d=()=>{s.removeEventListener("loadeddata",h),s.removeEventListener("error",u)},s.addEventListener("loadeddata",h,{once:!0}),s.addEventListener("error",u,{once:!0})}else{const f=sn(s)?s.href.baseVal:s.currentSrc||s.src;if(!f)return l();const h=async()=>{if(le(s)&&"decode"in s)try{await s.decode()}catch(g){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||f,g)}l()},u=g=>{i==null||i("Failed image load",s.dataset.originalSrc||f,g),l()};if(le(s)&&s.complete)return h();d=()=>{s.removeEventListener("load",h),s.removeEventListener("error",u)},s.addEventListener("load",h,{once:!0}),s.addEventListener("error",u,{once:!0})}})}async function ia(e,t){ge(e)&&(le(e)||Ce(e)?await ye(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>ye(r,t)))))}const dn=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function un(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let bt=0;function ca(e){const t=`${an}[#${bt}]`;return bt++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&Zr(...n)}}function la(e){return{cache:e?"no-cache":"force-cache"}}async function tt(e,t){return Br(e)?e:da(e,{...t,autoDestruct:!0})}async function da(e,t){var u,g,v,m,k;const{scale:n=1,workerUrl:r,workerNumber:o=1}=t||{},a=!!(t!=null&&t.debug),i=(u=t==null?void 0:t.features)!=null?u:!0,s=(g=e.ownerDocument)!=null?g:ae?window.document:void 0,c=(m=(v=e.ownerDocument)==null?void 0:v.defaultView)!=null?m:ae?window:void 0,d=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:{requestInit:la((k=t==null?void 0:t.fetch)==null?void 0:k.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:o,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:ca(a),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:hn(s),svgDefsElement:s==null?void 0:s.createElementNS(De,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:qr&&r&&o?o:0})].map(()=>{try{const S=new Worker(r);return S.onmessage=async E=>{var x,O,q,M;const{url:L,result:C}=E.data;C?(O=(x=d.get(L))==null?void 0:x.resolve)==null||O.call(x,C):(M=(q=d.get(L))==null?void 0:q.reject)==null||M.call(q,new Error(`Error receiving message from worker: ${L}`))},S.onmessageerror=E=>{var C,x;const{url:L}=E.data;(x=(C=d.get(L))==null?void 0:C.reject)==null||x.call(C,new Error(`Error receiving message from worker: ${L}`))},S}catch(S){return l.log.warn("Failed to new Worker",S),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[ea(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:d,drawImageCount:0,tasks:[],features:i,isEnable:S=>{var E,L;return S==="restoreScrollPosition"?typeof i=="boolean"?!1:(E=i[S])!=null?E:!1:typeof i=="boolean"?i:(L=i[S])!=null?L:!0},shadowRoots:[]};l.log.time("wait until load"),await ia(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:f,height:h}=ua(e,l);return l.width=f,l.height=h,l}function hn(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function ua(e,t){let{width:n,height:r}=t;if(J(e)&&(!n||!r)){const o=e.getBoundingClientRect();n=n||o.width||Number(e.getAttribute("width"))||0,r=r||o.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function ha(e,t){const{log:n,timeout:r,drawImageCount:o,drawImageInterval:a}=t;n.time("image to canvas");const i=await ye(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=fa(e.ownerDocument,t),d=()=>{try{c==null||c.drawImage(i,0,0,s.width,s.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(d(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<o;l++)await new Promise(f=>{setTimeout(()=>{c==null||c.clearRect(0,0,s.width,s.height),d(),f()},l+a)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function fa(e,t){const{width:n,height:r,scale:o,backgroundColor:a,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*o),s.height=Math.floor(r*o),s.style.width=`${n}px`,s.style.height=`${r}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const c=s.getContext("2d");return c&&a&&(c.fillStyle=a,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function fn(e,t){if(e.ownerDocument)try{const a=e.toDataURL();if(a!=="data:,")return ie(a,e.ownerDocument)}catch(a){t.log.warn("Failed to clone canvas",a)}const n=e.cloneNode(!1),r=e.getContext("2d"),o=n.getContext("2d");try{return r&&o&&o.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(a){t.log.warn("Failed to clone canvas",a)}return n}function ma(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return nt(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function pa(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function ga(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return ie(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let o=!0;if(await ye(n,{onError:()=>o=!1,onWarn:t.log.warn}),!o)return e.poster?ie(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const a=r.createElement("canvas");a.width=e.offsetWidth,a.height=e.offsetHeight;try{const i=a.getContext("2d");i&&i.drawImage(n,0,0,a.width,a.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?ie(e.poster,e.ownerDocument):n}return fn(a,t)}return n}function ya(e,t){return Wr(e)?fn(e,t):Jr(e)?ma(e,t):le(e)?pa(e):Ce(e)?ga(e,t):e.cloneNode(!1)}function ba(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${dn()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const va=["width","height","-webkit-text-fill-color"],wa=["stroke","fill"];function mn(e,t,n){const{defaultComputedStyles:r}=n,o=e.nodeName.toLowerCase(),a=we(e)&&o!=="svg",i=a?wa.map(v=>[v,e.getAttribute(v)]).filter(([,v])=>v!==null):[],s=[a&&"svg",o,i.map((v,m)=>`${v}=${m}`).join(","),t].filter(Boolean).join(":");if(r.has(s))return r.get(s);const c=ba(n),d=c==null?void 0:c.contentWindow;if(!d)return new Map;const l=d==null?void 0:d.document;let f,h;a?(f=l.createElementNS(De,"svg"),h=f.ownerDocument.createElementNS(f.namespaceURI,o),i.forEach(([v,m])=>{h.setAttributeNS(null,v,m)}),f.appendChild(h)):f=h=l.createElement(o),h.textContent=" ",l.body.appendChild(f);const u=d.getComputedStyle(h,t),g=new Map;for(let v=u.length,m=0;m<v;m++){const k=u.item(m);va.includes(k)||g.set(k,u.getPropertyValue(k))}return l.body.removeChild(f),r.set(s,g),g}function pn(e,t,n){var s;const r=new Map,o=[],a=new Map;if(n)for(const c of n)i(c);else for(let c=e.length,d=0;d<c;d++){const l=e.item(d);i(l)}for(let c=o.length,d=0;d<c;d++)(s=a.get(o[d]))==null||s.forEach((l,f)=>r.set(f,l));function i(c){const d=e.getPropertyValue(c),l=e.getPropertyPriority(c),f=c.lastIndexOf("-"),h=f>-1?c.substring(0,f):void 0;if(h){let u=a.get(h);u||(u=new Map,a.set(h,u)),u.set(c,[d,l])}t.get(c)===d&&!l||(h?o.push(h):r.set(c,[d,l]))}return r}function ka(e,t,n,r){var f,h,u,g;const{ownerWindow:o,includeStyleProperties:a,currentParentNodeStyle:i}=r,s=t.style,c=o.getComputedStyle(e),d=mn(e,null,r);i==null||i.forEach((v,m)=>{d.delete(m)});const l=pn(c,d,a);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((f=l.get("background-clip"))==null?void 0:f[0])==="text"&&t.classList.add("______background-clip--text"),on&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((h=l.get("overflow-x"))==null?void 0:h[0])==="hidden"||((u=l.get("overflow-y"))==null?void 0:u[0])==="hidden")&&((g=l.get("text-overflow"))==null?void 0:g[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let v=s.length,m=0;m<v;m++)s.removeProperty(s.item(m));return l.forEach(([v,m],k)=>{s.setProperty(k,v,m)}),l}function Sa(e,t){(Vr(e)||Yr(e)||Xr(e))&&t.setAttribute("value",e.value)}const $a=["::before","::after"],Ea=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function Ta(e,t,n,r,o){const{ownerWindow:a,svgStyleElement:i,svgStyles:s,currentNodeStyle:c}=r;if(!i||!a)return;function d(l){var E;const f=a.getComputedStyle(e,l);let h=f.getPropertyValue("content");if(!h||h==="none")return;o==null||o(h),h=h.replace(/(')|(")|(counter\(.+\))/g,"");const u=[dn()],g=mn(e,l,r);c==null||c.forEach((L,C)=>{g.delete(C)});const v=pn(f,g,r.includeStyleProperties);v.delete("content"),v.delete("-webkit-locale"),((E=v.get("background-clip"))==null?void 0:E[0])==="text"&&t.classList.add("______background-clip--text");const m=[`content: '${h}';`];if(v.forEach(([L,C],x)=>{m.push(`${x}: ${L}${C?" !important":""};`)}),m.length===1)return;try{t.className=[t.className,...u].join(" ")}catch(L){r.log.warn("Failed to copyPseudoClass",L);return}const k=m.join(`
  `);let S=s.get(k);S||(S=[],s.set(k,S)),S.push(`.${u[0]}${l}`)}$a.forEach(d),n&&Ea.forEach(d)}const vt=new Set(["symbol"]);async function wt(e,t,n,r,o){if(J(n)&&(Gr(n)||Kr(n))||r.filter&&!r.filter(n))return;vt.has(t.nodeName)||vt.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const a=await nt(n,r,!1,o);r.isEnable("restoreScrollPosition")&&La(e,a),t.appendChild(a)}async function kt(e,t,n,r){var a;let o=e.firstChild;J(e)&&e.shadowRoot&&(o=(a=e.shadowRoot)==null?void 0:a.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=o;i;i=i.nextSibling)if(!jr(i))if(J(i)&&Qr(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let c=0;c<s.length;c++)await wt(e,t,s[c],n,r)}else await wt(e,t,i,n,r)}function La(e,t){if(!ge(e)||!ge(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:o}=t.style,a=new DOMMatrix(o),{a:i,b:s,c,d}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-r,-n),a.a=i,a.b=s,a.c=c,a.d=d,t.style.transform=a.toString()}function Ma(e,t){const{backgroundColor:n,width:r,height:o,style:a}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),r&&i.setProperty("width",`${r}px`,"important"),o&&i.setProperty("height",`${o}px`,"important"),a)for(const s in a)i[s]=a[s]}const Aa=/^[\w-:]+$/;async function nt(e,t,n=!1,r){var d,l,f,h;const{ownerDocument:o,ownerWindow:a,fontFamilies:i,onCloneEachNode:s}=t;if(o&&zr(e))return r&&/\S/.test(e.data)&&r(e.data),o.createTextNode(e.data);if(o&&a&&J(e)&&(ge(e)||we(e))){const u=await ya(e,t);if(t.isEnable("removeAbnormalAttributes")){const E=u.getAttributeNames();for(let L=E.length,C=0;C<L;C++){const x=E[C];Aa.test(x)||u.removeAttribute(x)}}const g=t.currentNodeStyle=ka(e,u,n,t);n&&Ma(u,t);let v=!1;if(t.isEnable("copyScrollbar")){const E=[(d=g.get("overflow-x"))==null?void 0:d[0],(l=g.get("overflow-y"))==null?void 0:l[0]];v=E.includes("scroll")||(E.includes("auto")||E.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const m=(f=g.get("text-transform"))==null?void 0:f[0],k=un((h=g.get("font-family"))==null?void 0:h[0]),S=k?E=>{m==="uppercase"?E=E.toUpperCase():m==="lowercase"?E=E.toLowerCase():m==="capitalize"&&(E=E[0].toUpperCase()+E.substring(1)),k.forEach(L=>{let C=i.get(L);C||i.set(L,C=new Set),E.split("").forEach(x=>C.add(x))})}:void 0;return Ta(e,u,v,t,S),Sa(e,u),Ce(e)||await kt(e,u,t,S),await(s==null?void 0:s(u)),u}const c=e.cloneNode(!1);return await kt(e,c,t),await(s==null?void 0:s(c)),c}function xa(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Ca(e){const{url:t,timeout:n,responseType:r,...o}=e,a=new AbortController,i=n?setTimeout(()=>a.abort(),n):void 0;return fetch(t,{signal:a.signal,...o}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(r){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(oa);default:return s.text()}}).finally(()=>clearTimeout(i))}function be(e,t){const{url:n,requestType:r="text",responseType:o="text",imageDom:a}=t;let i=n;const{timeout:s,acceptOfImage:c,requests:d,fetchFn:l,fetch:{requestInit:f,bypassingCache:h,placeholderImage:u},font:g,workers:v,fontFamilies:m}=e;r==="image"&&(Ae||et)&&e.drawImageCount++;let k=d.get(n);if(!k){h&&h instanceof RegExp&&h.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const S=r.startsWith("font")&&g&&g.minify,E=new Set;S&&r.split(";")[1].split(",").forEach(O=>{m.has(O)&&m.get(O).forEach(q=>E.add(q))});const L=S&&E.size,C={url:i,timeout:s,responseType:L?"arrayBuffer":o,headers:r==="image"?{accept:c}:void 0,...f};k={type:r,resolve:void 0,reject:void 0,response:null},k.response=(async()=>{if(l&&r==="image"){const x=await l(n);if(x)return x}return!Ae&&n.startsWith("http")&&v.length?new Promise((x,O)=>{v[d.size&v.length-1].postMessage({rawUrl:n,...C}),k.resolve=x,k.reject=O}):Ca(C)})().catch(x=>{if(d.delete(n),r==="image"&&u)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof u=="string"?u:u(a);throw x}),d.set(n,k)}return k.response}async function gn(e,t,n,r){if(!yn(e))return e;for(const[o,a]of Ia(e,t))try{const i=await be(n,{url:a,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(Da(o),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",o,i)}return e}function yn(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const bn=/url\((['"]?)([^'"]+?)\1\)/g;function Ia(e,t){const n=[];return e.replace(bn,(r,o,a)=>(n.push([a,cn(a,t)]),r)),n.filter(([r])=>!je(r))}function Da(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Na=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function _a(e,t){return Na.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((Ae||et)&&t.drawImageCount++,gn(r,null,t,!0).then(o=>{!o||r===o||e.setProperty(n,o,e.getPropertyPriority(n))}))}).filter(Boolean)}function Ra(e,t){if(le(e)){const n=e.currentSrc||e.src;if(!je(n))return[be(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(Ae||et)&&t.drawImageCount++}else if(we(e)&&!je(e.href.baseVal)){const n=e.href.baseVal;return[be(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function qa(e,t){var s;const{ownerDocument:n,svgDefsElement:r}=t,o=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!o)return[];const[a,i]=o.split("#");if(i){const c=`#${i}`,d=t.shadowRoots.reduce((l,f)=>l!=null?l:f.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(a&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(d)return r==null||r.appendChild(d.cloneNode(!0)),[];if(a)return[be(t,{url:a,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function vn(e,t){const{tasks:n}=t;J(e)&&((le(e)||sn(e))&&n.push(...Ra(e,t)),Ur(e)&&n.push(...qa(e,t))),ge(e)&&n.push(..._a(e.style,t)),e.childNodes.forEach(r=>{vn(r,t)})}async function Oa(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:o,fontCssTexts:a,tasks:i,font:s}=t;if(!(!n||!r||!o.size))if(s&&s.cssText){const c=$t(s.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(u=>{try{return"cssRules"in u&&!!u.cssRules.length}catch(g){return t.log.warn(`Error while reading CSS rules from ${u.href}`,g),!1}}),d=n.implementation.createHTMLDocument(""),l=d.createElement("style");d.head.appendChild(l);const f=l.sheet;await Promise.all(c.flatMap(u=>Array.from(u.cssRules).map(async g=>{if(Pr(g)){const v=g.href;let m="";try{m=await be(t,{url:v,requestType:"text",responseType:"text"})}catch(S){t.log.warn(`Error fetch remote css import from ${v}`,S)}const k=m.replace(bn,(S,E,L)=>S.replace(L,cn(L,v)));for(const S of Ha(k))try{f.insertRule(S,f.cssRules.length)}catch(E){t.log.warn("Error inserting rule from remote css import",{rule:S,error:E})}}}))),f.cssRules.length&&c.push(f);const h=[];c.forEach(u=>{ze(u.cssRules,h)}),h.filter(u=>{var g;return Hr(u)&&yn(u.style.getPropertyValue("src"))&&((g=un(u.style.getPropertyValue("font-family")))==null?void 0:g.some(v=>o.has(v)))}).forEach(u=>{const g=u,v=a.get(g.cssText);v?r.appendChild(n.createTextNode(`${v}
`)):i.push(gn(g.cssText,g.parentStyleSheet?g.parentStyleSheet.href:null,t).then(m=>{m=$t(m,t),a.set(g.cssText,m),r.appendChild(n.createTextNode(`${m}
`))}))})}}const Ba=/(\/\*[\s\S]*?\*\/)/g,St=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Ha(e){if(e==null)return[];const t=[];let n=e.replace(Ba,"");for(;;){const a=St.exec(n);if(!a)break;t.push(a[0])}n=n.replace(St,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let a=r.exec(n);if(a)o.lastIndex=r.lastIndex;else if(a=o.exec(n),a)r.lastIndex=o.lastIndex;else break;t.push(a[0])}return t}const Pa=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Fa=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function $t(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(Fa,o=>{for(;;){const[a,,i]=Pa.exec(o)||[];if(!i)return"";if(i===r)return`src: ${a};`}}):e}function ze(e,t=[]){for(const n of Array.from(e))Fr(n)?t.push(...ze(n.cssRules)):"cssRules"in n?ze(n.cssRules,t):t.push(n);return t}const Ua=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function ja(e){return Ua.test(e.innerHTML)}async function za(e,t){const n=await tt(e,t);if(J(n.node)&&we(n.node)&&!ja(n.node))return n.node;const{ownerDocument:r,log:o,tasks:a,svgStyleElement:i,svgDefsElement:s,svgStyles:c,font:d,progress:l,autoDestruct:f,onCloneNode:h,onEmbedNode:u,onCreateForeignObjectSvg:g}=n;o.time("clone node");const v=await nt(n.node,n,!0);if(i&&r){let L="";c.forEach((C,x)=>{L+=`${C.join(`,
`)} {
  ${x}
}
`}),i.appendChild(r.createTextNode(L))}o.timeEnd("clone node"),await(h==null?void 0:h(v)),d!==!1&&J(v)&&(o.time("embed web font"),await Oa(v,n),o.timeEnd("embed web font")),o.time("embed node"),vn(v,n);const m=a.length;let k=0;const S=async()=>{for(;;){const L=a.pop();if(!L)break;try{await L}catch(C){n.log.warn("Failed to run task",C)}l==null||l(++k,m)}};l==null||l(k,m),await Promise.all([...Array.from({length:4})].map(S)),o.timeEnd("embed node"),await(u==null?void 0:u(v));const E=Wa(v,n);return s&&E.insertBefore(s,E.children[0]),i&&E.insertBefore(i,E.children[0]),f&&xa(n),await(g==null?void 0:g(E)),E}function Wa(e,t){const{width:n,height:r}=t,o=ta(n,r,e.ownerDocument),a=o.ownerDocument.createElementNS(o.namespaceURI,"foreignObject");return a.setAttributeNS(null,"x","0%"),a.setAttributeNS(null,"y","0%"),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.append(e),o.appendChild(a),o}async function Va(e,t){var i;const n=await tt(e,t),r=await za(n),o=na(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=hn(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(De,"defs"),n.svgStyles.clear());const a=ie(o,r.ownerDocument);return await ha(a,n)}async function Ya(e,t){const n=await tt(e,t),{log:r,type:o,quality:a,dpi:i}=n,s=await Va(n);r.time("canvas to blob");const c=await ra(s,o,a);if(["image/png","image/jpeg"].includes(o)&&i){const d=await sa(c.slice(0,33));let l=new Uint8Array(d);return o==="image/png"?l=Rr(l,i):o==="image/jpeg"&&(l=Ir(l,i)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:o})}return r.timeEnd("canvas to blob"),c}let z=null,Et=null;function ee(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!z||!document.body.contains(z))&&(z=document.createElement("div"),z.id="app-toast",z.className="app-toast",z.setAttribute("role","status"),z.setAttribute("aria-live","polite"),document.body.appendChild(z)),z.textContent=n,z.offsetWidth,z.classList.add("visible"),clearTimeout(Et),Et=setTimeout(()=>{z&&z.classList.remove("visible")},t))}function We(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function Ga(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function wn(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),o=Math.max(1,Math.round(r.width||e.offsetWidth||0)),a=Math.max(1,Math.round(r.height||e.offsetHeight||0)),s=await Ya(e,{width:o,height:a,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([s],t,{type:"image/png"});return{blob:s,file:c}}function kn(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Ve(e,{title:t="",text:n="",downloadName:r}={}){const o=r||e.name||"file";if(Ga())try{const i=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}let a="";try{a=URL.createObjectURL(e)}catch{a=""}if(a)try{if(window.open(a,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(a)}catch{}},6e4),"opened"}catch{}try{if(kn(e,o),a)try{URL.revokeObjectURL(a)}catch{}return"downloaded"}catch{if(a)try{URL.revokeObjectURL(a)}catch{}return"failed"}}async function Sn(e,t,{title:n="",text:r="",downloadName:o}={}){const a=o||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return kn(t,a),"downloaded"}catch{return"failed"}}function Ye(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&ee(r)}function $n(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&ee(n)}let Se=null;function Ge(e={}){return Se&&Se(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",o=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",a=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${o}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${a}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const c=f=>{s||(s=!0,Se=null,n.classList.remove("visible"),document.removeEventListener("keydown",d),setTimeout(()=>n.remove(),200),t(f))},d=f=>{f.key==="Escape"?c(!1):f.key==="Enter"&&(f.preventDefault(),c(!0))};Se=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",f=>{f.target===n&&c(!1)}),document.addEventListener("keydown",d);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const Tt=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Ka=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],qe=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Lt=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],Mt="M6 15l6-6 6 6",At="M6 9l6 6 6-6";async function Xa(e,t,n){const r=document.getElementById(e);if(!r)return;const o=new Date,a={year:Number.isInteger(t)?t:o.getFullYear(),month:Number.isInteger(n)?n:o.getMonth(),view:"days",expanded:!1,weekOnly:!1};let i=null,s=null,c=0,d=!1;r.innerHTML=`
        <div class="calendar-section" id="schedule">
            <div class="calendar-header">
                <div class="cal-nav">
                    <button class="cal-nav-btn" id="calPrev" type="button" aria-label="Предыдущий месяц">‹</button>
                    <h2 class="cal-month-label" id="calMonth"></h2>
                    <button class="cal-nav-btn" id="calNext" type="button" aria-label="Следующий месяц">›</button>
                    <button type="button" class="icon-btn calendar-export-icon" id="calAddAll"
                            title="Добавить всё в календарь" aria-label="Добавить всё в календарь" disabled>
                        ${dr}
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
        </div>`;const l=r.querySelector("#calendar-content"),f=r.querySelector("#calMonth"),h=r.querySelectorAll(".view-btn"),u=r.querySelector("#calAddAll");h.forEach(p=>p.addEventListener("click",()=>{a.view=p.dataset.view,h.forEach(b=>{const y=b===p;b.classList.toggle("active",y),b.setAttribute("aria-pressed",y?"true":"false")}),O()})),r.querySelector("#calPrev").addEventListener("click",()=>g(-1)),r.querySelector("#calNext").addEventListener("click",()=>g(1)),u&&u.addEventListener("click",C);function g(p){let b=a.month+p,y=a.year;b<0?(b=11,y-=1):b>11&&(b=0,y+=1),a.month=b,a.year=y,a.expanded=!1,x()}function v(p){return String(p).padStart(2,"0")}function m(p,b){if(!Array.isArray(b)||!b.length)return!1;const y=Date.now();return b.some(w=>{const{time:T}=Zt(w);return xe(a.year,a.month,p,T).getTime()>y})}function k(){return!i||!i.days?!1:Object.keys(i.days).some(p=>{const b=i.days[p];return b&&m(Number(p),b.services)})}function S(){const p=[];if(!i||!i.days)return p;const b=new Date,y=new Date(b.getFullYear(),b.getMonth(),b.getDate()).getTime();return Object.keys(i.days).map(Number).sort((w,T)=>w-T).forEach(w=>{if(new Date(a.year,a.month,w).getTime()<y)return;const A=i.days[w];A&&Array.isArray(A.services)&&A.services.length&&p.push(...yt(a.year,a.month,w,A.services))}),p}function E(p,b,y){return`<button type="button" class="icon-btn ${p}" data-alarm-day="${b}" title="Добавить в календарь" aria-label="${y||"Добавить в календарь"}">${Jt}</button>`}async function L(p,b){const y=i&&i.days?i.days[p]:null;if(!y||!Array.isArray(y.services)||!y.services.length)return;const w=yt(a.year,a.month,p,y.services);if(!(!w.length||!await Ge())){b&&(b.disabled=!0);try{const A=Ue(w),_=`sluzhba-${a.year}-${v(a.month+1)}-${v(p)}.ics`,P=We(A,_),D=await Ve(P,{title:"Богослужение",text:"Богослужение",downloadName:_});Ye(D,{calendar:!0})}catch(A){console.error("[Calendar] Не удалось собрать .ics дня:",A),ee("Не удалось сохранить файл")}finally{b&&(b.disabled=!1)}}}async function C(){const p=S();if(!(!p.length||!await Ge())){u&&(u.disabled=!0);try{const y=Ue(p),w=`raspisanie-${a.year}-${v(a.month+1)}.ics`,T=We(y,w),A=await Ve(T,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:w});Ye(A,{calendar:!0})}catch(y){console.error("[Calendar] Не удалось собрать .ics месяца:",y),ee("Не удалось сохранить файл")}finally{u&&(u.disabled=!k())}}}async function x(){if(l.innerHTML='<p class="cal-loading">Загрузка…</p>',f.textContent=`${Lt[a.month]} ${a.year}`,i=await Fe(a.year,a.month),i&&i.month&&(f.textContent=i.month),u&&(u.disabled=!k()),i&&i.days){const p=new Date;if(p.getFullYear()===a.year&&p.getMonth()===a.month)s=p.getDate();else{const y=Object.keys(i.days).map(Number).sort((w,T)=>w-T);s=y.length?y[0]:1}}else s=null;O()}function O(){if(!i||!i.days){l.innerHTML=`<div class="cal-empty">Расписание на ${Lt[a.month].toLowerCase()} ${a.year} пока не опубликовано.</div>`;return}a.view==="days"?lt():Rn()}function q(){return!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches)}function M(p=!0){const b=l.querySelector(".calendar-grid-with-weeks");if(!b)return;const y=b.querySelector(".calendar-weeks-viewport"),w=b.querySelector(".calendar-weeks"),T=w&&w.children[c];if(!y||!w||!T)return;if(!q()){y.style.height="",w.style.transform="";return}const A=a.weekOnly;if(!A&&!p){y.style.height="",w.style.transform="";return}const _=A?T.offsetHeight:w.offsetHeight;p||(y.style.transition="none"),p&&A&&!y.style.height&&(y.style.height=`${w.offsetHeight}px`,y.getBoundingClientRect()),y.style.height=`${_}px`,w.style.transform=`translateY(${A?-T.offsetTop:0}px)`,p||requestAnimationFrame(()=>{y.style.transition=""})}function N(p){if(p===a.weekOnly)return;a.weekOnly=p;const b=l.querySelector(".calendar-grid-with-weeks");b&&b.classList.toggle("is-week",p);const y=l.querySelector("#calWeekToggle");if(y){y.setAttribute("aria-expanded",p?"false":"true"),y.setAttribute("aria-label",p?"Показать весь месяц":"Свернуть календарь до недели");const w=y.querySelector(".cal-week-toggle-icon path");w&&w.setAttribute("d",p?At:Mt)}M(!0)}function I(p){const w=(7-new Date(a.year,a.month,p).getDay())%7;return p+w}function $(p){const b=F(I(p));return b?b.replace("-я",""):""}function F(p){if(!i.weeks)return"";const b=i.weeks[p];if(!b)return"";const y=b.match(/(\d+)-я/);return y?`${y[1]}-я`:""}function W(p){if(!i.weeks)return"";const b=i.weeks[I(p)];return b?b.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function de(){var w;const p=new Date;if(p.getFullYear()!==a.year||p.getMonth()!==a.month)return null;const b=Object.keys(i.days).map(Number).filter(T=>Array.isArray(i.days[T].services)&&i.days[T].services.length).sort((T,A)=>T-A);if(!b.length)return null;const y=p.getDate();return b.includes(y)?y:(w=b.find(T=>T>y))!=null?w:b[b.length-1]}function _n(p,b){const w=new Date(a.year,a.month,p).getDay();let T="day-cell";(w===0||w===6)&&(T+=" weekend"),w===0&&(T+=" sunday");const A=i.days[p];A&&A.type==="feast"&&(T+=" feast-day"),p===b&&(T+=" today"),s===p&&(T+=" selected");let _=`<div class="${T}" data-day="${p}">`;return _+=`<div class="day-number">${p}</div>`,A&&A.services&&(_+='<div class="day-services">',A.services.forEach(P=>{let D="dot-default",R="М";P.includes("Литургия")?(D="dot-liturgy",R="Л"):P.includes("Всенощное")?(D="dot-vigil",R="В"):P.includes("Заупокойная")&&(D="dot-default",R="З");const H=P.match(/\d{1,2}:\d{2}/),U=H?H[0]:"";_+=`<div class="service-item"><span class="dot ${D}"></span><span class="service-time">${U}<span class="service-abbr"> ${R}</span></span></div>`}),_+="</div>"),_+="</div>",_}function Rn(){const p=a.year,b=a.month,y=new Date(p,b+1,0).getDate(),w=new Date(p,b,1).getDay(),T=w===0?6:w-1,A=new Date,_=A.getFullYear()===p&&A.getMonth()===b?A.getDate():null,P=Tt.map((B,Y)=>`<div class="weekday${Y>=5?" weekend":""}">${B}</div>`).join(""),D=T+y,R=Math.ceil(D/7),H=new Date(p,b,0).getDate();let U="";for(let B=0;B<R;B++){let Y="";for(let X=0;X<7;X++){const j=B*7+X-T+1;if(j>=1&&j<=y)Y+=_n(j,_);else{const Ne=j<1?-1:1,ue=j<1?H+j:j-y,te=new Date(p,b+Ne,ue),oe=`Перейти к ${ue} ${qe[te.getMonth()]} ${te.getFullYear()}`;Y+=`<div class="day-cell day-cell--other" data-month-shift="${Ne}" role="button" tabindex="0" aria-label="${oe}"><div class="day-number">${ue}</div></div>`}}U+=`<div class="calendar-week">${Y}</div>`}c=s?Math.floor((T+s-1)/7):0,l.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${a.weekOnly?" is-week":""}">
                        <div class="calendar-weekdays">${P}</div>
                        <div class="calendar-weeks-viewport">
                            <div class="calendar-weeks">${U}</div>
                        </div>
                    </div>
                    <button class="cal-week-toggle" type="button" id="calWeekToggle"
                            aria-expanded="${a.weekOnly?"false":"true"}"
                            aria-label="${a.weekOnly?"Показать весь месяц":"Свернуть календарь до недели"}">
                        <svg class="cal-week-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true" focusable="false">
                            <path d="${a.weekOnly?At:Mt}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,it(l.querySelector("#selected-day-card-container")),qn();const G=l.querySelector(".calendar-weeks");G&&G.children[c]&&G.children[c].classList.add("is-active"),l.querySelectorAll(".day-cell[data-day]").forEach(B=>{B.addEventListener("click",()=>{st(parseInt(B.dataset.day,10))})});const K=l.querySelector(".calendar-weeks-viewport");K&&K.addEventListener("transitionend",B=>{B.propertyName==="height"&&!a.weekOnly&&(K.style.height="")}),M(!1);const V=l.querySelector("#calWeekToggle");V&&V.addEventListener("click",()=>N(!a.weekOnly)),l.querySelectorAll(".day-cell--other[data-month-shift]").forEach(B=>{const Y=Number(B.dataset.monthShift),X=()=>g(Y);B.addEventListener("click",X),B.addEventListener("keydown",j=>{(j.key==="Enter"||j.key===" ")&&(j.preventDefault(),X())})})}function qn(){if(d)return;const p=l.querySelector("#selected-day-card-container");if(!p)return;d=!0;let b=0,y=0,w=!1,T=!1;const A=R=>{if(R.touches.length!==1){w=!1;return}const H=R.touches[0];b=H.clientX,y=H.clientY,w=!0,T=!1},_=R=>{if(!w||R.touches.length!==1)return;const H=R.touches[0],U=H.clientX-b,G=H.clientY-y;Math.abs(G)>Math.abs(U)&&Math.abs(G)>10&&(w=!1)},P=R=>{if(!w||T)return;const H=R.changedTouches[0];if(w=!1,!H)return;const U=H.clientX-b,G=H.clientY-y;if(Math.abs(U)<60||Math.abs(U)<Math.abs(G)*1.4)return;const K=R.target;K&&K.closest&&K.closest("a, button")||(T=!0,U<0?ot(1):ot(-1),setTimeout(()=>{T=!1},350))},D=()=>{w=!1};p.addEventListener("touchstart",A,{passive:!0}),p.addEventListener("touchmove",_,{passive:!0}),p.addEventListener("touchend",P),p.addEventListener("touchcancel",D)}function ot(p){if(!i||!i.days)return;const b=new Date(a.year,a.month+1,0).getDate(),w=(s!=null?s:1)+p;w<1||w>b||st(w)}function st(p){if(!i||!i.days)return;s=p,l.querySelectorAll(".day-cell[data-day]").forEach(T=>{T.classList.toggle("selected",Number(T.dataset.day)===p)});const b=l.querySelector(".calendar-weeks"),y=l.querySelector(`.day-cell[data-day="${p}"]`),w=y?y.closest(".calendar-week"):null;if(b&&w){const T=Array.prototype.indexOf.call(b.children,w);T>=0&&T!==c&&(c=T,[...b.children].forEach((A,_)=>A.classList.toggle("is-active",_===T)),M(!1))}it(l.querySelector("#selected-day-card-container"))}function it(p,{animate:b=!0}={}){const y=s!=null?i.days[s]:null;let w=p.querySelector(".selected-day-card");const T=!w;w||(w=document.createElement("div"),w.className="selected-day-card");let A="";if(!y)A=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const _=new Date(a.year,a.month,s);let P="";Array.isArray(y.services)&&y.services.forEach(V=>{const B=V.match(/\d{1,2}:\d{2}/),Y=B?B[0]:"",X=(B?V.replace(B[0],""):V).trim();P+=`
                        <div class="card-service-item">
                            <span class="dot ${ct(V)}"></span>
                            <span class="card-service-name">${X}</span>
                            ${Y?`<span class="card-service-time">${Y}</span>`:""}
                        </div>`});const D=$(s)?`Неделя ${$(s)}-я`:"",R=D?`<div class="card-week">${D}</div>`:"",H=y.saint?`<div class="card-saint">${y.saint}</div>`:"";let U="";y.notes&&y.notes.length>0&&(U=`<div class="card-notes">${y.notes.map(V=>`<p>${V}</p>`).join("")}</div>`);const K=m(s,y.services)?E("card-alarm-btn",s,"Добавить службы дня в календарь"):"";A=`
                <div class="card-header">
                    <div class="card-header-main">
                        <div class="card-date">${s} ${qe[a.month]}</div>
                        <div class="card-weekday">${Ka[_.getDay()]}</div>
                    </div>
                    ${K}
                </div>
                <div class="card-body">
                    <div class="card-services">${P}</div>
                    ${R}
                    ${H}
                    ${U}
                </div>`}w.innerHTML=A,w.querySelectorAll(".card-alarm-btn").forEach(_=>{_.addEventListener("click",()=>L(Number(_.dataset.alarmDay),_))}),T&&(p.innerHTML="",p.appendChild(w)),b?w.classList.contains("visible")||requestAnimationFrame(()=>w.classList.add("visible")):w.classList.add("visible")}function ct(p){return p.includes("Литургия")?"dot-liturgy":p.includes("Всенощное")?"dot-vigil":"dot-default"}const On=7;function lt(){const p=new Date(a.year,a.month+1,0).getDate(),b=de(),y=Object.keys(i.days).map(Number).filter(D=>D>=1&&D<=p).sort((D,R)=>D-R),w=y.length>On,T=new Date,A=new Date(T.getFullYear(),T.getMonth(),T.getDate());let _=`<div class="schedule-list${a.expanded?" is-expanded":""}">`;y.forEach(D=>{const R=i.days[D];if(!R)return;const H=new Date(a.year,a.month,D),U=Tt[(H.getDay()+6)%7],G=R.type==="feast",K=H.getDay()===0,V=D===b,B=W(D),Y=H<A,X=Array.isArray(R.services)?R.services:[],j=X.map(oe=>{const ke=oe.match(/\d{1,2}:\d{2}/),ut=ke?ke[0]:"",Bn=(ke?oe.replace(ke[0],""):oe).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${ct(oe)}"></span>
                        <span class="schedule-service-name">${Bn}</span>
                        ${ut?`<span class="schedule-service-time">${ut}</span>`:""}
                    </div>`}).join(""),ue=m(D,X)?E("schedule-alarm-btn",D,`Добавить службы ${D} ${qe[a.month]} в календарь`):"",te=["schedule-row"];G&&te.push("feast-day"),K&&te.push("sunday"),V?te.push("current-day"):Y&&te.push("is-past"),_+=`
                <div class="${te.join(" ")}" data-day="${D}"${V?' aria-current="date"':""}>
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
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${a.expanded}">
                        ${a.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),l.innerHTML=_;const P=l.querySelector("#scheduleExpand");P&&P.addEventListener("click",()=>{a.expanded=!a.expanded,lt()}),l.querySelectorAll(".schedule-alarm-btn").forEach(D=>{D.addEventListener("click",R=>{R.stopPropagation(),L(Number(D.dataset.alarmDay),D)})}),requestAnimationFrame(dt)}function dt(){if(a.view!=="days"||a.expanded)return;const p=l.querySelector(".schedule-list"),b=l.querySelector(".schedule-row.current-day");if(!p||!b)return;const y=p.getBoundingClientRect(),w=window.innerHeight||document.documentElement.clientHeight;if(!y.height||y.top>=w||y.bottom<=0)return;const T=b.getBoundingClientRect(),A=T.top-y.top+p.scrollTop-(p.clientHeight-T.height)/2,_=Math.max(0,p.scrollHeight-p.clientHeight),P=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);p.scrollTo({top:Math.max(0,Math.min(A,_)),behavior:P?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(b=>{b.some(y=>y.isIntersecting)&&requestAnimationFrame(dt)},{threshold:.15}).observe(r),x()}async function Qa(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const d=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(n=d[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const r="toprotor@protonmail.com",o=encodeURIComponent("Предложение по улучшению сайта храма"),a=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),i=`mailto:${r}?subject=${o}&body=${a}`;t.innerHTML=`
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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(Gt("./assets/icons/contacts-icons.svg","icon-vk"))})}const Ja={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},xt=50;async function Za(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Qn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,o)=>{const a=Ja[r.id]||"";return`
                        <button type="button"
                                class="history-stage-chip${o===0?" active":""}"
                                data-stage="${o}"
                                aria-pressed="${o===0?"true":"false"}">
                            <strong class="history-stage-chip-year">${r.year||`Период ${o+1}`}</strong>
                            ${a?`<span class="history-stage-chip-hint">${a}</span>`:""}
                        </button>
                    `}).join("")}
            </div>
            ${t.map((r,o)=>`
                <div class="history-stage-panel"
                     data-stage-panel="${o}"${o===0?"":" hidden"}>
                    <div class="history-cards">
                        ${to(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,eo(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".history-period"),a=r.closest(".history-period-media");a&&a.remove(),o&&o.classList.add("history-period--no-media")})})}}function eo(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),o=e.querySelector('[data-stage-nav="next"]');let a=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;a=s,t.forEach((d,l)=>{const f=l===s;d.classList.toggle("active",f),d.setAttribute("aria-pressed",f?"true":"false")}),n.forEach((d,l)=>{d.hidden=l!==s}),r&&(r.disabled=s===0),o&&(o.disabled=s===n.length-1);const c=t[s];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,c)=>{s.addEventListener("click",()=>i(c))}),r&&r.addEventListener("click",()=>i(a-1)),o&&o.addEventListener("click",()=>i(a+1)),r&&(r.disabled=a===0),o&&(o.disabled=a===n.length-1),n.forEach(s=>{let c=null,d=null;s.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,d=null;return}c=l.touches[0].clientX,d=l.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",l=>{if(c===null)return;const f=l.changedTouches&&l.changedTouches[0],h=f?f.clientX-c:0,u=f?f.clientY-d:0;c=null,d=null,!(Math.abs(u)>Math.abs(h))&&(h<=-xt?i(a+1):h>=xt&&i(a-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{c=null,d=null},{passive:!0})})}function to(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function no(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await nr(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(a=>/настоятел/i.test(a.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${ro(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${ao(r)}
            </div>
        </article>
    `;const o=e.querySelector(".rector-photo img");o&&o.addEventListener("error",()=>{const a=document.createElement("div");a.className="rector-photo rector-photo--placeholder",a.textContent="✥";const i=o.closest(".rector-photo");i&&i.replaceWith(a)})}function ro(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function ao(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
            ${t.map(([r,o])=>`
                <div class="rector-fact">
                    <dt class="rector-fact-label">${r}</dt>
                    <dd class="rector-fact-value">${o}</dd>
                </div>
            `).join("")}
            ${n}
        </dl>
    `}async function oo(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Jn(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((o,a)=>(o.level||0)-(a.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(io).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(o=>{o.addEventListener("error",()=>{const a=o.closest(".hierarchy-step-photo");a&&a.remove()})})}function so(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function io(e){const t=so(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function co(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Zn(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],o=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const a=lo(t.image);e.innerHTML=`
        <article class="patron">
            ${a?`
            <div class="patron-media">
                <img src="${a}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${r.length?`<div class="patron-life">${r.map(i=>`<p>${i}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${o.length?`
                <div class="patron-links">
                    ${o.map(i=>`<a class="patron-link" href="${i.url}" target="_blank" rel="noopener">${i.label||i.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const s=()=>{const c=i.closest(".patron-media");c&&c.remove()};if(i.complete&&i.naturalWidth===0){s();return}i.addEventListener("error",s)})}function lo(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const uo=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],ho={history:Za,rector:no,hierarchy:oo,patron:co};function fo(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${uo.map(c=>`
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),o=t.querySelector(".church-screen-content"),a=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const d=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){d();return}c.addEventListener("error",d)});const i=()=>{r.hidden=!0,n.hidden=!1,delete o.dataset.tab,o.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=c=>{const d=ho[c];d&&(n.hidden=!0,r.hidden=!1,o.dataset.tab=c,o.innerHTML="",d(o),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>s(c.dataset.section))}),a.addEventListener("click",i)}async function mo(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Qe(),Wt()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const o=r&&r.schedule_info,a=o&&o.title?String(o.title):"",i=o&&Array.isArray(o.items)?o.items.filter(c=>c&&(c.name||c.time)):[];a&&i.length&&`${a}${i.map(c=>{const d=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${d}${d&&l?" — ":""}${l}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function po(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(o=>o&&typeof o.url=="string"&&o.url.trim()).map(o=>({label:typeof o.label=="string"&&o.label.trim()?o.label.trim():"Открыть 3D-тур",url:o.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function go(e){var I;const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Qe(),Wt()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const o=n.working_hours.map($=>`<li>${$}</li>`).join(""),a=r&&r.schedule_info,i=a&&a.title?String(a.title):"",s=a&&Array.isArray(a.items)?a.items.filter($=>$&&($.name||$.time)):[],c=i&&s.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${i}</h3>
                <ul class="contacts-schedule-list">
                    ${s.map($=>{const F=$.name?`<strong>${$.name}</strong>`:"",W=$.time?String($.time):"";return`<li class="contacts-schedule-item">${F}${F&&W?" — ":""}${W}</li>`}).join("")}
                </ul>
            </div>`:"",d="55.828678, 38.201837",[l,f]=d.split(",").map($=>$.trim()),h=`https://yandex.ru/map-widget/v1/?ll=${f}%2C${l}&z=16&pt=${f},${l}&l=map`,u=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${d}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${d}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${f},${l}`}],g=po(n),v=`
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
                <a href="https://yandex.ru/maps/?pt=${f},${l}&z=16&l=map"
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
        </div>`,m=`
        <div class="route-sheet" id="routeSheet" role="dialog" aria-modal="true" aria-label="Открыть маршрут" hidden>
            <div class="route-sheet-backdrop" data-close-route></div>
            <div class="route-sheet-panel" role="document">
                <div class="route-sheet-handle" aria-hidden="true"></div>
                <h3 class="route-sheet-title">Открыть маршрут</h3>
                <div class="route-sheet-options">
                    ${u.map($=>`
                        <a href="${$.url}" target="_blank" rel="noopener" class="route-option">
                            ${$.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,k=g?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${g.title}</p>
            <p class="action-menu-text">${g.description}</p>
            <div class="action-options">
                ${g.links.map($=>`<a href="${$.url}" target="_blank" rel="noopener" class="action-option">${$.label}</a>`).join("")}
            </div>
        </div>`:"";t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${n.title}</h2>

                <!-- Адрес и карта — в начале страницы -->
                <div class="contacts-location">
                    <h3 class="contacts-section-title">Адрес храма</h3>
                    <p class="contacts-address">${n.address}</p>
                    ${v}
                    ${g?`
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
                        <ul class="info-hours">${o}</ul>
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
        ${m}
    `;const S="./assets/icons/contacts-icons.svg",E=document.getElementById("social-vk");E&&E.appendChild(Gt(S,"icon-vk","icon-social-small"));const L=t.querySelector(".contacts-actions"),C=Array.from(t.querySelectorAll(".action-btn")),x=($=null)=>{C.forEach(F=>{if(F===$)return;const W=document.getElementById(F.getAttribute("aria-controls"));W&&W.classList.remove("open"),F.classList.remove("is-open"),F.setAttribute("aria-expanded","false")})};C.forEach($=>{const F=document.getElementById($.getAttribute("aria-controls"));F&&$.addEventListener("click",W=>{W.stopPropagation();const de=!F.classList.contains("open");x($),F.classList.toggle("open",de),$.classList.toggle("is-open",de),$.setAttribute("aria-expanded",String(de))})}),L&&document.addEventListener("click",$=>{L.contains($.target)||x()}),document.addEventListener("keydown",$=>{$.key==="Escape"&&x()});const O=t.querySelector("#routeBtn"),q=t.querySelector("#routeSheet"),M=()=>{q&&(q.hidden=!1,requestAnimationFrame(()=>q.classList.add("open")),O&&O.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},N=()=>{q&&(q.classList.remove("open"),O&&O.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{q&&!q.classList.contains("open")&&(q.hidden=!0)},250))};O==null||O.addEventListener("click",$=>{$.stopPropagation(),M()}),t.querySelectorAll("[data-close-route]").forEach($=>{$.addEventListener("click",N)}),document.addEventListener("keydown",$=>{$.key==="Escape"&&q&&!q.hidden&&N()})}function Ke(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(s=>`<li>${s}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const o=n.querySelector(".modal-close"),a=n.querySelector(".info-btn"),i=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};o.addEventListener("click",i),a.addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}function yo(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function bo(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return yo(t)}async function En(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const o=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([o]),!0}catch{}return bo(r)}const re={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},vo="Скопировано",Ct=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Qt}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Сохранить как фото" aria-label="Сохранить цитату как фото">
            ${Xt}
        </button>
    </div>`;async function wo(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=s=>{var c,d;(c=s.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>ko(s,n)),(d=s.querySelector(".quote-share-btn"))==null||d.addEventListener("click",()=>$o(s))},o=s=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Ct}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},r(c))},a=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Ct}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${re.text}</blockquote>
                <cite class="quote-fallback-source">${re.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:re.text,link:re.link,title:re.source}},r(s))};let i=null;try{i=await or()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?o(i):a()}function ko(e,t){const n=So(e,t),r=`<blockquote>${It(n.text)}</blockquote><p><em>${It(n.source)}</em></p>`,o=`> ${n.text}

_${n.source}_`;En(r,o).then(a=>{ee(a?vo:"Не удалось скопировать")})}function So(e,t){if(t&&t.isFallback)return{text:re.text,source:re.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",o="";if(n){const a=Array.from(n.children).filter(i=>(i.innerText||"").trim());a.length>=2?(r=a[0].innerText.trim(),o=a.slice(1).map(i=>i.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!o){const a=t&&t.data&&t.data.title;o=a&&a.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:o}}function It(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function $o(e){const t=e.querySelector(".quote-share-btn");t&&(t.disabled=!0);try{const{blob:n,file:r}=await wn(e,{filename:"цитата-дня.png"}),o=await Sn(r,n,{title:"Цитата дня",text:"Цитата дня",downloadName:"цитата-дня.png"});$n(o)}catch(n){console.error("[Quote] Не удалось сделать скриншот:",n),ee("Не удалось создать картинку")}finally{t&&(t.disabled=!1)}}function Eo(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function Tn(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:o="",showButton:a=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||Eo(t.html,null),c=a&&!!s;return e.innerHTML=`
        <div class="azbyka-widget ${o}">
            <div class="azbyka-label">${r}</div>
            <div class="azbyka-text">${t.html}</div>
            ${c?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${i}
                    </a>
                </div>`:""}
        </div>
    `,!0}function Ln(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Mn(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:o="",text:a="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,d=!!(o||a),l=d?`
            <div class="azbyka-text azbyka-fallback">
                ${o?`<h3 class="azbyka-fallback-title">${o}</h3>`:""}
                ${a?`<p class="azbyka-fallback-text">${a}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,f=["azbyka-widget",d?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${f}">
            <div class="azbyka-label">${n}</div>
            ${l}
            ${s?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${c}
                    </a>
                </div>`:""}
        </div>
    `}const Oe="Вопрос дня",Dt={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function To(e){const t=document.getElementById(e);if(!t)return;Ln(t,Oe);let n=null;try{n=await sr()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){Mn(t,{label:Oe,modifier:"azbyka-question",heading:Dt.heading,text:Dt.text});return}Tn(t,n,{label:Oe,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const Be="Термин дня",Nt={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Lo(e){const t=document.getElementById(e);if(!t)return;Ln(t,Be);let n=null;try{n=await ir()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){Mn(t,{label:Be,modifier:"azbyka-term",heading:Nt.heading,text:Nt.text});return}Tn(t,n,{label:Be,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Mo="https://azbyka.ru/days/widgets/presentations.json",rt="Святые дня",Ao=12e3;async function xo(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${rt}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await Co(Ao),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");Io(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),Do(t)}}}async function Co(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),o=await fetch(`${Mo}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!o.ok)throw new Error(`HTTP ${o.status}`);return await o.json()}finally{clearTimeout(n)}}function Io(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],o=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${rt}</div>
        <div class="azbyka-saints-body">
            ${o?`<div class="days-image">${o}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(a=>{a.target||(a.target="_blank",a.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(a=>{if(a.style.width="",a.style.height="",a.style.maxWidth="",a.removeAttribute("width"),a.removeAttribute("height"),!a.alt){const i=a.closest("a");a.alt=i&&i.title||"Икона святого дня"}a.loading="lazy",a.decoding="async"})}function Do(e){e.innerHTML=`
        <div class="azbyka-label">${rt}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function No(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function _o(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function Ro(e){const i=[],s=e.length;let c=0,d=128,l=72,f=e.lastIndexOf("-");f<0&&(f=0);for(let h=0;h<f;h++){const u=e.charCodeAt(h);if(u>=128)throw new Error("bad punycode");i.push(u)}for(let h=f>0?f+1:0;h<s;){const u=c;let g=1;for(let m=36;;m+=36){if(h>=s)throw new Error("bad punycode");const k=No(e.charCodeAt(h++));if(k<0)throw new Error("bad punycode digit");c+=k*g;const S=m<=l?1:m>=l+26?26:m-l;if(k<S)break;g*=36-S}const v=i.length+1;l=_o(c-u,v,u===0),d+=Math.floor(c/v),c%=v,i.splice(c,0,d),c++}return i.map(h=>String.fromCodePoint(h)).join("")}function qo(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return Ro(t.slice(4))}catch{return t}}).join(".")}function Oo(){try{const e=location.origin,t=location.hostname,n=qo(t),r=e.replace(`://${t}`,`://${n}`),o=`${location.pathname}#services`;return{href:`${e}${o}`,display:`${r}${o}`}}catch{return{href:"#services",display:"#services"}}}const Bo=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Ho=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Po(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function Fo(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Po(r)}`}const Uo="Скопировано";function $e(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function jo(e,t){const{href:n,display:r}=Oo(),o=e.map(d=>{const l=$e(d.time||"—:—"),f=$e(d.name||"Богослужение");return`<li>${l} — ${f}</li>`}).join(""),a=e.map(d=>{const l=d.time||"—:—",f=d.name||"Богослужение";return`• ${l} — ${f}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${$e(t)}</strong></p><ul>${o}</ul></blockquote><p>Открыть календарь: <a href="${n}">${$e(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${a}

Открыть календарь: ${r}`;return{html:s,plain:c}}let me=null;function zo(e,t,n){me&&(clearTimeout(me),me=null);let r=null;if(t.forEach(d=>{const l=String(d.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const f=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||f>r)&&(r=f)}),r===null)return;const o=Math.floor(r/60),a=r%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,o,a,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const c=Math.min(s+1e3,1440*60*1e3);me=setTimeout(()=>{me=null,An(e)},c)}async function An(e){var c,d,l;const t=document.getElementById(e);if(!t)return;const n=await Vt(1);if(!n.length){t.innerHTML="";return}const r=n[0],o=`${Ho[r.date.getDay()]}, ${r.day} ${Bo[r.monthIndex]||""}`,a=Fo(r.date),i=n.map(f=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${f.time||"—:—"}</span>
            <span class="mob-svc-name">${f.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${Qt}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${Xt}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Jt}
                    </button>
                </div>
            </div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${o}</span>
                <span class="mob-nearest-until">${a}</span>
            </div>
            <ul class="mob-nearest-list">${i}</ul>
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `;const s=t.querySelector(".mob-nearest");(c=s.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:f,plain:h}=jo(n,o);En(f,h).then(u=>{ee(u?Uo:"Не удалось скопировать")})}),(d=s.querySelector(".mob-photo-btn"))==null||d.addEventListener("click",async f=>{const h=f.currentTarget;h.disabled=!0;try{const{blob:u,file:g}=await wn(s,{filename:"ближайшая-служба.png"}),v=await Sn(g,u,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});$n(v)}catch(u){console.error("[Nearest] Не удалось сделать скриншот:",u),ee("Не удалось создать картинку")}finally{h.disabled=!1}}),(l=s.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async f=>{const h=f.currentTarget,u=r.date.getFullYear(),g=n.map((m,k)=>({year:u,monthIndex:m.monthIndex,day:m.day,time:m.time,name:m.name||"Богослужение",index:k}));if(!(!g.length||!await Ge())){h.disabled=!0;try{const m=Ue(g),k=`sluzhba-${u}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,S=We(m,k),E=await Ve(S,{title:"Богослужение",text:"Богослужение",downloadName:k});Ye(E,{calendar:!0})}catch(m){console.error("[Nearest] Не удалось собрать .ics:",m),ee("Не удалось сохранить файл")}finally{h.disabled=!1}}}),zo(e,n,r)}const Wo={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},ne=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Ee=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function xn(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await Xn()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,xn(e)};return}const r=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const o=new Map;r.forEach((m,k)=>{const S=m.category||"";o.has(S)||o.set(S,{label:m.categoryLabel||Wo[S]||(S?S.replace(/_/g," "):"Другие фотографии"),indices:[]}),o.get(S).indices.push(k)});const a=[...o.values()].map(m=>m.indices[0]).slice(0,4);for(let m=0;m<r.length&&a.length<4;m++)a.includes(m)||a.push(m);const i=[{label:"Все фотографии",indices:r.map((m,k)=>k),coverIndices:a},...o.values()];let s=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${i.map((m,k)=>{const S=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${k}">
                        <div class="gallery-album-cover${S.length>1?" gallery-album-cover--collage":""}" data-count="${S.length}">
                            ${S.map(E=>`<img src="${ne(r[E].src)}" alt="" loading="lazy" decoding="async">`).join("")}
                        </div>
                        <span class="gallery-album-info">${ne(m.label)}<small>${m.indices.length} фото</small></span>
                    </button>`}).join("")}
            </div>
            <section class="gallery-detail" hidden>
                <button type="button" class="gallery-back">← Назад к альбомам</button>
                <h2 class="gallery-album-title" tabindex="-1"></h2>
                <p class="gallery-album-count"></p>
                <div class="gallery-grid gallery-photos"></div>
            </section>
        </div>`;const c=t.querySelector(".gallery-albums"),d=t.querySelector(".gallery-detail"),l=t.querySelector(".gallery-photos"),f=t.querySelector(".gallery-album-title");let h=null,u=0;const g=t.querySelector(".gallery-page-head"),v=()=>s?s.indices.map(m=>r[m]):[];c.addEventListener("click",m=>{const k=m.target.closest("[data-album]");k&&(s=i[Number(k.dataset.album)],s&&(h=k,u=window.scrollY,f.textContent=s.label,d.querySelector(".gallery-album-count").textContent=`${s.indices.length} фото`,l.innerHTML=s.indices.map(S=>Vo(r[S],S)).join(""),Yo(l),c.hidden=!0,g.hidden=!0,d.hidden=!1,f.focus({preventScroll:!0}),d.scrollIntoView({block:"start",behavior:"instant"})))}),d.querySelector(".gallery-back").addEventListener("click",()=>{d.hidden=!0,l.replaceChildren(),s=null,c.hidden=!1,g.hidden=!1,h==null||h.focus({preventScroll:!0}),window.scrollTo({top:u,behavior:"instant"})}),c.querySelectorAll("img").forEach(m=>{const k=()=>{m.style.visibility="hidden"};m.addEventListener("error",k),m.complete&&!m.naturalWidth&&k()}),Go({grid:l,photos:r,getVisiblePhotos:v})}function Vo(e,t){const n=e.alt||"",r=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${ne(r)}" data-index="${t}"
                aria-label="${ne(n||"Открыть фотографию")}">
            <img src="${ne(e.src)}" alt="${ne(n)}" loading="lazy" decoding="async">
        </button>`}function Yo(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),o=document.createElement("span");o.className="gallery-item-placeholder",o.textContent="✥",t.replaceWith(o),r&&(r.dataset.broken="1",r.disabled=!0,r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function Go({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const o=r.querySelector(".gallery-lightbox-stage"),a=r.querySelector(".gallery-lightbox-img"),i=r.querySelector(".gallery-lightbox-counter"),s=r.querySelector(".gallery-lightbox-caption"),c=r.querySelector(".gallery-lightbox-thumbs"),d=r.querySelector(".gallery-lightbox-close"),l=r.querySelector('[data-dir="prev"]'),f=r.querySelector('[data-dir="next"]');let h=[],u=0,g=!1,v=null;a.addEventListener("error",()=>{g&&(a.hidden=!0,s.textContent="Не удалось загрузить фотографию",s.hidden=!1)});let m=0;const k=()=>{c.innerHTML=h.map((M,N)=>{const $=M.alt||""||`Фото ${N+1} из ${h.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${N}"
                        aria-label="${ne($)}">
                    <img src="${ne(M.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},S=(M=Ee())=>{const N=c.querySelectorAll(".gallery-lightbox-thumb");N.forEach(($,F)=>{const W=F===u;$.classList.toggle("active",W),W?$.setAttribute("aria-current","true"):$.removeAttribute("aria-current")});const I=N[u];I&&typeof I.scrollIntoView=="function"&&I.scrollIntoView({behavior:M,inline:"center",block:"nearest"})},E=({scroll:M=Ee()}={})=>{const N=h[u];if(!N)return;a.hidden=!1,i.textContent=`${u+1} / ${h.length}`,a.src=N.src;const I=N.alt||"";a.alt=I,s.textContent=I,s.hidden=!I;const $=h.length>1;l.hidden=!$,f.hidden=!$,c.hidden=!$,S(M)},L=M=>{h.length<=1||(u=(u+M+h.length)%h.length,E({scroll:Ee()}))},C=(M,N)=>{const I=new Set([...e.querySelectorAll(".gallery-item:disabled")].map($=>t[Number($.dataset.index)]));h=n().filter($=>!I.has($)),h.length&&(u=h.indexOf(t[M]),u<0&&(u=0),v=N||null,r.hidden=!1,g=!0,document.body.classList.add("gallery-lightbox-open"),k(),E({scroll:"auto"}),d.focus({preventScroll:!0}))},x=()=>{g&&(r.hidden=!0,g=!1,a.removeAttribute("src"),c.replaceChildren(),h=[],document.body.classList.remove("gallery-lightbox-open"),v&&document.contains(v)&&v.focus({preventScroll:!0}),v=null)};e.addEventListener("click",M=>{const N=M.target.closest(".gallery-item");if(!N||N.dataset.broken==="1")return;const I=Number(N.dataset.index);Number.isInteger(I)&&C(I,N)}),c.addEventListener("click",M=>{const N=M.target.closest(".gallery-lightbox-thumb");if(!N)return;const I=Number(N.dataset.thumbIndex);!Number.isInteger(I)||I===u||(u=I,E({scroll:Ee()}))}),d.addEventListener("click",x),l.addEventListener("click",()=>L(-1)),f.addEventListener("click",()=>L(1)),r.addEventListener("click",M=>{Date.now()-m<350||(M.target===r||M.target===o)&&x()});let O=null,q=null;o.addEventListener("touchstart",M=>{M.touches.length===1&&(O=M.touches[0].clientX,q=M.touches[0].clientY)},{passive:!0}),o.addEventListener("touchcancel",()=>{O=q=null}),o.addEventListener("touchend",M=>{if(O===null)return;const N=M.changedTouches[0],I=N.clientX-O,$=N.clientY-q;O=null,q=null,!(Math.abs(I)<40||Math.abs(I)<=Math.abs($))&&(m=Date.now(),L(I<0?1:-1))},{passive:!0}),document.addEventListener("keydown",M=>{if(g)if(M.key==="Tab"){const N=[...r.querySelectorAll("button:not([disabled])")].filter(F=>F.getClientRects().length),I=N[0],$=N[N.length-1];M.shiftKey&&(document.activeElement===I||!r.contains(document.activeElement))?(M.preventDefault(),$==null||$.focus()):!M.shiftKey&&(document.activeElement===$||!r.contains(document.activeElement))&&(M.preventDefault(),I==null||I.focus())}else M.key==="Escape"?x():M.key==="ArrowLeft"?(M.preventDefault(),L(-1)):M.key==="ArrowRight"&&(M.preventDefault(),L(1))})}const _t="install_prompt_shown";function Ko(e){try{return localStorage.getItem(e)}catch{return null}}function Xo(e,t){try{localStorage.setItem(e,t)}catch{}}function Qo(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Ko(_t))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let o=null,a=null,i=!1;const s=document.createElement("div");s.className="install-prompt",document.body.appendChild(s);const c=()=>{i=!0,s.classList.remove("visible"),Xo(_t,"true"),setTimeout(()=>s.remove(),300)},d=l=>{if(i||a===l)return;a=l;let f="",h="";n?(f='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',h='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(f="Нажмите кнопку ниже, чтобы установить приложение.",h=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(f="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",h='<button type="button" class="install-prompt-close">Понятно</button>')),s.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${f}</p>
                </div>
                <div class="install-prompt-actions">
                    ${h}
                </div>
            </div>
        `;const u=s.querySelector(".install-prompt-close");u&&u.addEventListener("click",c);const g=s.querySelector("#nativeInstallBtn");g&&g.addEventListener("click",async()=>{o&&(o.prompt(),await o.userChoice,o=null,c())}),setTimeout(()=>s.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),o=l,d("native")}),window.addEventListener("appinstalled",()=>{o=null,c()}),setTimeout(()=>{a||d("fallback")},2e3)}const Cn="weather_snow_cache",Jo=1800*1e3,Zo=5e3,es=55.835,ts=38.185,ns=new Set([71,73,75,77,85,86]),rs=`https://api.open-meteo.com/v1/forecast?latitude=${es}&longitude=${ts}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let Te=null;function as(){try{const e=localStorage.getItem(Cn);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function os(e){try{localStorage.setItem(Cn,JSON.stringify(e))}catch{}}async function ss(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},Zo);try{const n=await fetch(rs,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),o=r&&r.current;if(!o)throw new Error("в ответе нет блока current");const a=Number(o.weather_code),i=Number(o.snowfall||0);return ns.has(a)||i>0}finally{clearTimeout(t)}}async function is(){const e=as();return e&&Date.now()-e.ts<Jo?e.snowing:(Te||(Te=ss().then(t=>(os({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{Te=null})),Te)}const Rt="snow-layer",cs="snowflake",ls=26,ds=14,In="(max-width: 767px)",Xe="snow_override";let Q=null,qt=!1,Ot=0,He=null;function us(e){try{return localStorage.getItem(e)}catch{return null}}function Bt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function hs(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function at(){return!!(window.matchMedia&&window.matchMedia(In).matches)}function Dn(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function fs(){return at()?ds:ls}function Nn(){const e=us(Xe);return e==="on"||e==="off"?e:null}function ce(e){e==="on"||e==="off"?Bt(Xe,e):Bt(Xe,null)}function ms(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?ce("on"):["0","false","off","no"].includes(t)?ce("off"):ce(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function ps(){return He||(He=is()),He}function gs(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function ys(e){const t=document.createElement("span");t.className=cs;const n=(e+1)*7919,r=f=>gs(n+f),o=3+Math.round(r(1)*4),a=r(2)*100,i=9+r(3)*10,s=-(r(4)*19),c=Math.round(r(5)*60-30),d=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${o}px`,t.style.height=`${o}px`,t.style.left=`${a.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",d.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function bs(){if(Q||document.querySelector(`.${Rt}`))return;Q=document.createElement("div"),Q.className=Rt,Q.setAttribute("aria-hidden","true");const e=fs();for(let t=0;t<e;t+=1)Q.appendChild(ys(t));document.body.appendChild(Q)}function vs(){Q&&(Q.remove(),Q=null)}async function ws(){if(hs())return!1;const e=Nn();if(e==="on")return!0;if(e==="off"||!ve()||!at()||!Dn())return!1;const t=await ps();return t===null?!0:t}async function Ht(){const e=Ot+=1,t=await ws();e===Ot&&(t?bs():vs())}function Le(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Ht()):setTimeout(()=>Ht(),0)}function ks(){if(!qt){if(qt=!0,ms(),window.addEventListener("hashchange",Le),window.matchMedia){const e=window.matchMedia(In);e.addEventListener?e.addEventListener("change",Le):e.addListener&&e.addListener(Le)}Le()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{ce("on"),window.location.reload()},off:()=>{ce("off"),window.location.reload()},auto:()=>{ce(null),window.location.reload()},state:()=>({override:Nn(),winter:ve(),mobile:at(),home:Dn(),layer:!!Q})});const Ss=["home","services","calendar","church","gallery","contacts"];function $s(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":Ss.includes(t)?t:"home"}let Pt=!1;function Ft(){const e=$s();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!Pt&&(Pt=!0,xn("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;Kn(),ks(),Wn("header-root"),mr("hero-root"),$r("mobile-nav-root"),wo("azbyka-quote-root"),An("home-nearest-root"),To("azbyka-question-root"),Lo("azbyka-term-root"),xo("azbyka-saints-root"),mo("church-intro"),fo("church-root"),go("contacts-root"),Er("services-welcome-root",!0),Xa("calendar-root",e.getFullYear(),e.getMonth()),Qa("footer-root"),window.addEventListener("hashchange",Ft),Ft(),Qo(),await Es()});async function Es(){if(!localStorage.getItem("welcome_shown")){Ke({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await pt();r&&localStorage.setItem("app_version",r.version);return}const t=await pt();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(Ke({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Ts()}async function Ts(){const e=await tr(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),o=t.find(a=>{if(!a||a.enabled===!1||a.id&&n.includes(a.id))return!1;if(a.until){const i=Date.parse(a.until);if(!Number.isNaN(i)&&r>i)return!1}return!0});o&&(Ke({type:o.type||"announcement",title:o.title,message:o.message,items:o.items,buttonText:o.buttonText,thanksText:o.thanksText}),o.id&&(n.push(o.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
