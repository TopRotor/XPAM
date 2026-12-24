(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();function _n(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Dn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function lt(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const qn=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,Bn=`<img class="brand-symbol" src="${qn}" alt="" aria-hidden="true">`,On=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#prayers",page:"prayers",label:"Молитвослов"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Pn=On;function Un(e){const t=document.getElementById(e);if(!t)return;_n(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Bn}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Pn.map(o=>`<a href="${o.href}" data-page="${o.page}" class="${o.page==="home"?"active":""}">${o.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=o=>{const a=o==="dark";n.setAttribute("aria-pressed",String(a)),n.setAttribute("aria-label",a?"Включить светлую тему":"Включить тёмную тему")};r(lt()),n.addEventListener("click",()=>{r(Dn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(lt())})}const Be="season_override",Hn=[11,0,1];function jn(e){try{return localStorage.getItem(e)}catch{return null}}function dt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Ht(e=new Date){return Hn.includes(e.getMonth())?"winter":"summer"}function jt(){const e=jn(Be);return e==="winter"||e==="summer"?e:null}function Z(e){e==="winter"||e==="summer"?dt(Be,e):dt(Be,null)}function Fn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?Z("winter"):["0","false","off","no"].includes(t)?Z("summer"):Z(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function he(){return(jt()||Ht())==="winter"}function zn(){Fn();const e=he();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{Z("winter"),window.location.reload()},off:()=>{Z("summer"),window.location.reload()},auto:()=>{Z(null),window.location.reload()},state:()=>({winter:he(),dateSeason:Ht(),override:jt()})});const Ie=new Map;async function V(e){if(Ie.has(e))return Ie.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return Ie.set(e,n),n}async function Vn(){try{const e=await V("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Wn(){try{const e=await V("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Yn(){try{const e=await V("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function Gn(){try{return await V("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function Kn(e){return String(e).padStart(2,"0")}const ut=new Set;async function $e(e,t,n=!1){const r=new Date,o=Number.isInteger(e)?e:r.getFullYear(),a=Number.isInteger(t)?t:r.getMonth(),i=[`./data/schedule/${o}/${Kn(a+1)}.json`,`./data/schedule/${o}/${a+1}.json`];for(const s of new Set(i))if(!ut.has(s))try{const c=await V(s);return c&&c.year===void 0&&(c.year=o),c&&c.monthIndex===void 0&&(c.monthIndex=a),c}catch(c){if(c.status===404)ut.add(s);else if(n)throw c}return null}async function Ft(){try{return await V("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function Ke(){try{return await V("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function ht(){try{return await V("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function Xn(){try{const e=await V("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function Qn(){try{const e=await V("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function zt(e=3,t=new Date){const n=f=>{const u=String(f==null?"":f).match(/(\d{1,2}):(\d{2})/);return u?parseInt(u[1],10)*60+parseInt(u[2],10):null},r=(f,u,p)=>{const{year:g,monthIndex:b}=f,v=new Date(g,b,u);return(p.services||[]).map(k=>{const m=k.match(/(\d{1,2}:\d{2})/);return{date:v,day:u,monthIndex:b,time:m?m[1]:"",name:(m?k.replace(m[0],""):k).trim(),saint:p.saint||""}})},o=(f,u,p)=>{const{year:g,monthIndex:b}=f;let v=null;if((p.services||[]).forEach(S=>{const M=n(S);M!=null&&(v===null||M>v)&&(v=M)}),v===null)return new Date(g,b,u+1,0,0,0,0).getTime();const k=Math.floor(v/60),m=v%60;return new Date(g,b,u,k,m,0,0).getTime()+36e5},a=f=>Object.keys(f.days).map(Number).sort((u,p)=>u-p).filter(u=>{const p=f.days[u];return!p||!Array.isArray(p.services)||!p.services.length?!1:t.getTime()<o(f,u,p)}),i=(f,u,p)=>{const g=[];let b=0;for(const v of u){const k=f.days[v];if(!(!k||!Array.isArray(k.services)||!k.services.length)&&(g.push(...r(f,v,k)),b+=1,b>=p))break}return g},s=await $e();if(s&&s.days){const f=a(s);if(f.length){const u=i(s,f,e);if(u.length)return u}}const c=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let d=c.year,l=c.monthIndex+1;l>11&&(l=0,d+=1);const h=await $e(d,l);if(h&&h.days){const f=a(h);if(f.length){const u=i(h,f,e);if(u.length)return u}}if(s&&s.days){const f=Object.keys(s.days).map(Number).sort((u,p)=>u-p);return i(s,f,e)}return[]}const Jn="https://azbyka.ru/wp-json/az/v1",Zn=12e3;async function Xe(e){const t=new AbortController,n=setTimeout(()=>t.abort(),Zn);try{const r=await fetch(`${Jn}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const o=await r.json();return!o||!o.html?null:{html:String(o.html),link:typeof o.link=="string"?o.link:null,title:typeof o.title=="string"?o.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function er(){return Xe("bquote-of-day")}function tr(){return Xe("question-of-day")}function nr(){return Xe("term-of-day")}const rr="./images/common/hero.jpg",or="./images/common/hero_winter.jpg";function Vt(e=he()){return e?or:rr}function Wt(e,t,n=""){const r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");n&&o.setAttribute("class",n),o.setAttribute("aria-hidden","true"),o.setAttribute("focusable","false");const a=document.createElementNS(r,"use");return a.setAttribute("href",`${e}#${t}`),o.appendChild(a),o}const Qe=`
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
    </svg>`,ar=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,ft=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,Kt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,sr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Qe}</svg>`,ir=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],cr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function lr(e){const t=document.getElementById(e);if(!t)return;const n=Vt();let r=[];try{r=await zt(1)}catch{r=[]}const o=r.length?r[0]:null,a=o?`${ir[o.date.getDay()]}, ${o.day} ${cr[o.monthIndex]}`:"",i=r.length===1?`<div class="note-time">${o.time||"—:—"}</div>
           <div class="note-type">${o.name}</div>`:`<ul class="note-services">
               ${r.map(d=>`
                   <li class="note-service">
                       <span class="note-service-time">${d.time||"—:—"}</span>
                       <span class="note-service-name">${d.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${sr}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${o?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${Kt}</span> Ближайшее богослужение</div>
                    <div class="note-date">${a}</div>
                    ${i}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const s=t.querySelector(".hero");s&&dr(s,n);const c=t.querySelector(".hero h1");c&&ur(c)}function dr(e,t){const n=a=>{const i=new URL(a,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},r=Vt(!1);if(n(t),t===r)return;const o=new Image;o.onerror=()=>n(r),o.src=new URL(t,document.baseURI).href}function ur(e){function t(){e.style.fontSize="";const o=e.parentElement,a=o?o.clientWidth:e.clientWidth;if(!a)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>a+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const hr=new URL("./assets/icons/chram.png",document.baseURI).href,ce={home:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${hr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},fr=[{href:"#home",page:"home",label:"Главная",icon:ce.home},{href:"#services",page:"services",label:"Службы",icon:ce.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:ce.calendar},{href:"#church",page:"church",label:"О храме",icon:ce.about}],pr=fr,mr=[{href:"#prayers",label:"Молитвослов"},{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],gr=["gallery","contacts","prayers"];function yr(){const e=(location.hash||"#home").slice(1)||"home";return e==="about"?"church":e}function br(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${mr.map(s=>`<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${pr.map(s=>`
                <a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${s.icon}</span>
                    <span class="mobile-nav-label">${s.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${ce.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),o=document.getElementById("mobileMoreBackdrop"),a=()=>{const s=n.classList.contains("open"),c=gr.includes(yr());r.classList.toggle("active",s||c),r.setAttribute("aria-expanded",String(s)),o&&o.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),a()};r.addEventListener("click",()=>{n.classList.toggle("open"),a()}),o&&o.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),Ke().then(s=>{const c=s&&s.social&&s.social.vk;if(!c)return;const d=document.createElement("a");d.href=c,d.textContent="Группа ВКонтакте",d.target="_blank",d.rel="noopener noreferrer",d.addEventListener("click",i),n.appendChild(d)}).catch(()=>{}),window.addEventListener("hashchange",i),a()}function vr(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,o=new Date().getHours();let a="Добро пожаловать";o>=5&&o<12?a="Доброе утро":o>=12&&o<18?a="Добрый день":a="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],d=`${i.getDate()} ${c[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${d}</p>
            <h1 class="welcome-title">${a},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const wr=180,kr=60,Sr="Храм Георгия Победоносца, Монино",$r="-//Храм Георгия Победоносца в Монино//Расписание//RU";function ae(e){return String(e).padStart(2,"0")}function se(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function pt(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function Er(e){if(pt(e)<=75)return e;const t=[];let n="",r=0;for(const o of e){const a=pt(o);r+a>75&&n?(t.push(n),n=" "+o,r=1+a):(n+=o,r+=a)}return n&&t.push(n),t.join(`\r
`)}function we(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+ae(t.getUTCMonth()+1)+ae(t.getUTCDate())+"T"+ae(t.getUTCHours())+ae(t.getUTCMinutes())+ae(t.getUTCSeconds())+"Z"}function Te(e,t,n,r){const o=String(r||"").match(/(\d{1,2}):(\d{2})/),a=o?parseInt(o[1],10):0,i=o?parseInt(o[2],10):0,s=Date.UTC(e,t,n,a,i,0,0)-wr*60*1e3;return new Date(s)}function ke(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",o=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:o}}function mt(e,t,n,r,o={}){const a=Date.now(),i=o.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((s,c)=>{const{time:d,name:l}=ke(s),h=Te(e,t,n,d);return{year:e,monthIndex:t,day:n,time:d,name:l,index:c,location:o.location,description:o.description,_startMs:h.getTime()}}).filter(s=>!i||s._startMs>a).map(({_startMs:s,...c})=>c)}function Tr(e,t,n){const r=e.time||"",o=e.name||"Богослужение",a=e.location||Sr,i=Te(e.year,e.monthIndex,e.day,r),s=new Date(i.getTime()+kr*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${we(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${we(i)}`,`DTEND:${we(s)}`,`SUMMARY:${se(o)}`,`DESCRIPTION:${se(e.description||o)}`,`LOCATION:${se(a)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${se(o)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${se(o)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Oe(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=we(n),o=n.getTime(),a=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${$r}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{Te(i.year,i.monthIndex,i.day,i.time||"").getTime()<=o||a.push(...Tr(i,r,s))}),a.push("END:VCALENDAR"),a.map(Er).join(`\r
`)+`\r
`}function xr(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const Xt=112,Qt=72,Jt=89,Zt=115;let Ne;function Mr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Ar(e){let t=-1;Ne||(Ne=Mr());for(let n=0;n<e.length;n++)t=Ne[(t^e[n])&255]^t>>>8;return t^-1}function Lr(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===Xt&&e[n-2]===Qt&&e[n-1]===Jt&&e[n]===Zt)return n-3;return 0}function Cr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=Xt,r[1]=Qt,r[2]=Jt,r[3]=Zt,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const o=Ar(r),a=new Uint8Array(4);if(a[0]=o>>>24,a[1]=o>>>16,a[2]=o>>>8,a[3]=o&255,n){const i=Lr(e);return e.set(r,i),e.set(a,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(r,37),s.set(a,50),s}}const en="[modern-screenshot]",X=typeof window!="undefined",Ir=X&&"Worker"in window,Nr=X&&"atob"in window;var Ut;const Je=X?(Ut=window.navigator)==null?void 0:Ut.userAgent:"",tn=Je.includes("Chrome"),Ee=Je.includes("AppleWebKit")&&!tn,Ze=Je.includes("Firefox"),Rr=e=>e&&"__CONTEXT__"in e,_r=e=>e.constructor.name==="CSSFontFaceRule",Dr=e=>e.constructor.name==="CSSImportRule",qr=e=>e.constructor.name==="CSSLayerBlockRule",z=e=>e.nodeType===1,fe=e=>typeof e.className=="object",nn=e=>e.tagName==="image",Br=e=>e.tagName==="use",le=e=>z(e)&&typeof e.style!="undefined"&&!fe(e),Or=e=>e.nodeType===8,Pr=e=>e.nodeType===3,ne=e=>e.tagName==="IMG",xe=e=>e.tagName==="VIDEO",Ur=e=>e.tagName==="CANVAS",Hr=e=>e.tagName==="TEXTAREA",jr=e=>e.tagName==="INPUT",Fr=e=>e.tagName==="STYLE",zr=e=>e.tagName==="SCRIPT",Vr=e=>e.tagName==="SELECT",Wr=e=>e.tagName==="SLOT",Yr=e=>e.tagName==="IFRAME",Gr=(...e)=>console.warn(en,...e);function Kr(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const Pe=e=>e.startsWith("data:");function rn(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(X&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!X)return e;const n=Me().implementation.createHTMLDocument(),r=n.createElement("base"),o=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(o),t&&(r.href=t),o.href=e,o.href}function Me(e){var t;return(t=e&&z(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Ae="http://www.w3.org/2000/svg";function Xr(e,t,n){const r=Me(n).createElementNS(Ae,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function Qr(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function Jr(e,t="image/png",n=1){try{return await new Promise((r,o)=>{e.toBlob(a=>{a?r(a):o(new Error("Blob is null"))},t,n)})}catch(r){if(Nr)return Zr(e.toDataURL(t,n));throw r}}function Zr(e){var s,c;const[t,n]=e.split(","),r=(c=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?c:void 0,o=window.atob(n),a=o.length,i=new Uint8Array(a);for(let d=0;d<a;d+=1)i[d]=o.charCodeAt(d);return new Blob([i],{type:r})}function on(e,t){return new Promise((n,r)=>{const o=new FileReader;o.onload=()=>n(o.result),o.onerror=()=>r(o.error),o.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?o.readAsDataURL(e):t==="arrayBuffer"&&o.readAsArrayBuffer(e)})}const eo=e=>on(e,"dataUrl"),to=e=>on(e,"arrayBuffer");function ee(e,t){const n=Me(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function de(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:o,onError:a,onWarn:i}=t!=null?t:{},s=typeof e=="string"?ee(e,Me(o)):e;let c=null,d=null;function l(){n(s),c&&clearTimeout(c),d==null||d()}if(r&&(c=setTimeout(l,r)),xe(s)){const h=s.currentSrc||s.src;if(!h)return s.poster?de(s.poster,t).then(n):l();if(s.readyState>=2)return l();const f=l,u=p=>{i==null||i("Failed video load",h,p),a==null||a(p),l()};d=()=>{s.removeEventListener("loadeddata",f),s.removeEventListener("error",u)},s.addEventListener("loadeddata",f,{once:!0}),s.addEventListener("error",u,{once:!0})}else{const h=nn(s)?s.href.baseVal:s.currentSrc||s.src;if(!h)return l();const f=async()=>{if(ne(s)&&"decode"in s)try{await s.decode()}catch(p){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||h,p)}l()},u=p=>{i==null||i("Failed image load",s.dataset.originalSrc||h,p),l()};if(ne(s)&&s.complete)return f();d=()=>{s.removeEventListener("load",f),s.removeEventListener("error",u)},s.addEventListener("load",f,{once:!0}),s.addEventListener("error",u,{once:!0})}})}async function no(e,t){le(e)&&(ne(e)||xe(e)?await de(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>de(r,t)))))}const an=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function sn(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let gt=0;function ro(e){const t=`${en}[#${gt}]`;return gt++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&Gr(...n)}}function oo(e){return{cache:e?"no-cache":"force-cache"}}async function et(e,t){return Rr(e)?e:ao(e,{...t,autoDestruct:!0})}async function ao(e,t){var u,p,g,b,v;const{scale:n=1,workerUrl:r,workerNumber:o=1}=t||{},a=!!(t!=null&&t.debug),i=(u=t==null?void 0:t.features)!=null?u:!0,s=(p=e.ownerDocument)!=null?p:X?window.document:void 0,c=(b=(g=e.ownerDocument)==null?void 0:g.defaultView)!=null?b:X?window:void 0,d=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:{requestInit:oo((v=t==null?void 0:t.fetch)==null?void 0:v.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:o,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:ro(a),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:cn(s),svgDefsElement:s==null?void 0:s.createElementNS(Ae,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:Ir&&r&&o?o:0})].map(()=>{try{const k=new Worker(r);return k.onmessage=async m=>{var M,L,R,E;const{url:w,result:S}=m.data;S?(L=(M=d.get(w))==null?void 0:M.resolve)==null||L.call(M,S):(E=(R=d.get(w))==null?void 0:R.reject)==null||E.call(R,new Error(`Error receiving message from worker: ${w}`))},k.onmessageerror=m=>{var S,M;const{url:w}=m.data;(M=(S=d.get(w))==null?void 0:S.reject)==null||M.call(S,new Error(`Error receiving message from worker: ${w}`))},k}catch(k){return l.log.warn("Failed to new Worker",k),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[Kr(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:d,drawImageCount:0,tasks:[],features:i,isEnable:k=>{var m,w;return k==="restoreScrollPosition"?typeof i=="boolean"?!1:(m=i[k])!=null?m:!1:typeof i=="boolean"?i:(w=i[k])!=null?w:!0},shadowRoots:[]};l.log.time("wait until load"),await no(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:h,height:f}=so(e,l);return l.width=h,l.height=f,l}function cn(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function so(e,t){let{width:n,height:r}=t;if(z(e)&&(!n||!r)){const o=e.getBoundingClientRect();n=n||o.width||Number(e.getAttribute("width"))||0,r=r||o.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function io(e,t){const{log:n,timeout:r,drawImageCount:o,drawImageInterval:a}=t;n.time("image to canvas");const i=await de(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=co(e.ownerDocument,t),d=()=>{try{c==null||c.drawImage(i,0,0,s.width,s.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(d(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<o;l++)await new Promise(h=>{setTimeout(()=>{c==null||c.clearRect(0,0,s.width,s.height),d(),h()},l+a)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function co(e,t){const{width:n,height:r,scale:o,backgroundColor:a,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*o),s.height=Math.floor(r*o),s.style.width=`${n}px`,s.style.height=`${r}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const c=s.getContext("2d");return c&&a&&(c.fillStyle=a,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function ln(e,t){if(e.ownerDocument)try{const a=e.toDataURL();if(a!=="data:,")return ee(a,e.ownerDocument)}catch(a){t.log.warn("Failed to clone canvas",a)}const n=e.cloneNode(!1),r=e.getContext("2d"),o=n.getContext("2d");try{return r&&o&&o.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(a){t.log.warn("Failed to clone canvas",a)}return n}function lo(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return tt(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function uo(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function ho(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return ee(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let o=!0;if(await de(n,{onError:()=>o=!1,onWarn:t.log.warn}),!o)return e.poster?ee(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const a=r.createElement("canvas");a.width=e.offsetWidth,a.height=e.offsetHeight;try{const i=a.getContext("2d");i&&i.drawImage(n,0,0,a.width,a.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?ee(e.poster,e.ownerDocument):n}return ln(a,t)}return n}function fo(e,t){return Ur(e)?ln(e,t):Yr(e)?lo(e,t):ne(e)?uo(e):xe(e)?ho(e,t):e.cloneNode(!1)}function po(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${an()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const mo=["width","height","-webkit-text-fill-color"],go=["stroke","fill"];function dn(e,t,n){const{defaultComputedStyles:r}=n,o=e.nodeName.toLowerCase(),a=fe(e)&&o!=="svg",i=a?go.map(g=>[g,e.getAttribute(g)]).filter(([,g])=>g!==null):[],s=[a&&"svg",o,i.map((g,b)=>`${g}=${b}`).join(","),t].filter(Boolean).join(":");if(r.has(s))return r.get(s);const c=po(n),d=c==null?void 0:c.contentWindow;if(!d)return new Map;const l=d==null?void 0:d.document;let h,f;a?(h=l.createElementNS(Ae,"svg"),f=h.ownerDocument.createElementNS(h.namespaceURI,o),i.forEach(([g,b])=>{f.setAttributeNS(null,g,b)}),h.appendChild(f)):h=f=l.createElement(o),f.textContent=" ",l.body.appendChild(h);const u=d.getComputedStyle(f,t),p=new Map;for(let g=u.length,b=0;b<g;b++){const v=u.item(b);mo.includes(v)||p.set(v,u.getPropertyValue(v))}return l.body.removeChild(h),r.set(s,p),p}function un(e,t,n){var s;const r=new Map,o=[],a=new Map;if(n)for(const c of n)i(c);else for(let c=e.length,d=0;d<c;d++){const l=e.item(d);i(l)}for(let c=o.length,d=0;d<c;d++)(s=a.get(o[d]))==null||s.forEach((l,h)=>r.set(h,l));function i(c){const d=e.getPropertyValue(c),l=e.getPropertyPriority(c),h=c.lastIndexOf("-"),f=h>-1?c.substring(0,h):void 0;if(f){let u=a.get(f);u||(u=new Map,a.set(f,u)),u.set(c,[d,l])}t.get(c)===d&&!l||(f?o.push(f):r.set(c,[d,l]))}return r}function yo(e,t,n,r){var h,f,u,p;const{ownerWindow:o,includeStyleProperties:a,currentParentNodeStyle:i}=r,s=t.style,c=o.getComputedStyle(e),d=dn(e,null,r);i==null||i.forEach((g,b)=>{d.delete(b)});const l=un(c,d,a);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((h=l.get("background-clip"))==null?void 0:h[0])==="text"&&t.classList.add("______background-clip--text"),tn&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((f=l.get("overflow-x"))==null?void 0:f[0])==="hidden"||((u=l.get("overflow-y"))==null?void 0:u[0])==="hidden")&&((p=l.get("text-overflow"))==null?void 0:p[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let g=s.length,b=0;b<g;b++)s.removeProperty(s.item(b));return l.forEach(([g,b],v)=>{s.setProperty(v,g,b)}),l}function bo(e,t){(Hr(e)||jr(e)||Vr(e))&&t.setAttribute("value",e.value)}const vo=["::before","::after"],wo=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function ko(e,t,n,r,o){const{ownerWindow:a,svgStyleElement:i,svgStyles:s,currentNodeStyle:c}=r;if(!i||!a)return;function d(l){var m;const h=a.getComputedStyle(e,l);let f=h.getPropertyValue("content");if(!f||f==="none")return;o==null||o(f),f=f.replace(/(')|(")|(counter\(.+\))/g,"");const u=[an()],p=dn(e,l,r);c==null||c.forEach((w,S)=>{p.delete(S)});const g=un(h,p,r.includeStyleProperties);g.delete("content"),g.delete("-webkit-locale"),((m=g.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text");const b=[`content: '${f}';`];if(g.forEach(([w,S],M)=>{b.push(`${M}: ${w}${S?" !important":""};`)}),b.length===1)return;try{t.className=[t.className,...u].join(" ")}catch(w){r.log.warn("Failed to copyPseudoClass",w);return}const v=b.join(`
  `);let k=s.get(v);k||(k=[],s.set(v,k)),k.push(`.${u[0]}${l}`)}vo.forEach(d),n&&wo.forEach(d)}const yt=new Set(["symbol"]);async function bt(e,t,n,r,o){if(z(n)&&(Fr(n)||zr(n))||r.filter&&!r.filter(n))return;yt.has(t.nodeName)||yt.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const a=await tt(n,r,!1,o);r.isEnable("restoreScrollPosition")&&So(e,a),t.appendChild(a)}async function vt(e,t,n,r){var a;let o=e.firstChild;z(e)&&e.shadowRoot&&(o=(a=e.shadowRoot)==null?void 0:a.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=o;i;i=i.nextSibling)if(!Or(i))if(z(i)&&Wr(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let c=0;c<s.length;c++)await bt(e,t,s[c],n,r)}else await bt(e,t,i,n,r)}function So(e,t){if(!le(e)||!le(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:o}=t.style,a=new DOMMatrix(o),{a:i,b:s,c,d}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-r,-n),a.a=i,a.b=s,a.c=c,a.d=d,t.style.transform=a.toString()}function $o(e,t){const{backgroundColor:n,width:r,height:o,style:a}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),r&&i.setProperty("width",`${r}px`,"important"),o&&i.setProperty("height",`${o}px`,"important"),a)for(const s in a)i[s]=a[s]}const Eo=/^[\w-:]+$/;async function tt(e,t,n=!1,r){var d,l,h,f;const{ownerDocument:o,ownerWindow:a,fontFamilies:i,onCloneEachNode:s}=t;if(o&&Pr(e))return r&&/\S/.test(e.data)&&r(e.data),o.createTextNode(e.data);if(o&&a&&z(e)&&(le(e)||fe(e))){const u=await fo(e,t);if(t.isEnable("removeAbnormalAttributes")){const m=u.getAttributeNames();for(let w=m.length,S=0;S<w;S++){const M=m[S];Eo.test(M)||u.removeAttribute(M)}}const p=t.currentNodeStyle=yo(e,u,n,t);n&&$o(u,t);let g=!1;if(t.isEnable("copyScrollbar")){const m=[(d=p.get("overflow-x"))==null?void 0:d[0],(l=p.get("overflow-y"))==null?void 0:l[0]];g=m.includes("scroll")||(m.includes("auto")||m.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const b=(h=p.get("text-transform"))==null?void 0:h[0],v=sn((f=p.get("font-family"))==null?void 0:f[0]),k=v?m=>{b==="uppercase"?m=m.toUpperCase():b==="lowercase"?m=m.toLowerCase():b==="capitalize"&&(m=m[0].toUpperCase()+m.substring(1)),v.forEach(w=>{let S=i.get(w);S||i.set(w,S=new Set),m.split("").forEach(M=>S.add(M))})}:void 0;return ko(e,u,g,t,k),bo(e,u),xe(e)||await vt(e,u,t,k),await(s==null?void 0:s(u)),u}const c=e.cloneNode(!1);return await vt(e,c,t),await(s==null?void 0:s(c)),c}function To(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function xo(e){const{url:t,timeout:n,responseType:r,...o}=e,a=new AbortController,i=n?setTimeout(()=>a.abort(),n):void 0;return fetch(t,{signal:a.signal,...o}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(r){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(eo);default:return s.text()}}).finally(()=>clearTimeout(i))}function ue(e,t){const{url:n,requestType:r="text",responseType:o="text",imageDom:a}=t;let i=n;const{timeout:s,acceptOfImage:c,requests:d,fetchFn:l,fetch:{requestInit:h,bypassingCache:f,placeholderImage:u},font:p,workers:g,fontFamilies:b}=e;r==="image"&&(Ee||Ze)&&e.drawImageCount++;let v=d.get(n);if(!v){f&&f instanceof RegExp&&f.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const k=r.startsWith("font")&&p&&p.minify,m=new Set;k&&r.split(";")[1].split(",").forEach(L=>{b.has(L)&&b.get(L).forEach(R=>m.add(R))});const w=k&&m.size,S={url:i,timeout:s,responseType:w?"arrayBuffer":o,headers:r==="image"?{accept:c}:void 0,...h};v={type:r,resolve:void 0,reject:void 0,response:null},v.response=(async()=>{if(l&&r==="image"){const M=await l(n);if(M)return M}return!Ee&&n.startsWith("http")&&g.length?new Promise((M,L)=>{g[d.size&g.length-1].postMessage({rawUrl:n,...S}),v.resolve=M,v.reject=L}):xo(S)})().catch(M=>{if(d.delete(n),r==="image"&&u)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof u=="string"?u:u(a);throw M}),d.set(n,v)}return v.response}async function hn(e,t,n,r){if(!fn(e))return e;for(const[o,a]of Mo(e,t))try{const i=await ue(n,{url:a,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(Ao(o),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",o,i)}return e}function fn(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const pn=/url\((['"]?)([^'"]+?)\1\)/g;function Mo(e,t){const n=[];return e.replace(pn,(r,o,a)=>(n.push([a,rn(a,t)]),r)),n.filter(([r])=>!Pe(r))}function Ao(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Lo=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Co(e,t){return Lo.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((Ee||Ze)&&t.drawImageCount++,hn(r,null,t,!0).then(o=>{!o||r===o||e.setProperty(n,o,e.getPropertyPriority(n))}))}).filter(Boolean)}function Io(e,t){if(ne(e)){const n=e.currentSrc||e.src;if(!Pe(n))return[ue(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(Ee||Ze)&&t.drawImageCount++}else if(fe(e)&&!Pe(e.href.baseVal)){const n=e.href.baseVal;return[ue(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function No(e,t){var s;const{ownerDocument:n,svgDefsElement:r}=t,o=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!o)return[];const[a,i]=o.split("#");if(i){const c=`#${i}`,d=t.shadowRoots.reduce((l,h)=>l!=null?l:h.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(a&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(d)return r==null||r.appendChild(d.cloneNode(!0)),[];if(a)return[ue(t,{url:a,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function mn(e,t){const{tasks:n}=t;z(e)&&((ne(e)||nn(e))&&n.push(...Io(e,t)),Br(e)&&n.push(...No(e,t))),le(e)&&n.push(...Co(e.style,t)),e.childNodes.forEach(r=>{mn(r,t)})}async function Ro(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:o,fontCssTexts:a,tasks:i,font:s}=t;if(!(!n||!r||!o.size))if(s&&s.cssText){const c=kt(s.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(u=>{try{return"cssRules"in u&&!!u.cssRules.length}catch(p){return t.log.warn(`Error while reading CSS rules from ${u.href}`,p),!1}}),d=n.implementation.createHTMLDocument(""),l=d.createElement("style");d.head.appendChild(l);const h=l.sheet;await Promise.all(c.flatMap(u=>Array.from(u.cssRules).map(async p=>{if(Dr(p)){const g=p.href;let b="";try{b=await ue(t,{url:g,requestType:"text",responseType:"text"})}catch(k){t.log.warn(`Error fetch remote css import from ${g}`,k)}const v=b.replace(pn,(k,m,w)=>k.replace(w,rn(w,g)));for(const k of Do(v))try{h.insertRule(k,h.cssRules.length)}catch(m){t.log.warn("Error inserting rule from remote css import",{rule:k,error:m})}}}))),h.cssRules.length&&c.push(h);const f=[];c.forEach(u=>{Ue(u.cssRules,f)}),f.filter(u=>{var p;return _r(u)&&fn(u.style.getPropertyValue("src"))&&((p=sn(u.style.getPropertyValue("font-family")))==null?void 0:p.some(g=>o.has(g)))}).forEach(u=>{const p=u,g=a.get(p.cssText);g?r.appendChild(n.createTextNode(`${g}
`)):i.push(hn(p.cssText,p.parentStyleSheet?p.parentStyleSheet.href:null,t).then(b=>{b=kt(b,t),a.set(p.cssText,b),r.appendChild(n.createTextNode(`${b}
`))}))})}}const _o=/(\/\*[\s\S]*?\*\/)/g,wt=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Do(e){if(e==null)return[];const t=[];let n=e.replace(_o,"");for(;;){const a=wt.exec(n);if(!a)break;t.push(a[0])}n=n.replace(wt,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let a=r.exec(n);if(a)o.lastIndex=r.lastIndex;else if(a=o.exec(n),a)r.lastIndex=o.lastIndex;else break;t.push(a[0])}return t}const qo=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Bo=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function kt(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(Bo,o=>{for(;;){const[a,,i]=qo.exec(o)||[];if(!i)return"";if(i===r)return`src: ${a};`}}):e}function Ue(e,t=[]){for(const n of Array.from(e))qr(n)?t.push(...Ue(n.cssRules)):"cssRules"in n?Ue(n.cssRules,t):t.push(n);return t}const Oo=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Po(e){return Oo.test(e.innerHTML)}async function Uo(e,t){const n=await et(e,t);if(z(n.node)&&fe(n.node)&&!Po(n.node))return n.node;const{ownerDocument:r,log:o,tasks:a,svgStyleElement:i,svgDefsElement:s,svgStyles:c,font:d,progress:l,autoDestruct:h,onCloneNode:f,onEmbedNode:u,onCreateForeignObjectSvg:p}=n;o.time("clone node");const g=await tt(n.node,n,!0);if(i&&r){let w="";c.forEach((S,M)=>{w+=`${S.join(`,
`)} {
  ${M}
}
`}),i.appendChild(r.createTextNode(w))}o.timeEnd("clone node"),await(f==null?void 0:f(g)),d!==!1&&z(g)&&(o.time("embed web font"),await Ro(g,n),o.timeEnd("embed web font")),o.time("embed node"),mn(g,n);const b=a.length;let v=0;const k=async()=>{for(;;){const w=a.pop();if(!w)break;try{await w}catch(S){n.log.warn("Failed to run task",S)}l==null||l(++v,b)}};l==null||l(v,b),await Promise.all([...Array.from({length:4})].map(k)),o.timeEnd("embed node"),await(u==null?void 0:u(g));const m=Ho(g,n);return s&&m.insertBefore(s,m.children[0]),i&&m.insertBefore(i,m.children[0]),h&&To(n),await(p==null?void 0:p(m)),m}function Ho(e,t){const{width:n,height:r}=t,o=Xr(n,r,e.ownerDocument),a=o.ownerDocument.createElementNS(o.namespaceURI,"foreignObject");return a.setAttributeNS(null,"x","0%"),a.setAttributeNS(null,"y","0%"),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.append(e),o.appendChild(a),o}async function jo(e,t){var i;const n=await et(e,t),r=await Uo(n),o=Qr(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=cn(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(Ae,"defs"),n.svgStyles.clear());const a=ee(o,r.ownerDocument);return await io(a,n)}async function Fo(e,t){const n=await et(e,t),{log:r,type:o,quality:a,dpi:i}=n,s=await jo(n);r.time("canvas to blob");const c=await Jr(s,o,a);if(["image/png","image/jpeg"].includes(o)&&i){const d=await to(c.slice(0,33));let l=new Uint8Array(d);return o==="image/png"?l=Cr(l,i):o==="image/jpeg"&&(l=xr(l,i)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:o})}return r.timeEnd("canvas to blob"),c}let H=null,St=null;function j(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!H||!document.body.contains(H))&&(H=document.createElement("div"),H.id="app-toast",H.className="app-toast",H.setAttribute("role","status"),H.setAttribute("aria-live","polite"),document.body.appendChild(H)),H.textContent=n,H.offsetWidth,H.classList.add("visible"),clearTimeout(St),St=setTimeout(()=>{H&&H.classList.remove("visible")},t))}function He(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function zo(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function Vo(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),o=Math.max(1,Math.round(r.width||e.offsetWidth||0)),a=Math.max(1,Math.round(r.height||e.offsetHeight||0)),s=await Fo(e,{width:o,height:a,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([s],t,{type:"image/png"});return{blob:s,file:c}}function gn(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function je(e,{title:t="",text:n="",downloadName:r}={}){const o=r||e.name||"file";if(zo())try{const i=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}let a="";try{a=URL.createObjectURL(e)}catch{a=""}if(a)try{if(window.open(a,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(a)}catch{}},6e4),"opened"}catch{}try{if(gn(e,o),a)try{URL.revokeObjectURL(a)}catch{}return"downloaded"}catch{if(a)try{URL.revokeObjectURL(a)}catch{}return"failed"}}async function Wo(e,t,{title:n="",text:r="",downloadName:o}={}){const a=o||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return gn(t,a),"downloaded"}catch{return"failed"}}function Fe(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&j(r)}function Yo(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&j(n)}let pe=null;function ze(e={}){return pe&&pe(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",o=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",a=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${o}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${a}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const c=h=>{s||(s=!0,pe=null,n.classList.remove("visible"),document.removeEventListener("keydown",d),setTimeout(()=>n.remove(),200),t(h))},d=h=>{h.key==="Escape"?c(!1):h.key==="Enter"&&(h.preventDefault(),c(!0))};pe=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",h=>{h.target===n&&c(!1)}),document.addEventListener("keydown",d);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const Go=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],me=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ko=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Xo=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],Y=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),nt=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,Qo=nt("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),Jo=nt("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),Zo=nt("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),J=()=>new Date(Date.now()+108e5),ea=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},ta=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function $t(e){return!Array.isArray(e)||!e.length?[]:ta.filter(t=>e.some(n=>t.re.test(n)))}const na='<svg aria-hidden="true" viewBox="0 0 42 50">'+Qe+"</svg>";async function ra(e,t,n,r=$e){var st,it,ct;const o=document.getElementById(e);if(!o)return;const a={year:J().getUTCFullYear(),month:J().getUTCMonth()};let i,s,c=0,d=!1,l=!1,h="days",f=!1;try{localStorage.getItem("parish.view")==="month"&&(h="month")}catch{}o.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${Jo}По дням</button>
            <button data-act="month">${Zo}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${ft}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const u=o.querySelector("#calendar-content"),p=o.querySelector("[data-act=export]"),g=o.querySelector(".pc-memo"),b=()=>new Date(a.year,a.month+1,0).getDate(),v=y=>new Date(a.year,a.month,y).getDay(),k=()=>{const y=J();return a.year===y.getUTCFullYear()&&a.month===y.getUTCMonth()?y.getUTCDate():0},m=()=>Object.keys((i==null?void 0:i.days)||{}).map(Number).filter(y=>{var T,x;return y>=1&&y<=b()&&((x=(T=i.days[y])==null?void 0:T.services)==null?void 0:x.length)}).sort((y,T)=>y-T),w=()=>m().find(y=>L(y,i.days[y].services)),S=y=>y+" "+Ko[a.month];function M(y){return String(y).padStart(2,"0")}function L(y,T){if(!Array.isArray(T)||!T.length)return!1;const x=Date.now();return T.some(I=>{const{time:q}=ke(I);return Te(a.year,a.month,y,q).getTime()>x})}function R(){return!i||!i.days?!1:Object.keys(i.days).some(y=>{const T=i.days[y];return T&&L(Number(y),T.services)})}function E(){return m().flatMap(y=>mt(a.year,a.month,y,i.days[y].services))}async function C(y,T){const x=i&&i.days?i.days[y]:null;if(!x||!Array.isArray(x.services)||!x.services.length)return;const I=mt(a.year,a.month,y,x.services);if(!(!I.length||!await ze())){T&&(T.disabled=!0);try{const D=Oe(I),O=`sluzhba-${a.year}-${M(a.month+1)}-${M(y)}.ics`,_=He(D,O),P=await je(_,{title:"Богослужение",text:"Богослужение",downloadName:O});Fe(P,{calendar:!0})}catch(D){console.error("[Calendar] Не удалось собрать .ics дня:",D),j("Не удалось сохранить файл")}finally{T&&(T.disabled=!1)}}}async function N(){const y=E();if(!(!y.length||!await ze())){p&&(p.disabled=!0);try{const x=Oe(y),I=`raspisanie-${a.year}-${M(a.month+1)}.ics`,q=He(x,I),D=await je(q,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:I});Fe(D,{calendar:!0})}catch(x){console.error("[Calendar] Не удалось собрать .ics месяца:",x),j("Не удалось сохранить файл")}finally{p&&(p.disabled=!R())}}}async function $(y=0,T=0){const x=new Date(a.year,a.month+y,1);a.month=x.getMonth(),a.year=x.getFullYear();const I=++c;i=null,f=!1,d=!1,o.querySelector("h2").textContent=Xo[a.month]+" "+a.year,g.innerHTML="",re(!0);try{const D=await r(a.year,a.month,!0);if(I!==c)return;i=D}catch{if(I!==c)return;f=!0}s=T||k()&&w()||k()||m()[0]||1;const q=(i==null?void 0:i.month_notes)||[];q.length&&(g.innerHTML="<h3>Прихожанам на заметку</h3><div>"+q.map(D=>`<p>${/пост\b|пост\s/i.test(D)?na:Kt}<span>${Y(D).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),re()}function B(y){var x;const T=y+(7-v(y))%7;return((x=i.weeks)==null?void 0:x[T])||""}function U(y){return y.length?y.map(T=>{const{time:x,name:I}=ke(T);return`<div class="pc-line"><b>${Y(x)}</b><span>${Y(I)}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function Q(y,T){return`<div class="pc-actions">
            ${L(y,T)?`<button data-act="save" data-d="${y}">${ft}В календарь</button>`:""}
            <button data-act="share" data-d="${y}">${Qo}Поделиться</button>
          </div>`}function An(y){var O;const T=i.days[y]||{},x=T.services||[],I=k()&&w()===y,q=[(O=i.weeks)==null?void 0:O[y],T.saint,...T.notes||[]].filter(Boolean),D=I&&x.find(_=>L(y,[_]));return`<article class="pc-card ${s===y&&!I?"pc-chosen":""} ${I?"pc-near":""}" data-date="${y}">
          ${D?`<div class="pc-next-label">Ближайшая служба${x.length>1?" в "+Y(ke(D).time):""}</div>`:""}
          <header>
            <h3>${S(y)}</h3>
            <span class="${v(y)===0?"pc-red":""}">${me[v(y)]}</span>
          </header>
          ${q.map(_=>'<p class="pc-caption">'+Y(_)+"</p>").join("")}
          ${U(x)}
          ${x.length?Q(y,x):""}
        </article>`}function Ln(y){const T=i.days[y]||{},x=T.services||[],I=B(y),q=[T.saint,...T.notes||[]].filter(Boolean),D=m().filter(_=>_<y).pop(),O=m().find(_=>_>y);return`<article class="pc-card pc-detail" data-date="${y}">
          <header class="pc-head">
            <button data-act="day" data-d="${D||0}" ${D?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${S(y)}</h3>
              <span class="${v(y)===0?"pc-red":""}">${me[v(y)]}</span>
            </div>
            <button data-act="day" data-d="${O||0}" ${O?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${I?`<p class="pc-week">${Y(I)}</p>`:""}
          ${U(x)}
          ${q.length?`<div class="pc-note">${q.map(_=>'<p class="pc-caption">'+Y(_)+"</p>").join("")}</div>`:""}
          ${x.length?Q(y,x):""}
        </article>`}function Cn(){const y=m(),T=y.filter(I=>L(I,i.days[I].services)),x=k()?T.slice(0,5):y;return y.length?`<div class="pc-list">
            ${x.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(d?y:x).map(I=>An(I)).join("")}
            ${x.length<y.length?`<button class="pc-more" data-act="all" aria-expanded="${d}">${d?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function In(){var O;const y=(v(1)+6)%7,T=l&&ea(),x=T?Math.floor((s+y-1)/7)*7:0,I=T?x+7:Math.ceil((b()+y)/7)*7;let q=Go.map(_=>"<span>"+_+"</span>").join("");for(let _=x;_<I;_++){const P=_+1-y;if(P<1||P>b()){q+="<span></span>";continue}const W=i.days[P],Le=(W==null?void 0:W.services)||[],Rn=$t(Le);q+=`<button data-act="day" data-d="${P}" aria-pressed="${s===P}"
                ${k()===P?'aria-current="date"':""}
                aria-label="${S(P)}, ${me[v(P)]}. ${Y(Le.join(", ")||"Нет служб")}"
                class="${Le.length?"pc-busy":""} ${(W==null?void 0:W.type)==="feast"||(O=W==null?void 0:W.notes)!=null&&O.some(Ce=>/праздник/i.test(Ce))?"pc-feast":""}">
                ${P}<span>${Rn.map(Ce=>'<i class="pc-'+Ce.id+'"></i>').join("")}</span></button>`}const D=$t(Object.values(i.days).flatMap(_=>(_==null?void 0:_.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${q}</div>
          ${D.length?`<div class="pc-key">${D.map(_=>`<span><i class="pc-${_.id}"></i>${_.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!l}">${l?"Весь месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${Ln(s)}</aside></div>`}function re(y=!1){p.disabled=!R(),o.querySelectorAll(".pc-tabs button").forEach(T=>T.setAttribute("aria-pressed",T.dataset.act===h)),u.innerHTML=y?'<p class="pc-center">Загрузка…</p>':f?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':i!=null&&i.days?h==="days"?Cn():In():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function Nn(y){const T=i.days[y],x=["Храм Георгия Победоносца, Монино",S(y)+" "+a.year+" · "+me[v(y)],B(y),T.saint,...T.services,...T.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:x});await navigator.clipboard.writeText(x),j("Расписание скопировано")}catch(I){I.name!=="AbortError"&&window.prompt("Скопируйте расписание",x)}}function at(y,T=!1){if(y<1||y>b())return;s=y,re();const x=T?u.querySelector(`.pc-head button[data-d="${y}"]:not([disabled])`)||u.querySelector(".pc-head button:not([disabled])"):u.querySelector(`.pc-grid [data-d="${y}"]`);x==null||x.focus({preventScroll:!0})}o.addEventListener("click",y=>{var q,D,O,_;const T=y.target.closest("button[data-act]");if(!T||T.disabled)return;const{act:x,d:I}=T.dataset;switch(x){case"today":return a.year=J().getUTCFullYear(),a.month=J().getUTCMonth(),h==="days"&&(h="month"),$(0,J().getUTCDate());case"next":return $(1);case"prev":return $(-1);case"retry":return $();case"export":return N();case"save":return C(+I,T);case"share":return Nn(+I);case"day":return at(+I,!!T.closest(".pc-head"));case"week":l=!l;break;case"all":d=!d;break;case"days":case"month":h=x;try{localStorage.setItem("parish.view",h)}catch{}h==="days"&&k()&&!((q=i==null?void 0:i.days)!=null&&q[s])&&(s=w()||k()),h==="days"&&k()&&((D=i==null?void 0:i.days)!=null&&D[s])&&(d=!m().filter(P=>L(P,i.days[P].services)).slice(0,5).includes(s))}re(),x==="days"&&((O=u.querySelector(`[data-date="${s}"]`))==null||O.scrollIntoView({block:"nearest"})),x==="all"&&o.scrollIntoView({block:"start"}),x==="week"&&((_=u.querySelector(".pc-collapse"))==null||_.focus({preventScroll:!0}))});let oe;u.addEventListener("touchstart",y=>{oe=y.touches.length===1&&y.target.closest("aside")&&!y.target.closest("button")?y.touches[0]:null},{passive:!0}),u.addEventListener("touchend",y=>{if(!oe)return;const T=y.changedTouches[0],x=T.clientX-oe.clientX,I=T.clientY-oe.clientY;oe=null,Math.abs(x)>Math.max(55,Math.abs(I)*1.5)&&at(s-Math.sign(x))}),(ct=(st=window.matchMedia)==null?void 0:(it=st.call(window,"(max-width: 767px)")).addEventListener)==null||ct.call(it,"change",()=>{h==="month"&&i&&re()}),await $()}const oa="./data/liturgical/",A=(e,t,n)=>{const r=document.createElement(e);return t!=null&&(r.textContent=String(t)),n&&(r.className=n),r},Re=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Moscow"}).format(new Date);async function Se(e){try{const t=await fetch(oa+e);return t.ok?await t.json():null}catch{return null}}function Ve(e,t){const n=A("a",e);return n.href=t,n.target="_blank",n.rel="noopener noreferrer",n}function yn(e){const t=A("p",null,"lit-source");t.append(Ve("Корпус «Уставные чтения» (typikon.info), CC BY 4.0","https://www.typikon.info/license")),e.append(t)}const aa={title:"Название",name:"Название",text:"Текст",readings:"Чтения",saints:"Святые",feasts:"Праздники",fasting:"Пост",tone:"Глас",services:"Службы",rows:"Тексты",note:"Примечание",label:"Заголовок",rubric:"Указание",date:"Дата",troparion:"Тропарь",kontakion:"Кондак"};function We(e,t,n=0){if(!(t==null||n>15)){if(typeof t!="object"){e.append(A("p",t));return}if(Array.isArray(t)){for(const r of t)We(e,r,n+1);return}for(const[r,o]of Object.entries(t)){if(o==null||["id","slug","html","url","alias","key","lang"].includes(r))continue;const a=A("div",null,"lit-field");a.append(A("strong",aa[r]||r)),We(a,o,n+1),e.append(a)}}}function sa(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=A("div",null,"lit-card"),r=A("div",null,"lit-card");t.append(n,r);const o=A("input");o.type="date",o.value=Re();const a=A("div",null,"lit-controls");for(const[c,d]of[["‹",-1],["Сегодня",0],["›",1]]){const l=A("button",c);l.onclick=()=>{const h=new Date(o.value||Re());h.setUTCDate(h.getUTCDate()+d),o.value=d?h.toISOString().slice(0,10):Re(),s()},a.append(l)}n.append(A("h2","Выбор дня"),o,a,A("p","Церковный календарь не заменяет расписание прихода.","lit-source"));let i=0;async function s(){var m,w;if(!o.value)return;const c=++i,d=o.value;r.replaceChildren(A("p","Загрузка…"));const[l,h,f]=d.split("-").map(Number),[u,p,g,b]=await Promise.all([Se("calendar/"+d+".json"),Se("ordo/"+d+".json"),Se("services/"+d+".json"),$e(l,h-1,!0).catch(()=>null)]);if(c!==i)return;r.replaceChildren(A("h2",new Date(d+"T12:00:00").toLocaleDateString("ru-RU",{dateStyle:"full"})));const v=A("section",null,"lit-field");v.append(A("h3","В нашем храме"));const k=(m=b==null?void 0:b.days)==null?void 0:m[f];for(const S of(k==null?void 0:k.services)||[])v.append(A("p",S));(w=k==null?void 0:k.services)!=null&&w.length||v.append(A("p","Нет опубликованных сведений на эту дату.")),r.append(v);for(const[S,M]of[["Церковный день",u],["Уставные сведения (предварительно)",p],["Последования (предварительно)",g]]){const L=A("details");L.open=S==="Церковный день",L.append(A("summary",S)),M?We(L,M):L.append(A("p","Данные ещё не загружены.")),r.append(L)}r.append(Ve("Официальные богослужебные указания","https://patriarchia.ru/bu/"+d),A("p"),Ve("Святые дня на Азбуке","https://azbyka.ru/days/"+d)),yn(r)}o.onchange=s,s()}const ia=[["utrennie","Утренние молитвы"],["na-son","Вечерние молитвы"],["ko-prichashcheniyu","Последование ко Причащению"],["blagodarstvennye","Благодарственные молитвы"],...Array.from({length:20},(e,t)=>["psaltir-kafizma-"+(t+1),"Кафизма "+(t+1)])];function ca(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=A("div",null,"lit-card"),r=A("article",null,"lit-card lit-reader");t.append(n,r),n.append(A("h2","Молитвы"));const o=A("select");for(const[f,u]of ia){const p=A("option",u);p.value=f,o.append(p)}n.append(o);const a=A("div",null,"lit-controls");let i=20;try{i=Math.min(32,Math.max(16,Number(localStorage.getItem("lit-font"))||20))}catch{}const s=A("div",null,"lit-prayer-text");s.style.fontSize=i+"px";for(const[f,u]of[["А−",-2],["А+",2]]){const p=A("button",f);p.onclick=()=>{i=Math.max(16,Math.min(32,i+u)),s.style.fontSize=i+"px";try{localStorage.setItem("lit-font",i)}catch{}},a.append(p)}const c=A("input");c.type="checkbox",c.checked=!0;const d=A("label");d.append(c," Пояснения"),c.onchange=()=>s.classList.toggle("hide-notes",!c.checked),a.append(d),r.append(a,s);let l=0;async function h(){const f=++l;s.replaceChildren(A("p","Загрузка…"));const u=await Se("prayers/"+o.value+".json");if(f!==l)return;if(s.replaceChildren(A("h2",o.selectedOptions[0].textContent)),!Array.isArray(u==null?void 0:u.rows)){s.append(A("p","Текст пока не загружен."));return}let p=null;for(const g of u.rows)g.label&&g.label!==p&&s.append(A("h3",g.label)),p=g.label,g.lead&&s.append(A("p",g.lead)),g.note&&s.append(A("p",g.note,"lit-note")),g.text&&s.append(A("p",g.text)),g.repeatCount>1&&s.append(A("p","Повторить: "+g.repeatCount,"lit-note")),g.poklon&&s.append(A("p",g.poklon,"lit-note"));yn(s)}o.onchange=h,h()}async function la(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const d=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(n=d[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const r="toprotor@protonmail.com",o=encodeURIComponent("Предложение по улучшению сайта храма"),a=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(Wt("./assets/icons/contacts-icons.svg","icon-vk"))})}const da={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Et=50;async function ua(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Wn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,o)=>{const a=da[r.id]||"";return`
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
                        ${fa(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,ha(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".history-period"),a=r.closest(".history-period-media");a&&a.remove(),o&&o.classList.add("history-period--no-media")})})}}function ha(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),o=e.querySelector('[data-stage-nav="next"]');let a=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;a=s,t.forEach((d,l)=>{const h=l===s;d.classList.toggle("active",h),d.setAttribute("aria-pressed",h?"true":"false")}),n.forEach((d,l)=>{d.hidden=l!==s}),r&&(r.disabled=s===0),o&&(o.disabled=s===n.length-1);const c=t[s];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,c)=>{s.addEventListener("click",()=>i(c))}),r&&r.addEventListener("click",()=>i(a-1)),o&&o.addEventListener("click",()=>i(a+1)),r&&(r.disabled=a===0),o&&(o.disabled=a===n.length-1),n.forEach(s=>{let c=null,d=null;s.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,d=null;return}c=l.touches[0].clientX,d=l.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",l=>{if(c===null)return;const h=l.changedTouches&&l.changedTouches[0],f=h?h.clientX-c:0,u=h?h.clientY-d:0;c=null,d=null,!(Math.abs(u)>Math.abs(f))&&(f<=-Et?i(a+1):f>=Et&&i(a-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{c=null,d=null},{passive:!0})})}function fa(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function pa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Qn(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(a=>/настоятел/i.test(a.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${ma(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${ga(r)}
            </div>
        </article>
    `;const o=e.querySelector(".rector-photo img");o&&o.addEventListener("error",()=>{const a=document.createElement("div");a.className="rector-photo rector-photo--placeholder",a.textContent="✥";const i=o.closest(".rector-photo");i&&i.replaceWith(a)})}function ma(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function ga(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function ya(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Yn(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((o,a)=>(o.level||0)-(a.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(va).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(o=>{o.addEventListener("error",()=>{const a=o.closest(".hierarchy-step-photo");a&&a.remove()})})}function ba(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function va(e){const t=ba(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function wa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Gn(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],o=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const a=ka(t.image);e.innerHTML=`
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
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const s=()=>{const c=i.closest(".patron-media");c&&c.remove()};if(i.complete&&i.naturalWidth===0){s();return}i.addEventListener("error",s)})}function ka(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const Sa=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],$a={history:ua,rector:pa,hierarchy:ya,patron:wa};function Ea(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${Sa.map(c=>`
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),o=t.querySelector(".church-screen-content"),a=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const d=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){d();return}c.addEventListener("error",d)});const i=()=>{r.hidden=!0,n.hidden=!1,delete o.dataset.tab,o.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=c=>{const d=$a[c];d&&(n.hidden=!0,r.hidden=!1,o.dataset.tab=c,o.innerHTML="",d(o),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>s(c.dataset.section))}),a.addEventListener("click",i)}async function Ta(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ke(),Ft()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const o=r&&r.schedule_info,a=o&&o.title?String(o.title):"",i=o&&Array.isArray(o.items)?o.items.filter(c=>c&&(c.name||c.time)):[];a&&i.length&&`${a}${i.map(c=>{const d=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${d}${d&&l?" — ":""}${l}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function xa(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(o=>o&&typeof o.url=="string"&&o.url.trim()).map(o=>({label:typeof o.label=="string"&&o.label.trim()?o.label.trim():"Открыть 3D-тур",url:o.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function Ma(e){var N;const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ke(),Ft()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const o=n.working_hours.map($=>`<li>${$}</li>`).join(""),a=r&&r.schedule_info,i=a&&a.title?String(a.title):"",s=a&&Array.isArray(a.items)?a.items.filter($=>$&&($.name||$.time)):[],c=i&&s.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${i}</h3>
                <ul class="contacts-schedule-list">
                    ${s.map($=>{const B=$.name?`<strong>${$.name}</strong>`:"",U=$.time?String($.time):"";return`<li class="contacts-schedule-item">${B}${B&&U?" — ":""}${U}</li>`}).join("")}
                </ul>
            </div>`:"",d="55.828678, 38.201837",[l,h]=d.split(",").map($=>$.trim()),f=`https://yandex.ru/map-widget/v1/?ll=${h}%2C${l}&z=16&pt=${h},${l}&l=map`,u=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${d}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${d}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${h},${l}`}],p=xa(n),g=`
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
                    ${u.map($=>`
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
                            ${(N=n.social)!=null&&N.vk?`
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
    `;const k="./assets/icons/contacts-icons.svg",m=document.getElementById("social-vk");m&&m.appendChild(Wt(k,"icon-vk","icon-social-small"));const w=t.querySelector(".contacts-actions"),S=Array.from(t.querySelectorAll(".action-btn")),M=($=null)=>{S.forEach(B=>{if(B===$)return;const U=document.getElementById(B.getAttribute("aria-controls"));U&&U.classList.remove("open"),B.classList.remove("is-open"),B.setAttribute("aria-expanded","false")})};S.forEach($=>{const B=document.getElementById($.getAttribute("aria-controls"));B&&$.addEventListener("click",U=>{U.stopPropagation();const Q=!B.classList.contains("open");M($),B.classList.toggle("open",Q),$.classList.toggle("is-open",Q),$.setAttribute("aria-expanded",String(Q))})}),w&&document.addEventListener("click",$=>{w.contains($.target)||M()}),document.addEventListener("keydown",$=>{$.key==="Escape"&&M()});const L=t.querySelector("#routeBtn"),R=t.querySelector("#routeSheet"),E=()=>{R&&(R.hidden=!1,requestAnimationFrame(()=>R.classList.add("open")),L&&L.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},C=()=>{R&&(R.classList.remove("open"),L&&L.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{R&&!R.classList.contains("open")&&(R.hidden=!0)},250))};L==null||L.addEventListener("click",$=>{$.stopPropagation(),E()}),t.querySelectorAll("[data-close-route]").forEach($=>{$.addEventListener("click",C)}),document.addEventListener("keydown",$=>{$.key==="Escape"&&R&&!R.hidden&&C()})}function Ye(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(s=>`<li>${s}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const o=n.querySelector(".modal-close"),a=n.querySelector(".info-btn"),i=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};o.addEventListener("click",i),a.addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}function Aa(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function La(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return Aa(t)}async function bn(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const o=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([o]),!0}catch{}return La(r)}const K={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},Ca="Скопировано",Tt=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Gt}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Поделиться фото" aria-label="Поделиться цитатой как фото">
            ${Yt}
        </button>
    </div>`;async function Ia(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=s=>{var c,d;(c=s.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>Na(s,n)),(d=s.querySelector(".quote-share-btn"))==null||d.addEventListener("click",()=>_a(s,n))},o=s=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Tt}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},r(c))},a=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Tt}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${K.text}</blockquote>
                <cite class="quote-fallback-source">${K.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:K.text,link:K.link,title:K.source}},r(s))};let i=null;try{i=await er()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?o(i):a()}function Na(e,t){const n=Ra(e,t),r=`<blockquote>${xt(n.text)}</blockquote><p><em>${xt(n.source)}</em></p>`,o=`> ${n.text}

_${n.source}_`;bn(r,o).then(a=>{j(a?Ca:"Не удалось скопировать")})}function Ra(e,t){if(t&&t.isFallback)return{text:K.text,source:K.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",o="";if(n){const a=Array.from(n.children).filter(i=>(i.innerText||"").trim());a.length>=2?(r=a[0].innerText.trim(),o=a.slice(1).map(i=>i.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!o){const a=t&&t.data&&t.data.title;o=a&&a.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:o}}function xt(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function _a(e,t){const n=e.querySelector(".quote-share-btn");n&&(n.disabled=!0);try{const r=Da(e,t),o={files:[r]};if(typeof navigator.share=="function"&&(!navigator.canShare||navigator.canShare(o))){await navigator.share(o);return}const a=document.createElement("a");a.href=URL.createObjectURL(r),a.download=r.name,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),3e4),j("Пересылка недоступна. Скачиваем фото")}catch(r){if(r.name==="AbortError")return;console.error("[Quote] Ошибка отправки фото:",r),j("Не удалось поделиться фото")}finally{n&&(n.disabled=!1)}}function Mt(e,t,n){const r=[];for(const o of t.trim().split(/\n+/)){let a="";for(const i of o.trim().split(/\s+/)){const s=a?a+" "+i:i;if(e.measureText(s).width<=n){a=s;continue}a&&r.push(a),a="";for(const c of i)a&&e.measureText(a+c).width>n&&(r.push(a),a=""),a+=c}a&&r.push(a)}return r}function Da(e,t){const n=e.querySelector(".quote-text-wrapper"),r=n.cloneNode(!0),o=r.lastElementChild;let a="";o&&(o.matches("cite, a, small, footer")||o.querySelector("a, cite")||r.children.length>1&&o.textContent.trim().length<90)&&(a=o.textContent.trim(),o.remove()),r.querySelectorAll("br").forEach(E=>E.replaceWith(`
`)),r.querySelectorAll("p, div, blockquote").forEach(E=>E.append(`
`));let i=r.textContent.trim();i||(i=n.innerText.trim(),a=""),!a&&(t!=null&&t.data.title)&&!i.includes(t.data.title)&&(a=t.data.title.trim());const s=getComputedStyle(e),c=E=>s.getPropertyValue("--"+E).trim(),d=c("font-main")||"Georgia, serif",l="italic 54px "+d,h="bold 33px "+d,f=document.createElement("canvas"),u=f.getContext("2d"),p=1080,g=84;u.font=l;const b=Mt(u,i,p-g*2);u.font=h;const v=Mt(u,a,p-g*2),k=164+b.length*72,m=k+(v.length?50+v.length*46:0)+g,w=Math.min(1,8192/m);f.width=Math.ceil(p*w),f.height=Math.ceil(m*w),u.scale(w,w);const S=u.createLinearGradient(0,0,p,m);S.addColorStop(0,c("paper-2")),S.addColorStop(1,c("surface")),u.fillStyle=S,u.fillRect(0,0,p,m),u.strokeStyle=c("gold"),u.lineWidth=2,u.globalAlpha=.55,u.strokeRect(29,29,p-58,m-58),u.globalAlpha=1,u.textAlign="center",u.fillStyle=c("primary"),u.font="bold 28px "+d,u.fillText("ЦИТАТА ДНЯ",p/2,112),u.fillStyle=c("gold");for(const E of[g,p-g-300])u.fillRect(E,101,300,2);u.fillStyle=c("primary"),u.font=l,b.forEach((E,C)=>u.fillText(E,p/2,215+C*72)),v.length&&(u.fillStyle=c("gold"),u.fillRect(p/2-45,k+24,90,3),u.fillStyle=c("text"),u.font=h,v.forEach((E,C)=>u.fillText(E,p/2,k+83+C*46)));const M=f.toDataURL("image/png").split(",")[1];if(!M)throw new Error("Ошибка экспорта PNG");const L=atob(M),R=new Uint8Array(L.length);for(let E=0;E<R.length;E++)R[E]=L.charCodeAt(E);return new File([R],"цитата-дня.png",{type:"image/png"})}function qa(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function vn(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:o="",showButton:a=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||qa(t.html,null),c=a&&!!s;return e.innerHTML=`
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
    `,!0}function wn(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function kn(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:o="",text:a="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,d=!!(o||a),l=d?`
            <div class="azbyka-text azbyka-fallback">
                ${o?`<h3 class="azbyka-fallback-title">${o}</h3>`:""}
                ${a?`<p class="azbyka-fallback-text">${a}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,h=["azbyka-widget",d?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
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
    `}const _e="Вопрос дня",At={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function Ba(e){const t=document.getElementById(e);if(!t)return;wn(t,_e);let n=null;try{n=await tr()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){kn(t,{label:_e,modifier:"azbyka-question",heading:At.heading,text:At.text});return}vn(t,n,{label:_e,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const De="Термин дня",Lt={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Oa(e){const t=document.getElementById(e);if(!t)return;wn(t,De);let n=null;try{n=await nr()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){kn(t,{label:De,modifier:"azbyka-term",heading:Lt.heading,text:Lt.text});return}vn(t,n,{label:De,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Pa="https://azbyka.ru/days/widgets/presentations.json",rt="Святые дня",Ua=12e3;async function Ha(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${rt}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await ja(Ua),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");Fa(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),za(t)}}}async function ja(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),o=await fetch(`${Pa}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!o.ok)throw new Error(`HTTP ${o.status}`);return await o.json()}finally{clearTimeout(n)}}function Fa(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],o=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${rt}</div>
        <div class="azbyka-saints-body">
            ${o?`<div class="days-image">${o}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(a=>{a.target||(a.target="_blank",a.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(a=>{if(a.style.width="",a.style.height="",a.style.maxWidth="",a.removeAttribute("width"),a.removeAttribute("height"),!a.alt){const i=a.closest("a");a.alt=i&&i.title||"Икона святого дня"}a.loading="lazy",a.decoding="async"})}function za(e){e.innerHTML=`
        <div class="azbyka-label">${rt}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function Va(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function Wa(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function Ya(e){const i=[],s=e.length;let c=0,d=128,l=72,h=e.lastIndexOf("-");h<0&&(h=0);for(let f=0;f<h;f++){const u=e.charCodeAt(f);if(u>=128)throw new Error("bad punycode");i.push(u)}for(let f=h>0?h+1:0;f<s;){const u=c;let p=1;for(let b=36;;b+=36){if(f>=s)throw new Error("bad punycode");const v=Va(e.charCodeAt(f++));if(v<0)throw new Error("bad punycode digit");c+=v*p;const k=b<=l?1:b>=l+26?26:b-l;if(v<k)break;p*=36-k}const g=i.length+1;l=Wa(c-u,g,u===0),d+=Math.floor(c/g),c%=g,i.splice(c,0,d),c++}return i.map(f=>String.fromCodePoint(f)).join("")}function Ga(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return Ya(t.slice(4))}catch{return t}}).join(".")}function Ka(){try{const e=location.origin,t=location.hostname,n=Ga(t),r=e.replace(`://${t}`,`://${n}`),o=`${location.pathname}#services`;return{href:`${e}${o}`,display:`${r}${o}`}}catch{return{href:"#services",display:"#services"}}}const Xa=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Qa=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Ja(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function Za(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Ja(r)}`}const es="Скопировано";function ge(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function ts(e,t){const{href:n,display:r}=Ka(),o=e.map(d=>{const l=ge(d.time||"—:—"),h=ge(d.name||"Богослужение");return`<li>${l} — ${h}</li>`}).join(""),a=e.map(d=>{const l=d.time||"—:—",h=d.name||"Богослужение";return`• ${l} — ${h}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${ge(t)}</strong></p><ul>${o}</ul></blockquote><p>Открыть календарь: <a href="${n}">${ge(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${a}

Открыть календарь: ${r}`;return{html:s,plain:c}}let ie=null;function ns(e,t,n){ie&&(clearTimeout(ie),ie=null);let r=null;if(t.forEach(d=>{const l=String(d.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const h=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||h>r)&&(r=h)}),r===null)return;const o=Math.floor(r/60),a=r%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,o,a,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const c=Math.min(s+1e3,1440*60*1e3);ie=setTimeout(()=>{ie=null,Sn(e)},c)}async function Sn(e){var c,d,l;const t=document.getElementById(e);if(!t)return;const n=await zt(1);if(!n.length){t.innerHTML="";return}const r=n[0],o=`${Qa[r.date.getDay()]}, ${r.day} ${Xa[r.monthIndex]||""}`,a=Za(r.date),i=n.map(h=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${h.time||"—:—"}</span>
            <span class="mob-svc-name">${h.name}</span>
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
                        ${ar}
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
    `;const s=t.querySelector(".mob-nearest");(c=s.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:h,plain:f}=ts(n,o);bn(h,f).then(u=>{j(u?es:"Не удалось скопировать")})}),(d=s.querySelector(".mob-photo-btn"))==null||d.addEventListener("click",async h=>{const f=h.currentTarget;f.disabled=!0;try{const{blob:u,file:p}=await Vo(s,{filename:"ближайшая-служба.png"}),g=await Wo(p,u,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});Yo(g)}catch(u){console.error("[Nearest] Не удалось сделать скриншот:",u),j("Не удалось создать картинку")}finally{f.disabled=!1}}),(l=s.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async h=>{const f=h.currentTarget,u=r.date.getFullYear(),p=n.map((b,v)=>({year:u,monthIndex:b.monthIndex,day:b.day,time:b.time,name:b.name||"Богослужение",index:v}));if(!(!p.length||!await ze())){f.disabled=!0;try{const b=Oe(p),v=`sluzhba-${u}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,k=He(b,v),m=await je(k,{title:"Богослужение",text:"Богослужение",downloadName:v});Fe(m,{calendar:!0})}catch(b){console.error("[Nearest] Не удалось собрать .ics:",b),j("Не удалось сохранить файл")}finally{f.disabled=!1}}}),ns(e,n,r)}const rs={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},G=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ye=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function $n(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await Vn()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,$n(e)};return}const r=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const o=new Map;r.forEach((m,w)=>{const S=m.category||"";o.has(S)||o.set(S,{label:m.categoryLabel||rs[S]||(S?S.replace(/_/g," "):"Другие фотографии"),indices:[]}),o.get(S).indices.push(w)});const a=4,i=m=>{const w=m.filter(S=>Number.isFinite(Number(r[S].cover))).sort((S,M)=>Number(r[S].cover)-Number(r[M].cover)).slice(0,a);return w.length?w:[m[0]]},s=[...o.values()].map(m=>({...m,coverIndices:i(m.indices)})),c=[];for(const m of s){const w=m.coverIndices[0];if(Number.isInteger(w)&&!c.includes(w)&&c.push(w),c.length===a)break}for(let m=0;m<r.length&&c.length<a;m++)c.includes(m)||c.push(m);const d=[{label:"Все фотографии",indices:r.map((m,w)=>w),coverIndices:c},...s];let l=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${d.map((m,w)=>{const S=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${w}">
                        <div class="gallery-album-cover${S.length>1?" gallery-album-cover--collage":""}" data-count="${S.length}">
                            ${S.map(M=>`<img src="${G(r[M].src)}" alt="" loading="lazy" decoding="async">`).join("")}
                        </div>
                        <span class="gallery-album-info">${G(m.label)}<small>${m.indices.length} фото</small></span>
                    </button>`}).join("")}
            </div>
            <section class="gallery-detail" hidden>
                <button type="button" class="gallery-back">← Назад к альбомам</button>
                <h2 class="gallery-album-title" tabindex="-1"></h2>
                <p class="gallery-album-count"></p>
                <div class="gallery-grid gallery-photos"></div>
            </section>
        </div>`;const h=t.querySelector(".gallery-albums"),f=t.querySelector(".gallery-detail"),u=t.querySelector(".gallery-photos"),p=t.querySelector(".gallery-album-title");let g=null,b=0;const v=t.querySelector(".gallery-page-head"),k=()=>l?l.indices.map(m=>r[m]):[];h.addEventListener("click",m=>{const w=m.target.closest("[data-album]");w&&(l=d[Number(w.dataset.album)],l&&(g=w,b=window.scrollY,p.textContent=l.label,f.querySelector(".gallery-album-count").textContent=`${l.indices.length} фото`,u.innerHTML=l.indices.map(S=>os(r[S],S)).join(""),as(u),h.hidden=!0,v.hidden=!0,f.hidden=!1,p.focus({preventScroll:!0}),f.scrollIntoView({block:"start",behavior:"instant"})))}),f.querySelector(".gallery-back").addEventListener("click",()=>{f.hidden=!0,u.replaceChildren(),l=null,h.hidden=!1,v.hidden=!1,g==null||g.focus({preventScroll:!0}),window.scrollTo({top:b,behavior:"instant"})}),h.querySelectorAll("img").forEach(m=>{const w=()=>{m.style.visibility="hidden"};m.addEventListener("error",w),m.complete&&!m.naturalWidth&&w()}),ss({grid:u,photos:r,getVisiblePhotos:k})}function os(e,t){const n=e.alt||"",r=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${G(r)}" data-index="${t}"
                aria-label="${G(n||"Открыть фотографию")}">
            <img src="${G(e.src)}" alt="${G(n)}" loading="lazy" decoding="async">
        </button>`}function as(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),o=document.createElement("span");o.className="gallery-item-placeholder",o.textContent="✥",t.replaceWith(o),r&&(r.dataset.broken="1",r.disabled=!0,r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function ss({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const o=r.querySelector(".gallery-lightbox-stage"),a=r.querySelector(".gallery-lightbox-img"),i=r.querySelector(".gallery-lightbox-counter"),s=r.querySelector(".gallery-lightbox-caption"),c=r.querySelector(".gallery-lightbox-thumbs"),d=r.querySelector(".gallery-lightbox-close"),l=r.querySelector('[data-dir="prev"]'),h=r.querySelector('[data-dir="next"]');let f=[],u=0,p=!1,g=null;a.addEventListener("error",()=>{p&&(a.hidden=!0,s.textContent="Не удалось загрузить фотографию",s.hidden=!1)});let b=0;const v=()=>{c.innerHTML=f.map((E,C)=>{const $=E.alt||""||`Фото ${C+1} из ${f.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${C}"
                        aria-label="${G($)}">
                    <img src="${G(E.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},k=(E=ye())=>{const C=c.querySelectorAll(".gallery-lightbox-thumb");C.forEach(($,B)=>{const U=B===u;$.classList.toggle("active",U),U?$.setAttribute("aria-current","true"):$.removeAttribute("aria-current")});const N=C[u];N&&typeof N.scrollIntoView=="function"&&N.scrollIntoView({behavior:E,inline:"center",block:"nearest"})},m=({scroll:E=ye()}={})=>{const C=f[u];if(!C)return;a.hidden=!1,i.textContent=`${u+1} / ${f.length}`,a.src=C.src;const N=C.alt||"";a.alt=N,s.textContent=N,s.hidden=!N;const $=f.length>1;l.hidden=!$,h.hidden=!$,c.hidden=!$,k(E)},w=E=>{f.length<=1||(u=(u+E+f.length)%f.length,m({scroll:ye()}))},S=(E,C)=>{const N=new Set([...e.querySelectorAll(".gallery-item:disabled")].map($=>t[Number($.dataset.index)]));f=n().filter($=>!N.has($)),f.length&&(u=f.indexOf(t[E]),u<0&&(u=0),g=C||null,r.hidden=!1,p=!0,document.body.classList.add("gallery-lightbox-open"),v(),m({scroll:"auto"}),d.focus({preventScroll:!0}))},M=()=>{p&&(r.hidden=!0,p=!1,a.removeAttribute("src"),c.replaceChildren(),f=[],document.body.classList.remove("gallery-lightbox-open"),g&&document.contains(g)&&g.focus({preventScroll:!0}),g=null)};e.addEventListener("click",E=>{const C=E.target.closest(".gallery-item");if(!C||C.dataset.broken==="1")return;const N=Number(C.dataset.index);Number.isInteger(N)&&S(N,C)}),c.addEventListener("click",E=>{const C=E.target.closest(".gallery-lightbox-thumb");if(!C)return;const N=Number(C.dataset.thumbIndex);!Number.isInteger(N)||N===u||(u=N,m({scroll:ye()}))}),d.addEventListener("click",M),l.addEventListener("click",()=>w(-1)),h.addEventListener("click",()=>w(1)),r.addEventListener("click",E=>{Date.now()-b<350||(E.target===r||E.target===o)&&M()});let L=null,R=null;o.addEventListener("touchstart",E=>{E.touches.length===1&&(L=E.touches[0].clientX,R=E.touches[0].clientY)},{passive:!0}),o.addEventListener("touchcancel",()=>{L=R=null}),o.addEventListener("touchend",E=>{if(L===null)return;const C=E.changedTouches[0],N=C.clientX-L,$=C.clientY-R;L=null,R=null,!(Math.abs(N)<40||Math.abs(N)<=Math.abs($))&&(b=Date.now(),w(N<0?1:-1))},{passive:!0}),document.addEventListener("keydown",E=>{if(p)if(E.key==="Tab"){const C=[...r.querySelectorAll("button:not([disabled])")].filter(B=>B.getClientRects().length),N=C[0],$=C[C.length-1];E.shiftKey&&(document.activeElement===N||!r.contains(document.activeElement))?(E.preventDefault(),$==null||$.focus()):!E.shiftKey&&(document.activeElement===$||!r.contains(document.activeElement))&&(E.preventDefault(),N==null||N.focus())}else E.key==="Escape"?M():E.key==="ArrowLeft"?(E.preventDefault(),w(-1)):E.key==="ArrowRight"&&(E.preventDefault(),w(1))})}const Ct="install_prompt_shown";function is(e){try{return localStorage.getItem(e)}catch{return null}}function cs(e,t){try{localStorage.setItem(e,t)}catch{}}function ls(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||is(Ct))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let o=null,a=null,i=!1;const s=document.createElement("div");s.className="install-prompt",document.body.appendChild(s);const c=()=>{i=!0,s.classList.remove("visible"),cs(Ct,"true"),setTimeout(()=>s.remove(),300)},d=l=>{if(i||a===l)return;a=l;let h="",f="";n?(h='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',f='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(h="Нажмите кнопку ниже, чтобы установить приложение.",f=`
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
        `;const u=s.querySelector(".install-prompt-close");u&&u.addEventListener("click",c);const p=s.querySelector("#nativeInstallBtn");p&&p.addEventListener("click",async()=>{o&&(o.prompt(),await o.userChoice,o=null,c())}),setTimeout(()=>s.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),o=l,d("native")}),window.addEventListener("appinstalled",()=>{o=null,c()}),setTimeout(()=>{a||d("fallback")},2e3)}const En="weather_snow_cache",ds=1800*1e3,us=5e3,hs=55.835,fs=38.185,ps=new Set([71,73,75,77,85,86]),ms=`https://api.open-meteo.com/v1/forecast?latitude=${hs}&longitude=${fs}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let be=null;function gs(){try{const e=localStorage.getItem(En);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function ys(e){try{localStorage.setItem(En,JSON.stringify(e))}catch{}}async function bs(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},us);try{const n=await fetch(ms,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),o=r&&r.current;if(!o)throw new Error("в ответе нет блока current");const a=Number(o.weather_code),i=Number(o.snowfall||0);return ps.has(a)||i>0}finally{clearTimeout(t)}}async function vs(){const e=gs();return e&&Date.now()-e.ts<ds?e.snowing:(be||(be=bs().then(t=>(ys({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{be=null})),be)}const It="snow-layer",ws="snowflake",ks=26,Ss=14,Tn="(max-width: 767px)",Ge="snow_override";let F=null,Nt=!1,Rt=0,qe=null;function $s(e){try{return localStorage.getItem(e)}catch{return null}}function _t(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Es(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function ot(){return!!(window.matchMedia&&window.matchMedia(Tn).matches)}function xn(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function Ts(){return ot()?Ss:ks}function Mn(){const e=$s(Ge);return e==="on"||e==="off"?e:null}function te(e){e==="on"||e==="off"?_t(Ge,e):_t(Ge,null)}function xs(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?te("on"):["0","false","off","no"].includes(t)?te("off"):te(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function Ms(){return qe||(qe=vs()),qe}function As(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function Ls(e){const t=document.createElement("span");t.className=ws;const n=(e+1)*7919,r=h=>As(n+h),o=3+Math.round(r(1)*4),a=r(2)*100,i=9+r(3)*10,s=-(r(4)*19),c=Math.round(r(5)*60-30),d=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${o}px`,t.style.height=`${o}px`,t.style.left=`${a.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",d.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function Cs(){if(F||document.querySelector(`.${It}`))return;F=document.createElement("div"),F.className=It,F.setAttribute("aria-hidden","true");const e=Ts();for(let t=0;t<e;t+=1)F.appendChild(Ls(t));document.body.appendChild(F)}function Is(){F&&(F.remove(),F=null)}async function Ns(){if(Es())return!1;const e=Mn();if(e==="on")return!0;if(e==="off"||!he()||!ot()||!xn())return!1;const t=await Ms();return t===null?!0:t}async function Dt(){const e=Rt+=1,t=await Ns();e===Rt&&(t?Cs():Is())}function ve(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Dt()):setTimeout(()=>Dt(),0)}function Rs(){if(!Nt){if(Nt=!0,xs(),window.addEventListener("hashchange",ve),window.matchMedia){const e=window.matchMedia(Tn);e.addEventListener?e.addEventListener("change",ve):e.addListener&&e.addListener(ve)}ve()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{te("on"),window.location.reload()},off:()=>{te("off"),window.location.reload()},auto:()=>{te(null),window.location.reload()},state:()=>({override:Mn(),winter:he(),mobile:ot(),home:xn(),layer:!!F})});const _s=["home","services","calendar","prayers","church","gallery","contacts"];function Ds(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return _s.includes(t)?t:"home"}let qt=!1,Bt=!1,Ot=!1;function Pt(){const e=Ds();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="calendar"&&!qt&&(qt=!0,sa("orthodox-calendar-root")),e==="prayers"&&!Bt&&(Bt=!0,ca("prayer-root")),e==="gallery"&&!Ot&&(Ot=!0,$n("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{zn(),Rs(),Un("header-root"),lr("hero-root"),br("mobile-nav-root"),Ia("azbyka-quote-root"),Sn("home-nearest-root"),Ba("azbyka-question-root"),Oa("azbyka-term-root"),Ha("azbyka-saints-root"),Ta("church-intro"),Ea("church-root"),Ma("contacts-root"),vr("services-welcome-root",!0),ra("calendar-root"),la("footer-root"),window.addEventListener("hashchange",Pt),Pt(),ls(),await qs()});async function qs(){if(!localStorage.getItem("welcome_shown")){Ye({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await ht();r&&localStorage.setItem("app_version",r.version);return}const t=await ht();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(Ye({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Bs()}async function Bs(){const e=await Xn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),o=t.find(a=>{if(!a||a.enabled===!1||a.id&&n.includes(a.id))return!1;if(a.until){const i=Date.parse(a.until);if(!Number.isNaN(i)&&r>i)return!1}return!0});o&&(Ye({type:o.type||"announcement",title:o.title,message:o.message,items:o.items,buttonText:o.buttonText,thanksText:o.thanksText}),o.id&&(n.push(o.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
