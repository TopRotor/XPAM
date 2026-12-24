(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();function jn(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Hn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function mt(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const Fn=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,zn=`<img class="brand-symbol" src="${Fn}" alt="" aria-hidden="true">`,Vn=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#prayers",page:"prayers",label:"Молитвослов"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Wn=Vn;function Yn(e){const t=document.getElementById(e);if(!t)return;jn(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${zn}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Wn.map(o=>`<a href="${o.href}" data-page="${o.page}" class="${o.page==="home"?"active":""}">${o.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=o=>{const a=o==="dark";n.setAttribute("aria-pressed",String(a)),n.setAttribute("aria-label",a?"Включить светлую тему":"Включить тёмную тему")};r(mt()),n.addEventListener("click",()=>{r(Hn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(mt())})}const Fe="season_override",Gn=[11,0,1];function Kn(e){try{return localStorage.getItem(e)}catch{return null}}function gt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Yt(e=new Date){return Gn.includes(e.getMonth())?"winter":"summer"}function Gt(){const e=Kn(Fe);return e==="winter"||e==="summer"?e:null}function ne(e){e==="winter"||e==="summer"?gt(Fe,e):gt(Fe,null)}function Xn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?ne("winter"):["0","false","off","no"].includes(t)?ne("summer"):ne(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function ge(){return(Gt()||Yt())==="winter"}function Qn(){Xn();const e=ge();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{ne("winter"),window.location.reload()},off:()=>{ne("summer"),window.location.reload()},auto:()=>{ne(null),window.location.reload()},state:()=>({winter:ge(),dateSeason:Yt(),override:Gt()})});const qe=new Map;async function G(e){if(qe.has(e))return qe.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return qe.set(e,n),n}async function Jn(){try{const e=await G("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Zn(){try{const e=await G("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function er(){try{const e=await G("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function tr(){try{return await G("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function nr(e){return String(e).padStart(2,"0")}const yt=new Set;async function Me(e,t,n=!1){const r=new Date,o=Number.isInteger(e)?e:r.getFullYear(),a=Number.isInteger(t)?t:r.getMonth(),i=[`./data/schedule/${o}/${nr(a+1)}.json`,`./data/schedule/${o}/${a+1}.json`];for(const s of new Set(i))if(!yt.has(s))try{const c=await G(s);return c&&c.year===void 0&&(c.year=o),c&&c.monthIndex===void 0&&(c.monthIndex=a),c}catch(c){if(c.status===404)yt.add(s);else if(n)throw c}return null}async function Kt(){try{return await G("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function tt(){try{return await G("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function bt(){try{return await G("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function rr(){try{const e=await G("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function or(){try{const e=await G("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Xt(e=3,t=new Date){const n=h=>{const d=String(h==null?"":h).match(/(\d{1,2}):(\d{2})/);return d?parseInt(d[1],10)*60+parseInt(d[2],10):null},r=(h,d,p)=>{const{year:g,monthIndex:b}=h,v=new Date(g,b,d);return(p.services||[]).map(k=>{const m=k.match(/(\d{1,2}:\d{2})/);return{date:v,day:d,monthIndex:b,time:m?m[1]:"",name:(m?k.replace(m[0],""):k).trim(),saint:p.saint||""}})},o=(h,d,p)=>{const{year:g,monthIndex:b}=h;let v=null;if((p.services||[]).forEach(S=>{const L=n(S);L!=null&&(v===null||L>v)&&(v=L)}),v===null)return new Date(g,b,d+1,0,0,0,0).getTime();const k=Math.floor(v/60),m=v%60;return new Date(g,b,d,k,m,0,0).getTime()+36e5},a=h=>Object.keys(h.days).map(Number).sort((d,p)=>d-p).filter(d=>{const p=h.days[d];return!p||!Array.isArray(p.services)||!p.services.length?!1:t.getTime()<o(h,d,p)}),i=(h,d,p)=>{const g=[];let b=0;for(const v of d){const k=h.days[v];if(!(!k||!Array.isArray(k.services)||!k.services.length)&&(g.push(...r(h,v,k)),b+=1,b>=p))break}return g},s=await Me();if(s&&s.days){const h=a(s);if(h.length){const d=i(s,h,e);if(d.length)return d}}const c=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let u=c.year,l=c.monthIndex+1;l>11&&(l=0,u+=1);const f=await Me(u,l);if(f&&f.days){const h=a(f);if(h.length){const d=i(f,h,e);if(d.length)return d}}if(s&&s.days){const h=Object.keys(s.days).map(Number).sort((d,p)=>d-p);return i(s,h,e)}return[]}const ar="https://azbyka.ru/wp-json/az/v1",sr=12e3;async function nt(e){const t=new AbortController,n=setTimeout(()=>t.abort(),sr);try{const r=await fetch(`${ar}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const o=await r.json();return!o||!o.html?null:{html:String(o.html),link:typeof o.link=="string"?o.link:null,title:typeof o.title=="string"?o.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function ir(){return nt("bquote-of-day")}function cr(){return nt("question-of-day")}function lr(){return nt("term-of-day")}const dr="./images/common/hero.jpg",ur="./images/common/hero_winter.jpg";function Qt(e=ge()){return e?ur:dr}function Jt(e,t,n=""){const r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");n&&o.setAttribute("class",n),o.setAttribute("aria-hidden","true"),o.setAttribute("focusable","false");const a=document.createElementNS(r,"use");return a.setAttribute("href",`${e}#${t}`),o.appendChild(a),o}const rt=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Zt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,en=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,fr=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,vt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,tn=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,hr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${rt}</svg>`,pr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],mr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function gr(e){const t=document.getElementById(e);if(!t)return;const n=Qt();let r=[];try{r=await Xt(1)}catch{r=[]}const o=r.length?r[0]:null,a=o?`${pr[o.date.getDay()]}, ${o.day} ${mr[o.monthIndex]}`:"",i=r.length===1?`<div class="note-time">${o.time||"—:—"}</div>
           <div class="note-type">${o.name}</div>`:`<ul class="note-services">
               ${r.map(u=>`
                   <li class="note-service">
                       <span class="note-service-time">${u.time||"—:—"}</span>
                       <span class="note-service-name">${u.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${hr}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${o?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${tn}</span> Ближайшее богослужение</div>
                    <div class="note-date">${a}</div>
                    ${i}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const s=t.querySelector(".hero");s&&yr(s,n);const c=t.querySelector(".hero h1");c&&br(c)}function yr(e,t){const n=a=>{const i=new URL(a,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},r=Qt(!1);if(n(t),t===r)return;const o=new Image;o.onerror=()=>n(r),o.src=new URL(t,document.baseURI).href}function br(e){function t(){e.style.fontSize="";const o=e.parentElement,a=o?o.clientWidth:e.clientWidth;if(!a)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>a+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const vr=new URL("./assets/icons/chram.png",document.baseURI).href,fe={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${rt}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${vr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},wr=[{href:"#home",page:"home",label:"Главная",icon:fe.home},{href:"#services",page:"services",label:"Службы",icon:fe.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:fe.calendar},{href:"#church",page:"church",label:"О храме",icon:fe.about}],kr=wr,Sr=[{href:"#prayers",label:"Молитвослов"},{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],$r=["gallery","contacts","prayers"];function Er(){const e=(location.hash||"#home").slice(1)||"home";return e==="about"?"church":e}function Tr(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Sr.map(s=>`<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${kr.map(s=>`
                <a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${s.icon}</span>
                    <span class="mobile-nav-label">${s.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${fe.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),o=document.getElementById("mobileMoreBackdrop"),a=()=>{const s=n.classList.contains("open"),c=$r.includes(Er());r.classList.toggle("active",s||c),r.setAttribute("aria-expanded",String(s)),o&&o.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),a()};r.addEventListener("click",()=>{n.classList.toggle("open"),a()}),o&&o.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),tt().then(s=>{const c=s&&s.social&&s.social.vk;if(!c)return;const u=document.createElement("a");u.href=c,u.textContent="Группа ВКонтакте",u.target="_blank",u.rel="noopener noreferrer",u.addEventListener("click",i),n.appendChild(u)}).catch(()=>{}),window.addEventListener("hashchange",i),a()}function xr(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,o=new Date().getHours();let a="Добро пожаловать";o>=5&&o<12?a="Доброе утро":o>=12&&o<18?a="Добрый день":a="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],u=`${i.getDate()} ${c[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${u}</p>
            <h1 class="welcome-title">${a},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Lr=180,Mr=60,Ar="Храм Георгия Победоносца, Монино",Cr="-//Храм Георгия Победоносца в Монино//Расписание//RU";function le(e){return String(e).padStart(2,"0")}function de(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function wt(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function Ir(e){if(wt(e)<=75)return e;const t=[];let n="",r=0;for(const o of e){const a=wt(o);r+a>75&&n?(t.push(n),n=" "+o,r=1+a):(n+=o,r+=a)}return n&&t.push(n),t.join(`\r
`)}function Te(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+le(t.getUTCMonth()+1)+le(t.getUTCDate())+"T"+le(t.getUTCHours())+le(t.getUTCMinutes())+le(t.getUTCSeconds())+"Z"}function Ie(e,t,n,r){const o=String(r||"").match(/(\d{1,2}):(\d{2})/),a=o?parseInt(o[1],10):0,i=o?parseInt(o[2],10):0,s=Date.UTC(e,t,n,a,i,0,0)-Lr*60*1e3;return new Date(s)}function xe(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",o=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:o}}function kt(e,t,n,r,o={}){const a=Date.now(),i=o.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((s,c)=>{const{time:u,name:l}=xe(s),f=Ie(e,t,n,u);return{year:e,monthIndex:t,day:n,time:u,name:l,index:c,location:o.location,description:o.description,_startMs:f.getTime()}}).filter(s=>!i||s._startMs>a).map(({_startMs:s,...c})=>c)}function Nr(e,t,n){const r=e.time||"",o=e.name||"Богослужение",a=e.location||Ar,i=Ie(e.year,e.monthIndex,e.day,r),s=new Date(i.getTime()+Mr*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${Te(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${Te(i)}`,`DTEND:${Te(s)}`,`SUMMARY:${de(o)}`,`DESCRIPTION:${de(e.description||o)}`,`LOCATION:${de(a)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${de(o)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${de(o)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function ze(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=Te(n),o=n.getTime(),a=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${Cr}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{Ie(i.year,i.monthIndex,i.day,i.time||"").getTime()<=o||a.push(...Nr(i,r,s))}),a.push("END:VCALENDAR"),a.map(Ir).join(`\r
`)+`\r
`}function _r(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const nn=112,rn=72,on=89,an=115;let Oe;function Rr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Dr(e){let t=-1;Oe||(Oe=Rr());for(let n=0;n<e.length;n++)t=Oe[(t^e[n])&255]^t>>>8;return t^-1}function Br(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===nn&&e[n-2]===rn&&e[n-1]===on&&e[n]===an)return n-3;return 0}function qr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=nn,r[1]=rn,r[2]=on,r[3]=an,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const o=Dr(r),a=new Uint8Array(4);if(a[0]=o>>>24,a[1]=o>>>16,a[2]=o>>>8,a[3]=o&255,n){const i=Br(e);return e.set(r,i),e.set(a,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(r,37),s.set(a,50),s}}const sn="[modern-screenshot]",Z=typeof window!="undefined",Or=Z&&"Worker"in window,Pr=Z&&"atob"in window;var Wt;const ot=Z?(Wt=window.navigator)==null?void 0:Wt.userAgent:"",cn=ot.includes("Chrome"),Ae=ot.includes("AppleWebKit")&&!cn,at=ot.includes("Firefox"),Ur=e=>e&&"__CONTEXT__"in e,jr=e=>e.constructor.name==="CSSFontFaceRule",Hr=e=>e.constructor.name==="CSSImportRule",Fr=e=>e.constructor.name==="CSSLayerBlockRule",Y=e=>e.nodeType===1,ye=e=>typeof e.className=="object",ln=e=>e.tagName==="image",zr=e=>e.tagName==="use",he=e=>Y(e)&&typeof e.style!="undefined"&&!ye(e),Vr=e=>e.nodeType===8,Wr=e=>e.nodeType===3,se=e=>e.tagName==="IMG",Ne=e=>e.tagName==="VIDEO",Yr=e=>e.tagName==="CANVAS",Gr=e=>e.tagName==="TEXTAREA",Kr=e=>e.tagName==="INPUT",Xr=e=>e.tagName==="STYLE",Qr=e=>e.tagName==="SCRIPT",Jr=e=>e.tagName==="SELECT",Zr=e=>e.tagName==="SLOT",eo=e=>e.tagName==="IFRAME",to=(...e)=>console.warn(sn,...e);function no(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const Ve=e=>e.startsWith("data:");function dn(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(Z&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!Z)return e;const n=_e().implementation.createHTMLDocument(),r=n.createElement("base"),o=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(o),t&&(r.href=t),o.href=e,o.href}function _e(e){var t;return(t=e&&Y(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Re="http://www.w3.org/2000/svg";function ro(e,t,n){const r=_e(n).createElementNS(Re,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function oo(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function ao(e,t="image/png",n=1){try{return await new Promise((r,o)=>{e.toBlob(a=>{a?r(a):o(new Error("Blob is null"))},t,n)})}catch(r){if(Pr)return so(e.toDataURL(t,n));throw r}}function so(e){var s,c;const[t,n]=e.split(","),r=(c=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?c:void 0,o=window.atob(n),a=o.length,i=new Uint8Array(a);for(let u=0;u<a;u+=1)i[u]=o.charCodeAt(u);return new Blob([i],{type:r})}function un(e,t){return new Promise((n,r)=>{const o=new FileReader;o.onload=()=>n(o.result),o.onerror=()=>r(o.error),o.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?o.readAsDataURL(e):t==="arrayBuffer"&&o.readAsArrayBuffer(e)})}const io=e=>un(e,"dataUrl"),co=e=>un(e,"arrayBuffer");function re(e,t){const n=_e(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function pe(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:o,onError:a,onWarn:i}=t!=null?t:{},s=typeof e=="string"?re(e,_e(o)):e;let c=null,u=null;function l(){n(s),c&&clearTimeout(c),u==null||u()}if(r&&(c=setTimeout(l,r)),Ne(s)){const f=s.currentSrc||s.src;if(!f)return s.poster?pe(s.poster,t).then(n):l();if(s.readyState>=2)return l();const h=l,d=p=>{i==null||i("Failed video load",f,p),a==null||a(p),l()};u=()=>{s.removeEventListener("loadeddata",h),s.removeEventListener("error",d)},s.addEventListener("loadeddata",h,{once:!0}),s.addEventListener("error",d,{once:!0})}else{const f=ln(s)?s.href.baseVal:s.currentSrc||s.src;if(!f)return l();const h=async()=>{if(se(s)&&"decode"in s)try{await s.decode()}catch(p){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||f,p)}l()},d=p=>{i==null||i("Failed image load",s.dataset.originalSrc||f,p),l()};if(se(s)&&s.complete)return h();u=()=>{s.removeEventListener("load",h),s.removeEventListener("error",d)},s.addEventListener("load",h,{once:!0}),s.addEventListener("error",d,{once:!0})}})}async function lo(e,t){he(e)&&(se(e)||Ne(e)?await pe(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>pe(r,t)))))}const fn=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function hn(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let St=0;function uo(e){const t=`${sn}[#${St}]`;return St++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&to(...n)}}function fo(e){return{cache:e?"no-cache":"force-cache"}}async function st(e,t){return Ur(e)?e:ho(e,{...t,autoDestruct:!0})}async function ho(e,t){var d,p,g,b,v;const{scale:n=1,workerUrl:r,workerNumber:o=1}=t||{},a=!!(t!=null&&t.debug),i=(d=t==null?void 0:t.features)!=null?d:!0,s=(p=e.ownerDocument)!=null?p:Z?window.document:void 0,c=(b=(g=e.ownerDocument)==null?void 0:g.defaultView)!=null?b:Z?window:void 0,u=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:{requestInit:fo((v=t==null?void 0:t.fetch)==null?void 0:v.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:o,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:uo(a),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:pn(s),svgDefsElement:s==null?void 0:s.createElementNS(Re,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:Or&&r&&o?o:0})].map(()=>{try{const k=new Worker(r);return k.onmessage=async m=>{var L,M,R,E;const{url:w,result:S}=m.data;S?(M=(L=u.get(w))==null?void 0:L.resolve)==null||M.call(L,S):(E=(R=u.get(w))==null?void 0:R.reject)==null||E.call(R,new Error(`Error receiving message from worker: ${w}`))},k.onmessageerror=m=>{var S,L;const{url:w}=m.data;(L=(S=u.get(w))==null?void 0:S.reject)==null||L.call(S,new Error(`Error receiving message from worker: ${w}`))},k}catch(k){return l.log.warn("Failed to new Worker",k),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[no(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:u,drawImageCount:0,tasks:[],features:i,isEnable:k=>{var m,w;return k==="restoreScrollPosition"?typeof i=="boolean"?!1:(m=i[k])!=null?m:!1:typeof i=="boolean"?i:(w=i[k])!=null?w:!0},shadowRoots:[]};l.log.time("wait until load"),await lo(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:f,height:h}=po(e,l);return l.width=f,l.height=h,l}function pn(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function po(e,t){let{width:n,height:r}=t;if(Y(e)&&(!n||!r)){const o=e.getBoundingClientRect();n=n||o.width||Number(e.getAttribute("width"))||0,r=r||o.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function mo(e,t){const{log:n,timeout:r,drawImageCount:o,drawImageInterval:a}=t;n.time("image to canvas");const i=await pe(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=go(e.ownerDocument,t),u=()=>{try{c==null||c.drawImage(i,0,0,s.width,s.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(u(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<o;l++)await new Promise(f=>{setTimeout(()=>{c==null||c.clearRect(0,0,s.width,s.height),u(),f()},l+a)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function go(e,t){const{width:n,height:r,scale:o,backgroundColor:a,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*o),s.height=Math.floor(r*o),s.style.width=`${n}px`,s.style.height=`${r}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const c=s.getContext("2d");return c&&a&&(c.fillStyle=a,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function mn(e,t){if(e.ownerDocument)try{const a=e.toDataURL();if(a!=="data:,")return re(a,e.ownerDocument)}catch(a){t.log.warn("Failed to clone canvas",a)}const n=e.cloneNode(!1),r=e.getContext("2d"),o=n.getContext("2d");try{return r&&o&&o.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(a){t.log.warn("Failed to clone canvas",a)}return n}function yo(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return it(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function bo(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function vo(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return re(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let o=!0;if(await pe(n,{onError:()=>o=!1,onWarn:t.log.warn}),!o)return e.poster?re(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const a=r.createElement("canvas");a.width=e.offsetWidth,a.height=e.offsetHeight;try{const i=a.getContext("2d");i&&i.drawImage(n,0,0,a.width,a.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?re(e.poster,e.ownerDocument):n}return mn(a,t)}return n}function wo(e,t){return Yr(e)?mn(e,t):eo(e)?yo(e,t):se(e)?bo(e):Ne(e)?vo(e,t):e.cloneNode(!1)}function ko(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${fn()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const So=["width","height","-webkit-text-fill-color"],$o=["stroke","fill"];function gn(e,t,n){const{defaultComputedStyles:r}=n,o=e.nodeName.toLowerCase(),a=ye(e)&&o!=="svg",i=a?$o.map(g=>[g,e.getAttribute(g)]).filter(([,g])=>g!==null):[],s=[a&&"svg",o,i.map((g,b)=>`${g}=${b}`).join(","),t].filter(Boolean).join(":");if(r.has(s))return r.get(s);const c=ko(n),u=c==null?void 0:c.contentWindow;if(!u)return new Map;const l=u==null?void 0:u.document;let f,h;a?(f=l.createElementNS(Re,"svg"),h=f.ownerDocument.createElementNS(f.namespaceURI,o),i.forEach(([g,b])=>{h.setAttributeNS(null,g,b)}),f.appendChild(h)):f=h=l.createElement(o),h.textContent=" ",l.body.appendChild(f);const d=u.getComputedStyle(h,t),p=new Map;for(let g=d.length,b=0;b<g;b++){const v=d.item(b);So.includes(v)||p.set(v,d.getPropertyValue(v))}return l.body.removeChild(f),r.set(s,p),p}function yn(e,t,n){var s;const r=new Map,o=[],a=new Map;if(n)for(const c of n)i(c);else for(let c=e.length,u=0;u<c;u++){const l=e.item(u);i(l)}for(let c=o.length,u=0;u<c;u++)(s=a.get(o[u]))==null||s.forEach((l,f)=>r.set(f,l));function i(c){const u=e.getPropertyValue(c),l=e.getPropertyPriority(c),f=c.lastIndexOf("-"),h=f>-1?c.substring(0,f):void 0;if(h){let d=a.get(h);d||(d=new Map,a.set(h,d)),d.set(c,[u,l])}t.get(c)===u&&!l||(h?o.push(h):r.set(c,[u,l]))}return r}function Eo(e,t,n,r){var f,h,d,p;const{ownerWindow:o,includeStyleProperties:a,currentParentNodeStyle:i}=r,s=t.style,c=o.getComputedStyle(e),u=gn(e,null,r);i==null||i.forEach((g,b)=>{u.delete(b)});const l=yn(c,u,a);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((f=l.get("background-clip"))==null?void 0:f[0])==="text"&&t.classList.add("______background-clip--text"),cn&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((h=l.get("overflow-x"))==null?void 0:h[0])==="hidden"||((d=l.get("overflow-y"))==null?void 0:d[0])==="hidden")&&((p=l.get("text-overflow"))==null?void 0:p[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let g=s.length,b=0;b<g;b++)s.removeProperty(s.item(b));return l.forEach(([g,b],v)=>{s.setProperty(v,g,b)}),l}function To(e,t){(Gr(e)||Kr(e)||Jr(e))&&t.setAttribute("value",e.value)}const xo=["::before","::after"],Lo=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function Mo(e,t,n,r,o){const{ownerWindow:a,svgStyleElement:i,svgStyles:s,currentNodeStyle:c}=r;if(!i||!a)return;function u(l){var m;const f=a.getComputedStyle(e,l);let h=f.getPropertyValue("content");if(!h||h==="none")return;o==null||o(h),h=h.replace(/(')|(")|(counter\(.+\))/g,"");const d=[fn()],p=gn(e,l,r);c==null||c.forEach((w,S)=>{p.delete(S)});const g=yn(f,p,r.includeStyleProperties);g.delete("content"),g.delete("-webkit-locale"),((m=g.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text");const b=[`content: '${h}';`];if(g.forEach(([w,S],L)=>{b.push(`${L}: ${w}${S?" !important":""};`)}),b.length===1)return;try{t.className=[t.className,...d].join(" ")}catch(w){r.log.warn("Failed to copyPseudoClass",w);return}const v=b.join(`
  `);let k=s.get(v);k||(k=[],s.set(v,k)),k.push(`.${d[0]}${l}`)}xo.forEach(u),n&&Lo.forEach(u)}const $t=new Set(["symbol"]);async function Et(e,t,n,r,o){if(Y(n)&&(Xr(n)||Qr(n))||r.filter&&!r.filter(n))return;$t.has(t.nodeName)||$t.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const a=await it(n,r,!1,o);r.isEnable("restoreScrollPosition")&&Ao(e,a),t.appendChild(a)}async function Tt(e,t,n,r){var a;let o=e.firstChild;Y(e)&&e.shadowRoot&&(o=(a=e.shadowRoot)==null?void 0:a.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=o;i;i=i.nextSibling)if(!Vr(i))if(Y(i)&&Zr(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let c=0;c<s.length;c++)await Et(e,t,s[c],n,r)}else await Et(e,t,i,n,r)}function Ao(e,t){if(!he(e)||!he(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:o}=t.style,a=new DOMMatrix(o),{a:i,b:s,c,d:u}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-r,-n),a.a=i,a.b=s,a.c=c,a.d=u,t.style.transform=a.toString()}function Co(e,t){const{backgroundColor:n,width:r,height:o,style:a}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),r&&i.setProperty("width",`${r}px`,"important"),o&&i.setProperty("height",`${o}px`,"important"),a)for(const s in a)i[s]=a[s]}const Io=/^[\w-:]+$/;async function it(e,t,n=!1,r){var u,l,f,h;const{ownerDocument:o,ownerWindow:a,fontFamilies:i,onCloneEachNode:s}=t;if(o&&Wr(e))return r&&/\S/.test(e.data)&&r(e.data),o.createTextNode(e.data);if(o&&a&&Y(e)&&(he(e)||ye(e))){const d=await wo(e,t);if(t.isEnable("removeAbnormalAttributes")){const m=d.getAttributeNames();for(let w=m.length,S=0;S<w;S++){const L=m[S];Io.test(L)||d.removeAttribute(L)}}const p=t.currentNodeStyle=Eo(e,d,n,t);n&&Co(d,t);let g=!1;if(t.isEnable("copyScrollbar")){const m=[(u=p.get("overflow-x"))==null?void 0:u[0],(l=p.get("overflow-y"))==null?void 0:l[0]];g=m.includes("scroll")||(m.includes("auto")||m.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const b=(f=p.get("text-transform"))==null?void 0:f[0],v=hn((h=p.get("font-family"))==null?void 0:h[0]),k=v?m=>{b==="uppercase"?m=m.toUpperCase():b==="lowercase"?m=m.toLowerCase():b==="capitalize"&&(m=m[0].toUpperCase()+m.substring(1)),v.forEach(w=>{let S=i.get(w);S||i.set(w,S=new Set),m.split("").forEach(L=>S.add(L))})}:void 0;return Mo(e,d,g,t,k),To(e,d),Ne(e)||await Tt(e,d,t,k),await(s==null?void 0:s(d)),d}const c=e.cloneNode(!1);return await Tt(e,c,t),await(s==null?void 0:s(c)),c}function No(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function _o(e){const{url:t,timeout:n,responseType:r,...o}=e,a=new AbortController,i=n?setTimeout(()=>a.abort(),n):void 0;return fetch(t,{signal:a.signal,...o}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(r){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(io);default:return s.text()}}).finally(()=>clearTimeout(i))}function me(e,t){const{url:n,requestType:r="text",responseType:o="text",imageDom:a}=t;let i=n;const{timeout:s,acceptOfImage:c,requests:u,fetchFn:l,fetch:{requestInit:f,bypassingCache:h,placeholderImage:d},font:p,workers:g,fontFamilies:b}=e;r==="image"&&(Ae||at)&&e.drawImageCount++;let v=u.get(n);if(!v){h&&h instanceof RegExp&&h.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const k=r.startsWith("font")&&p&&p.minify,m=new Set;k&&r.split(";")[1].split(",").forEach(M=>{b.has(M)&&b.get(M).forEach(R=>m.add(R))});const w=k&&m.size,S={url:i,timeout:s,responseType:w?"arrayBuffer":o,headers:r==="image"?{accept:c}:void 0,...f};v={type:r,resolve:void 0,reject:void 0,response:null},v.response=(async()=>{if(l&&r==="image"){const L=await l(n);if(L)return L}return!Ae&&n.startsWith("http")&&g.length?new Promise((L,M)=>{g[u.size&g.length-1].postMessage({rawUrl:n,...S}),v.resolve=L,v.reject=M}):_o(S)})().catch(L=>{if(u.delete(n),r==="image"&&d)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof d=="string"?d:d(a);throw L}),u.set(n,v)}return v.response}async function bn(e,t,n,r){if(!vn(e))return e;for(const[o,a]of Ro(e,t))try{const i=await me(n,{url:a,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(Do(o),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",o,i)}return e}function vn(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const wn=/url\((['"]?)([^'"]+?)\1\)/g;function Ro(e,t){const n=[];return e.replace(wn,(r,o,a)=>(n.push([a,dn(a,t)]),r)),n.filter(([r])=>!Ve(r))}function Do(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Bo=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function qo(e,t){return Bo.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((Ae||at)&&t.drawImageCount++,bn(r,null,t,!0).then(o=>{!o||r===o||e.setProperty(n,o,e.getPropertyPriority(n))}))}).filter(Boolean)}function Oo(e,t){if(se(e)){const n=e.currentSrc||e.src;if(!Ve(n))return[me(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(Ae||at)&&t.drawImageCount++}else if(ye(e)&&!Ve(e.href.baseVal)){const n=e.href.baseVal;return[me(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function Po(e,t){var s;const{ownerDocument:n,svgDefsElement:r}=t,o=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!o)return[];const[a,i]=o.split("#");if(i){const c=`#${i}`,u=t.shadowRoots.reduce((l,f)=>l!=null?l:f.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(a&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(u)return r==null||r.appendChild(u.cloneNode(!0)),[];if(a)return[me(t,{url:a,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function kn(e,t){const{tasks:n}=t;Y(e)&&((se(e)||ln(e))&&n.push(...Oo(e,t)),zr(e)&&n.push(...Po(e,t))),he(e)&&n.push(...qo(e.style,t)),e.childNodes.forEach(r=>{kn(r,t)})}async function Uo(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:o,fontCssTexts:a,tasks:i,font:s}=t;if(!(!n||!r||!o.size))if(s&&s.cssText){const c=Lt(s.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(d=>{try{return"cssRules"in d&&!!d.cssRules.length}catch(p){return t.log.warn(`Error while reading CSS rules from ${d.href}`,p),!1}}),u=n.implementation.createHTMLDocument(""),l=u.createElement("style");u.head.appendChild(l);const f=l.sheet;await Promise.all(c.flatMap(d=>Array.from(d.cssRules).map(async p=>{if(Hr(p)){const g=p.href;let b="";try{b=await me(t,{url:g,requestType:"text",responseType:"text"})}catch(k){t.log.warn(`Error fetch remote css import from ${g}`,k)}const v=b.replace(wn,(k,m,w)=>k.replace(w,dn(w,g)));for(const k of Ho(v))try{f.insertRule(k,f.cssRules.length)}catch(m){t.log.warn("Error inserting rule from remote css import",{rule:k,error:m})}}}))),f.cssRules.length&&c.push(f);const h=[];c.forEach(d=>{We(d.cssRules,h)}),h.filter(d=>{var p;return jr(d)&&vn(d.style.getPropertyValue("src"))&&((p=hn(d.style.getPropertyValue("font-family")))==null?void 0:p.some(g=>o.has(g)))}).forEach(d=>{const p=d,g=a.get(p.cssText);g?r.appendChild(n.createTextNode(`${g}
`)):i.push(bn(p.cssText,p.parentStyleSheet?p.parentStyleSheet.href:null,t).then(b=>{b=Lt(b,t),a.set(p.cssText,b),r.appendChild(n.createTextNode(`${b}
`))}))})}}const jo=/(\/\*[\s\S]*?\*\/)/g,xt=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Ho(e){if(e==null)return[];const t=[];let n=e.replace(jo,"");for(;;){const a=xt.exec(n);if(!a)break;t.push(a[0])}n=n.replace(xt,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let a=r.exec(n);if(a)o.lastIndex=r.lastIndex;else if(a=o.exec(n),a)r.lastIndex=o.lastIndex;else break;t.push(a[0])}return t}const Fo=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,zo=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Lt(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(zo,o=>{for(;;){const[a,,i]=Fo.exec(o)||[];if(!i)return"";if(i===r)return`src: ${a};`}}):e}function We(e,t=[]){for(const n of Array.from(e))Fr(n)?t.push(...We(n.cssRules)):"cssRules"in n?We(n.cssRules,t):t.push(n);return t}const Vo=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Wo(e){return Vo.test(e.innerHTML)}async function Yo(e,t){const n=await st(e,t);if(Y(n.node)&&ye(n.node)&&!Wo(n.node))return n.node;const{ownerDocument:r,log:o,tasks:a,svgStyleElement:i,svgDefsElement:s,svgStyles:c,font:u,progress:l,autoDestruct:f,onCloneNode:h,onEmbedNode:d,onCreateForeignObjectSvg:p}=n;o.time("clone node");const g=await it(n.node,n,!0);if(i&&r){let w="";c.forEach((S,L)=>{w+=`${S.join(`,
`)} {
  ${L}
}
`}),i.appendChild(r.createTextNode(w))}o.timeEnd("clone node"),await(h==null?void 0:h(g)),u!==!1&&Y(g)&&(o.time("embed web font"),await Uo(g,n),o.timeEnd("embed web font")),o.time("embed node"),kn(g,n);const b=a.length;let v=0;const k=async()=>{for(;;){const w=a.pop();if(!w)break;try{await w}catch(S){n.log.warn("Failed to run task",S)}l==null||l(++v,b)}};l==null||l(v,b),await Promise.all([...Array.from({length:4})].map(k)),o.timeEnd("embed node"),await(d==null?void 0:d(g));const m=Go(g,n);return s&&m.insertBefore(s,m.children[0]),i&&m.insertBefore(i,m.children[0]),f&&No(n),await(p==null?void 0:p(m)),m}function Go(e,t){const{width:n,height:r}=t,o=ro(n,r,e.ownerDocument),a=o.ownerDocument.createElementNS(o.namespaceURI,"foreignObject");return a.setAttributeNS(null,"x","0%"),a.setAttributeNS(null,"y","0%"),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.append(e),o.appendChild(a),o}async function Ko(e,t){var i;const n=await st(e,t),r=await Yo(n),o=oo(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=pn(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(Re,"defs"),n.svgStyles.clear());const a=re(o,r.ownerDocument);return await mo(a,n)}async function Xo(e,t){const n=await st(e,t),{log:r,type:o,quality:a,dpi:i}=n,s=await Ko(n);r.time("canvas to blob");const c=await ao(s,o,a);if(["image/png","image/jpeg"].includes(o)&&i){const u=await co(c.slice(0,33));let l=new Uint8Array(u);return o==="image/png"?l=qr(l,i):o==="image/jpeg"&&(l=_r(l,i)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:o})}return r.timeEnd("canvas to blob"),c}let F=null,Mt=null;function V(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!F||!document.body.contains(F))&&(F=document.createElement("div"),F.id="app-toast",F.className="app-toast",F.setAttribute("role","status"),F.setAttribute("aria-live","polite"),document.body.appendChild(F)),F.textContent=n,F.offsetWidth,F.classList.add("visible"),clearTimeout(Mt),Mt=setTimeout(()=>{F&&F.classList.remove("visible")},t))}function Ye(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function Qo(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function Jo(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),o=Math.max(1,Math.round(r.width||e.offsetWidth||0)),a=Math.max(1,Math.round(r.height||e.offsetHeight||0)),s=await Xo(e,{width:o,height:a,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([s],t,{type:"image/png"});return{blob:s,file:c}}function Sn(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Ge(e,{title:t="",text:n="",downloadName:r}={}){const o=r||e.name||"file";if(Qo())try{const i=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}let a="";try{a=URL.createObjectURL(e)}catch{a=""}if(a)try{if(window.open(a,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(a)}catch{}},6e4),"opened"}catch{}try{if(Sn(e,o),a)try{URL.revokeObjectURL(a)}catch{}return"downloaded"}catch{if(a)try{URL.revokeObjectURL(a)}catch{}return"failed"}}async function Zo(e,t,{title:n="",text:r="",downloadName:o}={}){const a=o||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return Sn(t,a),"downloaded"}catch{return"failed"}}function Ke(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&V(r)}function ea(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&V(n)}let ve=null;function Xe(e={}){return ve&&ve(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",o=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",a=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${o}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${a}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const c=f=>{s||(s=!0,ve=null,n.classList.remove("visible"),document.removeEventListener("keydown",u),setTimeout(()=>n.remove(),200),t(f))},u=f=>{f.key==="Escape"?c(!1):f.key==="Enter"&&(f.preventDefault(),c(!0))};ve=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",f=>{f.target===n&&c(!1)}),document.addEventListener("keydown",u);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const ta=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],we=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],na=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],ra=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],X=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),ct=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,oa=ct("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),aa=ct("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),sa=ct("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),te=()=>new Date(Date.now()+108e5),ia=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},ca=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function At(e){return!Array.isArray(e)||!e.length?[]:ca.filter(t=>e.some(n=>t.re.test(n)))}const la='<svg aria-hidden="true" viewBox="0 0 42 50">'+rt+"</svg>";async function da(e,t,n,r=Me){var ft,ht,pt;const o=document.getElementById(e);if(!o)return;const a={year:te().getUTCFullYear(),month:te().getUTCMonth()};let i,s,c=0,u=!1,l=!1,f="days",h=!1;try{localStorage.getItem("parish.view")==="month"&&(f="month")}catch{}o.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${aa}По дням</button>
            <button data-act="month">${sa}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${vt}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const d=o.querySelector("#calendar-content"),p=o.querySelector("[data-act=export]"),g=o.querySelector(".pc-memo"),b=()=>new Date(a.year,a.month+1,0).getDate(),v=y=>new Date(a.year,a.month,y).getDay(),k=()=>{const y=te();return a.year===y.getUTCFullYear()&&a.month===y.getUTCMonth()?y.getUTCDate():0},m=()=>Object.keys((i==null?void 0:i.days)||{}).map(Number).filter(y=>{var T,x;return y>=1&&y<=b()&&((x=(T=i.days[y])==null?void 0:T.services)==null?void 0:x.length)}).sort((y,T)=>y-T),w=()=>m().find(y=>M(y,i.days[y].services)),S=y=>y+" "+na[a.month];function L(y){return String(y).padStart(2,"0")}function M(y,T){if(!Array.isArray(T)||!T.length)return!1;const x=Date.now();return T.some(I=>{const{time:q}=xe(I);return Ie(a.year,a.month,y,q).getTime()>x})}function R(){return!i||!i.days?!1:Object.keys(i.days).some(y=>{const T=i.days[y];return T&&M(Number(y),T.services)})}function E(){return m().flatMap(y=>kt(a.year,a.month,y,i.days[y].services))}async function C(y,T){const x=i&&i.days?i.days[y]:null;if(!x||!Array.isArray(x.services)||!x.services.length)return;const I=kt(a.year,a.month,y,x.services);if(!(!I.length||!await Xe())){T&&(T.disabled=!0);try{const B=ze(I),U=`sluzhba-${a.year}-${L(a.month+1)}-${L(y)}.ics`,D=Ye(B,U),j=await Ge(D,{title:"Богослужение",text:"Богослужение",downloadName:U});Ke(j,{calendar:!0})}catch(B){console.error("[Calendar] Не удалось собрать .ics дня:",B),V("Не удалось сохранить файл")}finally{T&&(T.disabled=!1)}}}async function _(){const y=E();if(!(!y.length||!await Xe())){p&&(p.disabled=!0);try{const x=ze(y),I=`raspisanie-${a.year}-${L(a.month+1)}.ics`,q=Ye(x,I),B=await Ge(q,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:I});Ke(B,{calendar:!0})}catch(x){console.error("[Calendar] Не удалось собрать .ics месяца:",x),V("Не удалось сохранить файл")}finally{p&&(p.disabled=!R())}}}async function $(y=0,T=0){const x=new Date(a.year,a.month+y,1);a.month=x.getMonth(),a.year=x.getFullYear();const I=++c;i=null,h=!1,u=!1,o.querySelector("h2").textContent=ra[a.month]+" "+a.year,g.innerHTML="",ie(!0);try{const B=await r(a.year,a.month,!0);if(I!==c)return;i=B}catch{if(I!==c)return;h=!0}s=T||k()&&w()||k()||m()[0]||1;const q=(i==null?void 0:i.month_notes)||[];q.length&&(g.innerHTML="<h3>Прихожанам на заметку</h3><div>"+q.map(B=>`<p>${/пост\b|пост\s/i.test(B)?la:tn}<span>${X(B).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),ie()}function O(y){var x;const T=y+(7-v(y))%7;return((x=i.weeks)==null?void 0:x[T])||""}function H(y){return y.length?y.map(T=>{const{time:x,name:I}=xe(T);return`<div class="pc-line"><b>${X(x)}</b><span>${X(I)}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function ee(y,T){return`<div class="pc-actions">
            ${M(y,T)?`<button data-act="save" data-d="${y}">${vt}В календарь</button>`:""}
            <button data-act="share" data-d="${y}">${oa}Поделиться</button>
          </div>`}function Dn(y){var U;const T=i.days[y]||{},x=T.services||[],I=k()&&w()===y,q=[(U=i.weeks)==null?void 0:U[y],T.saint,...T.notes||[]].filter(Boolean),B=I&&x.find(D=>M(y,[D]));return`<article class="pc-card ${s===y&&!I?"pc-chosen":""} ${I?"pc-near":""}" data-date="${y}">
          ${B?`<div class="pc-next-label">Ближайшая служба${x.length>1?" в "+X(xe(B).time):""}</div>`:""}
          <header>
            <h3>${S(y)}</h3>
            <span class="${v(y)===0?"pc-red":""}">${we[v(y)]}</span>
          </header>
          ${q.map(D=>'<p class="pc-caption">'+X(D)+"</p>").join("")}
          ${H(x)}
          ${x.length?ee(y,x):""}
        </article>`}function Bn(y){const T=i.days[y]||{},x=T.services||[],I=O(y),q=[T.saint,...T.notes||[]].filter(Boolean),B=m().filter(D=>D<y).pop(),U=m().find(D=>D>y);return`<article class="pc-card pc-detail" data-date="${y}">
          <header class="pc-head">
            <button data-act="day" data-d="${B||0}" ${B?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${S(y)}</h3>
              <span class="${v(y)===0?"pc-red":""}">${we[v(y)]}</span>
            </div>
            <button data-act="day" data-d="${U||0}" ${U?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${I?`<p class="pc-week">${X(I)}</p>`:""}
          ${H(x)}
          ${q.length?`<div class="pc-note">${q.map(D=>'<p class="pc-caption">'+X(D)+"</p>").join("")}</div>`:""}
          ${x.length?ee(y,x):""}
        </article>`}function qn(){const y=m(),T=y.filter(I=>M(I,i.days[I].services)),x=k()?T.slice(0,5):y;return y.length?`<div class="pc-list">
            ${x.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(u?y:x).map(I=>Dn(I)).join("")}
            ${x.length<y.length?`<button class="pc-more" data-act="all" aria-expanded="${u}">${u?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function On(){var U;const y=(v(1)+6)%7,T=l&&ia(),x=T?Math.floor((s+y-1)/7)*7:0,I=T?x+7:Math.ceil((b()+y)/7)*7;let q=ta.map(D=>"<span>"+D+"</span>").join("");for(let D=x;D<I;D++){const j=D+1-y;if(j<1||j>b()){q+="<span></span>";continue}const K=i.days[j],De=(K==null?void 0:K.services)||[],Un=At(De);q+=`<button data-act="day" data-d="${j}" aria-pressed="${s===j}"
                ${k()===j?'aria-current="date"':""}
                aria-label="${S(j)}, ${we[v(j)]}. ${X(De.join(", ")||"Нет служб")}"
                class="${De.length?"pc-busy":""} ${(K==null?void 0:K.type)==="feast"||(U=K==null?void 0:K.notes)!=null&&U.some(Be=>/праздник/i.test(Be))?"pc-feast":""}">
                ${j}<span>${Un.map(Be=>'<i class="pc-'+Be.id+'"></i>').join("")}</span></button>`}const B=At(Object.values(i.days).flatMap(D=>(D==null?void 0:D.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${q}</div>
          ${B.length?`<div class="pc-key">${B.map(D=>`<span><i class="pc-${D.id}"></i>${D.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!l}">${l?"Весь месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${Bn(s)}</aside></div>`}function ie(y=!1){p.disabled=!R(),o.querySelectorAll(".pc-tabs button").forEach(T=>T.setAttribute("aria-pressed",T.dataset.act===f)),d.innerHTML=y?'<p class="pc-center">Загрузка…</p>':h?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':i!=null&&i.days?f==="days"?qn():On():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function Pn(y){const T=i.days[y],x=["Храм Георгия Победоносца, Монино",S(y)+" "+a.year+" · "+we[v(y)],O(y),T.saint,...T.services,...T.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:x});await navigator.clipboard.writeText(x),V("Расписание скопировано")}catch(I){I.name!=="AbortError"&&window.prompt("Скопируйте расписание",x)}}function ut(y,T=!1){if(y<1||y>b())return;s=y,ie();const x=T?d.querySelector(`.pc-head button[data-d="${y}"]:not([disabled])`)||d.querySelector(".pc-head button:not([disabled])"):d.querySelector(`.pc-grid [data-d="${y}"]`);x==null||x.focus({preventScroll:!0})}o.addEventListener("click",y=>{var q,B,U,D;const T=y.target.closest("button[data-act]");if(!T||T.disabled)return;const{act:x,d:I}=T.dataset;switch(x){case"today":return a.year=te().getUTCFullYear(),a.month=te().getUTCMonth(),f==="days"&&(f="month"),$(0,te().getUTCDate());case"next":return $(1);case"prev":return $(-1);case"retry":return $();case"export":return _();case"save":return C(+I,T);case"share":return Pn(+I);case"day":return ut(+I,!!T.closest(".pc-head"));case"week":l=!l;break;case"all":u=!u;break;case"days":case"month":f=x;try{localStorage.setItem("parish.view",f)}catch{}f==="days"&&k()&&!((q=i==null?void 0:i.days)!=null&&q[s])&&(s=w()||k()),f==="days"&&k()&&((B=i==null?void 0:i.days)!=null&&B[s])&&(u=!m().filter(j=>M(j,i.days[j].services)).slice(0,5).includes(s))}ie(),x==="days"&&((U=d.querySelector(`[data-date="${s}"]`))==null||U.scrollIntoView({block:"nearest"})),x==="all"&&o.scrollIntoView({block:"start"}),x==="week"&&((D=d.querySelector(".pc-collapse"))==null||D.focus({preventScroll:!0}))});let ce;d.addEventListener("touchstart",y=>{ce=y.touches.length===1&&y.target.closest("aside")&&!y.target.closest("button")?y.touches[0]:null},{passive:!0}),d.addEventListener("touchend",y=>{if(!ce)return;const T=y.changedTouches[0],x=T.clientX-ce.clientX,I=T.clientY-ce.clientY;ce=null,Math.abs(x)>Math.max(55,Math.abs(I)*1.5)&&ut(s-Math.sign(x))}),(pt=(ft=window.matchMedia)==null?void 0:(ht=ft.call(window,"(max-width: 767px)")).addEventListener)==null||pt.call(ht,"change",()=>{f==="month"&&i&&ie()}),await $()}const P=e=>Array.isArray(e)?e:[],be=e=>typeof e=="string"?e.trim():"",z=(e,t,n)=>{const r=document.createElement(e);return t&&(r.textContent=t),n&&(r.className=n),r},N=(e,t,n)=>{be(t)&&e.append(z("p",t,n))},oe=(e,t)=>{be(t)&&e.append(z("h3",t))};function Qe(e,t,n){const r=z("details");return r.append(z("summary",t)),r.addEventListener("toggle",()=>{r.open&&!r.dataset.loaded&&(r.dataset.loaded="1",n(r))}),e.append(r),r}function $n(e,t,n){try{const r=new URL(t);if(!["https:","http:"].includes(r.protocol))return;const o=z("a",n||"Источник","lit-ref");o.href=r.href,o.target="_blank",o.rel="noopener noreferrer",e.append(o)}catch{}}function Ce(e){return/^\d{4}-\d{2}-\d{2}$/.test(e||"")?new Date(e+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"}):""}function ua(e,t,n){var a,i,s,c;oe(e,(a=t.day)==null?void 0:a.name),N(e,Ce(t.churchDate)?Ce(t.churchDate)+" по старому стилю":"","lit-note"),n!=null&&n.tone&&N(e,"Глас "+n.tone,"lit-note");const r=[(i=t.memories)==null?void 0:i.primary,...P((s=t.memories)==null?void 0:s.secondary)].filter(Boolean);if(r.length){oe(e,"Память святых");for(const u of r)N(e,u.name)}const o=P((c=t.day)==null?void 0:c.readings);if(o.length){oe(e,"Чтения дня");for(const u of o)Qe(e,u.title||"Чтение",l=>{var f;for(const h of P(u.items)){const d=h.pericope;if(N(l,[d==null?void 0:d.textName,h.description||(d==null?void 0:d.label)].filter(Boolean).join(" · "),"lit-note"),P(d==null?void 0:d.verses).length)for(const p of d.verses)N(l,p.content);else N(l,((f=h.text)==null?void 0:f.name)||h.cite),N(l,"Полный текст в ответе календаря отсутствует.","lit-note")}})}}function fa(e,t){const n=P(t.variants);for(const[o,a]of n.entries()){const i=z("details");i.open=o===0,i.append(z("summary",a.label||"Вариант устава")),N(i,a.markLabel,"lit-note"),N(i,a.fastingLabel),N(i,a.why,"lit-note");for(const s of P(a.stoyaniya)){oe(i,[Ce(s.civil),s.partLabel].filter(Boolean).join(" · "));const c=P(s.services);for(const u of c){const l=typeof u=="string"?P(a.services).find(f=>f.key===u):u;N(i,l==null?void 0:l.label)}}if(!P(a.stoyaniya).length)for(const s of P(a.services))N(i,s.label);e.append(i)}const r=t.kafizmy||{};for(const[o,a]of[["matins","На утрене"],["vespers","На вечерне"],["hours","На часах"],["midnight","На полунощнице"]])P(r[o]).length&&N(e,a+": кафизмы "+r[o].join(", "),"lit-note")}function ha(e,t){for(const n of P(t)){const r=z("p");for(const o of P(n.runs))o.s==="cite"&&o.href?$n(r,o.href,o.t):o.s==="rule"?o.label&&r.append(z("span"," ["+o.label+"]","lit-note")):be(o.t)&&r.append(z(o.s==="b"?"strong":"span",o.t));r.childNodes.length&&e.append(r)}}function pa(e,t){if(!t||typeof t!="object")return;const n=[t.performer,t.verse_label,t.tone?"глас "+t.tone:""].filter(Boolean).join(" · ");N(e,n,"lit-note"),N(e,t.text),t.repeat_count>1&&N(e,"Повторить: "+t.repeat_count,"lit-note"),(t.missing||!be(t.text))&&N(e,t.missing?"Текст требует уточнения.":"Текст не предоставлен.","lit-note"),t.source_url&&$n(e,t.source_url,t.book_label||"Источник")}function ma(e,t){for(const n of P(t)){const r=z("div",null,"lit-step");n.kind==="include"?oe(r,n.label):N(r,n.label,"lit-step-label"),N(r,n.speaker,"lit-note"),N(r,n.condition_text,"lit-note"),N(r,n.count_hint,"lit-note"),n.optional&&N(r,"Необязательный элемент","lit-note"),N(r,n.text,n.kind==="action"?"lit-note":""),n.kind==="psalmody"&&(n.psalm_ref&&N(r,"Псалом "+n.psalm_ref),n.kafisma&&N(r,"Кафизма "+n.kafisma),N(r,"Текст псалмопения может отсутствовать в пакете.","lit-note"),N(r,n.psalmody_end));for(const o of P(n.items))pa(r,o);n.repeat_count>1&&N(r,"Повторить: "+n.repeat_count,"lit-note"),n.kind==="text"&&!be(n.text)&&N(r,"Текст не предоставлен.","lit-note"),r.childNodes.length&&e.append(r)}}function ga(e,t){var n;N(e,"Уставный вариант, не расписание прихода. Тексты могут содержать пропуски и требуют сверки.","lit-note"),N(e,(n=t.ustav)==null?void 0:n.label,"lit-note");for(const r of P(t.services))Qe(e,[r.label,Ce(r.civil),r.partLabel].filter(Boolean).join(" · "),o=>{if(r.error&&N(o,"Последование недоступно.","lit-note"),P(r.ukazaniya).length){const a=z("section");oe(a,"Богослужебные указания"),ha(a,r.ukazaniya),o.append(a)}P(r.steps).length?Qe(o,"Читать последование",a=>ma(a,r.steps)):N(o,"Текст последования отсутствует.","lit-note")})}const ya="./data/liturgical/",A=(e,t,n)=>{const r=document.createElement(e);return t!=null&&(r.textContent=String(t)),n&&(r.className=n),r},Pe=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Moscow"}).format(new Date);async function Le(e){try{const t=await fetch(ya+e);return t.ok?await t.json():null}catch{return null}}function Je(e,t){const n=A("a",e);return n.href=t,n.target="_blank",n.rel="noopener noreferrer",n}function En(e){const t=A("p",null,"lit-source");t.append(Je("Корпус «Уставные чтения» (typikon.info), CC BY 4.0","https://www.typikon.info/license")),e.append(t)}function ba(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=A("div",null,"lit-card"),r=A("div",null,"lit-card");t.append(n,r);const o=A("input");o.type="date",o.value=Pe();const a=A("div",null,"lit-controls");for(const[c,u]of[["‹",-1],["Сегодня",0],["›",1]]){const l=A("button",c);l.onclick=()=>{const f=new Date(o.value||Pe());f.setUTCDate(f.getUTCDate()+u),o.value=u?f.toISOString().slice(0,10):Pe(),s()},a.append(l)}n.append(A("h2","Выбор дня"),o,a,A("p","Церковный календарь не заменяет расписание прихода.","lit-source"));let i=0;async function s(){var m,w;if(!o.value)return;const c=++i,u=o.value;r.replaceChildren(A("p","Загрузка…"));const[l,f,h]=u.split("-").map(Number),[d,p,g,b]=await Promise.all([Le("calendar/"+u+".json"),Le("ordo/"+u+".json"),Le("services/"+u+".json"),Me(l,f-1,!0).catch(()=>null)]);if(c!==i)return;r.replaceChildren(A("h2",new Date(u+"T12:00:00").toLocaleDateString("ru-RU",{dateStyle:"full"})));const v=A("section",null,"lit-field");v.append(A("h3","В нашем храме"));const k=(m=b==null?void 0:b.days)==null?void 0:m[h];for(const S of(k==null?void 0:k.services)||[])v.append(A("p",S));(w=k==null?void 0:k.services)!=null&&w.length||v.append(A("p","Нет опубликованных сведений на эту дату.")),r.append(v);for(const[S,L]of[["Церковный день",d],["Уставные сведения (предварительно)",p],["Последования (предварительно)",g]]){const M=A("details");M.open=S==="Церковный день",M.append(A("summary",S)),L?L===d?ua(M,d,p):L===p?fa(M,p):ga(M,g):M.append(A("p","Данные ещё не загружены.")),r.append(M)}r.append(Je("Официальные богослужебные указания","https://patriarchia.ru/bu/"+u),A("p"),Je("Святые дня на Азбуке","https://azbyka.ru/days/"+u)),En(r)}o.onchange=s,s()}const va=[["utrennie","Утренние молитвы"],["na-son","Вечерние молитвы"],["ko-prichashcheniyu","Последование ко Причащению"],["blagodarstvennye","Благодарственные молитвы"],...Array.from({length:20},(e,t)=>["psaltir-kafizma-"+(t+1),"Кафизма "+(t+1)])];function wa(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=A("div",null,"lit-card"),r=A("article",null,"lit-card lit-reader");t.append(n,r),n.append(A("h2","Молитвы"));const o=A("select");for(const[h,d]of va){const p=A("option",d);p.value=h,o.append(p)}n.append(o);const a=A("div",null,"lit-controls");let i=20;try{i=Math.min(32,Math.max(16,Number(localStorage.getItem("lit-font"))||20))}catch{}const s=A("div",null,"lit-prayer-text");s.style.fontSize=i+"px";for(const[h,d]of[["А−",-2],["А+",2]]){const p=A("button",h);p.onclick=()=>{i=Math.max(16,Math.min(32,i+d)),s.style.fontSize=i+"px";try{localStorage.setItem("lit-font",i)}catch{}},a.append(p)}const c=A("input");c.type="checkbox",c.checked=!0;const u=A("label");u.append(c," Пояснения"),c.onchange=()=>s.classList.toggle("hide-notes",!c.checked),a.append(u),r.append(a,s);let l=0;async function f(){const h=++l;s.replaceChildren(A("p","Загрузка…"));const d=await Le("prayers/"+o.value+".json");if(h!==l)return;if(s.replaceChildren(A("h2",o.selectedOptions[0].textContent)),!Array.isArray(d==null?void 0:d.rows)){s.append(A("p","Текст пока не загружен."));return}let p=null;for(const g of d.rows)g.label&&g.label!==p&&s.append(A("h3",g.label)),p=g.label,g.lead&&s.append(A("p",g.lead)),g.note&&s.append(A("p",g.note,"lit-note")),g.text&&s.append(A("p",g.text)),g.repeatCount>1&&s.append(A("p","Повторить: "+g.repeatCount,"lit-note")),g.poklon&&s.append(A("p",g.poklon,"lit-note"));En(s)}o.onchange=f,f()}async function ka(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const u=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);u&&u[1]&&(n=u[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const r="toprotor@protonmail.com",o=encodeURIComponent("Предложение по улучшению сайта храма"),a=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),i=`mailto:${r}?subject=${o}&body=${a}`;t.innerHTML=`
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
                            <a href="#calendar">Календарь</a>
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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(Jt("./assets/icons/contacts-icons.svg","icon-vk"))})}const Sa={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Ct=50;async function $a(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Zn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,o)=>{const a=Sa[r.id]||"";return`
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
                        ${Ta(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Ea(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".history-period"),a=r.closest(".history-period-media");a&&a.remove(),o&&o.classList.add("history-period--no-media")})})}}function Ea(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),o=e.querySelector('[data-stage-nav="next"]');let a=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;a=s,t.forEach((u,l)=>{const f=l===s;u.classList.toggle("active",f),u.setAttribute("aria-pressed",f?"true":"false")}),n.forEach((u,l)=>{u.hidden=l!==s}),r&&(r.disabled=s===0),o&&(o.disabled=s===n.length-1);const c=t[s];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,c)=>{s.addEventListener("click",()=>i(c))}),r&&r.addEventListener("click",()=>i(a-1)),o&&o.addEventListener("click",()=>i(a+1)),r&&(r.disabled=a===0),o&&(o.disabled=a===n.length-1),n.forEach(s=>{let c=null,u=null;s.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,u=null;return}c=l.touches[0].clientX,u=l.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",l=>{if(c===null)return;const f=l.changedTouches&&l.changedTouches[0],h=f?f.clientX-c:0,d=f?f.clientY-u:0;c=null,u=null,!(Math.abs(d)>Math.abs(h))&&(h<=-Ct?i(a+1):h>=Ct&&i(a-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{c=null,u=null},{passive:!0})})}function Ta(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function xa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await or(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(a=>/настоятел/i.test(a.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${La(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${Ma(r)}
            </div>
        </article>
    `;const o=e.querySelector(".rector-photo img");o&&o.addEventListener("error",()=>{const a=document.createElement("div");a.className="rector-photo rector-photo--placeholder",a.textContent="✥";const i=o.closest(".rector-photo");i&&i.replaceWith(a)})}function La(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function Ma(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function Aa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await er(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((o,a)=>(o.level||0)-(a.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(Ia).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(o=>{o.addEventListener("error",()=>{const a=o.closest(".hierarchy-step-photo");a&&a.remove()})})}function Ca(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function Ia(e){const t=Ca(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function Na(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await tr(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],o=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const a=_a(t.image);e.innerHTML=`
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
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const s=()=>{const c=i.closest(".patron-media");c&&c.remove()};if(i.complete&&i.naturalWidth===0){s();return}i.addEventListener("error",s)})}function _a(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const Ra=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],Da={history:$a,rector:xa,hierarchy:Aa,patron:Na};function Ba(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${Ra.map(c=>`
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),o=t.querySelector(".church-screen-content"),a=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const u=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){u();return}c.addEventListener("error",u)});const i=()=>{r.hidden=!0,n.hidden=!1,delete o.dataset.tab,o.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=c=>{const u=Da[c];u&&(n.hidden=!0,r.hidden=!1,o.dataset.tab=c,o.innerHTML="",u(o),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>s(c.dataset.section))}),a.addEventListener("click",i)}async function qa(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([tt(),Kt()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const o=r&&r.schedule_info,a=o&&o.title?String(o.title):"",i=o&&Array.isArray(o.items)?o.items.filter(c=>c&&(c.name||c.time)):[];a&&i.length&&`${a}${i.map(c=>{const u=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${u}${u&&l?" — ":""}${l}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function Oa(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(o=>o&&typeof o.url=="string"&&o.url.trim()).map(o=>({label:typeof o.label=="string"&&o.label.trim()?o.label.trim():"Открыть 3D-тур",url:o.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function Pa(e){var _;const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([tt(),Kt()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const o=n.working_hours.map($=>`<li>${$}</li>`).join(""),a=r&&r.schedule_info,i=a&&a.title?String(a.title):"",s=a&&Array.isArray(a.items)?a.items.filter($=>$&&($.name||$.time)):[],c=i&&s.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${i}</h3>
                <ul class="contacts-schedule-list">
                    ${s.map($=>{const O=$.name?`<strong>${$.name}</strong>`:"",H=$.time?String($.time):"";return`<li class="contacts-schedule-item">${O}${O&&H?" — ":""}${H}</li>`}).join("")}
                </ul>
            </div>`:"",u="55.828678, 38.201837",[l,f]=u.split(",").map($=>$.trim()),h=`https://yandex.ru/map-widget/v1/?ll=${f}%2C${l}&z=16&pt=${f},${l}&l=map`,d=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${u}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${u}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${f},${l}`}],p=Oa(n),g=`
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
        </div>`,b=`
        <div class="route-sheet" id="routeSheet" role="dialog" aria-modal="true" aria-label="Открыть маршрут" hidden>
            <div class="route-sheet-backdrop" data-close-route></div>
            <div class="route-sheet-panel" role="document">
                <div class="route-sheet-handle" aria-hidden="true"></div>
                <h3 class="route-sheet-title">Открыть маршрут</h3>
                <div class="route-sheet-options">
                    ${d.map($=>`
                        <a href="${$.url}" target="_blank" rel="noopener" class="route-option">
                            ${$.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,v=p?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${p.title}</p>
            <p class="action-menu-text">${p.description}</p>
            <div class="action-options">
                ${p.links.map($=>`<a href="${$.url}" target="_blank" rel="noopener" class="action-option">${$.label}</a>`).join("")}
            </div>
        </div>`:"";t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${n.title}</h2>

                <!-- Адрес и карта — в начале страницы -->
                <div class="contacts-location">
                    <h3 class="contacts-section-title">Адрес храма</h3>
                    <p class="contacts-address">${n.address}</p>
                    ${g}
                    ${p?`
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
                            ${(_=n.social)!=null&&_.vk?`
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
        ${b}
    `;const k="./assets/icons/contacts-icons.svg",m=document.getElementById("social-vk");m&&m.appendChild(Jt(k,"icon-vk","icon-social-small"));const w=t.querySelector(".contacts-actions"),S=Array.from(t.querySelectorAll(".action-btn")),L=($=null)=>{S.forEach(O=>{if(O===$)return;const H=document.getElementById(O.getAttribute("aria-controls"));H&&H.classList.remove("open"),O.classList.remove("is-open"),O.setAttribute("aria-expanded","false")})};S.forEach($=>{const O=document.getElementById($.getAttribute("aria-controls"));O&&$.addEventListener("click",H=>{H.stopPropagation();const ee=!O.classList.contains("open");L($),O.classList.toggle("open",ee),$.classList.toggle("is-open",ee),$.setAttribute("aria-expanded",String(ee))})}),w&&document.addEventListener("click",$=>{w.contains($.target)||L()}),document.addEventListener("keydown",$=>{$.key==="Escape"&&L()});const M=t.querySelector("#routeBtn"),R=t.querySelector("#routeSheet"),E=()=>{R&&(R.hidden=!1,requestAnimationFrame(()=>R.classList.add("open")),M&&M.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},C=()=>{R&&(R.classList.remove("open"),M&&M.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{R&&!R.classList.contains("open")&&(R.hidden=!0)},250))};M==null||M.addEventListener("click",$=>{$.stopPropagation(),E()}),t.querySelectorAll("[data-close-route]").forEach($=>{$.addEventListener("click",C)}),document.addEventListener("keydown",$=>{$.key==="Escape"&&R&&!R.hidden&&C()})}function Ze(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(s=>`<li>${s}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const o=n.querySelector(".modal-close"),a=n.querySelector(".info-btn"),i=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};o.addEventListener("click",i),a.addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}function Ua(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function ja(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return Ua(t)}async function Tn(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const o=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([o]),!0}catch{}return ja(r)}const J={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},Ha="Скопировано",It=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${en}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Поделиться фото" aria-label="Поделиться цитатой как фото">
            ${Zt}
        </button>
    </div>`;async function Fa(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=s=>{var c,u;(c=s.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>za(s,n)),(u=s.querySelector(".quote-share-btn"))==null||u.addEventListener("click",()=>Wa(s,n))},o=s=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${It}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},r(c))},a=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${It}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${J.text}</blockquote>
                <cite class="quote-fallback-source">${J.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:J.text,link:J.link,title:J.source}},r(s))};let i=null;try{i=await ir()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?o(i):a()}function za(e,t){const n=Va(e,t),r=`<blockquote>${Nt(n.text)}</blockquote><p><em>${Nt(n.source)}</em></p>`,o=`> ${n.text}

_${n.source}_`;Tn(r,o).then(a=>{V(a?Ha:"Не удалось скопировать")})}function Va(e,t){if(t&&t.isFallback)return{text:J.text,source:J.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",o="";if(n){const a=Array.from(n.children).filter(i=>(i.innerText||"").trim());a.length>=2?(r=a[0].innerText.trim(),o=a.slice(1).map(i=>i.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!o){const a=t&&t.data&&t.data.title;o=a&&a.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:o}}function Nt(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function Wa(e,t){const n=e.querySelector(".quote-share-btn");n&&(n.disabled=!0);try{const r=Ya(e,t),o={files:[r]};if(typeof navigator.share=="function"&&(!navigator.canShare||navigator.canShare(o))){await navigator.share(o);return}const a=document.createElement("a");a.href=URL.createObjectURL(r),a.download=r.name,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),3e4),V("Пересылка недоступна. Скачиваем фото")}catch(r){if(r.name==="AbortError")return;console.error("[Quote] Ошибка отправки фото:",r),V("Не удалось поделиться фото")}finally{n&&(n.disabled=!1)}}function _t(e,t,n){const r=[];for(const o of t.trim().split(/\n+/)){let a="";for(const i of o.trim().split(/\s+/)){const s=a?a+" "+i:i;if(e.measureText(s).width<=n){a=s;continue}a&&r.push(a),a="";for(const c of i)a&&e.measureText(a+c).width>n&&(r.push(a),a=""),a+=c}a&&r.push(a)}return r}function Ya(e,t){const n=e.querySelector(".quote-text-wrapper"),r=n.cloneNode(!0),o=r.lastElementChild;let a="";o&&(o.matches("cite, a, small, footer")||o.querySelector("a, cite")||r.children.length>1&&o.textContent.trim().length<90)&&(a=o.textContent.trim(),o.remove()),r.querySelectorAll("br").forEach(E=>E.replaceWith(`
`)),r.querySelectorAll("p, div, blockquote").forEach(E=>E.append(`
`));let i=r.textContent.trim();i||(i=n.innerText.trim(),a=""),!a&&(t!=null&&t.data.title)&&!i.includes(t.data.title)&&(a=t.data.title.trim());const s=getComputedStyle(e),c=E=>s.getPropertyValue("--"+E).trim(),u=c("font-main")||"Georgia, serif",l="italic 54px "+u,f="bold 33px "+u,h=document.createElement("canvas"),d=h.getContext("2d"),p=1080,g=84;d.font=l;const b=_t(d,i,p-g*2);d.font=f;const v=_t(d,a,p-g*2),k=164+b.length*72,m=k+(v.length?50+v.length*46:0)+g,w=Math.min(1,8192/m);h.width=Math.ceil(p*w),h.height=Math.ceil(m*w),d.scale(w,w);const S=d.createLinearGradient(0,0,p,m);S.addColorStop(0,c("paper-2")),S.addColorStop(1,c("surface")),d.fillStyle=S,d.fillRect(0,0,p,m),d.strokeStyle=c("gold"),d.lineWidth=2,d.globalAlpha=.55,d.strokeRect(29,29,p-58,m-58),d.globalAlpha=1,d.textAlign="center",d.fillStyle=c("primary"),d.font="bold 28px "+u,d.fillText("ЦИТАТА ДНЯ",p/2,112),d.fillStyle=c("gold");for(const E of[g,p-g-300])d.fillRect(E,101,300,2);d.fillStyle=c("primary"),d.font=l,b.forEach((E,C)=>d.fillText(E,p/2,215+C*72)),v.length&&(d.fillStyle=c("gold"),d.fillRect(p/2-45,k+24,90,3),d.fillStyle=c("text"),d.font=f,v.forEach((E,C)=>d.fillText(E,p/2,k+83+C*46)));const L=h.toDataURL("image/png").split(",")[1];if(!L)throw new Error("Ошибка экспорта PNG");const M=atob(L),R=new Uint8Array(M.length);for(let E=0;E<R.length;E++)R[E]=M.charCodeAt(E);return new File([R],"цитата-дня.png",{type:"image/png"})}function Ga(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function xn(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:o="",showButton:a=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||Ga(t.html,null),c=a&&!!s;return e.innerHTML=`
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
    `)}function Mn(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:o="",text:a="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,u=!!(o||a),l=u?`
            <div class="azbyka-text azbyka-fallback">
                ${o?`<h3 class="azbyka-fallback-title">${o}</h3>`:""}
                ${a?`<p class="azbyka-fallback-text">${a}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,f=["azbyka-widget",u?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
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
    `}const Ue="Вопрос дня",Rt={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function Ka(e){const t=document.getElementById(e);if(!t)return;Ln(t,Ue);let n=null;try{n=await cr()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){Mn(t,{label:Ue,modifier:"azbyka-question",heading:Rt.heading,text:Rt.text});return}xn(t,n,{label:Ue,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const je="Термин дня",Dt={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Xa(e){const t=document.getElementById(e);if(!t)return;Ln(t,je);let n=null;try{n=await lr()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){Mn(t,{label:je,modifier:"azbyka-term",heading:Dt.heading,text:Dt.text});return}xn(t,n,{label:je,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Qa="https://azbyka.ru/days/widgets/presentations.json",lt="Святые дня",Ja=12e3;async function Za(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${lt}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await es(Ja),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");ts(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),ns(t)}}}async function es(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),o=await fetch(`${Qa}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!o.ok)throw new Error(`HTTP ${o.status}`);return await o.json()}finally{clearTimeout(n)}}function ts(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],o=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${lt}</div>
        <div class="azbyka-saints-body">
            ${o?`<div class="days-image">${o}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(a=>{a.target||(a.target="_blank",a.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(a=>{if(a.style.width="",a.style.height="",a.style.maxWidth="",a.removeAttribute("width"),a.removeAttribute("height"),!a.alt){const i=a.closest("a");a.alt=i&&i.title||"Икона святого дня"}a.loading="lazy",a.decoding="async"})}function ns(e){e.innerHTML=`
        <div class="azbyka-label">${lt}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function rs(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function os(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function as(e){const i=[],s=e.length;let c=0,u=128,l=72,f=e.lastIndexOf("-");f<0&&(f=0);for(let h=0;h<f;h++){const d=e.charCodeAt(h);if(d>=128)throw new Error("bad punycode");i.push(d)}for(let h=f>0?f+1:0;h<s;){const d=c;let p=1;for(let b=36;;b+=36){if(h>=s)throw new Error("bad punycode");const v=rs(e.charCodeAt(h++));if(v<0)throw new Error("bad punycode digit");c+=v*p;const k=b<=l?1:b>=l+26?26:b-l;if(v<k)break;p*=36-k}const g=i.length+1;l=os(c-d,g,d===0),u+=Math.floor(c/g),c%=g,i.splice(c,0,u),c++}return i.map(h=>String.fromCodePoint(h)).join("")}function ss(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return as(t.slice(4))}catch{return t}}).join(".")}function is(){try{const e=location.origin,t=location.hostname,n=ss(t),r=e.replace(`://${t}`,`://${n}`),o=`${location.pathname}#services`;return{href:`${e}${o}`,display:`${r}${o}`}}catch{return{href:"#services",display:"#services"}}}const cs=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],ls=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function ds(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function us(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${ds(r)}`}const fs="Скопировано";function ke(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function hs(e,t){const{href:n,display:r}=is(),o=e.map(u=>{const l=ke(u.time||"—:—"),f=ke(u.name||"Богослужение");return`<li>${l} — ${f}</li>`}).join(""),a=e.map(u=>{const l=u.time||"—:—",f=u.name||"Богослужение";return`• ${l} — ${f}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${ke(t)}</strong></p><ul>${o}</ul></blockquote><p>Открыть календарь: <a href="${n}">${ke(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${a}

Открыть календарь: ${r}`;return{html:s,plain:c}}let ue=null;function ps(e,t,n){ue&&(clearTimeout(ue),ue=null);let r=null;if(t.forEach(u=>{const l=String(u.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const f=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||f>r)&&(r=f)}),r===null)return;const o=Math.floor(r/60),a=r%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,o,a,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const c=Math.min(s+1e3,1440*60*1e3);ue=setTimeout(()=>{ue=null,An(e)},c)}async function An(e){var c,u,l;const t=document.getElementById(e);if(!t)return;const n=await Xt(1);if(!n.length){t.innerHTML="";return}const r=n[0],o=`${ls[r.date.getDay()]}, ${r.day} ${cs[r.monthIndex]||""}`,a=us(r.date),i=n.map(f=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${f.time||"—:—"}</span>
            <span class="mob-svc-name">${f.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${en}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${Zt}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${fr}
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
    `;const s=t.querySelector(".mob-nearest");(c=s.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:f,plain:h}=hs(n,o);Tn(f,h).then(d=>{V(d?fs:"Не удалось скопировать")})}),(u=s.querySelector(".mob-photo-btn"))==null||u.addEventListener("click",async f=>{const h=f.currentTarget;h.disabled=!0;try{const{blob:d,file:p}=await Jo(s,{filename:"ближайшая-служба.png"}),g=await Zo(p,d,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});ea(g)}catch(d){console.error("[Nearest] Не удалось сделать скриншот:",d),V("Не удалось создать картинку")}finally{h.disabled=!1}}),(l=s.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async f=>{const h=f.currentTarget,d=r.date.getFullYear(),p=n.map((b,v)=>({year:d,monthIndex:b.monthIndex,day:b.day,time:b.time,name:b.name||"Богослужение",index:v}));if(!(!p.length||!await Xe())){h.disabled=!0;try{const b=ze(p),v=`sluzhba-${d}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,k=Ye(b,v),m=await Ge(k,{title:"Богослужение",text:"Богослужение",downloadName:v});Ke(m,{calendar:!0})}catch(b){console.error("[Nearest] Не удалось собрать .ics:",b),V("Не удалось сохранить файл")}finally{h.disabled=!1}}}),ps(e,n,r)}const ms={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Q=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Se=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function Cn(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await Jn()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,Cn(e)};return}const r=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const o=new Map;r.forEach((m,w)=>{const S=m.category||"";o.has(S)||o.set(S,{label:m.categoryLabel||ms[S]||(S?S.replace(/_/g," "):"Другие фотографии"),indices:[]}),o.get(S).indices.push(w)});const a=4,i=m=>{const w=m.filter(S=>Number.isFinite(Number(r[S].cover))).sort((S,L)=>Number(r[S].cover)-Number(r[L].cover)).slice(0,a);return w.length?w:[m[0]]},s=[...o.values()].map(m=>({...m,coverIndices:i(m.indices)})),c=[];for(const m of s){const w=m.coverIndices[0];if(Number.isInteger(w)&&!c.includes(w)&&c.push(w),c.length===a)break}for(let m=0;m<r.length&&c.length<a;m++)c.includes(m)||c.push(m);const u=[{label:"Все фотографии",indices:r.map((m,w)=>w),coverIndices:c},...s];let l=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${u.map((m,w)=>{const S=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${w}">
                        <div class="gallery-album-cover${S.length>1?" gallery-album-cover--collage":""}" data-count="${S.length}">
                            ${S.map(L=>`<img src="${Q(r[L].src)}" alt="" loading="lazy" decoding="async">`).join("")}
                        </div>
                        <span class="gallery-album-info">${Q(m.label)}<small>${m.indices.length} фото</small></span>
                    </button>`}).join("")}
            </div>
            <section class="gallery-detail" hidden>
                <button type="button" class="gallery-back">← Назад к альбомам</button>
                <h2 class="gallery-album-title" tabindex="-1"></h2>
                <p class="gallery-album-count"></p>
                <div class="gallery-grid gallery-photos"></div>
            </section>
        </div>`;const f=t.querySelector(".gallery-albums"),h=t.querySelector(".gallery-detail"),d=t.querySelector(".gallery-photos"),p=t.querySelector(".gallery-album-title");let g=null,b=0;const v=t.querySelector(".gallery-page-head"),k=()=>l?l.indices.map(m=>r[m]):[];f.addEventListener("click",m=>{const w=m.target.closest("[data-album]");w&&(l=u[Number(w.dataset.album)],l&&(g=w,b=window.scrollY,p.textContent=l.label,h.querySelector(".gallery-album-count").textContent=`${l.indices.length} фото`,d.innerHTML=l.indices.map(S=>gs(r[S],S)).join(""),ys(d),f.hidden=!0,v.hidden=!0,h.hidden=!1,p.focus({preventScroll:!0}),h.scrollIntoView({block:"start",behavior:"instant"})))}),h.querySelector(".gallery-back").addEventListener("click",()=>{h.hidden=!0,d.replaceChildren(),l=null,f.hidden=!1,v.hidden=!1,g==null||g.focus({preventScroll:!0}),window.scrollTo({top:b,behavior:"instant"})}),f.querySelectorAll("img").forEach(m=>{const w=()=>{m.style.visibility="hidden"};m.addEventListener("error",w),m.complete&&!m.naturalWidth&&w()}),bs({grid:d,photos:r,getVisiblePhotos:k})}function gs(e,t){const n=e.alt||"",r=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${Q(r)}" data-index="${t}"
                aria-label="${Q(n||"Открыть фотографию")}">
            <img src="${Q(e.src)}" alt="${Q(n)}" loading="lazy" decoding="async">
        </button>`}function ys(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),o=document.createElement("span");o.className="gallery-item-placeholder",o.textContent="✥",t.replaceWith(o),r&&(r.dataset.broken="1",r.disabled=!0,r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function bs({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const o=r.querySelector(".gallery-lightbox-stage"),a=r.querySelector(".gallery-lightbox-img"),i=r.querySelector(".gallery-lightbox-counter"),s=r.querySelector(".gallery-lightbox-caption"),c=r.querySelector(".gallery-lightbox-thumbs"),u=r.querySelector(".gallery-lightbox-close"),l=r.querySelector('[data-dir="prev"]'),f=r.querySelector('[data-dir="next"]');let h=[],d=0,p=!1,g=null;a.addEventListener("error",()=>{p&&(a.hidden=!0,s.textContent="Не удалось загрузить фотографию",s.hidden=!1)});let b=0;const v=()=>{c.innerHTML=h.map((E,C)=>{const $=E.alt||""||`Фото ${C+1} из ${h.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${C}"
                        aria-label="${Q($)}">
                    <img src="${Q(E.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},k=(E=Se())=>{const C=c.querySelectorAll(".gallery-lightbox-thumb");C.forEach(($,O)=>{const H=O===d;$.classList.toggle("active",H),H?$.setAttribute("aria-current","true"):$.removeAttribute("aria-current")});const _=C[d];_&&typeof _.scrollIntoView=="function"&&_.scrollIntoView({behavior:E,inline:"center",block:"nearest"})},m=({scroll:E=Se()}={})=>{const C=h[d];if(!C)return;a.hidden=!1,i.textContent=`${d+1} / ${h.length}`,a.src=C.src;const _=C.alt||"";a.alt=_,s.textContent=_,s.hidden=!_;const $=h.length>1;l.hidden=!$,f.hidden=!$,c.hidden=!$,k(E)},w=E=>{h.length<=1||(d=(d+E+h.length)%h.length,m({scroll:Se()}))},S=(E,C)=>{const _=new Set([...e.querySelectorAll(".gallery-item:disabled")].map($=>t[Number($.dataset.index)]));h=n().filter($=>!_.has($)),h.length&&(d=h.indexOf(t[E]),d<0&&(d=0),g=C||null,r.hidden=!1,p=!0,document.body.classList.add("gallery-lightbox-open"),v(),m({scroll:"auto"}),u.focus({preventScroll:!0}))},L=()=>{p&&(r.hidden=!0,p=!1,a.removeAttribute("src"),c.replaceChildren(),h=[],document.body.classList.remove("gallery-lightbox-open"),g&&document.contains(g)&&g.focus({preventScroll:!0}),g=null)};e.addEventListener("click",E=>{const C=E.target.closest(".gallery-item");if(!C||C.dataset.broken==="1")return;const _=Number(C.dataset.index);Number.isInteger(_)&&S(_,C)}),c.addEventListener("click",E=>{const C=E.target.closest(".gallery-lightbox-thumb");if(!C)return;const _=Number(C.dataset.thumbIndex);!Number.isInteger(_)||_===d||(d=_,m({scroll:Se()}))}),u.addEventListener("click",L),l.addEventListener("click",()=>w(-1)),f.addEventListener("click",()=>w(1)),r.addEventListener("click",E=>{Date.now()-b<350||(E.target===r||E.target===o)&&L()});let M=null,R=null;o.addEventListener("touchstart",E=>{E.touches.length===1&&(M=E.touches[0].clientX,R=E.touches[0].clientY)},{passive:!0}),o.addEventListener("touchcancel",()=>{M=R=null}),o.addEventListener("touchend",E=>{if(M===null)return;const C=E.changedTouches[0],_=C.clientX-M,$=C.clientY-R;M=null,R=null,!(Math.abs(_)<40||Math.abs(_)<=Math.abs($))&&(b=Date.now(),w(_<0?1:-1))},{passive:!0}),document.addEventListener("keydown",E=>{if(p)if(E.key==="Tab"){const C=[...r.querySelectorAll("button:not([disabled])")].filter(O=>O.getClientRects().length),_=C[0],$=C[C.length-1];E.shiftKey&&(document.activeElement===_||!r.contains(document.activeElement))?(E.preventDefault(),$==null||$.focus()):!E.shiftKey&&(document.activeElement===$||!r.contains(document.activeElement))&&(E.preventDefault(),_==null||_.focus())}else E.key==="Escape"?L():E.key==="ArrowLeft"?(E.preventDefault(),w(-1)):E.key==="ArrowRight"&&(E.preventDefault(),w(1))})}const Bt="install_prompt_shown";function vs(e){try{return localStorage.getItem(e)}catch{return null}}function ws(e,t){try{localStorage.setItem(e,t)}catch{}}function ks(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||vs(Bt))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let o=null,a=null,i=!1;const s=document.createElement("div");s.className="install-prompt",document.body.appendChild(s);const c=()=>{i=!0,s.classList.remove("visible"),ws(Bt,"true"),setTimeout(()=>s.remove(),300)},u=l=>{if(i||a===l)return;a=l;let f="",h="";n?(f='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',h='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(f="Нажмите кнопку ниже, чтобы установить приложение.",h=`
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
        `;const d=s.querySelector(".install-prompt-close");d&&d.addEventListener("click",c);const p=s.querySelector("#nativeInstallBtn");p&&p.addEventListener("click",async()=>{o&&(o.prompt(),await o.userChoice,o=null,c())}),setTimeout(()=>s.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),o=l,u("native")}),window.addEventListener("appinstalled",()=>{o=null,c()}),setTimeout(()=>{a||u("fallback")},2e3)}const In="weather_snow_cache",Ss=1800*1e3,$s=5e3,Es=55.835,Ts=38.185,xs=new Set([71,73,75,77,85,86]),Ls=`https://api.open-meteo.com/v1/forecast?latitude=${Es}&longitude=${Ts}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let $e=null;function Ms(){try{const e=localStorage.getItem(In);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function As(e){try{localStorage.setItem(In,JSON.stringify(e))}catch{}}async function Cs(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},$s);try{const n=await fetch(Ls,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),o=r&&r.current;if(!o)throw new Error("в ответе нет блока current");const a=Number(o.weather_code),i=Number(o.snowfall||0);return xs.has(a)||i>0}finally{clearTimeout(t)}}async function Is(){const e=Ms();return e&&Date.now()-e.ts<Ss?e.snowing:($e||($e=Cs().then(t=>(As({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{$e=null})),$e)}const qt="snow-layer",Ns="snowflake",_s=26,Rs=14,Nn="(max-width: 767px)",et="snow_override";let W=null,Ot=!1,Pt=0,He=null;function Ds(e){try{return localStorage.getItem(e)}catch{return null}}function Ut(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Bs(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function dt(){return!!(window.matchMedia&&window.matchMedia(Nn).matches)}function _n(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function qs(){return dt()?Rs:_s}function Rn(){const e=Ds(et);return e==="on"||e==="off"?e:null}function ae(e){e==="on"||e==="off"?Ut(et,e):Ut(et,null)}function Os(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?ae("on"):["0","false","off","no"].includes(t)?ae("off"):ae(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function Ps(){return He||(He=Is()),He}function Us(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function js(e){const t=document.createElement("span");t.className=Ns;const n=(e+1)*7919,r=f=>Us(n+f),o=3+Math.round(r(1)*4),a=r(2)*100,i=9+r(3)*10,s=-(r(4)*19),c=Math.round(r(5)*60-30),u=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${o}px`,t.style.height=`${o}px`,t.style.left=`${a.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",u.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function Hs(){if(W||document.querySelector(`.${qt}`))return;W=document.createElement("div"),W.className=qt,W.setAttribute("aria-hidden","true");const e=qs();for(let t=0;t<e;t+=1)W.appendChild(js(t));document.body.appendChild(W)}function Fs(){W&&(W.remove(),W=null)}async function zs(){if(Bs())return!1;const e=Rn();if(e==="on")return!0;if(e==="off"||!ge()||!dt()||!_n())return!1;const t=await Ps();return t===null?!0:t}async function jt(){const e=Pt+=1,t=await zs();e===Pt&&(t?Hs():Fs())}function Ee(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>jt()):setTimeout(()=>jt(),0)}function Vs(){if(!Ot){if(Ot=!0,Os(),window.addEventListener("hashchange",Ee),window.matchMedia){const e=window.matchMedia(Nn);e.addEventListener?e.addEventListener("change",Ee):e.addListener&&e.addListener(Ee)}Ee()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{ae("on"),window.location.reload()},off:()=>{ae("off"),window.location.reload()},auto:()=>{ae(null),window.location.reload()},state:()=>({override:Rn(),winter:ge(),mobile:dt(),home:_n(),layer:!!W})});const Ws=["home","services","calendar","prayers","church","gallery","contacts"];function Ys(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return Ws.includes(t)?t:"home"}let Ht=!1,Ft=!1,zt=!1;function Vt(){const e=Ys();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="calendar"&&!Ht&&(Ht=!0,ba("orthodox-calendar-root")),e==="prayers"&&!Ft&&(Ft=!0,wa("prayer-root")),e==="gallery"&&!zt&&(zt=!0,Cn("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{Qn(),Vs(),Yn("header-root"),gr("hero-root"),Tr("mobile-nav-root"),Fa("azbyka-quote-root"),An("home-nearest-root"),Ka("azbyka-question-root"),Xa("azbyka-term-root"),Za("azbyka-saints-root"),qa("church-intro"),Ba("church-root"),Pa("contacts-root"),xr("services-welcome-root",!0),da("calendar-root"),ka("footer-root"),window.addEventListener("hashchange",Vt),Vt(),ks(),await Gs()});async function Gs(){if(!localStorage.getItem("welcome_shown")){Ze({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await bt();r&&localStorage.setItem("app_version",r.version);return}const t=await bt();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(Ze({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Ks()}async function Ks(){const e=await rr(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),o=t.find(a=>{if(!a||a.enabled===!1||a.id&&n.includes(a.id))return!1;if(a.until){const i=Date.parse(a.until);if(!Number.isNaN(i)&&r>i)return!1}return!0});o&&(Ze({type:o.type||"announcement",title:o.title,message:o.message,items:o.items,buttonText:o.buttonText,thanksText:o.thanksText}),o.id&&(n.push(o.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
