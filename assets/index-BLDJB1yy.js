(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();function On(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Bn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function lt(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const Hn=""+new URL("logo-R4yeh_z0.png",import.meta.url).href,Pn=`<img class="brand-symbol" src="${Hn}" alt="" aria-hidden="true">`,Fn=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Un=Fn.filter(e=>e.page!=="calendar");function jn(e){const t=document.getElementById(e);if(!t)return;On(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Pn}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Un.map(o=>`<a href="${o.href}" data-page="${o.page}" class="${o.page==="home"?"active":""}">${o.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=o=>{const a=o==="dark";n.setAttribute("aria-pressed",String(a)),n.setAttribute("aria-label",a?"Включить светлую тему":"Включить тёмную тему")};r(lt()),n.addEventListener("click",()=>{r(Bn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(lt())})}const qe="season_override",zn=[11,0,1];function Wn(e){try{return localStorage.getItem(e)}catch{return null}}function dt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Ft(e=new Date){return zn.includes(e.getMonth())?"winter":"summer"}function Ut(){const e=Wn(qe);return e==="winter"||e==="summer"?e:null}function ne(e){e==="winter"||e==="summer"?dt(qe,e):dt(qe,null)}function Vn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?ne("winter"):["0","false","off","no"].includes(t)?ne("summer"):ne(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function me(){return(Ut()||Ft())==="winter"}function Yn(){Vn();const e=me();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{ne("winter"),window.location.reload()},off:()=>{ne("summer"),window.location.reload()},auto:()=>{ne(null),window.location.reload()},state:()=>({winter:me(),dateSeason:Ft(),override:Ut()})});const Ce=new Map;async function K(e){if(Ce.has(e))return Ce.get(e);const t=await fetch(e);if(!t.ok)throw new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`);const n=await t.json();return Ce.set(e,n),n}async function Gn(){try{const e=await K("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Kn(){try{const e=await K("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Xn(){try{const e=await K("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function Qn(){try{return await K("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function Jn(e){return String(e).padStart(2,"0")}const ut=new Set;async function Oe(e,t){const n=new Date,r=Number.isInteger(e)?e:n.getFullYear(),o=Number.isInteger(t)?t:n.getMonth(),a=[`./data/schedule/${r}/${Jn(o+1)}.json`,`./data/schedule/${r}/${o+1}.json`];for(const i of a)if(!ut.has(i))try{const s=await K(i);return s&&s.year===void 0&&(s.year=r),s&&s.monthIndex===void 0&&(s.monthIndex=o),s}catch{ut.add(i)}return null}async function jt(){try{return await K("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function Ye(){try{return await K("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function ht(){try{return await K("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function Zn(){try{const e=await K("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function er(){try{const e=await K("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function zt(e=3,t=new Date){const n=f=>{const h=String(f==null?"":f).match(/(\d{1,2}):(\d{2})/);return h?parseInt(h[1],10)*60+parseInt(h[2],10):null},r=(f,h,p)=>{const{year:b,monthIndex:v}=f,E=new Date(b,v,h);return(p.services||[]).map(T=>{const S=T.match(/(\d{1,2}:\d{2})/);return{date:E,day:h,monthIndex:v,time:S?S[1]:"",name:(S?T.replace(S[0],""):T).trim(),saint:p.saint||""}})},o=(f,h,p)=>{const{year:b,monthIndex:v}=f;let E=null;if((p.services||[]).forEach(w=>{const M=n(w);M!=null&&(E===null||M>E)&&(E=M)}),E===null)return new Date(b,v,h+1,0,0,0,0).getTime();const T=Math.floor(E/60),S=E%60;return new Date(b,v,h,T,S,0,0).getTime()+36e5},a=f=>Object.keys(f.days).map(Number).sort((h,p)=>h-p).filter(h=>{const p=f.days[h];return!p||!Array.isArray(p.services)||!p.services.length?!1:t.getTime()<o(f,h,p)}),i=(f,h,p)=>{const b=[];let v=0;for(const E of h){const T=f.days[E];if(!(!T||!Array.isArray(T.services)||!T.services.length)&&(b.push(...r(f,E,T)),v+=1,v>=p))break}return b},s=await Oe();if(s&&s.days){const f=a(s);if(f.length){const h=i(s,f,e);if(h.length)return h}}const c=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let d=c.year,l=c.monthIndex+1;l>11&&(l=0,d+=1);const u=await Oe(d,l);if(u&&u.days){const f=a(u);if(f.length){const h=i(u,f,e);if(h.length)return h}}if(s&&s.days){const f=Object.keys(s.days).map(Number).sort((h,p)=>h-p);return i(s,f,e)}return[]}const tr="https://azbyka.ru/wp-json/az/v1",nr=12e3;async function Ge(e){const t=new AbortController,n=setTimeout(()=>t.abort(),nr);try{const r=await fetch(`${tr}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const o=await r.json();return!o||!o.html?null:{html:String(o.html),link:typeof o.link=="string"?o.link:null,title:typeof o.title=="string"?o.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function rr(){return Ge("bquote-of-day")}function ar(){return Ge("question-of-day")}function or(){return Ge("term-of-day")}const sr="./images/common/hero.jpg",ir="./images/common/hero_winter.jpg";function Wt(e=me()){return e?ir:sr}function Vt(e,t,n=""){const r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");n&&o.setAttribute("class",n),o.setAttribute("aria-hidden","true"),o.setAttribute("focusable","false");const a=document.createElementNS(r,"use");return a.setAttribute("href",`${e}#${t}`),o.appendChild(a),o}const Yt=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Gt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,Kt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Xt=`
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
    </svg>`,lr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${Yt}</svg>`,dr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],ur=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function hr(e){const t=document.getElementById(e);if(!t)return;const n=Wt();let r=[];try{r=await zt(1)}catch{r=[]}const o=r.length?r[0]:null,a=o?`${dr[o.date.getDay()]}, ${o.day} ${ur[o.monthIndex]}`:"",i=r.length===1?`<div class="note-time">${o.time||"—:—"}</div>
           <div class="note-type">${o.name}</div>`:`<ul class="note-services">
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

                ${o?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>♧</span> Ближайшее богослужение</div>
                    <div class="note-date">${a}</div>
                    ${i}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const s=t.querySelector(".hero");s&&fr(s,n);const c=t.querySelector(".hero h1");c&&mr(c)}function fr(e,t){const n=a=>{const i=new URL(a,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},r=Wt(!1);if(n(t),t===r)return;const o=new Image;o.onerror=()=>n(r),o.src=new URL(t,document.baseURI).href}function mr(e){function t(){e.style.fontSize="";const o=e.parentElement,a=o?o.clientWidth:e.clientWidth;if(!a)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>a+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const pr=new URL("./assets/icons/chram.png",document.baseURI).href,de={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${Yt}</svg>`,services:`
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
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),o=document.getElementById("mobileMoreBackdrop"),a=()=>{const s=n.classList.contains("open"),c=br.includes(wr());r.classList.toggle("active",s||c),r.setAttribute("aria-expanded",String(s)),o&&o.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),a()};r.addEventListener("click",()=>{n.classList.toggle("open"),a()}),o&&o.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),Ye().then(s=>{const c=s&&s.social&&s.social.vk;if(!c)return;const d=document.createElement("a");d.href=c,d.textContent="Группа ВКонтакте",d.target="_blank",d.rel="noopener noreferrer",d.addEventListener("click",i),n.appendChild(d)}).catch(()=>{}),window.addEventListener("hashchange",i),a()}function Sr(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,o=new Date().getHours();let a="Добро пожаловать";o>=5&&o<12?a="Доброе утро":o>=12&&o<18?a="Добрый день":a="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],d=`${i.getDate()} ${c[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${d}</p>
            <h1 class="welcome-title">${a},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const $r=180,Er=60,Tr="Храм Георгия Победоносца, Монино",Mr="-//Храм Георгия Победоносца в Монино//Расписание//RU";function ie(e){return String(e).padStart(2,"0")}function ce(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function ft(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function Ar(e){if(ft(e)<=75)return e;const t=[];let n="",r=0;for(const o of e){const a=ft(o);r+a>75&&n?(t.push(n),n=" "+o,r=1+a):(n+=o,r+=a)}return n&&t.push(n),t.join(`\r
`)}function $e(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+ie(t.getUTCMonth()+1)+ie(t.getUTCDate())+"T"+ie(t.getUTCHours())+ie(t.getUTCMinutes())+ie(t.getUTCSeconds())+"Z"}function Te(e,t,n,r){const o=String(r||"").match(/(\d{1,2}):(\d{2})/),a=o?parseInt(o[1],10):0,i=o?parseInt(o[2],10):0,s=Date.UTC(e,t,n,a,i,0,0)-$r*60*1e3;return new Date(s)}function Qt(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",o=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:o}}function mt(e,t,n,r,o={}){const a=Date.now(),i=o.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((s,c)=>{const{time:d,name:l}=Qt(s),u=Te(e,t,n,d);return{year:e,monthIndex:t,day:n,time:d,name:l,index:c,location:o.location,description:o.description,_startMs:u.getTime()}}).filter(s=>!i||s._startMs>a).map(({_startMs:s,...c})=>c)}function Lr(e,t,n){const r=e.time||"",o=e.name||"Богослужение",a=e.location||Tr,i=Te(e.year,e.monthIndex,e.day,r),s=new Date(i.getTime()+Er*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${$e(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${$e(i)}`,`DTEND:${$e(s)}`,`SUMMARY:${ce(o)}`,`DESCRIPTION:${ce(e.description||o)}`,`LOCATION:${ce(a)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ce(o)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ce(o)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Be(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=$e(n),o=n.getTime(),a=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${Mr}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{Te(i.year,i.monthIndex,i.day,i.time||"").getTime()<=o||a.push(...Lr(i,r,s))}),a.push("END:VCALENDAR"),a.map(Ar).join(`\r
`)+`\r
`}function xr(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const Jt=112,Zt=72,en=89,tn=115;let Ie;function Cr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Ir(e){let t=-1;Ie||(Ie=Cr());for(let n=0;n<e.length;n++)t=Ie[(t^e[n])&255]^t>>>8;return t^-1}function Dr(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===Jt&&e[n-2]===Zt&&e[n-1]===en&&e[n]===tn)return n-3;return 0}function Nr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=Jt,r[1]=Zt,r[2]=en,r[3]=tn,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const o=Ir(r),a=new Uint8Array(4);if(a[0]=o>>>24,a[1]=o>>>16,a[2]=o>>>8,a[3]=o&255,n){const i=Dr(e);return e.set(r,i),e.set(a,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(r,37),s.set(a,50),s}}const nn="[modern-screenshot]",ee=typeof window!="undefined",_r=ee&&"Worker"in window,Rr=ee&&"atob"in window;var Pt;const Ke=ee?(Pt=window.navigator)==null?void 0:Pt.userAgent:"",rn=Ke.includes("Chrome"),Ee=Ke.includes("AppleWebKit")&&!rn,Xe=Ke.includes("Firefox"),qr=e=>e&&"__CONTEXT__"in e,Or=e=>e.constructor.name==="CSSFontFaceRule",Br=e=>e.constructor.name==="CSSImportRule",Hr=e=>e.constructor.name==="CSSLayerBlockRule",G=e=>e.nodeType===1,pe=e=>typeof e.className=="object",an=e=>e.tagName==="image",Pr=e=>e.tagName==="use",ue=e=>G(e)&&typeof e.style!="undefined"&&!pe(e),Fr=e=>e.nodeType===8,Ur=e=>e.nodeType===3,oe=e=>e.tagName==="IMG",Me=e=>e.tagName==="VIDEO",jr=e=>e.tagName==="CANVAS",zr=e=>e.tagName==="TEXTAREA",Wr=e=>e.tagName==="INPUT",Vr=e=>e.tagName==="STYLE",Yr=e=>e.tagName==="SCRIPT",Gr=e=>e.tagName==="SELECT",Kr=e=>e.tagName==="SLOT",Xr=e=>e.tagName==="IFRAME",Qr=(...e)=>console.warn(nn,...e);function Jr(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const He=e=>e.startsWith("data:");function on(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(ee&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!ee)return e;const n=Ae().implementation.createHTMLDocument(),r=n.createElement("base"),o=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(o),t&&(r.href=t),o.href=e,o.href}function Ae(e){var t;return(t=e&&G(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Le="http://www.w3.org/2000/svg";function Zr(e,t,n){const r=Ae(n).createElementNS(Le,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function ea(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function ta(e,t="image/png",n=1){try{return await new Promise((r,o)=>{e.toBlob(a=>{a?r(a):o(new Error("Blob is null"))},t,n)})}catch(r){if(Rr)return na(e.toDataURL(t,n));throw r}}function na(e){var s,c;const[t,n]=e.split(","),r=(c=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?c:void 0,o=window.atob(n),a=o.length,i=new Uint8Array(a);for(let d=0;d<a;d+=1)i[d]=o.charCodeAt(d);return new Blob([i],{type:r})}function sn(e,t){return new Promise((n,r)=>{const o=new FileReader;o.onload=()=>n(o.result),o.onerror=()=>r(o.error),o.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?o.readAsDataURL(e):t==="arrayBuffer"&&o.readAsArrayBuffer(e)})}const ra=e=>sn(e,"dataUrl"),aa=e=>sn(e,"arrayBuffer");function re(e,t){const n=Ae(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function he(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:o,onError:a,onWarn:i}=t!=null?t:{},s=typeof e=="string"?re(e,Ae(o)):e;let c=null,d=null;function l(){n(s),c&&clearTimeout(c),d==null||d()}if(r&&(c=setTimeout(l,r)),Me(s)){const u=s.currentSrc||s.src;if(!u)return s.poster?he(s.poster,t).then(n):l();if(s.readyState>=2)return l();const f=l,h=p=>{i==null||i("Failed video load",u,p),a==null||a(p),l()};d=()=>{s.removeEventListener("loadeddata",f),s.removeEventListener("error",h)},s.addEventListener("loadeddata",f,{once:!0}),s.addEventListener("error",h,{once:!0})}else{const u=an(s)?s.href.baseVal:s.currentSrc||s.src;if(!u)return l();const f=async()=>{if(oe(s)&&"decode"in s)try{await s.decode()}catch(p){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||u,p)}l()},h=p=>{i==null||i("Failed image load",s.dataset.originalSrc||u,p),l()};if(oe(s)&&s.complete)return f();d=()=>{s.removeEventListener("load",f),s.removeEventListener("error",h)},s.addEventListener("load",f,{once:!0}),s.addEventListener("error",h,{once:!0})}})}async function oa(e,t){ue(e)&&(oe(e)||Me(e)?await he(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>he(r,t)))))}const cn=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function ln(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let pt=0;function sa(e){const t=`${nn}[#${pt}]`;return pt++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&Qr(...n)}}function ia(e){return{cache:e?"no-cache":"force-cache"}}async function Qe(e,t){return qr(e)?e:ca(e,{...t,autoDestruct:!0})}async function ca(e,t){var h,p,b,v,E;const{scale:n=1,workerUrl:r,workerNumber:o=1}=t||{},a=!!(t!=null&&t.debug),i=(h=t==null?void 0:t.features)!=null?h:!0,s=(p=e.ownerDocument)!=null?p:ee?window.document:void 0,c=(v=(b=e.ownerDocument)==null?void 0:b.defaultView)!=null?v:ee?window:void 0,d=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:{requestInit:ia((E=t==null?void 0:t.fetch)==null?void 0:E.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:o,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:sa(a),node:e,ownerDocument:s,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:dn(s),svgDefsElement:s==null?void 0:s.createElementNS(Le,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:_r&&r&&o?o:0})].map(()=>{try{const T=new Worker(r);return T.onmessage=async S=>{var M,_,L,N;const{url:x,result:w}=S.data;w?(_=(M=d.get(x))==null?void 0:M.resolve)==null||_.call(M,w):(N=(L=d.get(x))==null?void 0:L.reject)==null||N.call(L,new Error(`Error receiving message from worker: ${x}`))},T.onmessageerror=S=>{var w,M;const{url:x}=S.data;(M=(w=d.get(x))==null?void 0:w.reject)==null||M.call(w,new Error(`Error receiving message from worker: ${x}`))},T}catch(T){return l.log.warn("Failed to new Worker",T),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[Jr(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:d,drawImageCount:0,tasks:[],features:i,isEnable:T=>{var S,x;return T==="restoreScrollPosition"?typeof i=="boolean"?!1:(S=i[T])!=null?S:!1:typeof i=="boolean"?i:(x=i[T])!=null?x:!0},shadowRoots:[]};l.log.time("wait until load"),await oa(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:u,height:f}=la(e,l);return l.width=u,l.height=f,l}function dn(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function la(e,t){let{width:n,height:r}=t;if(G(e)&&(!n||!r)){const o=e.getBoundingClientRect();n=n||o.width||Number(e.getAttribute("width"))||0,r=r||o.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function da(e,t){const{log:n,timeout:r,drawImageCount:o,drawImageInterval:a}=t;n.time("image to canvas");const i=await he(e,{timeout:r,onWarn:t.log.warn}),{canvas:s,context2d:c}=ua(e.ownerDocument,t),d=()=>{try{c==null||c.drawImage(i,0,0,s.width,s.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(d(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<o;l++)await new Promise(u=>{setTimeout(()=>{c==null||c.clearRect(0,0,s.width,s.height),d(),u()},l+a)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function ua(e,t){const{width:n,height:r,scale:o,backgroundColor:a,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*o),s.height=Math.floor(r*o),s.style.width=`${n}px`,s.style.height=`${r}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const c=s.getContext("2d");return c&&a&&(c.fillStyle=a,c.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:c}}function un(e,t){if(e.ownerDocument)try{const a=e.toDataURL();if(a!=="data:,")return re(a,e.ownerDocument)}catch(a){t.log.warn("Failed to clone canvas",a)}const n=e.cloneNode(!1),r=e.getContext("2d"),o=n.getContext("2d");try{return r&&o&&o.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(a){t.log.warn("Failed to clone canvas",a)}return n}function ha(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return Je(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function fa(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function ma(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return re(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let o=!0;if(await he(n,{onError:()=>o=!1,onWarn:t.log.warn}),!o)return e.poster?re(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const a=r.createElement("canvas");a.width=e.offsetWidth,a.height=e.offsetHeight;try{const i=a.getContext("2d");i&&i.drawImage(n,0,0,a.width,a.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?re(e.poster,e.ownerDocument):n}return un(a,t)}return n}function pa(e,t){return jr(e)?un(e,t):Xr(e)?ha(e,t):oe(e)?fa(e):Me(e)?ma(e,t):e.cloneNode(!1)}function ga(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${cn()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const ya=["width","height","-webkit-text-fill-color"],va=["stroke","fill"];function hn(e,t,n){const{defaultComputedStyles:r}=n,o=e.nodeName.toLowerCase(),a=pe(e)&&o!=="svg",i=a?va.map(b=>[b,e.getAttribute(b)]).filter(([,b])=>b!==null):[],s=[a&&"svg",o,i.map((b,v)=>`${b}=${v}`).join(","),t].filter(Boolean).join(":");if(r.has(s))return r.get(s);const c=ga(n),d=c==null?void 0:c.contentWindow;if(!d)return new Map;const l=d==null?void 0:d.document;let u,f;a?(u=l.createElementNS(Le,"svg"),f=u.ownerDocument.createElementNS(u.namespaceURI,o),i.forEach(([b,v])=>{f.setAttributeNS(null,b,v)}),u.appendChild(f)):u=f=l.createElement(o),f.textContent=" ",l.body.appendChild(u);const h=d.getComputedStyle(f,t),p=new Map;for(let b=h.length,v=0;v<b;v++){const E=h.item(v);ya.includes(E)||p.set(E,h.getPropertyValue(E))}return l.body.removeChild(u),r.set(s,p),p}function fn(e,t,n){var s;const r=new Map,o=[],a=new Map;if(n)for(const c of n)i(c);else for(let c=e.length,d=0;d<c;d++){const l=e.item(d);i(l)}for(let c=o.length,d=0;d<c;d++)(s=a.get(o[d]))==null||s.forEach((l,u)=>r.set(u,l));function i(c){const d=e.getPropertyValue(c),l=e.getPropertyPriority(c),u=c.lastIndexOf("-"),f=u>-1?c.substring(0,u):void 0;if(f){let h=a.get(f);h||(h=new Map,a.set(f,h)),h.set(c,[d,l])}t.get(c)===d&&!l||(f?o.push(f):r.set(c,[d,l]))}return r}function ba(e,t,n,r){var u,f,h,p;const{ownerWindow:o,includeStyleProperties:a,currentParentNodeStyle:i}=r,s=t.style,c=o.getComputedStyle(e),d=hn(e,null,r);i==null||i.forEach((b,v)=>{d.delete(v)});const l=fn(c,d,a);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((u=l.get("background-clip"))==null?void 0:u[0])==="text"&&t.classList.add("______background-clip--text"),rn&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((f=l.get("overflow-x"))==null?void 0:f[0])==="hidden"||((h=l.get("overflow-y"))==null?void 0:h[0])==="hidden")&&((p=l.get("text-overflow"))==null?void 0:p[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let b=s.length,v=0;v<b;v++)s.removeProperty(s.item(v));return l.forEach(([b,v],E)=>{s.setProperty(E,b,v)}),l}function wa(e,t){(zr(e)||Wr(e)||Gr(e))&&t.setAttribute("value",e.value)}const ka=["::before","::after"],Sa=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function $a(e,t,n,r,o){const{ownerWindow:a,svgStyleElement:i,svgStyles:s,currentNodeStyle:c}=r;if(!i||!a)return;function d(l){var S;const u=a.getComputedStyle(e,l);let f=u.getPropertyValue("content");if(!f||f==="none")return;o==null||o(f),f=f.replace(/(')|(")|(counter\(.+\))/g,"");const h=[cn()],p=hn(e,l,r);c==null||c.forEach((x,w)=>{p.delete(w)});const b=fn(u,p,r.includeStyleProperties);b.delete("content"),b.delete("-webkit-locale"),((S=b.get("background-clip"))==null?void 0:S[0])==="text"&&t.classList.add("______background-clip--text");const v=[`content: '${f}';`];if(b.forEach(([x,w],M)=>{v.push(`${M}: ${x}${w?" !important":""};`)}),v.length===1)return;try{t.className=[t.className,...h].join(" ")}catch(x){r.log.warn("Failed to copyPseudoClass",x);return}const E=v.join(`
  `);let T=s.get(E);T||(T=[],s.set(E,T)),T.push(`.${h[0]}${l}`)}ka.forEach(d),n&&Sa.forEach(d)}const gt=new Set(["symbol"]);async function yt(e,t,n,r,o){if(G(n)&&(Vr(n)||Yr(n))||r.filter&&!r.filter(n))return;gt.has(t.nodeName)||gt.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const a=await Je(n,r,!1,o);r.isEnable("restoreScrollPosition")&&Ea(e,a),t.appendChild(a)}async function vt(e,t,n,r){var a;let o=e.firstChild;G(e)&&e.shadowRoot&&(o=(a=e.shadowRoot)==null?void 0:a.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=o;i;i=i.nextSibling)if(!Fr(i))if(G(i)&&Kr(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let c=0;c<s.length;c++)await yt(e,t,s[c],n,r)}else await yt(e,t,i,n,r)}function Ea(e,t){if(!ue(e)||!ue(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:o}=t.style,a=new DOMMatrix(o),{a:i,b:s,c,d}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-r,-n),a.a=i,a.b=s,a.c=c,a.d=d,t.style.transform=a.toString()}function Ta(e,t){const{backgroundColor:n,width:r,height:o,style:a}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),r&&i.setProperty("width",`${r}px`,"important"),o&&i.setProperty("height",`${o}px`,"important"),a)for(const s in a)i[s]=a[s]}const Ma=/^[\w-:]+$/;async function Je(e,t,n=!1,r){var d,l,u,f;const{ownerDocument:o,ownerWindow:a,fontFamilies:i,onCloneEachNode:s}=t;if(o&&Ur(e))return r&&/\S/.test(e.data)&&r(e.data),o.createTextNode(e.data);if(o&&a&&G(e)&&(ue(e)||pe(e))){const h=await pa(e,t);if(t.isEnable("removeAbnormalAttributes")){const S=h.getAttributeNames();for(let x=S.length,w=0;w<x;w++){const M=S[w];Ma.test(M)||h.removeAttribute(M)}}const p=t.currentNodeStyle=ba(e,h,n,t);n&&Ta(h,t);let b=!1;if(t.isEnable("copyScrollbar")){const S=[(d=p.get("overflow-x"))==null?void 0:d[0],(l=p.get("overflow-y"))==null?void 0:l[0]];b=S.includes("scroll")||(S.includes("auto")||S.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const v=(u=p.get("text-transform"))==null?void 0:u[0],E=ln((f=p.get("font-family"))==null?void 0:f[0]),T=E?S=>{v==="uppercase"?S=S.toUpperCase():v==="lowercase"?S=S.toLowerCase():v==="capitalize"&&(S=S[0].toUpperCase()+S.substring(1)),E.forEach(x=>{let w=i.get(x);w||i.set(x,w=new Set),S.split("").forEach(M=>w.add(M))})}:void 0;return $a(e,h,b,t,T),wa(e,h),Me(e)||await vt(e,h,t,T),await(s==null?void 0:s(h)),h}const c=e.cloneNode(!1);return await vt(e,c,t),await(s==null?void 0:s(c)),c}function Aa(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function La(e){const{url:t,timeout:n,responseType:r,...o}=e,a=new AbortController,i=n?setTimeout(()=>a.abort(),n):void 0;return fetch(t,{signal:a.signal,...o}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(r){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(ra);default:return s.text()}}).finally(()=>clearTimeout(i))}function fe(e,t){const{url:n,requestType:r="text",responseType:o="text",imageDom:a}=t;let i=n;const{timeout:s,acceptOfImage:c,requests:d,fetchFn:l,fetch:{requestInit:u,bypassingCache:f,placeholderImage:h},font:p,workers:b,fontFamilies:v}=e;r==="image"&&(Ee||Xe)&&e.drawImageCount++;let E=d.get(n);if(!E){f&&f instanceof RegExp&&f.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const T=r.startsWith("font")&&p&&p.minify,S=new Set;T&&r.split(";")[1].split(",").forEach(_=>{v.has(_)&&v.get(_).forEach(L=>S.add(L))});const x=T&&S.size,w={url:i,timeout:s,responseType:x?"arrayBuffer":o,headers:r==="image"?{accept:c}:void 0,...u};E={type:r,resolve:void 0,reject:void 0,response:null},E.response=(async()=>{if(l&&r==="image"){const M=await l(n);if(M)return M}return!Ee&&n.startsWith("http")&&b.length?new Promise((M,_)=>{b[d.size&b.length-1].postMessage({rawUrl:n,...w}),E.resolve=M,E.reject=_}):La(w)})().catch(M=>{if(d.delete(n),r==="image"&&h)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof h=="string"?h:h(a);throw M}),d.set(n,E)}return E.response}async function mn(e,t,n,r){if(!pn(e))return e;for(const[o,a]of xa(e,t))try{const i=await fe(n,{url:a,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(Ca(o),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",o,i)}return e}function pn(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const gn=/url\((['"]?)([^'"]+?)\1\)/g;function xa(e,t){const n=[];return e.replace(gn,(r,o,a)=>(n.push([a,on(a,t)]),r)),n.filter(([r])=>!He(r))}function Ca(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Ia=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Da(e,t){return Ia.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((Ee||Xe)&&t.drawImageCount++,mn(r,null,t,!0).then(o=>{!o||r===o||e.setProperty(n,o,e.getPropertyPriority(n))}))}).filter(Boolean)}function Na(e,t){if(oe(e)){const n=e.currentSrc||e.src;if(!He(n))return[fe(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(Ee||Xe)&&t.drawImageCount++}else if(pe(e)&&!He(e.href.baseVal)){const n=e.href.baseVal;return[fe(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function _a(e,t){var s;const{ownerDocument:n,svgDefsElement:r}=t,o=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!o)return[];const[a,i]=o.split("#");if(i){const c=`#${i}`,d=t.shadowRoots.reduce((l,u)=>l!=null?l:u.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(a&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(d)return r==null||r.appendChild(d.cloneNode(!0)),[];if(a)return[fe(t,{url:a,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function yn(e,t){const{tasks:n}=t;G(e)&&((oe(e)||an(e))&&n.push(...Na(e,t)),Pr(e)&&n.push(..._a(e,t))),ue(e)&&n.push(...Da(e.style,t)),e.childNodes.forEach(r=>{yn(r,t)})}async function Ra(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:o,fontCssTexts:a,tasks:i,font:s}=t;if(!(!n||!r||!o.size))if(s&&s.cssText){const c=wt(s.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(h=>{try{return"cssRules"in h&&!!h.cssRules.length}catch(p){return t.log.warn(`Error while reading CSS rules from ${h.href}`,p),!1}}),d=n.implementation.createHTMLDocument(""),l=d.createElement("style");d.head.appendChild(l);const u=l.sheet;await Promise.all(c.flatMap(h=>Array.from(h.cssRules).map(async p=>{if(Br(p)){const b=p.href;let v="";try{v=await fe(t,{url:b,requestType:"text",responseType:"text"})}catch(T){t.log.warn(`Error fetch remote css import from ${b}`,T)}const E=v.replace(gn,(T,S,x)=>T.replace(x,on(x,b)));for(const T of Oa(E))try{u.insertRule(T,u.cssRules.length)}catch(S){t.log.warn("Error inserting rule from remote css import",{rule:T,error:S})}}}))),u.cssRules.length&&c.push(u);const f=[];c.forEach(h=>{Pe(h.cssRules,f)}),f.filter(h=>{var p;return Or(h)&&pn(h.style.getPropertyValue("src"))&&((p=ln(h.style.getPropertyValue("font-family")))==null?void 0:p.some(b=>o.has(b)))}).forEach(h=>{const p=h,b=a.get(p.cssText);b?r.appendChild(n.createTextNode(`${b}
`)):i.push(mn(p.cssText,p.parentStyleSheet?p.parentStyleSheet.href:null,t).then(v=>{v=wt(v,t),a.set(p.cssText,v),r.appendChild(n.createTextNode(`${v}
`))}))})}}const qa=/(\/\*[\s\S]*?\*\/)/g,bt=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Oa(e){if(e==null)return[];const t=[];let n=e.replace(qa,"");for(;;){const a=bt.exec(n);if(!a)break;t.push(a[0])}n=n.replace(bt,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let a=r.exec(n);if(a)o.lastIndex=r.lastIndex;else if(a=o.exec(n),a)r.lastIndex=o.lastIndex;else break;t.push(a[0])}return t}const Ba=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Ha=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function wt(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(Ha,o=>{for(;;){const[a,,i]=Ba.exec(o)||[];if(!i)return"";if(i===r)return`src: ${a};`}}):e}function Pe(e,t=[]){for(const n of Array.from(e))Hr(n)?t.push(...Pe(n.cssRules)):"cssRules"in n?Pe(n.cssRules,t):t.push(n);return t}const Pa=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Fa(e){return Pa.test(e.innerHTML)}async function Ua(e,t){const n=await Qe(e,t);if(G(n.node)&&pe(n.node)&&!Fa(n.node))return n.node;const{ownerDocument:r,log:o,tasks:a,svgStyleElement:i,svgDefsElement:s,svgStyles:c,font:d,progress:l,autoDestruct:u,onCloneNode:f,onEmbedNode:h,onCreateForeignObjectSvg:p}=n;o.time("clone node");const b=await Je(n.node,n,!0);if(i&&r){let x="";c.forEach((w,M)=>{x+=`${w.join(`,
`)} {
  ${M}
}
`}),i.appendChild(r.createTextNode(x))}o.timeEnd("clone node"),await(f==null?void 0:f(b)),d!==!1&&G(b)&&(o.time("embed web font"),await Ra(b,n),o.timeEnd("embed web font")),o.time("embed node"),yn(b,n);const v=a.length;let E=0;const T=async()=>{for(;;){const x=a.pop();if(!x)break;try{await x}catch(w){n.log.warn("Failed to run task",w)}l==null||l(++E,v)}};l==null||l(E,v),await Promise.all([...Array.from({length:4})].map(T)),o.timeEnd("embed node"),await(h==null?void 0:h(b));const S=ja(b,n);return s&&S.insertBefore(s,S.children[0]),i&&S.insertBefore(i,S.children[0]),u&&Aa(n),await(p==null?void 0:p(S)),S}function ja(e,t){const{width:n,height:r}=t,o=Zr(n,r,e.ownerDocument),a=o.ownerDocument.createElementNS(o.namespaceURI,"foreignObject");return a.setAttributeNS(null,"x","0%"),a.setAttributeNS(null,"y","0%"),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.append(e),o.appendChild(a),o}async function za(e,t){var i;const n=await Qe(e,t),r=await Ua(n),o=ea(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=dn(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(Le,"defs"),n.svgStyles.clear());const a=re(o,r.ownerDocument);return await da(a,n)}async function Wa(e,t){const n=await Qe(e,t),{log:r,type:o,quality:a,dpi:i}=n,s=await za(n);r.time("canvas to blob");const c=await ta(s,o,a);if(["image/png","image/jpeg"].includes(o)&&i){const d=await aa(c.slice(0,33));let l=new Uint8Array(d);return o==="image/png"?l=Nr(l,i):o==="image/jpeg"&&(l=xr(l,i)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:o})}return r.timeEnd("canvas to blob"),c}let U=null,kt=null;function X(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!U||!document.body.contains(U))&&(U=document.createElement("div"),U.id="app-toast",U.className="app-toast",U.setAttribute("role","status"),U.setAttribute("aria-live","polite"),document.body.appendChild(U)),U.textContent=n,U.offsetWidth,U.classList.add("visible"),clearTimeout(kt),kt=setTimeout(()=>{U&&U.classList.remove("visible")},t))}function Fe(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function Va(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function vn(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),o=Math.max(1,Math.round(r.width||e.offsetWidth||0)),a=Math.max(1,Math.round(r.height||e.offsetHeight||0)),s=await Wa(e,{width:o,height:a,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([s],t,{type:"image/png"});return{blob:s,file:c}}function bn(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Ue(e,{title:t="",text:n="",downloadName:r}={}){const o=r||e.name||"file";if(Va())try{const i=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}let a="";try{a=URL.createObjectURL(e)}catch{a=""}if(a)try{if(window.open(a,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(a)}catch{}},6e4),"opened"}catch{}try{if(bn(e,o),a)try{URL.revokeObjectURL(a)}catch{}return"downloaded"}catch{if(a)try{URL.revokeObjectURL(a)}catch{}return"failed"}}async function wn(e,t,{title:n="",text:r="",downloadName:o}={}){const a=o||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return bn(t,a),"downloaded"}catch{return"failed"}}function je(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&X(r)}function kn(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&X(n)}let be=null;function ze(e={}){return be&&be(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",o=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",a=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${o}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${a}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const c=u=>{s||(s=!0,be=null,n.classList.remove("visible"),document.removeEventListener("keydown",d),setTimeout(()=>n.remove(),200),t(u))},d=u=>{u.key==="Escape"?c(!1):u.key==="Enter"&&(u.preventDefault(),c(!0))};be=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",u=>{u.target===n&&c(!1)}),document.addEventListener("keydown",d);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const St=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Ya=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],De=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],$t=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],Et="M6 15l6-6 6 6",Tt="M6 9l6 6 6-6";async function Ga(e,t,n){const r=document.getElementById(e);if(!r)return;const o=new Date,a={year:Number.isInteger(t)?t:o.getFullYear(),month:Number.isInteger(n)?n:o.getMonth(),view:"days",expanded:!1,weekOnly:!1};let i=null,s=null,c=0,d=null;r.innerHTML=`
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
        </div>`;const l=r.querySelector("#calendar-content"),u=r.querySelector("#calMonth"),f=r.querySelectorAll(".view-btn"),h=r.querySelector("#calAddAll");f.forEach(m=>m.addEventListener("click",()=>{a.view=m.dataset.view,f.forEach(g=>{const y=g===m;g.classList.toggle("active",y),g.setAttribute("aria-pressed",y?"true":"false")}),_()})),r.querySelector("#calPrev").addEventListener("click",()=>p(-1)),r.querySelector("#calNext").addEventListener("click",()=>p(1)),h&&h.addEventListener("click",w);function p(m){let g=a.month+m,y=a.year;g<0?(g=11,y-=1):g>11&&(g=0,y+=1),a.month=g,a.year=y,a.expanded=!1,M()}function b(m){return String(m).padStart(2,"0")}function v(m,g){if(!Array.isArray(g)||!g.length)return!1;const y=Date.now();return g.some(k=>{const{time:$}=Qt(k);return Te(a.year,a.month,m,$).getTime()>y})}function E(){return!i||!i.days?!1:Object.keys(i.days).some(m=>{const g=i.days[m];return g&&v(Number(m),g.services)})}function T(){const m=[];if(!i||!i.days)return m;const g=new Date,y=new Date(g.getFullYear(),g.getMonth(),g.getDate()).getTime();return Object.keys(i.days).map(Number).sort((k,$)=>k-$).forEach(k=>{if(new Date(a.year,a.month,k).getTime()<y)return;const A=i.days[k];A&&Array.isArray(A.services)&&A.services.length&&m.push(...mt(a.year,a.month,k,A.services))}),m}function S(m,g,y){return`<button type="button" class="icon-btn ${m}" data-alarm-day="${g}" title="Добавить в календарь" aria-label="${y||"Добавить в календарь"}">${Xt}</button>`}async function x(m,g){const y=i&&i.days?i.days[m]:null;if(!y||!Array.isArray(y.services)||!y.services.length)return;const k=mt(a.year,a.month,m,y.services);if(!(!k.length||!await ze())){g&&(g.disabled=!0);try{const A=Be(k),D=`sluzhba-${a.year}-${b(a.month+1)}-${b(m)}.ics`,O=Fe(A,D),C=await Ue(O,{title:"Богослужение",text:"Богослужение",downloadName:D});je(C,{calendar:!0})}catch(A){console.error("[Calendar] Не удалось собрать .ics дня:",A),X("Не удалось сохранить файл")}finally{g&&(g.disabled=!1)}}}async function w(){const m=T();if(!(!m.length||!await ze())){h&&(h.disabled=!0);try{const y=Be(m),k=`raspisanie-${a.year}-${b(a.month+1)}.ics`,$=Fe(y,k),A=await Ue($,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:k});je(A,{calendar:!0})}catch(y){console.error("[Calendar] Не удалось собрать .ics месяца:",y),X("Не удалось сохранить файл")}finally{h&&(h.disabled=!E())}}}async function M(){if(l.innerHTML='<p class="cal-loading">Загрузка…</p>',u.textContent=`${$t[a.month]} ${a.year}`,i=await Oe(a.year,a.month),i&&i.month&&(u.textContent=i.month),h&&(h.disabled=!E()),i&&i.days)if(d!=null){const m=new Date(a.year,a.month+1,0).getDate();s=Math.min(Math.max(1,d),m),d=null}else{const m=new Date;if(m.getFullYear()===a.year&&m.getMonth()===a.month)s=m.getDate();else{const y=Object.keys(i.days).map(Number).sort((k,$)=>k-$);s=y.length?y[0]:1}}else s=null;_()}function _(){if(!i||!i.days){l.innerHTML=`<div class="cal-empty">Расписание на ${$t[a.month].toLowerCase()} ${a.year} пока не опубликовано.</div>`;return}a.view==="days"?st():_n()}function L(){return!!(window.matchMedia&&window.matchMedia("(max-width: 767px)").matches)}function N(m=!0){const g=l.querySelector(".calendar-grid-with-weeks");if(!g)return;const y=g.querySelector(".calendar-weeks-viewport"),k=g.querySelector(".calendar-weeks"),$=k&&k.children[c];if(!y||!k||!$)return;if(!L()){y.style.height="",k.style.transform="";return}const A=a.weekOnly;if(!A&&!m){y.style.height="",k.style.transform="";return}const D=A?$.offsetHeight:k.offsetHeight;m||(y.style.transition="none"),m&&A&&!y.style.height&&(y.style.height=`${k.offsetHeight}px`,y.getBoundingClientRect()),y.style.height=`${D}px`,k.style.transform=`translateY(${A?-$.offsetTop:0}px)`,m||requestAnimationFrame(()=>{y.style.transition=""})}function q(m){if(m===a.weekOnly)return;a.weekOnly=m;const g=l.querySelector(".calendar-grid-with-weeks");g&&g.classList.toggle("is-week",m);const y=l.querySelector("#calWeekToggle");if(y){y.setAttribute("aria-expanded",m?"false":"true"),y.setAttribute("aria-label",m?"Показать весь месяц":"Свернуть календарь до недели");const k=y.querySelector(".cal-week-toggle-icon path");k&&k.setAttribute("d",m?Tt:Et)}N(!0)}function H(m){const k=(7-new Date(a.year,a.month,m).getDay())%7;return m+k}function ge(m){const g=ye(H(m));return g?g.replace("-я",""):""}function ye(m){if(!i.weeks)return"";const g=i.weeks[m];if(!g)return"";const y=g.match(/(\d+)-я/);return y?`${y[1]}-я`:""}function In(m){if(!i.weeks)return"";const g=i.weeks[H(m)];return g?g.replace(/^Неделя(?=\s|$)/,"Седмица"):""}function Dn(){var k;const m=new Date;if(m.getFullYear()!==a.year||m.getMonth()!==a.month)return null;const g=Object.keys(i.days).map(Number).filter($=>Array.isArray(i.days[$].services)&&i.days[$].services.length).sort(($,A)=>$-A);if(!g.length)return null;const y=m.getDate();return g.includes(y)?y:(k=g.find($=>$>y))!=null?k:g[g.length-1]}function Nn(m,g){const k=new Date(a.year,a.month,m).getDay();let $="day-cell";(k===0||k===6)&&($+=" weekend"),k===0&&($+=" sunday");const A=i.days[m];A&&A.type==="feast"&&($+=" feast-day"),m===g&&($+=" today"),s===m&&($+=" selected");let D=`<div class="${$}" data-day="${m}">`;return D+=`<div class="day-number">${m}</div>`,A&&A.services&&(D+='<div class="day-services">',A.services.forEach(O=>{let C="dot-default",I="М";O.includes("Литургия")?(C="dot-liturgy",I="Л"):O.includes("Всенощное")?(C="dot-vigil",I="В"):O.includes("Заупокойная")&&(C="dot-default",I="З");const B=O.match(/\d{1,2}:\d{2}/),P=B?B[0]:"";D+=`<div class="service-item"><span class="dot ${C}"></span><span class="service-time">${P}<span class="service-abbr"> ${I}</span></span></div>`}),D+="</div>"),D+="</div>",D}function _n(){const m=a.year,g=a.month,y=new Date(m,g+1,0).getDate(),k=new Date(m,g,1).getDay(),$=k===0?6:k-1,A=new Date,D=A.getFullYear()===m&&A.getMonth()===g?A.getDate():null,O=St.map((R,z)=>`<div class="weekday${z>=5?" weekend":""}">${R}</div>`).join(""),C=$+y,I=Math.ceil(C/7),B=new Date(m,g,0).getDate();let P="";for(let R=0;R<I;R++){let z="";for(let W=0;W<7;W++){const F=R*7+W-$+1;if(F>=1&&F<=y)z+=Nn(F,D);else{const xe=F<1?-1:1,se=F<1?B+F:F-y,Q=new Date(m,g+xe,se),te=`Перейти к ${se} ${De[Q.getMonth()]} ${Q.getFullYear()}`;z+=`<div class="day-cell day-cell--other" data-month-shift="${xe}" role="button" tabindex="0" aria-label="${te}"><div class="day-number">${se}</div></div>`}}P+=`<div class="calendar-week">${z}</div>`}c=s?Math.floor(($+s-1)/7):0,l.innerHTML=`
            <div class="cal-month-view-single">
                <div class="cal-month-main">
                    <div class="calendar-grid-with-weeks${a.weekOnly?" is-week":""}">
                        <div class="calendar-weekdays">${O}</div>
                        <div class="calendar-weeks-viewport">
                            <div class="calendar-weeks">${P}</div>
                        </div>
                    </div>
                    <button class="cal-week-toggle" type="button" id="calWeekToggle"
                            aria-expanded="${a.weekOnly?"false":"true"}"
                            aria-label="${a.weekOnly?"Показать весь месяц":"Свернуть календарь до недели"}">
                        <svg class="cal-week-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                             stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"
                             aria-hidden="true" focusable="false">
                            <path d="${a.weekOnly?Tt:Et}"></path>
                        </svg>
                    </button>
                </div>
                <aside class="cal-day-aside" id="selected-day-card-container"></aside>
            </div>`,at(l.querySelector("#selected-day-card-container")),tt();const V=l.querySelector(".calendar-weeks");V&&V.children[c]&&V.children[c].classList.add("is-active"),l.querySelectorAll(".day-cell[data-day]").forEach(R=>{R.addEventListener("click",()=>{rt(parseInt(R.dataset.day,10))})});const J=l.querySelector(".calendar-weeks-viewport");J&&J.addEventListener("transitionend",R=>{R.propertyName==="height"&&!a.weekOnly&&(J.style.height="")}),N(!1);const j=l.querySelector("#calWeekToggle");j&&j.addEventListener("click",()=>q(!a.weekOnly)),l.querySelectorAll(".day-cell--other[data-month-shift]").forEach(R=>{const z=Number(R.dataset.monthShift),W=()=>p(z);R.addEventListener("click",W),R.addEventListener("keydown",F=>{(F.key==="Enter"||F.key===" ")&&(F.preventDefault(),W())})})}function tt(){const m=l.querySelector("#selected-day-card-container");if(!m)return;const g=m.querySelector(".selected-day-card")||m;let y=0,k=0,$=!1;const A=C=>{if(C.touches.length!==1)return;const I=C.touches[0];y=I.clientX,k=I.clientY,$=!0},D=C=>{if(!$||C.touches.length!==1)return;const I=C.touches[0],B=I.clientX-y,P=I.clientY-k;Math.abs(P)>Math.abs(B)&&Math.abs(P)>10&&($=!1)},O=C=>{if(!$)return;$=!1;const I=C.changedTouches[0];if(!I)return;const B=I.clientX-y,P=I.clientY-k;if(Math.abs(B)<40||Math.abs(B)<Math.abs(P)*1.2)return;const V=C.target;V&&V.closest&&V.closest("a, button")||(B<0?nt(1):nt(-1))};g.addEventListener("touchstart",A,{passive:!0}),g.addEventListener("touchmove",D,{passive:!0}),g.addEventListener("touchend",O),g.addEventListener("touchcancel",()=>{$=!1})}function nt(m){if(!i||!i.days)return;const g=new Date(a.year,a.month+1,0).getDate(),k=(s!=null?s:1)+m;if(k>=1&&k<=g){rt(k);return}const $=new Date(a.year,a.month+m,1),A=$.getFullYear(),D=$.getMonth(),O=new Date(A,D+1,0).getDate();d=m>0?1:O;let I=a.month+m,B=a.year;I<0?(I=11,B-=1):I>11&&(I=0,B+=1),a.month=I,a.year=B,a.expanded=!1,M()}function rt(m){if(!i||!i.days)return;s=m,l.querySelectorAll(".day-cell[data-day]").forEach($=>{$.classList.toggle("selected",Number($.dataset.day)===m)});const g=l.querySelector(".calendar-weeks"),y=l.querySelector(`.day-cell[data-day="${m}"]`),k=y?y.closest(".calendar-week"):null;if(g&&k){const $=Array.prototype.indexOf.call(g.children,k);$>=0&&$!==c&&(c=$,[...g.children].forEach((A,D)=>A.classList.toggle("is-active",D===$)),N(!1))}at(l.querySelector("#selected-day-card-container")),tt()}function at(m,{animate:g=!0}={}){const y=s!=null?i.days[s]:null;let k=m.querySelector(".selected-day-card");const $=!k;k||(k=document.createElement("div"),k.className="selected-day-card");let A="";if(!y)A=`
                <div class="card-empty">
                    <p><strong>В этот день богослужений в храме нет.</strong></p>
                    <p>Можно помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer">молитвослов Азбука веры</a>).</p>
                </div>`;else{const D=new Date(a.year,a.month,s);let O="";Array.isArray(y.services)&&y.services.forEach(j=>{const R=j.match(/\d{1,2}:\d{2}/),z=R?R[0]:"",W=(R?j.replace(R[0],""):j).trim();O+=`
                        <div class="card-service-item">
                            <span class="dot ${ot(j)}"></span>
                            <span class="card-service-name">${W}</span>
                            ${z?`<span class="card-service-time">${z}</span>`:""}
                        </div>`});const C=ge(s)?`Неделя ${ge(s)}-я`:"",I=C?`<div class="card-week">${C}</div>`:"",B=y.saint?`<div class="card-saint">${y.saint}</div>`:"";let P="";y.notes&&y.notes.length>0&&(P=`<div class="card-notes">${y.notes.map(j=>`<p>${j}</p>`).join("")}</div>`);const J=v(s,y.services)?S("card-alarm-btn",s,"Добавить службы дня в календарь"):"";A=`
                <div class="card-header">
                    <div class="card-header-main">
                        <div class="card-date">${s} ${De[a.month]}</div>
                        <div class="card-weekday">${Ya[D.getDay()]}</div>
                    </div>
                    ${J}
                </div>
                <div class="card-body">
                    <div class="card-services">${O}</div>
                    ${I}
                    ${B}
                    ${P}
                </div>`}k.innerHTML=A,k.querySelectorAll(".card-alarm-btn").forEach(D=>{D.addEventListener("click",()=>x(Number(D.dataset.alarmDay),D))}),$&&(m.innerHTML="",m.appendChild(k)),g?k.classList.contains("visible")||requestAnimationFrame(()=>k.classList.add("visible")):k.classList.add("visible")}function ot(m){return m.includes("Литургия")?"dot-liturgy":m.includes("Всенощное")?"dot-vigil":"dot-default"}const Rn=7;function st(){const m=new Date(a.year,a.month+1,0).getDate(),g=Dn(),y=Object.keys(i.days).map(Number).filter(C=>C>=1&&C<=m).sort((C,I)=>C-I),k=y.length>Rn,$=new Date,A=new Date($.getFullYear(),$.getMonth(),$.getDate());let D=`<div class="schedule-list${a.expanded?" is-expanded":""}">`;y.forEach(C=>{const I=i.days[C];if(!I)return;const B=new Date(a.year,a.month,C),P=St[(B.getDay()+6)%7],V=I.type==="feast",J=B.getDay()===0,j=C===g,R=In(C),z=B<A,W=Array.isArray(I.services)?I.services:[],F=W.map(te=>{const ve=te.match(/\d{1,2}:\d{2}/),ct=ve?ve[0]:"",qn=(ve?te.replace(ve[0],""):te).trim();return`
                    <div class="schedule-service">
                        <span class="dot ${ot(te)}"></span>
                        <span class="schedule-service-name">${qn}</span>
                        ${ct?`<span class="schedule-service-time">${ct}</span>`:""}
                    </div>`}).join(""),se=v(C,W)?S("schedule-alarm-btn",C,`Добавить службы ${C} ${De[a.month]} в календарь`):"",Q=["schedule-row"];V&&Q.push("feast-day"),J&&Q.push("sunday"),j?Q.push("current-day"):z&&Q.push("is-past"),D+=`
                <div class="${Q.join(" ")}" data-day="${C}"${j?' aria-current="date"':""}>
                    <div class="schedule-day">
                        <span class="schedule-date">${String(C).padStart(2,"0")}</span>
                        <span class="schedule-weekday">(${P})</span>
                        ${se}
                    </div>
                    <div class="schedule-saints">
                        ${R?`<div class="schedule-week">${R}</div>`:""}
                        ${I.saint||""}
                    </div>
                    <div class="schedule-services">${F}</div>
                </div>`}),D+="</div>",k&&(D+=`
                <div class="schedule-actions">
                    <button class="schedule-expand-btn" type="button" id="scheduleExpand" aria-expanded="${a.expanded}">
                        ${a.expanded?"Свернуть":"Показать весь список"}
                    </button>
                </div>`),l.innerHTML=D;const O=l.querySelector("#scheduleExpand");O&&O.addEventListener("click",()=>{a.expanded=!a.expanded,st()}),l.querySelectorAll(".schedule-alarm-btn").forEach(C=>{C.addEventListener("click",I=>{I.stopPropagation(),x(Number(C.dataset.alarmDay),C)})}),requestAnimationFrame(it)}function it(){if(a.view!=="days"||a.expanded)return;const m=l.querySelector(".schedule-list"),g=l.querySelector(".schedule-row.current-day");if(!m||!g)return;const y=m.getBoundingClientRect(),k=window.innerHeight||document.documentElement.clientHeight;if(!y.height||y.top>=k||y.bottom<=0)return;const $=g.getBoundingClientRect(),A=$.top-y.top+m.scrollTop-(m.clientHeight-$.height)/2,D=Math.max(0,m.scrollHeight-m.clientHeight),O=!(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);m.scrollTo({top:Math.max(0,Math.min(A,D)),behavior:O?"smooth":"auto"})}typeof IntersectionObserver!="undefined"&&new IntersectionObserver(g=>{g.some(y=>y.isIntersecting)&&requestAnimationFrame(it)},{threshold:.15}).observe(r),M()}async function Ka(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const d=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(n=d[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const r="toprotor@protonmail.com",o=encodeURIComponent("Предложение по улучшению сайта храма"),a=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(Vt("./assets/icons/contacts-icons.svg","icon-vk"))})}const Xa={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Mt=50;async function Qa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Kn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,o)=>{const a=Xa[r.id]||"";return`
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
                        ${Za(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Ja(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".history-period"),a=r.closest(".history-period-media");a&&a.remove(),o&&o.classList.add("history-period--no-media")})})}}function Ja(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),o=e.querySelector('[data-stage-nav="next"]');let a=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;a=s,t.forEach((d,l)=>{const u=l===s;d.classList.toggle("active",u),d.setAttribute("aria-pressed",u?"true":"false")}),n.forEach((d,l)=>{d.hidden=l!==s}),r&&(r.disabled=s===0),o&&(o.disabled=s===n.length-1);const c=t[s];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,c)=>{s.addEventListener("click",()=>i(c))}),r&&r.addEventListener("click",()=>i(a-1)),o&&o.addEventListener("click",()=>i(a+1)),r&&(r.disabled=a===0),o&&(o.disabled=a===n.length-1),n.forEach(s=>{let c=null,d=null;s.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,d=null;return}c=l.touches[0].clientX,d=l.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",l=>{if(c===null)return;const u=l.changedTouches&&l.changedTouches[0],f=u?u.clientX-c:0,h=u?u.clientY-d:0;c=null,d=null,!(Math.abs(h)>Math.abs(f))&&(f<=-Mt?i(a+1):f>=Mt&&i(a-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{c=null,d=null},{passive:!0})})}function Za(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function eo(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await er(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(a=>/настоятел/i.test(a.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${to(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${no(r)}
            </div>
        </article>
    `;const o=e.querySelector(".rector-photo img");o&&o.addEventListener("error",()=>{const a=document.createElement("div");a.className="rector-photo rector-photo--placeholder",a.textContent="✥";const i=o.closest(".rector-photo");i&&i.replaceWith(a)})}function to(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function no(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function ro(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Xn(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((o,a)=>(o.level||0)-(a.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(oo).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(o=>{o.addEventListener("error",()=>{const a=o.closest(".hierarchy-step-photo");a&&a.remove()})})}function ao(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function oo(e){const t=ao(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function so(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Qn(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],o=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const a=io(t.image);e.innerHTML=`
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),o=t.querySelector(".church-screen-content"),a=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const d=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){d();return}c.addEventListener("error",d)});const i=()=>{r.hidden=!0,n.hidden=!1,delete o.dataset.tab,o.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=c=>{const d=lo[c];d&&(n.hidden=!0,r.hidden=!1,o.dataset.tab=c,o.innerHTML="",d(o),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>s(c.dataset.section))}),a.addEventListener("click",i)}async function ho(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ye(),jt()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const o=r&&r.schedule_info,a=o&&o.title?String(o.title):"",i=o&&Array.isArray(o.items)?o.items.filter(c=>c&&(c.name||c.time)):[];a&&i.length&&`${a}${i.map(c=>{const d=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${d}${d&&l?" — ":""}${l}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function fo(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(o=>o&&typeof o.url=="string"&&o.url.trim()).map(o=>({label:typeof o.label=="string"&&o.label.trim()?o.label.trim():"Открыть 3D-тур",url:o.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function mo(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Ye(),jt()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const o=n.working_hours.map(w=>`<li>${w}</li>`).join(""),a=r&&r.schedule_info,i=a&&a.title?String(a.title):"",s=a&&Array.isArray(a.items)?a.items.filter(w=>w&&(w.name||w.time)):[],c=i&&s.length?`<div class="contacts-schedule-info">
                                <h3 class="contacts-schedule-title">${i}</h3>
                                <ul class="contacts-schedule-list">
                                    ${s.map(w=>{const M=w.name?`<strong>${w.name}</strong>`:"",_=w.time?String(w.time):"";return`<li class="contacts-schedule-item">${M}${M&&_?" — ":""}${_}</li>`}).join("")}
                                </ul>
                            </div>`:"",d="55.828678, 38.201837",[l,u]=d.split(",").map(w=>w.trim()),f=[{label:"Яндекс.Карты",url:`https://yandex.ru/maps/?rtext=~${d}&rtt=auto`},{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${d}`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${u},${l}`}],h=fo(n),p=`
                        <div class="action-menu" id="directionsMenu">
                            <p class="action-menu-title">Как добраться</p>
                            <p class="action-menu-text action-route">${n.directions}</p>
                            <div class="action-options">
                                ${f.map(w=>`<a href="${w.url}" target="_blank" rel="noopener" class="action-option">${w.label}</a>`).join("")}
                            </div>
                        </div>`,b=h?`
                        <div class="action-menu" id="tourMenu">
                            <p class="action-menu-title">${h.title}</p>
                            <p class="action-menu-text">${h.description}</p>
                            <div class="action-options">
                                ${h.links.map(w=>`<a href="${w.url}" target="_blank" rel="noopener" class="action-option">${w.label}</a>`).join("")}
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
                            <ul class="info-hours">${o}</ul>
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
    `;const v="./assets/icons/contacts-icons.svg",E=document.getElementById("social-vk");E&&E.appendChild(Vt(v,"icon-vk","icon-social-small"));const T=t.querySelector(".contacts-actions"),S=Array.from(t.querySelectorAll(".action-btn")),x=(w=null)=>{S.forEach(M=>{if(M===w)return;const _=document.getElementById(M.getAttribute("aria-controls"));_&&_.classList.remove("open"),M.classList.remove("is-open"),M.setAttribute("aria-expanded","false")})};S.forEach(w=>{const M=document.getElementById(w.getAttribute("aria-controls"));M&&w.addEventListener("click",_=>{_.stopPropagation();const L=!M.classList.contains("open");x(w),M.classList.toggle("open",L),w.classList.toggle("is-open",L),w.setAttribute("aria-expanded",String(L))})}),T&&document.addEventListener("click",w=>{T.contains(w.target)||x()}),document.addEventListener("keydown",w=>{w.key==="Escape"&&x()})}function We(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(s=>`<li>${s}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const o=n.querySelector(".modal-close"),a=n.querySelector(".info-btn"),i=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};o.addEventListener("click",i),a.addEventListener("click",i),n.addEventListener("click",s=>{s.target===n&&i()})}function po(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function go(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return po(t)}async function Sn(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const o=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([o]),!0}catch{}return go(r)}const Z={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},yo="Скопировано",At=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Kt}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Сохранить как фото" aria-label="Сохранить цитату как фото">
            ${Gt}
        </button>
    </div>`;async function vo(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=s=>{var c,d;(c=s.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>bo(s,n)),(d=s.querySelector(".quote-share-btn"))==null||d.addEventListener("click",()=>ko(s))},o=s=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${At}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},r(c))},a=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${At}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${Z.text}</blockquote>
                <cite class="quote-fallback-source">${Z.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:Z.text,link:Z.link,title:Z.source}},r(s))};let i=null;try{i=await rr()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?o(i):a()}function bo(e,t){const n=wo(e,t),r=`<blockquote>${Lt(n.text)}</blockquote><p><em>${Lt(n.source)}</em></p>`,o=`> ${n.text}

_${n.source}_`;Sn(r,o).then(a=>{X(a?yo:"Не удалось скопировать")})}function wo(e,t){if(t&&t.isFallback)return{text:Z.text,source:Z.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",o="";if(n){const a=Array.from(n.children).filter(i=>(i.innerText||"").trim());a.length>=2?(r=a[0].innerText.trim(),o=a.slice(1).map(i=>i.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!o){const a=t&&t.data&&t.data.title;o=a&&a.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:o}}function Lt(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function ko(e){const t=e.querySelector(".quote-share-btn");t&&(t.disabled=!0);try{const{blob:n,file:r}=await vn(e,{filename:"цитата-дня.png"}),o=await wn(r,n,{title:"Цитата дня",text:"Цитата дня",downloadName:"цитата-дня.png"});kn(o)}catch(n){console.error("[Quote] Не удалось сделать скриншот:",n),X("Не удалось создать картинку")}finally{t&&(t.disabled=!1)}}function So(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function $n(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:o="",showButton:a=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||So(t.html,null),c=a&&!!s;return e.innerHTML=`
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
    `,!0}function En(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Tn(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:o="",text:a="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,d=!!(o||a),l=d?`
            <div class="azbyka-text azbyka-fallback">
                ${o?`<h3 class="azbyka-fallback-title">${o}</h3>`:""}
                ${a?`<p class="azbyka-fallback-text">${a}</p>`:""}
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
    `}const Ne="Вопрос дня",xt={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function $o(e){const t=document.getElementById(e);if(!t)return;En(t,Ne);let n=null;try{n=await ar()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){Tn(t,{label:Ne,modifier:"azbyka-question",heading:xt.heading,text:xt.text});return}$n(t,n,{label:Ne,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const _e="Термин дня",Ct={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Eo(e){const t=document.getElementById(e);if(!t)return;En(t,_e);let n=null;try{n=await or()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){Tn(t,{label:_e,modifier:"azbyka-term",heading:Ct.heading,text:Ct.text});return}$n(t,n,{label:_e,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const To="https://azbyka.ru/days/widgets/presentations.json",Ze="Святые дня",Mo=12e3;async function Ao(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${Ze}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await Lo(Mo),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");xo(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),Co(t)}}}async function Lo(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),o=await fetch(`${To}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!o.ok)throw new Error(`HTTP ${o.status}`);return await o.json()}finally{clearTimeout(n)}}function xo(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],o=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${Ze}</div>
        <div class="azbyka-saints-body">
            ${o?`<div class="days-image">${o}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(a=>{a.target||(a.target="_blank",a.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(a=>{if(a.style.width="",a.style.height="",a.style.maxWidth="",a.removeAttribute("width"),a.removeAttribute("height"),!a.alt){const i=a.closest("a");a.alt=i&&i.title||"Икона святого дня"}a.loading="lazy",a.decoding="async"})}function Co(e){e.innerHTML=`
        <div class="azbyka-label">${Ze}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function Io(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function Do(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function No(e){const i=[],s=e.length;let c=0,d=128,l=72,u=e.lastIndexOf("-");u<0&&(u=0);for(let f=0;f<u;f++){const h=e.charCodeAt(f);if(h>=128)throw new Error("bad punycode");i.push(h)}for(let f=u>0?u+1:0;f<s;){const h=c;let p=1;for(let v=36;;v+=36){if(f>=s)throw new Error("bad punycode");const E=Io(e.charCodeAt(f++));if(E<0)throw new Error("bad punycode digit");c+=E*p;const T=v<=l?1:v>=l+26?26:v-l;if(E<T)break;p*=36-T}const b=i.length+1;l=Do(c-h,b,h===0),d+=Math.floor(c/b),c%=b,i.splice(c,0,d),c++}return i.map(f=>String.fromCodePoint(f)).join("")}function _o(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return No(t.slice(4))}catch{return t}}).join(".")}function Ro(){try{const e=location.origin,t=location.hostname,n=_o(t),r=e.replace(`://${t}`,`://${n}`),o=`${location.pathname}#services`;return{href:`${e}${o}`,display:`${r}${o}`}}catch{return{href:"#services",display:"#services"}}}const qo=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Oo=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Bo(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function Ho(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Bo(r)}`}const Po="Скопировано";function we(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Fo(e,t){const{href:n,display:r}=Ro(),o=e.map(d=>{const l=we(d.time||"—:—"),u=we(d.name||"Богослужение");return`<li>${l} — ${u}</li>`}).join(""),a=e.map(d=>{const l=d.time||"—:—",u=d.name||"Богослужение";return`• ${l} — ${u}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${we(t)}</strong></p><ul>${o}</ul></blockquote><p>Открыть календарь: <a href="${n}">${we(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${a}

Открыть календарь: ${r}`;return{html:s,plain:c}}let le=null;function Uo(e,t,n){le&&(clearTimeout(le),le=null);let r=null;if(t.forEach(d=>{const l=String(d.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const u=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||u>r)&&(r=u)}),r===null)return;const o=Math.floor(r/60),a=r%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,o,a,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const c=Math.min(s+1e3,1440*60*1e3);le=setTimeout(()=>{le=null,Mn(e)},c)}async function Mn(e){var c,d,l;const t=document.getElementById(e);if(!t)return;const n=await zt(1);if(!n.length){t.innerHTML="";return}const r=n[0],o=`${Oo[r.date.getDay()]}, ${r.day} ${qo[r.monthIndex]||""}`,a=Ho(r.date),i=n.map(u=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${u.time||"—:—"}</span>
            <span class="mob-svc-name">${u.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${Kt}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${Gt}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Xt}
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
    `;const s=t.querySelector(".mob-nearest");(c=s.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:u,plain:f}=Fo(n,o);Sn(u,f).then(h=>{X(h?Po:"Не удалось скопировать")})}),(d=s.querySelector(".mob-photo-btn"))==null||d.addEventListener("click",async u=>{const f=u.currentTarget;f.disabled=!0;try{const{blob:h,file:p}=await vn(s,{filename:"ближайшая-служба.png"}),b=await wn(p,h,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});kn(b)}catch(h){console.error("[Nearest] Не удалось сделать скриншот:",h),X("Не удалось создать картинку")}finally{f.disabled=!1}}),(l=s.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async u=>{const f=u.currentTarget,h=r.date.getFullYear(),p=n.map((v,E)=>({year:h,monthIndex:v.monthIndex,day:v.day,time:v.time,name:v.name||"Богослужение",index:E}));if(!(!p.length||!await ze())){f.disabled=!0;try{const v=Be(p),E=`sluzhba-${h}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,T=Fe(v,E),S=await Ue(T,{title:"Богослужение",text:"Богослужение",downloadName:E});je(S,{calendar:!0})}catch(v){console.error("[Nearest] Не удалось собрать .ics:",v),X("Не удалось сохранить файл")}finally{f.disabled=!1}}}),Uo(e,n,r)}const jo={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},zo="Все";async function Wo(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';const r=(await Gn()||[]).filter(u=>u&&u.src&&!u.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const o=[],a={};r.forEach(u=>{const f=u.category;!f||o.includes(f)||(o.push(f),a[f]=u.categoryLabel||jo[f]||f.replace(/_/g," "))});let i="all";t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>

            ${o.length?`
                <div class="gallery-filters" role="group" aria-label="Фильтр по разделам">
                    ${It("all",zo,r.length,!0)}
                    ${o.map(u=>It(u,a[u],r.filter(f=>f.category===u).length)).join("")}
                </div>`:""}

            <div class="gallery-grid">
                ${r.map(Vo).join("")}
            </div>

            <p class="gallery-empty" data-gallery-empty hidden>В этом разделе фотографий пока нет.</p>
        </div>
    `;const s=t.querySelector(".gallery-grid"),c=t.querySelector(".gallery-filters"),d=t.querySelector("[data-gallery-empty]"),l=()=>i==="all"?r:r.filter(u=>u.category===i);Yo({filters:c,grid:s,empty:d,getVisiblePhotos:l,setActiveCategory:u=>{i=u}}),Go(t),Ko({grid:s,photos:r,getVisiblePhotos:l})}function It(e,t,n,r=!1){return`
        <button type="button" class="gallery-filter${r?" active":""}"
                data-category="${e}" aria-pressed="${r?"true":"false"}">
            ${t} <span class="gallery-filter-count">${n}</span>
        </button>`}function Vo(e,t){const n=e.alt||"";return`
        <button type="button" class="gallery-item" data-category="${e.category||""}" data-index="${t}"
                aria-label="${n||"Открыть фотографию"}">
            <img src="${e.src}" alt="${n}" loading="lazy">
        </button>`}function Yo({filters:e,grid:t,empty:n,getVisiblePhotos:r,setActiveCategory:o}){e&&e.addEventListener("click",a=>{const i=a.target.closest(".gallery-filter");if(!i)return;const s=i.dataset.category||"all";o(s),e.querySelectorAll(".gallery-filter").forEach(c=>{const d=c===i;c.classList.toggle("active",d),c.setAttribute("aria-pressed",d?"true":"false")}),t.querySelectorAll(".gallery-item").forEach(c=>{const d=s==="all"||c.dataset.category===s;c.hidden=!d}),n&&(n.hidden=r().length>0)})}function Go(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),o=document.createElement("span");o.className="gallery-item-placeholder",o.textContent="✥",t.replaceWith(o),r&&(r.dataset.broken="1",r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function Ko({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const o=r.querySelector(".gallery-lightbox-stage"),a=r.querySelector(".gallery-lightbox-img"),i=r.querySelector(".gallery-lightbox-caption"),s=r.querySelector(".gallery-lightbox-thumbs"),c=r.querySelector(".gallery-lightbox-close"),d=r.querySelector('[data-dir="prev"]'),l=r.querySelector('[data-dir="next"]');let u=[],f=0,h=!1,p=null,b=0;const v=()=>{s.innerHTML=u.map((L,N)=>{const H=L.alt||""||`Фото ${N+1} из ${u.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${N}"
                        aria-label="${H}">
                    <img src="${L.src}" alt="" loading="lazy">
                </button>`}).join("")},E=(L="smooth")=>{const N=s.querySelectorAll(".gallery-lightbox-thumb");N.forEach((H,ge)=>{const ye=ge===f;H.classList.toggle("active",ye),ye?H.setAttribute("aria-current","true"):H.removeAttribute("aria-current")});const q=N[f];q&&typeof q.scrollIntoView=="function"&&q.scrollIntoView({behavior:L,inline:"center",block:"nearest"})},T=({scroll:L="smooth"}={})=>{const N=u[f];if(!N)return;a.src=N.src;const q=N.alt||"";a.alt=q,i.textContent=q,i.hidden=!q;const H=u.length>1;d.hidden=!H,l.hidden=!H,s.hidden=!H,E(L)},S=L=>{u.length<=1||(f=(f+L+u.length)%u.length,T({scroll:"smooth"}))},x=(L,N)=>{u=n(),u.length&&(f=u.indexOf(t[L]),f<0&&(f=0),p=N||null,r.hidden=!1,h=!0,document.body.classList.add("gallery-lightbox-open"),v(),T({scroll:"auto"}),c.focus({preventScroll:!0}))},w=()=>{h&&(r.hidden=!0,h=!1,a.removeAttribute("src"),document.body.classList.remove("gallery-lightbox-open"),p&&document.contains(p)&&p.focus({preventScroll:!0}),p=null)};e.addEventListener("click",L=>{const N=L.target.closest(".gallery-item");if(!N||N.dataset.broken==="1")return;const q=Number(N.dataset.index);Number.isInteger(q)&&x(q,N)}),s.addEventListener("click",L=>{const N=L.target.closest(".gallery-lightbox-thumb");if(!N)return;const q=Number(N.dataset.thumbIndex);!Number.isInteger(q)||q===f||(f=q,T({scroll:"smooth"}))}),c.addEventListener("click",w),d.addEventListener("click",()=>S(-1)),l.addEventListener("click",()=>S(1)),r.addEventListener("click",L=>{Date.now()-b<350||(L.target===r||L.target===o)&&w()});let M=null,_=null;o.addEventListener("touchstart",L=>{L.touches.length===1&&(M=L.touches[0].clientX,_=L.touches[0].clientY)},{passive:!0}),o.addEventListener("touchend",L=>{if(M===null)return;const N=L.changedTouches[0],q=N.clientX-M,H=N.clientY-_;M=null,_=null,!(Math.abs(q)<40||Math.abs(q)<=Math.abs(H))&&(b=Date.now(),S(q<0?1:-1))},{passive:!0}),document.addEventListener("keydown",L=>{h&&(L.key==="Escape"?w():L.key==="ArrowLeft"?S(-1):L.key==="ArrowRight"&&S(1))})}const Dt="install_prompt_shown";function Xo(e){try{return localStorage.getItem(e)}catch{return null}}function Qo(e,t){try{localStorage.setItem(e,t)}catch{}}function Jo(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Xo(Dt))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let o=null,a=null,i=!1;const s=document.createElement("div");s.className="install-prompt",document.body.appendChild(s);const c=()=>{i=!0,s.classList.remove("visible"),Qo(Dt,"true"),setTimeout(()=>s.remove(),300)},d=l=>{if(i||a===l)return;a=l;let u="",f="";n?(u='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',f='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(u="Нажмите кнопку ниже, чтобы установить приложение.",f=`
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
        `;const h=s.querySelector(".install-prompt-close");h&&h.addEventListener("click",c);const p=s.querySelector("#nativeInstallBtn");p&&p.addEventListener("click",async()=>{o&&(o.prompt(),await o.userChoice,o=null,c())}),setTimeout(()=>s.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),o=l,d("native")}),window.addEventListener("appinstalled",()=>{o=null,c()}),setTimeout(()=>{a||d("fallback")},2e3)}const An="weather_snow_cache",Zo=1800*1e3,es=5e3,ts=55.835,ns=38.185,rs=new Set([71,73,75,77,85,86]),as=`https://api.open-meteo.com/v1/forecast?latitude=${ts}&longitude=${ns}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let ke=null;function os(){try{const e=localStorage.getItem(An);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function ss(e){try{localStorage.setItem(An,JSON.stringify(e))}catch{}}async function is(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},es);try{const n=await fetch(as,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),o=r&&r.current;if(!o)throw new Error("в ответе нет блока current");const a=Number(o.weather_code),i=Number(o.snowfall||0);return rs.has(a)||i>0}finally{clearTimeout(t)}}async function cs(){const e=os();return e&&Date.now()-e.ts<Zo?e.snowing:(ke||(ke=is().then(t=>(ss({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{ke=null})),ke)}const Nt="snow-layer",ls="snowflake",ds=26,us=14,Ln="(max-width: 767px)",Ve="snow_override";let Y=null,_t=!1,Rt=0,Re=null;function hs(e){try{return localStorage.getItem(e)}catch{return null}}function qt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function fs(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function et(){return!!(window.matchMedia&&window.matchMedia(Ln).matches)}function xn(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function ms(){return et()?us:ds}function Cn(){const e=hs(Ve);return e==="on"||e==="off"?e:null}function ae(e){e==="on"||e==="off"?qt(Ve,e):qt(Ve,null)}function ps(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?ae("on"):["0","false","off","no"].includes(t)?ae("off"):ae(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function gs(){return Re||(Re=cs()),Re}function ys(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function vs(e){const t=document.createElement("span");t.className=ls;const n=(e+1)*7919,r=u=>ys(n+u),o=3+Math.round(r(1)*4),a=r(2)*100,i=9+r(3)*10,s=-(r(4)*19),c=Math.round(r(5)*60-30),d=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${o}px`,t.style.height=`${o}px`,t.style.left=`${a.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",d.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function bs(){if(Y||document.querySelector(`.${Nt}`))return;Y=document.createElement("div"),Y.className=Nt,Y.setAttribute("aria-hidden","true");const e=ms();for(let t=0;t<e;t+=1)Y.appendChild(vs(t));document.body.appendChild(Y)}function ws(){Y&&(Y.remove(),Y=null)}async function ks(){if(fs())return!1;const e=Cn();if(e==="on")return!0;if(e==="off"||!me()||!et()||!xn())return!1;const t=await gs();return t===null?!0:t}async function Ot(){const e=Rt+=1,t=await ks();e===Rt&&(t?bs():ws())}function Se(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Ot()):setTimeout(()=>Ot(),0)}function Ss(){if(!_t){if(_t=!0,ps(),window.addEventListener("hashchange",Se),window.matchMedia){const e=window.matchMedia(Ln);e.addEventListener?e.addEventListener("change",Se):e.addListener&&e.addListener(Se)}Se()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{ae("on"),window.location.reload()},off:()=>{ae("off"),window.location.reload()},auto:()=>{ae(null),window.location.reload()},state:()=>({override:Cn(),winter:me(),mobile:et(),home:xn(),layer:!!Y})});const $s=["home","services","calendar","church","gallery","contacts"];function Es(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":$s.includes(t)?t:"home"}let Bt=!1;function Ht(){const e=Es();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!Bt&&(Bt=!0,Wo("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{const e=new Date;Yn(),Ss(),jn("header-root"),hr("hero-root"),kr("mobile-nav-root"),vo("azbyka-quote-root"),Mn("home-nearest-root"),$o("azbyka-question-root"),Eo("azbyka-term-root"),Ao("azbyka-saints-root"),ho("church-intro"),uo("church-root"),mo("contacts-root"),Sr("services-welcome-root",!0),Ga("calendar-root",e.getFullYear(),e.getMonth()),Ka("footer-root"),window.addEventListener("hashchange",Ht),Ht(),Jo(),await Ts()});async function Ts(){if(!localStorage.getItem("welcome_shown")){We({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await ht();r&&localStorage.setItem("app_version",r.version);return}const t=await ht();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(We({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Ms()}async function Ms(){const e=await Zn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),o=t.find(a=>{if(!a||a.enabled===!1||a.id&&n.includes(a.id))return!1;if(a.until){const i=Date.parse(a.until);if(!Number.isNaN(i)&&r>i)return!1}return!0});o&&(We({type:o.type||"announcement",title:o.title,message:o.message,items:o.items,buttonText:o.buttonText,thanksText:o.thanksText}),o.id&&(n.push(o.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
