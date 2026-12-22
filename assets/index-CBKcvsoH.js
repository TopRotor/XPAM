(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();function Ln(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function xn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function at(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const Cn=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,In=`<img class="brand-symbol" src="${Cn}" alt="" aria-hidden="true">`,Nn=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],_n=Nn.filter(e=>e.page!=="calendar");function Rn(e){const t=document.getElementById(e);if(!t)return;Ln(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${In}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${_n.map(a=>`<a href="${a.href}" data-page="${a.page}" class="${a.page==="home"?"active":""}">${a.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=a=>{const o=a==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};r(at()),n.addEventListener("click",()=>{r(xn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(at())})}const _e="season_override",Dn=[11,0,1];function qn(e){try{return localStorage.getItem(e)}catch{return null}}function ot(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function _t(e=new Date){return Dn.includes(e.getMonth())?"winter":"summer"}function Rt(){const e=qn(_e);return e==="winter"||e==="summer"?e:null}function J(e){e==="winter"||e==="summer"?ot(_e,e):ot(_e,null)}function Bn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?J("winter"):["0","false","off","no"].includes(t)?J("summer"):J(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function de(){return(Rt()||_t())==="winter"}function On(){Bn();const e=de();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{J("winter"),window.location.reload()},off:()=>{J("summer"),window.location.reload()},auto:()=>{J(null),window.location.reload()},state:()=>({winter:de(),dateSeason:_t(),override:Rt()})});const Le=new Map;async function z(e){if(Le.has(e))return Le.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return Le.set(e,n),n}async function Pn(){try{const e=await z("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Hn(){try{const e=await z("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Un(){try{const e=await z("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function jn(){try{return await z("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function Fn(e){return String(e).padStart(2,"0")}const st=new Set;async function Re(e,t,n=!1){const r=new Date,a=Number.isInteger(e)?e:r.getFullYear(),o=Number.isInteger(t)?t:r.getMonth(),i=[`./data/schedule/${a}/${Fn(o+1)}.json`,`./data/schedule/${a}/${o+1}.json`];for(const s of new Set(i))if(!st.has(s))try{const c=await z(s);return c&&c.year===void 0&&(c.year=a),c&&c.monthIndex===void 0&&(c.monthIndex=o),c}catch(c){if(c.status===404)st.add(s);else if(n)throw c}return null}async function Dt(){try{return await z("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function ze(){try{return await z("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function it(){try{return await z("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function zn(){try{const e=await z("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function Vn(){try{const e=await z("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function qt(e=3,t=new Date){const n=f=>{const d=String(f==null?"":f).match(/(\d{1,2}):(\d{2})/);return d?parseInt(d[1],10)*60+parseInt(d[2],10):null},r=(f,d,g)=>{const{year:y,monthIndex:b}=f,v=new Date(y,b,d);return(g.services||[]).map(S=>{const m=S.match(/(\d{1,2}:\d{2})/);return{date:v,day:d,monthIndex:b,time:m?m[1]:"",name:(m?S.replace(m[0],""):S).trim(),saint:g.saint||""}})},a=(f,d,g)=>{const{year:y,monthIndex:b}=f;let v=null;if((g.services||[]).forEach($=>{const M=n($);M!=null&&(v===null||M>v)&&(v=M)}),v===null)return new Date(y,b,d+1,0,0,0,0).getTime();const S=Math.floor(v/60),m=v%60;return new Date(y,b,d,S,m,0,0).getTime()+36e5},o=f=>Object.keys(f.days).map(Number).sort((d,g)=>d-g).filter(d=>{const g=f.days[d];return!g||!Array.isArray(g.services)||!g.services.length?!1:t.getTime()<a(f,d,g)}),i=(f,d,g)=>{const y=[];let b=0;for(const v of d){const S=f.days[v];if(!(!S||!Array.isArray(S.services)||!S.services.length)&&(y.push(...r(f,v,S)),b+=1,b>=g))break}return y},s=await Re();if(s&&s.days){const f=o(s);if(f.length){const d=i(s,f,e);if(d.length)return d}}const c=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let u=c.year,l=c.monthIndex+1;l>11&&(l=0,u+=1);const h=await Re(u,l);if(h&&h.days){const f=o(h);if(f.length){const d=i(h,f,e);if(d.length)return d}}if(s&&s.days){const f=Object.keys(s.days).map(Number).sort((d,g)=>d-g);return i(s,f,e)}return[]}const Wn="https://azbyka.ru/wp-json/az/v1",Yn=12e3;async function Ve(e){const t=new AbortController,n=setTimeout(()=>t.abort(),Yn);try{const r=await fetch(`${Wn}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const a=await r.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function Gn(){return Ve("bquote-of-day")}function Kn(){return Ve("question-of-day")}function Xn(){return Ve("term-of-day")}const Qn="./images/common/hero.jpg",Jn="./images/common/hero_winter.jpg";function Bt(e=de()){return e?Jn:Qn}function Ot(e,t,n=""){const r="http://www.w3.org/2000/svg",a=document.createElementNS(r,"svg");n&&a.setAttribute("class",n),a.setAttribute("aria-hidden","true"),a.setAttribute("focusable","false");const o=document.createElementNS(r,"use");return o.setAttribute("href",`${e}#${t}`),a.appendChild(o),a}const We=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Pt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,Ht=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Zn=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,ct=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,Ut=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,er=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${We}</svg>`,tr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],nr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function rr(e){const t=document.getElementById(e);if(!t)return;const n=Bt();let r=[];try{r=await qt(1)}catch{r=[]}const a=r.length?r[0]:null,o=a?`${tr[a.date.getDay()]}, ${a.day} ${nr[a.monthIndex]}`:"",i=r.length===1?`<div class="note-time">${a.time||"—:—"}</div>
           <div class="note-type">${a.name}</div>`:`<ul class="note-services">
               ${r.map(u=>`
                   <li class="note-service">
                       <span class="note-service-time">${u.time||"—:—"}</span>
                       <span class="note-service-name">${u.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${er}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${a?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${Ut}</span> Ближайшее богослужение</div>
                    <div class="note-date">${o}</div>
                    ${i}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const s=t.querySelector(".hero");s&&ar(s,n);const c=t.querySelector(".hero h1");c&&or(c)}function ar(e,t){const n=o=>{const i=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},r=Bt(!1);if(n(t),t===r)return;const a=new Image;a.onerror=()=>n(r),a.src=new URL(t,document.baseURI).href}function or(e){function t(){e.style.fontSize="";const a=e.parentElement,o=a?a.clientWidth:e.clientWidth;if(!o)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>o+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const sr=new URL("./assets/icons/chram.png",document.baseURI).href,ie={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${We}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${sr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},ir=[{href:"#home",page:"home",label:"Главная",icon:ie.home},{href:"#services",page:"services",label:"Службы",icon:ie.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:ie.calendar},{href:"#church",page:"church",label:"О храме",icon:ie.about}],cr=ir.filter(e=>e.page!=="calendar"),lr=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],ur=["gallery","contacts"];function dr(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function hr(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${lr.map(s=>`<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${cr.map(s=>`
                <a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${s.icon}</span>
                    <span class="mobile-nav-label">${s.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${ie.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),a=document.getElementById("mobileMoreBackdrop"),o=()=>{const s=n.classList.contains("open"),c=ur.includes(dr());r.classList.toggle("active",s||c),r.setAttribute("aria-expanded",String(s)),a&&a.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),o()};r.addEventListener("click",()=>{n.classList.toggle("open"),o()}),a&&a.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),ze().then(s=>{const c=s&&s.social&&s.social.vk;if(!c)return;const u=document.createElement("a");u.href=c,u.textContent="Группа ВКонтакте",u.target="_blank",u.rel="noopener noreferrer",u.addEventListener("click",i),n.appendChild(u)}).catch(()=>{}),window.addEventListener("hashchange",i),o()}function fr(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,a=new Date().getHours();let o="Добро пожаловать";a>=5&&a<12?o="Доброе утро":a>=12&&a<18?o="Добрый день":o="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],u=`${i.getDate()} ${c[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${u}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const mr=180,pr=60,gr="Храм Георгия Победоносца, Монино",yr="-//Храм Георгия Победоносца в Монино//Расписание//RU";function ae(e){return String(e).padStart(2,"0")}function oe(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function lt(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function br(e){if(lt(e)<=75)return e;const t=[];let n="",r=0;for(const a of e){const o=lt(a);r+o>75&&n?(t.push(n),n=" "+a,r=1+o):(n+=a,r+=o)}return n&&t.push(n),t.join(`\r
`)}function ve(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+ae(t.getUTCMonth()+1)+ae(t.getUTCDate())+"T"+ae(t.getUTCHours())+ae(t.getUTCMinutes())+ae(t.getUTCSeconds())+"Z"}function Se(e,t,n,r){const a=String(r||"").match(/(\d{1,2}):(\d{2})/),o=a?parseInt(a[1],10):0,i=a?parseInt(a[2],10):0,s=Date.UTC(e,t,n,o,i,0,0)-mr*60*1e3;return new Date(s)}function we(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",a=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:a}}function ut(e,t,n,r,a={}){const o=Date.now(),i=a.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((s,c)=>{const{time:u,name:l}=we(s),h=Se(e,t,n,u);return{year:e,monthIndex:t,day:n,time:u,name:l,index:c,location:a.location,description:a.description,_startMs:h.getTime()}}).filter(s=>!i||s._startMs>o).map(({_startMs:s,...c})=>c)}function vr(e,t,n){const r=e.time||"",a=e.name||"Богослужение",o=e.location||gr,i=Se(e.year,e.monthIndex,e.day,r),s=new Date(i.getTime()+pr*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${ve(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${ve(i)}`,`DTEND:${ve(s)}`,`SUMMARY:${oe(a)}`,`DESCRIPTION:${oe(e.description||a)}`,`LOCATION:${oe(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${oe(a)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${oe(a)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function De(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=ve(n),a=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${yr}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{Se(i.year,i.monthIndex,i.day,i.time||"").getTime()<=a||o.push(...vr(i,r,s))}),o.push("END:VCALENDAR"),o.map(br).join(`\r
`)+`\r
`}function wr(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const jt=112,Ft=72,zt=89,Vt=115;let xe;function kr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Sr(e){let t=-1;xe||(xe=kr());for(let n=0;n<e.length;n++)t=xe[(t^e[n])&255]^t>>>8;return t^-1}function $r(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===jt&&e[n-2]===Ft&&e[n-1]===zt&&e[n]===Vt)return n-3;return 0}function Er(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=jt,r[1]=Ft,r[2]=zt,r[3]=Vt,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const a=Sr(r),o=new Uint8Array(4);if(o[0]=a>>>24,o[1]=a>>>16,o[2]=a>>>8,o[3]=a&255,n){const i=$r(e);return e.set(r,i),e.set(o,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(r,37),s.set(o,50),s}}const Wt="[modern-screenshot]",K=typeof window!="undefined",Tr=K&&"Worker"in window,Mr=K&&"atob"in window;var Nt;const Ye=K?(Nt=window.navigator)==null?void 0:Nt.userAgent:"",Yt=Ye.includes("Chrome"),ke=Ye.includes("AppleWebKit")&&!Yt,Ge=Ye.includes("Firefox"),Ar=e=>e&&"__CONTEXT__"in e,Lr=e=>e.constructor.name==="CSSFontFaceRule",xr=e=>e.constructor.name==="CSSImportRule",Cr=e=>e.constructor.name==="CSSLayerBlockRule",F=e=>e.nodeType===1,he=e=>typeof e.className=="object",Gt=e=>e.tagName==="image",Ir=e=>e.tagName==="use",ce=e=>F(e)&&typeof e.style!="undefined"&&!he(e),Nr=e=>e.nodeType===8,_r=e=>e.nodeType===3,te=e=>e.tagName==="IMG",$e=e=>e.tagName==="VIDEO",Rr=e=>e.tagName==="CANVAS",Dr=e=>e.tagName==="TEXTAREA",qr=e=>e.tagName==="INPUT",Br=e=>e.tagName==="STYLE",Or=e=>e.tagName==="SCRIPT",Pr=e=>e.tagName==="SELECT",Hr=e=>e.tagName==="SLOT",Ur=e=>e.tagName==="IFRAME",jr=(...e)=>console.warn(Wt,...e);function Fr(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const qe=e=>e.startsWith("data:");function Kt(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(K&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!K)return e;const n=Ee().implementation.createHTMLDocument(),r=n.createElement("base"),a=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(a),t&&(r.href=t),a.href=e,a.href}function Ee(e){var t;return(t=e&&F(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Te="http://www.w3.org/2000/svg";function zr(e,t,n){const r=Ee(n).createElementNS(Te,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function Vr(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function Wr(e,t="image/png",n=1){try{return await new Promise((r,a)=>{e.toBlob(o=>{o?r(o):a(new Error("Blob is null"))},t,n)})}catch(r){if(Mr)return Yr(e.toDataURL(t,n));throw r}}function Yr(e){var s,c;const[t,n]=e.split(","),r=(c=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?c:void 0,a=window.atob(n),o=a.length,i=new Uint8Array(o);for(let u=0;u<o;u+=1)i[u]=a.charCodeAt(u);return new Blob([i],{type:r})}function Xt(e,t){return new Promise((n,r)=>{const a=new FileReader;a.onload=()=>n(a.result),a.onerror=()=>r(a.error),a.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?a.readAsDataURL(e):t==="arrayBuffer"&&a.readAsArrayBuffer(e)})}const Gr=e=>Xt(e,"dataUrl"),Kr=e=>Xt(e,"arrayBuffer");function Z(e,t){const n=Ee(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function le(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:a,onError:o,onWarn:i}=t!=null?t:{},s=typeof e=="string"?Z(e,Ee(a)):e;let c=null,u=null;function l(){n(s),c&&clearTimeout(c),u==null||u()}if(r&&(c=setTimeout(l,r)),$e(s)){const h=s.currentSrc||s.src;if(!h)return s.poster?le(s.poster,t).then(n):l();if(s.readyState>=2)return l();const f=l,d=g=>{i==null||i("Failed video load",h,g),o==null||o(g),l()};u=()=>{s.removeEventListener("loadeddata",f),s.removeEventListener("error",d)},s.addEventListener("loadeddata",f,{once:!0}),s.addEventListener("error",d,{once:!0})}else{const h=Gt(s)?s.href.baseVal:s.currentSrc||s.src;if(!h)return l();const f=async()=>{if(te(s)&&"decode"in s)try{await s.decode()}catch(g){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||h,g)}l()},d=g=>{i==null||i("Failed image load",s.dataset.originalSrc||h,g),l()};if(te(s)&&s.complete)return f();u=()=>{s.removeEventListener("load",f),s.removeEventListener("error",d)},s.addEventListener("load",f,{once:!0}),s.addEventListener("error",d,{once:!0})}})}async function Xr(e,t){ce(e)&&(te(e)||$e(e)?await le(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>le(r,t)))))}const Qt=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function Jt(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let dt=0;function Qr(e){const t=`${Wt}[#${dt}]`;return dt++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&jr(...n)}}function Jr(e){return{cache:e?"no-cache":"force-cache"}}async function Ke(e,t){return Ar(e)?e:Zr(e,{...t,autoDestruct:!0})}async function Zr(e,t){var d,g,y,b,v;const{scale:n=1,workerUrl:r,workerNumber:a=1}=t||{},o=!!(t!=null&&t.debug),i=(d=t==null?void 0:t.features)!=null?d:!0,s=(g=e.ownerDocument)!=null?g:K?window.document:void 0,c=(b=(y=e.ownerDocument)==null?void 0:y.defaultView)!=null?b:K?window:void 0,u=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:Jr((v=t==null?void 0:t.fetch)==null?void 0:v.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:a,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:Qr(o),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:Zt(s),svgDefsElement:s==null?void 0:s.createElementNS(Te,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:Tr&&r&&a?a:0})].map(()=>{try{const S=new Worker(r);return S.onmessage=async m=>{var M,I,_,A;const{url:w,result:$}=m.data;$?(I=(M=u.get(w))==null?void 0:M.resolve)==null||I.call(M,$):(A=(_=u.get(w))==null?void 0:_.reject)==null||A.call(_,new Error(`Error receiving message from worker: ${w}`))},S.onmessageerror=m=>{var $,M;const{url:w}=m.data;(M=($=u.get(w))==null?void 0:$.reject)==null||M.call($,new Error(`Error receiving message from worker: ${w}`))},S}catch(S){return l.log.warn("Failed to new Worker",S),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[Fr(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:u,drawImageCount:0,tasks:[],features:i,isEnable:S=>{var m,w;return S==="restoreScrollPosition"?typeof i=="boolean"?!1:(m=i[S])!=null?m:!1:typeof i=="boolean"?i:(w=i[S])!=null?w:!0},shadowRoots:[]};l.log.time("wait until load"),await Xr(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:h,height:f}=ea(e,l);return l.width=h,l.height=f,l}function Zt(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function ea(e,t){let{width:n,height:r}=t;if(F(e)&&(!n||!r)){const a=e.getBoundingClientRect();n=n||a.width||Number(e.getAttribute("width"))||0,r=r||a.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function ta(e,t){const{log:n,timeout:r,drawImageCount:a,drawImageInterval:o}=t;n.time("image to canvas");const i=await le(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=na(e.ownerDocument,t),u=()=>{try{c==null||c.drawImage(i,0,0,s.width,s.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(u(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<a;l++)await new Promise(h=>{setTimeout(()=>{c==null||c.clearRect(0,0,s.width,s.height),u(),h()},l+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function na(e,t){const{width:n,height:r,scale:a,backgroundColor:o,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*a),s.height=Math.floor(r*a),s.style.width=`${n}px`,s.style.height=`${r}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const c=s.getContext("2d");return c&&o&&(c.fillStyle=o,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function en(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return Z(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),r=e.getContext("2d"),a=n.getContext("2d");try{return r&&a&&a.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function ra(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return Xe(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function aa(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function oa(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return Z(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let a=!0;if(await le(n,{onError:()=>a=!1,onWarn:t.log.warn}),!a)return e.poster?Z(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const o=r.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const i=o.getContext("2d");i&&i.drawImage(n,0,0,o.width,o.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?Z(e.poster,e.ownerDocument):n}return en(o,t)}return n}function sa(e,t){return Rr(e)?en(e,t):Ur(e)?ra(e,t):te(e)?aa(e):$e(e)?oa(e,t):e.cloneNode(!1)}function ia(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${Qt()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const ca=["width","height","-webkit-text-fill-color"],la=["stroke","fill"];function tn(e,t,n){const{defaultComputedStyles:r}=n,a=e.nodeName.toLowerCase(),o=he(e)&&a!=="svg",i=o?la.map(y=>[y,e.getAttribute(y)]).filter(([,y])=>y!==null):[],s=[o&&"svg",a,i.map((y,b)=>`${y}=${b}`).join(","),t].filter(Boolean).join(":");if(r.has(s))return r.get(s);const c=ia(n),u=c==null?void 0:c.contentWindow;if(!u)return new Map;const l=u==null?void 0:u.document;let h,f;o?(h=l.createElementNS(Te,"svg"),f=h.ownerDocument.createElementNS(h.namespaceURI,a),i.forEach(([y,b])=>{f.setAttributeNS(null,y,b)}),h.appendChild(f)):h=f=l.createElement(a),f.textContent=" ",l.body.appendChild(h);const d=u.getComputedStyle(f,t),g=new Map;for(let y=d.length,b=0;b<y;b++){const v=d.item(b);ca.includes(v)||g.set(v,d.getPropertyValue(v))}return l.body.removeChild(h),r.set(s,g),g}function nn(e,t,n){var s;const r=new Map,a=[],o=new Map;if(n)for(const c of n)i(c);else for(let c=e.length,u=0;u<c;u++){const l=e.item(u);i(l)}for(let c=a.length,u=0;u<c;u++)(s=o.get(a[u]))==null||s.forEach((l,h)=>r.set(h,l));function i(c){const u=e.getPropertyValue(c),l=e.getPropertyPriority(c),h=c.lastIndexOf("-"),f=h>-1?c.substring(0,h):void 0;if(f){let d=o.get(f);d||(d=new Map,o.set(f,d)),d.set(c,[u,l])}t.get(c)===u&&!l||(f?a.push(f):r.set(c,[u,l]))}return r}function ua(e,t,n,r){var h,f,d,g;const{ownerWindow:a,includeStyleProperties:o,currentParentNodeStyle:i}=r,s=t.style,c=a.getComputedStyle(e),u=tn(e,null,r);i==null||i.forEach((y,b)=>{u.delete(b)});const l=nn(c,u,o);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((h=l.get("background-clip"))==null?void 0:h[0])==="text"&&t.classList.add("______background-clip--text"),Yt&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((f=l.get("overflow-x"))==null?void 0:f[0])==="hidden"||((d=l.get("overflow-y"))==null?void 0:d[0])==="hidden")&&((g=l.get("text-overflow"))==null?void 0:g[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let y=s.length,b=0;b<y;b++)s.removeProperty(s.item(b));return l.forEach(([y,b],v)=>{s.setProperty(v,y,b)}),l}function da(e,t){(Dr(e)||qr(e)||Pr(e))&&t.setAttribute("value",e.value)}const ha=["::before","::after"],fa=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function ma(e,t,n,r,a){const{ownerWindow:o,svgStyleElement:i,svgStyles:s,currentNodeStyle:c}=r;if(!i||!o)return;function u(l){var m;const h=o.getComputedStyle(e,l);let f=h.getPropertyValue("content");if(!f||f==="none")return;a==null||a(f),f=f.replace(/(')|(")|(counter\(.+\))/g,"");const d=[Qt()],g=tn(e,l,r);c==null||c.forEach((w,$)=>{g.delete($)});const y=nn(h,g,r.includeStyleProperties);y.delete("content"),y.delete("-webkit-locale"),((m=y.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text");const b=[`content: '${f}';`];if(y.forEach(([w,$],M)=>{b.push(`${M}: ${w}${$?" !important":""};`)}),b.length===1)return;try{t.className=[t.className,...d].join(" ")}catch(w){r.log.warn("Failed to copyPseudoClass",w);return}const v=b.join(`
  `);let S=s.get(v);S||(S=[],s.set(v,S)),S.push(`.${d[0]}${l}`)}ha.forEach(u),n&&fa.forEach(u)}const ht=new Set(["symbol"]);async function ft(e,t,n,r,a){if(F(n)&&(Br(n)||Or(n))||r.filter&&!r.filter(n))return;ht.has(t.nodeName)||ht.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const o=await Xe(n,r,!1,a);r.isEnable("restoreScrollPosition")&&pa(e,o),t.appendChild(o)}async function mt(e,t,n,r){var o;let a=e.firstChild;F(e)&&e.shadowRoot&&(a=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=a;i;i=i.nextSibling)if(!Nr(i))if(F(i)&&Hr(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let c=0;c<s.length;c++)await ft(e,t,s[c],n,r)}else await ft(e,t,i,n,r)}function pa(e,t){if(!ce(e)||!ce(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:a}=t.style,o=new DOMMatrix(a),{a:i,b:s,c,d:u}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-r,-n),o.a=i,o.b=s,o.c=c,o.d=u,t.style.transform=o.toString()}function ga(e,t){const{backgroundColor:n,width:r,height:a,style:o}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),r&&i.setProperty("width",`${r}px`,"important"),a&&i.setProperty("height",`${a}px`,"important"),o)for(const s in o)i[s]=o[s]}const ya=/^[\w-:]+$/;async function Xe(e,t,n=!1,r){var u,l,h,f;const{ownerDocument:a,ownerWindow:o,fontFamilies:i,onCloneEachNode:s}=t;if(a&&_r(e))return r&&/\S/.test(e.data)&&r(e.data),a.createTextNode(e.data);if(a&&o&&F(e)&&(ce(e)||he(e))){const d=await sa(e,t);if(t.isEnable("removeAbnormalAttributes")){const m=d.getAttributeNames();for(let w=m.length,$=0;$<w;$++){const M=m[$];ya.test(M)||d.removeAttribute(M)}}const g=t.currentNodeStyle=ua(e,d,n,t);n&&ga(d,t);let y=!1;if(t.isEnable("copyScrollbar")){const m=[(u=g.get("overflow-x"))==null?void 0:u[0],(l=g.get("overflow-y"))==null?void 0:l[0]];y=m.includes("scroll")||(m.includes("auto")||m.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const b=(h=g.get("text-transform"))==null?void 0:h[0],v=Jt((f=g.get("font-family"))==null?void 0:f[0]),S=v?m=>{b==="uppercase"?m=m.toUpperCase():b==="lowercase"?m=m.toLowerCase():b==="capitalize"&&(m=m[0].toUpperCase()+m.substring(1)),v.forEach(w=>{let $=i.get(w);$||i.set(w,$=new Set),m.split("").forEach(M=>$.add(M))})}:void 0;return ma(e,d,y,t,S),da(e,d),$e(e)||await mt(e,d,t,S),await(s==null?void 0:s(d)),d}const c=e.cloneNode(!1);return await mt(e,c,t),await(s==null?void 0:s(c)),c}function ba(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function va(e){const{url:t,timeout:n,responseType:r,...a}=e,o=new AbortController,i=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...a}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(r){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(Gr);default:return s.text()}}).finally(()=>clearTimeout(i))}function ue(e,t){const{url:n,requestType:r="text",responseType:a="text",imageDom:o}=t;let i=n;const{timeout:s,acceptOfImage:c,requests:u,fetchFn:l,fetch:{requestInit:h,bypassingCache:f,placeholderImage:d},font:g,workers:y,fontFamilies:b}=e;r==="image"&&(ke||Ge)&&e.drawImageCount++;let v=u.get(n);if(!v){f&&f instanceof RegExp&&f.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const S=r.startsWith("font")&&g&&g.minify,m=new Set;S&&r.split(";")[1].split(",").forEach(I=>{b.has(I)&&b.get(I).forEach(_=>m.add(_))});const w=S&&m.size,$={url:i,timeout:s,responseType:w?"arrayBuffer":a,headers:r==="image"?{accept:c}:void 0,...h};v={type:r,resolve:void 0,reject:void 0,response:null},v.response=(async()=>{if(l&&r==="image"){const M=await l(n);if(M)return M}return!ke&&n.startsWith("http")&&y.length?new Promise((M,I)=>{y[u.size&y.length-1].postMessage({rawUrl:n,...$}),v.resolve=M,v.reject=I}):va($)})().catch(M=>{if(u.delete(n),r==="image"&&d)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof d=="string"?d:d(o);throw M}),u.set(n,v)}return v.response}async function rn(e,t,n,r){if(!an(e))return e;for(const[a,o]of wa(e,t))try{const i=await ue(n,{url:o,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(ka(a),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",a,i)}return e}function an(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const on=/url\((['"]?)([^'"]+?)\1\)/g;function wa(e,t){const n=[];return e.replace(on,(r,a,o)=>(n.push([o,Kt(o,t)]),r)),n.filter(([r])=>!qe(r))}function ka(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Sa=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function $a(e,t){return Sa.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((ke||Ge)&&t.drawImageCount++,rn(r,null,t,!0).then(a=>{!a||r===a||e.setProperty(n,a,e.getPropertyPriority(n))}))}).filter(Boolean)}function Ea(e,t){if(te(e)){const n=e.currentSrc||e.src;if(!qe(n))return[ue(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(ke||Ge)&&t.drawImageCount++}else if(he(e)&&!qe(e.href.baseVal)){const n=e.href.baseVal;return[ue(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function Ta(e,t){var s;const{ownerDocument:n,svgDefsElement:r}=t,a=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!a)return[];const[o,i]=a.split("#");if(i){const c=`#${i}`,u=t.shadowRoots.reduce((l,h)=>l!=null?l:h.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(o&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(u)return r==null||r.appendChild(u.cloneNode(!0)),[];if(o)return[ue(t,{url:o,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function sn(e,t){const{tasks:n}=t;F(e)&&((te(e)||Gt(e))&&n.push(...Ea(e,t)),Ir(e)&&n.push(...Ta(e,t))),ce(e)&&n.push(...$a(e.style,t)),e.childNodes.forEach(r=>{sn(r,t)})}async function Ma(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:a,fontCssTexts:o,tasks:i,font:s}=t;if(!(!n||!r||!a.size))if(s&&s.cssText){const c=gt(s.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(d=>{try{return"cssRules"in d&&!!d.cssRules.length}catch(g){return t.log.warn(`Error while reading CSS rules from ${d.href}`,g),!1}}),u=n.implementation.createHTMLDocument(""),l=u.createElement("style");u.head.appendChild(l);const h=l.sheet;await Promise.all(c.flatMap(d=>Array.from(d.cssRules).map(async g=>{if(xr(g)){const y=g.href;let b="";try{b=await ue(t,{url:y,requestType:"text",responseType:"text"})}catch(S){t.log.warn(`Error fetch remote css import from ${y}`,S)}const v=b.replace(on,(S,m,w)=>S.replace(w,Kt(w,y)));for(const S of La(v))try{h.insertRule(S,h.cssRules.length)}catch(m){t.log.warn("Error inserting rule from remote css import",{rule:S,error:m})}}}))),h.cssRules.length&&c.push(h);const f=[];c.forEach(d=>{Be(d.cssRules,f)}),f.filter(d=>{var g;return Lr(d)&&an(d.style.getPropertyValue("src"))&&((g=Jt(d.style.getPropertyValue("font-family")))==null?void 0:g.some(y=>a.has(y)))}).forEach(d=>{const g=d,y=o.get(g.cssText);y?r.appendChild(n.createTextNode(`${y}
`)):i.push(rn(g.cssText,g.parentStyleSheet?g.parentStyleSheet.href:null,t).then(b=>{b=gt(b,t),o.set(g.cssText,b),r.appendChild(n.createTextNode(`${b}
`))}))})}}const Aa=/(\/\*[\s\S]*?\*\/)/g,pt=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function La(e){if(e==null)return[];const t=[];let n=e.replace(Aa,"");for(;;){const o=pt.exec(n);if(!o)break;t.push(o[0])}n=n.replace(pt,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,a=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=r.exec(n);if(o)a.lastIndex=r.lastIndex;else if(o=a.exec(n),o)r.lastIndex=a.lastIndex;else break;t.push(o[0])}return t}const xa=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Ca=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function gt(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(Ca,a=>{for(;;){const[o,,i]=xa.exec(a)||[];if(!i)return"";if(i===r)return`src: ${o};`}}):e}function Be(e,t=[]){for(const n of Array.from(e))Cr(n)?t.push(...Be(n.cssRules)):"cssRules"in n?Be(n.cssRules,t):t.push(n);return t}const Ia=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Na(e){return Ia.test(e.innerHTML)}async function _a(e,t){const n=await Ke(e,t);if(F(n.node)&&he(n.node)&&!Na(n.node))return n.node;const{ownerDocument:r,log:a,tasks:o,svgStyleElement:i,svgDefsElement:s,svgStyles:c,font:u,progress:l,autoDestruct:h,onCloneNode:f,onEmbedNode:d,onCreateForeignObjectSvg:g}=n;a.time("clone node");const y=await Xe(n.node,n,!0);if(i&&r){let w="";c.forEach(($,M)=>{w+=`${$.join(`,
`)} {
  ${M}
}
`}),i.appendChild(r.createTextNode(w))}a.timeEnd("clone node"),await(f==null?void 0:f(y)),u!==!1&&F(y)&&(a.time("embed web font"),await Ma(y,n),a.timeEnd("embed web font")),a.time("embed node"),sn(y,n);const b=o.length;let v=0;const S=async()=>{for(;;){const w=o.pop();if(!w)break;try{await w}catch($){n.log.warn("Failed to run task",$)}l==null||l(++v,b)}};l==null||l(v,b),await Promise.all([...Array.from({length:4})].map(S)),a.timeEnd("embed node"),await(d==null?void 0:d(y));const m=Ra(y,n);return s&&m.insertBefore(s,m.children[0]),i&&m.insertBefore(i,m.children[0]),h&&ba(n),await(g==null?void 0:g(m)),m}function Ra(e,t){const{width:n,height:r}=t,a=zr(n,r,e.ownerDocument),o=a.ownerDocument.createElementNS(a.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),a.appendChild(o),a}async function Da(e,t){var i;const n=await Ke(e,t),r=await _a(n),a=Vr(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=Zt(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(Te,"defs"),n.svgStyles.clear());const o=Z(a,r.ownerDocument);return await ta(o,n)}async function qa(e,t){const n=await Ke(e,t),{log:r,type:a,quality:o,dpi:i}=n,s=await Da(n);r.time("canvas to blob");const c=await Wr(s,a,o);if(["image/png","image/jpeg"].includes(a)&&i){const u=await Kr(c.slice(0,33));let l=new Uint8Array(u);return a==="image/png"?l=Er(l,i):a==="image/jpeg"&&(l=wr(l,i)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:a})}return r.timeEnd("canvas to blob"),c}let H=null,yt=null;function j(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!H||!document.body.contains(H))&&(H=document.createElement("div"),H.id="app-toast",H.className="app-toast",H.setAttribute("role","status"),H.setAttribute("aria-live","polite"),document.body.appendChild(H)),H.textContent=n,H.offsetWidth,H.classList.add("visible"),clearTimeout(yt),yt=setTimeout(()=>{H&&H.classList.remove("visible")},t))}function Oe(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function Ba(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function cn(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),a=Math.max(1,Math.round(r.width||e.offsetWidth||0)),o=Math.max(1,Math.round(r.height||e.offsetHeight||0)),s=await qa(e,{width:a,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([s],t,{type:"image/png"});return{blob:s,file:c}}function ln(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Pe(e,{title:t="",text:n="",downloadName:r}={}){const a=r||e.name||"file";if(Ba())try{const i=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(ln(e,a),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function un(e,t,{title:n="",text:r="",downloadName:a}={}){const o=a||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return ln(t,o),"downloaded"}catch{return"failed"}}function He(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&j(r)}function dn(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&j(n)}let fe=null;function Ue(e={}){return fe&&fe(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",a=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${a}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const c=h=>{s||(s=!0,fe=null,n.classList.remove("visible"),document.removeEventListener("keydown",u),setTimeout(()=>n.remove(),200),t(h))},u=h=>{h.key==="Escape"?c(!1):h.key==="Enter"&&(h.preventDefault(),c(!0))};fe=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",h=>{h.target===n&&c(!1)}),document.addEventListener("keydown",u);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const Oa=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],me=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Pa=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Ha=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],W=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Qe=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,Ua=Qe("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),ja=Qe("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),Fa=Qe("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),Q=()=>new Date(Date.now()+108e5),za=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},Va=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function bt(e){return!Array.isArray(e)||!e.length?[]:Va.filter(t=>e.some(n=>t.re.test(n)))}const Wa='<svg aria-hidden="true" viewBox="0 0 42 50">'+We+"</svg>";async function Ya(e,t,n,r=Re){var tt,nt,rt;const a=document.getElementById(e);if(!a)return;const o={year:Q().getUTCFullYear(),month:Q().getUTCMonth()};let i,s,c=0,u=!1,l=!1,h="days",f=!1;try{localStorage.getItem("parish.view")==="month"&&(h="month")}catch{}a.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${ja}По дням</button>
            <button data-act="month">${Fa}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${ct}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const d=a.querySelector("#calendar-content"),g=a.querySelector("[data-act=export]"),y=a.querySelector(".pc-memo"),b=()=>new Date(o.year,o.month+1,0).getDate(),v=p=>new Date(o.year,o.month,p).getDay(),S=()=>{const p=Q();return o.year===p.getUTCFullYear()&&o.month===p.getUTCMonth()?p.getUTCDate():0},m=()=>Object.keys((i==null?void 0:i.days)||{}).map(Number).filter(p=>{var E,T;return p>=1&&p<=b()&&((T=(E=i.days[p])==null?void 0:E.services)==null?void 0:T.length)}).sort((p,E)=>p-E),w=()=>m().find(p=>I(p,i.days[p].services)),$=p=>p+" "+Pa[o.month];function M(p){return String(p).padStart(2,"0")}function I(p,E){if(!Array.isArray(E)||!E.length)return!1;const T=Date.now();return E.some(L=>{const{time:D}=we(L);return Se(o.year,o.month,p,D).getTime()>T})}function _(){return!i||!i.days?!1:Object.keys(i.days).some(p=>{const E=i.days[p];return E&&I(Number(p),E.services)})}function A(){return m().flatMap(p=>ut(o.year,o.month,p,i.days[p].services))}async function x(p,E){const T=i&&i.days?i.days[p]:null;if(!T||!Array.isArray(T.services)||!T.services.length)return;const L=ut(o.year,o.month,p,T.services);if(!(!L.length||!await Ue())){E&&(E.disabled=!0);try{const R=De(L),B=`sluzhba-${o.year}-${M(o.month+1)}-${M(p)}.ics`,N=Oe(R,B),O=await Pe(N,{title:"Богослужение",text:"Богослужение",downloadName:B});He(O,{calendar:!0})}catch(R){console.error("[Calendar] Не удалось собрать .ics дня:",R),j("Не удалось сохранить файл")}finally{E&&(E.disabled=!1)}}}async function C(){const p=A();if(!(!p.length||!await Ue())){g&&(g.disabled=!0);try{const T=De(p),L=`raspisanie-${o.year}-${M(o.month+1)}.ics`,D=Oe(T,L),R=await Pe(D,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:L});He(R,{calendar:!0})}catch(T){console.error("[Calendar] Не удалось собрать .ics месяца:",T),j("Не удалось сохранить файл")}finally{g&&(g.disabled=!_())}}}async function k(p=0,E=0){const T=new Date(o.year,o.month+p,1);o.month=T.getMonth(),o.year=T.getFullYear();const L=++c;i=null,f=!1,u=!1,a.querySelector("h2").textContent=Ha[o.month]+" "+o.year,y.innerHTML="",ne(!0);try{const R=await r(o.year,o.month,!0);if(L!==c)return;i=R}catch{if(L!==c)return;f=!0}s=E||S()&&w()||S()||m()[0]||1;const D=(i==null?void 0:i.month_notes)||[];D.length&&(y.innerHTML="<h3>Прихожанам на заметку</h3><div>"+D.map(R=>`<p>${/пост\b|пост\s/i.test(R)?Wa:Ut}<span>${W(R).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),ne()}function q(p){var T;const E=p+(7-v(p))%7;return((T=i.weeks)==null?void 0:T[E])||""}function P(p){return p.length?p.map(E=>{const{time:T,name:L}=we(E);return`<div class="pc-line"><b>${W(T)}</b><span>${W(L)}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function X(p,E){return`<div class="pc-actions">
            ${I(p,E)?`<button data-act="save" data-d="${p}">${ct}В календарь</button>`:""}
            <button data-act="share" data-d="${p}">${Ua}Поделиться</button>
          </div>`}function Sn(p){var B;const E=i.days[p]||{},T=E.services||[],L=S()&&w()===p,D=[(B=i.weeks)==null?void 0:B[p],E.saint,...E.notes||[]].filter(Boolean),R=L&&T.find(N=>I(p,[N]));return`<article class="pc-card ${s===p&&!L?"pc-chosen":""} ${L?"pc-near":""}" data-date="${p}">
          ${R?`<div class="pc-next-label">Ближайшая служба${T.length>1?" в "+W(we(R).time):""}</div>`:""}
          <header>
            <h3>${$(p)}</h3>
            <span class="${v(p)===0?"pc-red":""}">${me[v(p)]}</span>
          </header>
          ${D.map(N=>'<p class="pc-caption">'+W(N)+"</p>").join("")}
          ${P(T)}
          ${T.length?X(p,T):""}
        </article>`}function $n(p){const E=i.days[p]||{},T=E.services||[],L=q(p),D=[E.saint,...E.notes||[]].filter(Boolean),R=m().filter(N=>N<p).pop(),B=m().find(N=>N>p);return`<article class="pc-card pc-detail" data-date="${p}">
          <header class="pc-head">
            <button data-act="day" data-d="${R||0}" ${R?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${$(p)}</h3>
              <span class="${v(p)===0?"pc-red":""}">${me[v(p)]}</span>
            </div>
            <button data-act="day" data-d="${B||0}" ${B?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${L?`<p class="pc-week">${W(L)}</p>`:""}
          ${P(T)}
          ${D.length?`<div class="pc-note">${D.map(N=>'<p class="pc-caption">'+W(N)+"</p>").join("")}</div>`:""}
          ${T.length?X(p,T):""}
        </article>`}function En(){const p=m(),E=p.filter(L=>I(L,i.days[L].services)),T=S()?E.slice(0,5):p;return p.length?`<div class="pc-list">
            ${T.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(u?p:T).map(L=>Sn(L)).join("")}
            ${T.length<p.length?`<button class="pc-more" data-act="all" aria-expanded="${u}">${u?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function Tn(){var B;const p=(v(1)+6)%7,E=l&&za(),T=E?Math.floor((s+p-1)/7)*7:0,L=E?T+7:Math.ceil((b()+p)/7)*7;let D=Oa.map(N=>"<span>"+N+"</span>").join("");for(let N=T;N<L;N++){const O=N+1-p;if(O<1||O>b()){D+="<span></span>";continue}const V=i.days[O],Me=(V==null?void 0:V.services)||[],An=bt(Me);D+=`<button data-act="day" data-d="${O}" aria-pressed="${s===O}"
                ${S()===O?'aria-current="date"':""}
                aria-label="${$(O)}, ${me[v(O)]}. ${W(Me.join(", ")||"Нет служб")}"
                class="${Me.length?"pc-busy":""} ${(V==null?void 0:V.type)==="feast"||(B=V==null?void 0:V.notes)!=null&&B.some(Ae=>/праздник/i.test(Ae))?"pc-feast":""}">
                ${O}<span>${An.map(Ae=>'<i class="pc-'+Ae.id+'"></i>').join("")}</span></button>`}const R=bt(Object.values(i.days).flatMap(N=>(N==null?void 0:N.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${D}</div>
          ${R.length?`<div class="pc-key">${R.map(N=>`<span><i class="pc-${N.id}"></i>${N.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!l}">${l?"Весь месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${$n(s)}</aside></div>`}function ne(p=!1){g.disabled=!_(),a.querySelectorAll(".pc-tabs button").forEach(E=>E.setAttribute("aria-pressed",E.dataset.act===h)),d.innerHTML=p?'<p class="pc-center">Загрузка…</p>':f?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':i!=null&&i.days?h==="days"?En():Tn():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function Mn(p){const E=i.days[p],T=["Храм Георгия Победоносца, Монино",$(p)+" "+o.year+" · "+me[v(p)],q(p),E.saint,...E.services,...E.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:T});await navigator.clipboard.writeText(T),j("Расписание скопировано")}catch(L){L.name!=="AbortError"&&window.prompt("Скопируйте расписание",T)}}function et(p,E=!1){if(p<1||p>b())return;s=p,ne();const T=E?d.querySelector(`.pc-head button[data-d="${p}"]:not([disabled])`)||d.querySelector(".pc-head button:not([disabled])"):d.querySelector(`.pc-grid [data-d="${p}"]`);T==null||T.focus({preventScroll:!0})}a.addEventListener("click",p=>{var D,R,B,N;const E=p.target.closest("button[data-act]");if(!E||E.disabled)return;const{act:T,d:L}=E.dataset;switch(T){case"today":return o.year=Q().getUTCFullYear(),o.month=Q().getUTCMonth(),h==="days"&&(h="month"),k(0,Q().getUTCDate());case"next":return k(1);case"prev":return k(-1);case"retry":return k();case"export":return C();case"save":return x(+L,E);case"share":return Mn(+L);case"day":return et(+L,!!E.closest(".pc-head"));case"week":l=!l;break;case"all":u=!u;break;case"days":case"month":h=T;try{localStorage.setItem("parish.view",h)}catch{}h==="days"&&S()&&!((D=i==null?void 0:i.days)!=null&&D[s])&&(s=w()||S()),h==="days"&&S()&&((R=i==null?void 0:i.days)!=null&&R[s])&&(u=!m().filter(O=>I(O,i.days[O].services)).slice(0,5).includes(s))}ne(),T==="days"&&((B=d.querySelector(`[data-date="${s}"]`))==null||B.scrollIntoView({block:"nearest"})),T==="all"&&a.scrollIntoView({block:"start"}),T==="week"&&((N=d.querySelector(".pc-collapse"))==null||N.focus({preventScroll:!0}))});let re;d.addEventListener("touchstart",p=>{re=p.touches.length===1&&p.target.closest("aside")&&!p.target.closest("button")?p.touches[0]:null},{passive:!0}),d.addEventListener("touchend",p=>{if(!re)return;const E=p.changedTouches[0],T=E.clientX-re.clientX,L=E.clientY-re.clientY;re=null,Math.abs(T)>Math.max(55,Math.abs(L)*1.5)&&et(s-Math.sign(T))}),(rt=(tt=window.matchMedia)==null?void 0:(nt=tt.call(window,"(max-width: 767px)")).addEventListener)==null||rt.call(nt,"change",()=>{h==="month"&&i&&ne()}),await k()}async function Ga(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const u=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);u&&u[1]&&(n=u[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const r="toprotor@protonmail.com",a=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),i=`mailto:${r}?subject=${a}&body=${o}`;t.innerHTML=`
        <footer class="site-footer">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-brand-col">
                        <div class="footer-brand">Храм Георгия<br>Победоносца</div>
                        <p>Русская православная церковь<br>пгт Монино</p>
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
                        <p>пгт Монино, ул. Генерала Ковачевича, 19А<br>8 (496) 253-45-25<br>al-bukov@mail.ru</p>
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
                    <span>&copy; ${new Date().getFullYear()} Храм Георгия Победоносца, пгт Монино</span>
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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(Ot("./assets/icons/contacts-icons.svg","icon-vk"))})}const Ka={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},vt=50;async function Xa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Hn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,a)=>{const o=Ka[r.id]||"";return`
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
                        ${Ja(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Qa(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const a=r.closest(".history-period"),o=r.closest(".history-period-media");o&&o.remove(),a&&a.classList.add("history-period--no-media")})})}}function Qa(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),a=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;o=s,t.forEach((u,l)=>{const h=l===s;u.classList.toggle("active",h),u.setAttribute("aria-pressed",h?"true":"false")}),n.forEach((u,l)=>{u.hidden=l!==s}),r&&(r.disabled=s===0),a&&(a.disabled=s===n.length-1);const c=t[s];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,c)=>{s.addEventListener("click",()=>i(c))}),r&&r.addEventListener("click",()=>i(o-1)),a&&a.addEventListener("click",()=>i(o+1)),r&&(r.disabled=o===0),a&&(a.disabled=o===n.length-1),n.forEach(s=>{let c=null,u=null;s.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,u=null;return}c=l.touches[0].clientX,u=l.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",l=>{if(c===null)return;const h=l.changedTouches&&l.changedTouches[0],f=h?h.clientX-c:0,d=h?h.clientY-u:0;c=null,u=null,!(Math.abs(d)>Math.abs(f))&&(f<=-vt?i(o+1):f>=vt&&i(o-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{c=null,u=null},{passive:!0})})}function Ja(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function Za(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Vn(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(o=>/настоятел/i.test(o.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${eo(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${to(r)}
            </div>
        </article>
    `;const a=e.querySelector(".rector-photo img");a&&a.addEventListener("error",()=>{const o=document.createElement("div");o.className="rector-photo rector-photo--placeholder",o.textContent="✥";const i=a.closest(".rector-photo");i&&i.replaceWith(o)})}function eo(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function to(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function no(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Un(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((a,o)=>(a.level||0)-(o.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(ao).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(a=>{a.addEventListener("error",()=>{const o=a.closest(".hierarchy-step-photo");o&&o.remove()})})}function ro(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function ao(e){const t=ro(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function oo(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await jn(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],a=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const o=so(t.image);e.innerHTML=`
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
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const s=()=>{const c=i.closest(".patron-media");c&&c.remove()};if(i.complete&&i.naturalWidth===0){s();return}i.addEventListener("error",s)})}function so(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const io=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],co={history:Xa,rector:Za,hierarchy:no,patron:oo};function lo(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${io.map(c=>`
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),a=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const u=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){u();return}c.addEventListener("error",u)});const i=()=>{r.hidden=!0,n.hidden=!1,delete a.dataset.tab,a.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=c=>{const u=co[c];u&&(n.hidden=!0,r.hidden=!1,a.dataset.tab=c,a.innerHTML="",u(a),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>s(c.dataset.section))}),o.addEventListener("click",i)}async function uo(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([ze(),Dt()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const a=r&&r.schedule_info,o=a&&a.title?String(a.title):"",i=a&&Array.isArray(a.items)?a.items.filter(c=>c&&(c.name||c.time)):[];o&&i.length&&`${o}${i.map(c=>{const u=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${u}${u&&l?" — ":""}${l}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function ho(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(a=>a&&typeof a.url=="string"&&a.url.trim()).map(a=>({label:typeof a.label=="string"&&a.label.trim()?a.label.trim():"Открыть 3D-тур",url:a.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function fo(e){var C;const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([ze(),Dt()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const a=n.working_hours.map(k=>`<li>${k}</li>`).join(""),o=r&&r.schedule_info,i=o&&o.title?String(o.title):"",s=o&&Array.isArray(o.items)?o.items.filter(k=>k&&(k.name||k.time)):[],c=i&&s.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${i}</h3>
                <ul class="contacts-schedule-list">
                    ${s.map(k=>{const q=k.name?`<strong>${k.name}</strong>`:"",P=k.time?String(k.time):"";return`<li class="contacts-schedule-item">${q}${q&&P?" — ":""}${P}</li>`}).join("")}
                </ul>
            </div>`:"",u="55.828678, 38.201837",[l,h]=u.split(",").map(k=>k.trim()),f=`https://yandex.ru/map-widget/v1/?ll=${h}%2C${l}&z=16&pt=${h},${l}&l=map`,d=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${u}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${u}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${h},${l}`}],g=ho(n),y=`
        <div class="contacts-map">
            <div class="contacts-map-frame">
                <iframe
                    src="${f}"
                    loading="lazy"
                    title="Храм Георгия Победоносца в Монино на карте"
                    referrerpolicy="no-referrer-when-downgrade"
                    allowfullscreen
                ></iframe>
            </div>
            <div class="contacts-map-actions">
                <a href="https://yandex.ru/maps/?pt=${h},${l}&z=16&l=map"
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
        </div>`,b=`
        <div class="route-sheet" id="routeSheet" role="dialog" aria-modal="true" aria-label="Открыть маршрут" hidden>
            <div class="route-sheet-backdrop" data-close-route></div>
            <div class="route-sheet-panel" role="document">
                <div class="route-sheet-handle" aria-hidden="true"></div>
                <h3 class="route-sheet-title">Открыть маршрут</h3>
                <div class="route-sheet-options">
                    ${d.map(k=>`
                        <a href="${k.url}" target="_blank" rel="noopener" class="route-option">
                            ${k.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,v=g?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${g.title}</p>
            <p class="action-menu-text">${g.description}</p>
            <div class="action-options">
                ${g.links.map(k=>`<a href="${k.url}" target="_blank" rel="noopener" class="action-option">${k.label}</a>`).join("")}
            </div>
        </div>`:"";t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${n.title}</h2>

                <!-- Адрес и карта — в начале страницы -->
                <div class="contacts-location">
                    <h3 class="contacts-section-title">Адрес храма</h3>
                    <p class="contacts-address">${n.address}</p>
                    ${y}
                    ${g?`
                    <div class="contacts-actions">
                        <div class="contacts-actions-btns">
                            <button type="button" class="action-btn" id="tourToggle" aria-expanded="false" aria-controls="tourMenu">
                                <span>Виртуальный 3D-тур</span>
                                <span class="action-btn-caret" aria-hidden="true"></span>
                            </button>
                        </div>
                        ${v}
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
                            ${(C=n.social)!=null&&C.vk?`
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
        ${b}
    `;const S="./assets/icons/contacts-icons.svg",m=document.getElementById("social-vk");m&&m.appendChild(Ot(S,"icon-vk","icon-social-small"));const w=t.querySelector(".contacts-actions"),$=Array.from(t.querySelectorAll(".action-btn")),M=(k=null)=>{$.forEach(q=>{if(q===k)return;const P=document.getElementById(q.getAttribute("aria-controls"));P&&P.classList.remove("open"),q.classList.remove("is-open"),q.setAttribute("aria-expanded","false")})};$.forEach(k=>{const q=document.getElementById(k.getAttribute("aria-controls"));q&&k.addEventListener("click",P=>{P.stopPropagation();const X=!q.classList.contains("open");M(k),q.classList.toggle("open",X),k.classList.toggle("is-open",X),k.setAttribute("aria-expanded",String(X))})}),w&&document.addEventListener("click",k=>{w.contains(k.target)||M()}),document.addEventListener("keydown",k=>{k.key==="Escape"&&M()});const I=t.querySelector("#routeBtn"),_=t.querySelector("#routeSheet"),A=()=>{_&&(_.hidden=!1,requestAnimationFrame(()=>_.classList.add("open")),I&&I.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},x=()=>{_&&(_.classList.remove("open"),I&&I.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{_&&!_.classList.contains("open")&&(_.hidden=!0)},250))};I==null||I.addEventListener("click",k=>{k.stopPropagation(),A()}),t.querySelectorAll("[data-close-route]").forEach(k=>{k.addEventListener("click",x)}),document.addEventListener("keydown",k=>{k.key==="Escape"&&_&&!_.hidden&&x()})}function je(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(s=>`<li>${s}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const a=n.querySelector(".modal-close"),o=n.querySelector(".info-btn"),i=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};a.addEventListener("click",i),o.addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}function mo(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function po(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return mo(t)}async function hn(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const a=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([a]),!0}catch{}return po(r)}const G={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},go="Скопировано",wt=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Ht}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Сохранить как фото" aria-label="Сохранить цитату как фото">
            ${Pt}
        </button>
    </div>`;async function yo(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=s=>{var c,u;(c=s.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>bo(s,n)),(u=s.querySelector(".quote-share-btn"))==null||u.addEventListener("click",()=>wo(s))},a=s=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${wt}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},r(c))},o=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${wt}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${G.text}</blockquote>
                <cite class="quote-fallback-source">${G.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:G.text,link:G.link,title:G.source}},r(s))};let i=null;try{i=await Gn()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?a(i):o()}function bo(e,t){const n=vo(e,t),r=`<blockquote>${kt(n.text)}</blockquote><p><em>${kt(n.source)}</em></p>`,a=`> ${n.text}

_${n.source}_`;hn(r,a).then(o=>{j(o?go:"Не удалось скопировать")})}function vo(e,t){if(t&&t.isFallback)return{text:G.text,source:G.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",a="";if(n){const o=Array.from(n.children).filter(i=>(i.innerText||"").trim());o.length>=2?(r=o[0].innerText.trim(),a=o.slice(1).map(i=>i.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!a){const o=t&&t.data&&t.data.title;a=o&&o.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:a}}function kt(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function wo(e){const t=e.querySelector(".quote-share-btn");t&&(t.disabled=!0);try{const{blob:n,file:r}=await cn(e,{filename:"цитата-дня.png"}),a=await un(r,n,{title:"Цитата дня",text:"Цитата дня",downloadName:"цитата-дня.png"});dn(a)}catch(n){console.error("[Quote] Не удалось сделать скриншот:",n),j("Не удалось создать картинку")}finally{t&&(t.disabled=!1)}}function ko(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function fn(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:a="",showButton:o=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||ko(t.html,null),c=o&&!!s;return e.innerHTML=`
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
    `,!0}function mn(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function pn(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:a="",text:o="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,u=!!(a||o),l=u?`
            <div class="azbyka-text azbyka-fallback">
                ${a?`<h3 class="azbyka-fallback-title">${a}</h3>`:""}
                ${o?`<p class="azbyka-fallback-text">${o}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,h=["azbyka-widget",u?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${h}">
            <div class="azbyka-label">${n}</div>
            ${l}
            ${s?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${c}
                    </a>
                </div>`:""}
        </div>
    `}const Ce="Вопрос дня",St={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function So(e){const t=document.getElementById(e);if(!t)return;mn(t,Ce);let n=null;try{n=await Kn()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){pn(t,{label:Ce,modifier:"azbyka-question",heading:St.heading,text:St.text});return}fn(t,n,{label:Ce,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const Ie="Термин дня",$t={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function $o(e){const t=document.getElementById(e);if(!t)return;mn(t,Ie);let n=null;try{n=await Xn()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){pn(t,{label:Ie,modifier:"azbyka-term",heading:$t.heading,text:$t.text});return}fn(t,n,{label:Ie,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Eo="https://azbyka.ru/days/widgets/presentations.json",Je="Святые дня",To=12e3;async function Mo(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${Je}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await Ao(To),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");Lo(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),xo(t)}}}async function Ao(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),a=await fetch(`${Eo}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!a.ok)throw new Error(`HTTP ${a.status}`);return await a.json()}finally{clearTimeout(n)}}function Lo(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],a=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${Je}</div>
        <div class="azbyka-saints-body">
            ${a?`<div class="days-image">${a}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const i=o.closest("a");o.alt=i&&i.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function xo(e){e.innerHTML=`
        <div class="azbyka-label">${Je}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function Co(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function Io(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function No(e){const i=[],s=e.length;let c=0,u=128,l=72,h=e.lastIndexOf("-");h<0&&(h=0);for(let f=0;f<h;f++){const d=e.charCodeAt(f);if(d>=128)throw new Error("bad punycode");i.push(d)}for(let f=h>0?h+1:0;f<s;){const d=c;let g=1;for(let b=36;;b+=36){if(f>=s)throw new Error("bad punycode");const v=Co(e.charCodeAt(f++));if(v<0)throw new Error("bad punycode digit");c+=v*g;const S=b<=l?1:b>=l+26?26:b-l;if(v<S)break;g*=36-S}const y=i.length+1;l=Io(c-d,y,d===0),u+=Math.floor(c/y),c%=y,i.splice(c,0,u),c++}return i.map(f=>String.fromCodePoint(f)).join("")}function _o(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return No(t.slice(4))}catch{return t}}).join(".")}function Ro(){try{const e=location.origin,t=location.hostname,n=_o(t),r=e.replace(`://${t}`,`://${n}`),a=`${location.pathname}#services`;return{href:`${e}${a}`,display:`${r}${a}`}}catch{return{href:"#services",display:"#services"}}}const Do=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],qo=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Bo(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function Oo(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Bo(r)}`}const Po="Скопировано";function pe(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ho(e,t){const{href:n,display:r}=Ro(),a=e.map(u=>{const l=pe(u.time||"—:—"),h=pe(u.name||"Богослужение");return`<li>${l} — ${h}</li>`}).join(""),o=e.map(u=>{const l=u.time||"—:—",h=u.name||"Богослужение";return`• ${l} — ${h}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${pe(t)}</strong></p><ul>${a}</ul></blockquote><p>Открыть календарь: <a href="${n}">${pe(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${r}`;return{html:s,plain:c}}let se=null;function Uo(e,t,n){se&&(clearTimeout(se),se=null);let r=null;if(t.forEach(u=>{const l=String(u.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const h=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||h>r)&&(r=h)}),r===null)return;const a=Math.floor(r/60),o=r%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,a,o,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const c=Math.min(s+1e3,1440*60*1e3);se=setTimeout(()=>{se=null,gn(e)},c)}async function gn(e){var c,u,l;const t=document.getElementById(e);if(!t)return;const n=await qt(1);if(!n.length){t.innerHTML="";return}const r=n[0],a=`${qo[r.date.getDay()]}, ${r.day} ${Do[r.monthIndex]||""}`,o=Oo(r.date),i=n.map(h=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${h.time||"—:—"}</span>
            <span class="mob-svc-name">${h.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${Ht}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${Pt}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Zn}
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
    `;const s=t.querySelector(".mob-nearest");(c=s.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:h,plain:f}=Ho(n,a);hn(h,f).then(d=>{j(d?Po:"Не удалось скопировать")})}),(u=s.querySelector(".mob-photo-btn"))==null||u.addEventListener("click",async h=>{const f=h.currentTarget;f.disabled=!0;try{const{blob:d,file:g}=await cn(s,{filename:"ближайшая-служба.png"}),y=await un(g,d,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});dn(y)}catch(d){console.error("[Nearest] Не удалось сделать скриншот:",d),j("Не удалось создать картинку")}finally{f.disabled=!1}}),(l=s.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async h=>{const f=h.currentTarget,d=r.date.getFullYear(),g=n.map((b,v)=>({year:d,monthIndex:b.monthIndex,day:b.day,time:b.time,name:b.name||"Богослужение",index:v}));if(!(!g.length||!await Ue())){f.disabled=!0;try{const b=De(g),v=`sluzhba-${d}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,S=Oe(b,v),m=await Pe(S,{title:"Богослужение",text:"Богослужение",downloadName:v});He(m,{calendar:!0})}catch(b){console.error("[Nearest] Не удалось собрать .ics:",b),j("Не удалось сохранить файл")}finally{f.disabled=!1}}}),Uo(e,n,r)}const jo={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Y=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ge=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function yn(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await Pn()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,yn(e)};return}const r=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const a=new Map;r.forEach((m,w)=>{const $=m.category||"";a.has($)||a.set($,{label:m.categoryLabel||jo[$]||($?$.replace(/_/g," "):"Другие фотографии"),indices:[]}),a.get($).indices.push(w)});const o=4,i=m=>{const w=m.filter($=>Number.isFinite(Number(r[$].cover))).sort(($,M)=>Number(r[$].cover)-Number(r[M].cover)).slice(0,o);return w.length?w:[m[0]]},s=[...a.values()].map(m=>({...m,coverIndices:i(m.indices)})),c=[];for(const m of s){const w=m.coverIndices[0];if(Number.isInteger(w)&&!c.includes(w)&&c.push(w),c.length===o)break}for(let m=0;m<r.length&&c.length<o;m++)c.includes(m)||c.push(m);const u=[{label:"Все фотографии",indices:r.map((m,w)=>w),coverIndices:c},...s];let l=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${u.map((m,w)=>{const $=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${w}">
                        <div class="gallery-album-cover${$.length>1?" gallery-album-cover--collage":""}" data-count="${$.length}">
                            ${$.map(M=>`<img src="${Y(r[M].src)}" alt="" loading="lazy" decoding="async">`).join("")}
                        </div>
                        <span class="gallery-album-info">${Y(m.label)}<small>${m.indices.length} фото</small></span>
                    </button>`}).join("")}
            </div>
            <section class="gallery-detail" hidden>
                <button type="button" class="gallery-back">← Назад к альбомам</button>
                <h2 class="gallery-album-title" tabindex="-1"></h2>
                <p class="gallery-album-count"></p>
                <div class="gallery-grid gallery-photos"></div>
            </section>
        </div>`;const h=t.querySelector(".gallery-albums"),f=t.querySelector(".gallery-detail"),d=t.querySelector(".gallery-photos"),g=t.querySelector(".gallery-album-title");let y=null,b=0;const v=t.querySelector(".gallery-page-head"),S=()=>l?l.indices.map(m=>r[m]):[];h.addEventListener("click",m=>{const w=m.target.closest("[data-album]");w&&(l=u[Number(w.dataset.album)],l&&(y=w,b=window.scrollY,g.textContent=l.label,f.querySelector(".gallery-album-count").textContent=`${l.indices.length} фото`,d.innerHTML=l.indices.map($=>Fo(r[$],$)).join(""),zo(d),h.hidden=!0,v.hidden=!0,f.hidden=!1,g.focus({preventScroll:!0}),f.scrollIntoView({block:"start",behavior:"instant"})))}),f.querySelector(".gallery-back").addEventListener("click",()=>{f.hidden=!0,d.replaceChildren(),l=null,h.hidden=!1,v.hidden=!1,y==null||y.focus({preventScroll:!0}),window.scrollTo({top:b,behavior:"instant"})}),h.querySelectorAll("img").forEach(m=>{const w=()=>{m.style.visibility="hidden"};m.addEventListener("error",w),m.complete&&!m.naturalWidth&&w()}),Vo({grid:d,photos:r,getVisiblePhotos:S})}function Fo(e,t){const n=e.alt||"",r=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${Y(r)}" data-index="${t}"
                aria-label="${Y(n||"Открыть фотографию")}">
            <img src="${Y(e.src)}" alt="${Y(n)}" loading="lazy" decoding="async">
        </button>`}function zo(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),a=document.createElement("span");a.className="gallery-item-placeholder",a.textContent="✥",t.replaceWith(a),r&&(r.dataset.broken="1",r.disabled=!0,r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function Vo({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const a=r.querySelector(".gallery-lightbox-stage"),o=r.querySelector(".gallery-lightbox-img"),i=r.querySelector(".gallery-lightbox-counter"),s=r.querySelector(".gallery-lightbox-caption"),c=r.querySelector(".gallery-lightbox-thumbs"),u=r.querySelector(".gallery-lightbox-close"),l=r.querySelector('[data-dir="prev"]'),h=r.querySelector('[data-dir="next"]');let f=[],d=0,g=!1,y=null;o.addEventListener("error",()=>{g&&(o.hidden=!0,s.textContent="Не удалось загрузить фотографию",s.hidden=!1)});let b=0;const v=()=>{c.innerHTML=f.map((A,x)=>{const k=A.alt||""||`Фото ${x+1} из ${f.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${x}"
                        aria-label="${Y(k)}">
                    <img src="${Y(A.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},S=(A=ge())=>{const x=c.querySelectorAll(".gallery-lightbox-thumb");x.forEach((k,q)=>{const P=q===d;k.classList.toggle("active",P),P?k.setAttribute("aria-current","true"):k.removeAttribute("aria-current")});const C=x[d];C&&typeof C.scrollIntoView=="function"&&C.scrollIntoView({behavior:A,inline:"center",block:"nearest"})},m=({scroll:A=ge()}={})=>{const x=f[d];if(!x)return;o.hidden=!1,i.textContent=`${d+1} / ${f.length}`,o.src=x.src;const C=x.alt||"";o.alt=C,s.textContent=C,s.hidden=!C;const k=f.length>1;l.hidden=!k,h.hidden=!k,c.hidden=!k,S(A)},w=A=>{f.length<=1||(d=(d+A+f.length)%f.length,m({scroll:ge()}))},$=(A,x)=>{const C=new Set([...e.querySelectorAll(".gallery-item:disabled")].map(k=>t[Number(k.dataset.index)]));f=n().filter(k=>!C.has(k)),f.length&&(d=f.indexOf(t[A]),d<0&&(d=0),y=x||null,r.hidden=!1,g=!0,document.body.classList.add("gallery-lightbox-open"),v(),m({scroll:"auto"}),u.focus({preventScroll:!0}))},M=()=>{g&&(r.hidden=!0,g=!1,o.removeAttribute("src"),c.replaceChildren(),f=[],document.body.classList.remove("gallery-lightbox-open"),y&&document.contains(y)&&y.focus({preventScroll:!0}),y=null)};e.addEventListener("click",A=>{const x=A.target.closest(".gallery-item");if(!x||x.dataset.broken==="1")return;const C=Number(x.dataset.index);Number.isInteger(C)&&$(C,x)}),c.addEventListener("click",A=>{const x=A.target.closest(".gallery-lightbox-thumb");if(!x)return;const C=Number(x.dataset.thumbIndex);!Number.isInteger(C)||C===d||(d=C,m({scroll:ge()}))}),u.addEventListener("click",M),l.addEventListener("click",()=>w(-1)),h.addEventListener("click",()=>w(1)),r.addEventListener("click",A=>{Date.now()-b<350||(A.target===r||A.target===a)&&M()});let I=null,_=null;a.addEventListener("touchstart",A=>{A.touches.length===1&&(I=A.touches[0].clientX,_=A.touches[0].clientY)},{passive:!0}),a.addEventListener("touchcancel",()=>{I=_=null}),a.addEventListener("touchend",A=>{if(I===null)return;const x=A.changedTouches[0],C=x.clientX-I,k=x.clientY-_;I=null,_=null,!(Math.abs(C)<40||Math.abs(C)<=Math.abs(k))&&(b=Date.now(),w(C<0?1:-1))},{passive:!0}),document.addEventListener("keydown",A=>{if(g)if(A.key==="Tab"){const x=[...r.querySelectorAll("button:not([disabled])")].filter(q=>q.getClientRects().length),C=x[0],k=x[x.length-1];A.shiftKey&&(document.activeElement===C||!r.contains(document.activeElement))?(A.preventDefault(),k==null||k.focus()):!A.shiftKey&&(document.activeElement===k||!r.contains(document.activeElement))&&(A.preventDefault(),C==null||C.focus())}else A.key==="Escape"?M():A.key==="ArrowLeft"?(A.preventDefault(),w(-1)):A.key==="ArrowRight"&&(A.preventDefault(),w(1))})}const Et="install_prompt_shown";function Wo(e){try{return localStorage.getItem(e)}catch{return null}}function Yo(e,t){try{localStorage.setItem(e,t)}catch{}}function Go(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Wo(Et))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let a=null,o=null,i=!1;const s=document.createElement("div");s.className="install-prompt",document.body.appendChild(s);const c=()=>{i=!0,s.classList.remove("visible"),Yo(Et,"true"),setTimeout(()=>s.remove(),300)},u=l=>{if(i||o===l)return;o=l;let h="",f="";n?(h='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',f='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(h="Нажмите кнопку ниже, чтобы установить приложение.",f=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(h="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",f='<button type="button" class="install-prompt-close">Понятно</button>')),s.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${h}</p>
                </div>
                <div class="install-prompt-actions">
                    ${f}
                </div>
            </div>
        `;const d=s.querySelector(".install-prompt-close");d&&d.addEventListener("click",c);const g=s.querySelector("#nativeInstallBtn");g&&g.addEventListener("click",async()=>{a&&(a.prompt(),await a.userChoice,a=null,c())}),setTimeout(()=>s.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),a=l,u("native")}),window.addEventListener("appinstalled",()=>{a=null,c()}),setTimeout(()=>{o||u("fallback")},2e3)}const bn="weather_snow_cache",Ko=1800*1e3,Xo=5e3,Qo=55.835,Jo=38.185,Zo=new Set([71,73,75,77,85,86]),es=`https://api.open-meteo.com/v1/forecast?latitude=${Qo}&longitude=${Jo}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let ye=null;function ts(){try{const e=localStorage.getItem(bn);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function ns(e){try{localStorage.setItem(bn,JSON.stringify(e))}catch{}}async function rs(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},Xo);try{const n=await fetch(es,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),a=r&&r.current;if(!a)throw new Error("в ответе нет блока current");const o=Number(a.weather_code),i=Number(a.snowfall||0);return Zo.has(o)||i>0}finally{clearTimeout(t)}}async function as(){const e=ts();return e&&Date.now()-e.ts<Ko?e.snowing:(ye||(ye=rs().then(t=>(ns({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{ye=null})),ye)}const Tt="snow-layer",os="snowflake",ss=26,is=14,vn="(max-width: 767px)",Fe="snow_override";let U=null,Mt=!1,At=0,Ne=null;function cs(e){try{return localStorage.getItem(e)}catch{return null}}function Lt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function ls(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Ze(){return!!(window.matchMedia&&window.matchMedia(vn).matches)}function wn(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function us(){return Ze()?is:ss}function kn(){const e=cs(Fe);return e==="on"||e==="off"?e:null}function ee(e){e==="on"||e==="off"?Lt(Fe,e):Lt(Fe,null)}function ds(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?ee("on"):["0","false","off","no"].includes(t)?ee("off"):ee(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function hs(){return Ne||(Ne=as()),Ne}function fs(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function ms(e){const t=document.createElement("span");t.className=os;const n=(e+1)*7919,r=h=>fs(n+h),a=3+Math.round(r(1)*4),o=r(2)*100,i=9+r(3)*10,s=-(r(4)*19),c=Math.round(r(5)*60-30),u=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${a}px`,t.style.height=`${a}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",u.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function ps(){if(U||document.querySelector(`.${Tt}`))return;U=document.createElement("div"),U.className=Tt,U.setAttribute("aria-hidden","true");const e=us();for(let t=0;t<e;t+=1)U.appendChild(ms(t));document.body.appendChild(U)}function gs(){U&&(U.remove(),U=null)}async function ys(){if(ls())return!1;const e=kn();if(e==="on")return!0;if(e==="off"||!de()||!Ze()||!wn())return!1;const t=await hs();return t===null?!0:t}async function xt(){const e=At+=1,t=await ys();e===At&&(t?ps():gs())}function be(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>xt()):setTimeout(()=>xt(),0)}function bs(){if(!Mt){if(Mt=!0,ds(),window.addEventListener("hashchange",be),window.matchMedia){const e=window.matchMedia(vn);e.addEventListener?e.addEventListener("change",be):e.addListener&&e.addListener(be)}be()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{ee("on"),window.location.reload()},off:()=>{ee("off"),window.location.reload()},auto:()=>{ee(null),window.location.reload()},state:()=>({override:kn(),winter:de(),mobile:Ze(),home:wn(),layer:!!U})});const vs=["home","services","calendar","church","gallery","contacts"];function ws(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":vs.includes(t)?t:"home"}let Ct=!1;function It(){const e=ws();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!Ct&&(Ct=!0,yn("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{On(),bs(),Rn("header-root"),rr("hero-root"),hr("mobile-nav-root"),yo("azbyka-quote-root"),gn("home-nearest-root"),So("azbyka-question-root"),$o("azbyka-term-root"),Mo("azbyka-saints-root"),uo("church-intro"),lo("church-root"),fo("contacts-root"),fr("services-welcome-root",!0),Ya("calendar-root"),Ga("footer-root"),window.addEventListener("hashchange",It),It(),Go(),await ks()});async function ks(){if(!localStorage.getItem("welcome_shown")){je({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await it();r&&localStorage.setItem("app_version",r.version);return}const t=await it();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(je({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Ss()}async function Ss(){const e=await zn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),a=t.find(o=>{if(!o||o.enabled===!1||o.id&&n.includes(o.id))return!1;if(o.until){const i=Date.parse(o.until);if(!Number.isNaN(i)&&r>i)return!1}return!0});a&&(je({type:a.type||"announcement",title:a.title,message:a.message,items:a.items,buttonText:a.buttonText,thanksText:a.thanksText}),a.id&&(n.push(a.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
