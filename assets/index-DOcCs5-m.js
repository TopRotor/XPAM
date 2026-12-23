(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();function xn(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Mn(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function ot(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const An=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,Ln=`<img class="brand-symbol" src="${An}" alt="" aria-hidden="true">`,Cn=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],In=Cn.filter(e=>e.page!=="calendar");function Nn(e){const t=document.getElementById(e);if(!t)return;xn(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Ln}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${In.map(o=>`<a href="${o.href}" data-page="${o.page}" class="${o.page==="home"?"active":""}">${o.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=o=>{const a=o==="dark";n.setAttribute("aria-pressed",String(a)),n.setAttribute("aria-label",a?"Включить светлую тему":"Включить тёмную тему")};r(ot()),n.addEventListener("click",()=>{r(Mn())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(ot())})}const Re="season_override",Rn=[11,0,1];function _n(e){try{return localStorage.getItem(e)}catch{return null}}function at(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function _t(e=new Date){return Rn.includes(e.getMonth())?"winter":"summer"}function Dt(){const e=_n(Re);return e==="winter"||e==="summer"?e:null}function J(e){e==="winter"||e==="summer"?at(Re,e):at(Re,null)}function Dn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?J("winter"):["0","false","off","no"].includes(t)?J("summer"):J(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function ue(){return(Dt()||_t())==="winter"}function qn(){Dn();const e=ue();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{J("winter"),window.location.reload()},off:()=>{J("summer"),window.location.reload()},auto:()=>{J(null),window.location.reload()},state:()=>({winter:ue(),dateSeason:_t(),override:Dt()})});const Ae=new Map;async function z(e){if(Ae.has(e))return Ae.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return Ae.set(e,n),n}async function Bn(){try{const e=await z("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function On(){try{const e=await z("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Pn(){try{const e=await z("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function Un(){try{return await z("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function Hn(e){return String(e).padStart(2,"0")}const st=new Set;async function _e(e,t,n=!1){const r=new Date,o=Number.isInteger(e)?e:r.getFullYear(),a=Number.isInteger(t)?t:r.getMonth(),s=[`./data/schedule/${o}/${Hn(a+1)}.json`,`./data/schedule/${o}/${a+1}.json`];for(const i of new Set(s))if(!st.has(i))try{const c=await z(i);return c&&c.year===void 0&&(c.year=o),c&&c.monthIndex===void 0&&(c.monthIndex=a),c}catch(c){if(c.status===404)st.add(i);else if(n)throw c}return null}async function qt(){try{return await z("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function ze(){try{return await z("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function it(){try{return await z("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function jn(){try{const e=await z("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function Fn(){try{const e=await z("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function Bt(e=3,t=new Date){const n=f=>{const u=String(f==null?"":f).match(/(\d{1,2}):(\d{2})/);return u?parseInt(u[1],10)*60+parseInt(u[2],10):null},r=(f,u,m)=>{const{year:y,monthIndex:b}=f,v=new Date(y,b,u);return(m.services||[]).map(S=>{const p=S.match(/(\d{1,2}:\d{2})/);return{date:v,day:u,monthIndex:b,time:p?p[1]:"",name:(p?S.replace(p[0],""):S).trim(),saint:m.saint||""}})},o=(f,u,m)=>{const{year:y,monthIndex:b}=f;let v=null;if((m.services||[]).forEach($=>{const M=n($);M!=null&&(v===null||M>v)&&(v=M)}),v===null)return new Date(y,b,u+1,0,0,0,0).getTime();const S=Math.floor(v/60),p=v%60;return new Date(y,b,u,S,p,0,0).getTime()+36e5},a=f=>Object.keys(f.days).map(Number).sort((u,m)=>u-m).filter(u=>{const m=f.days[u];return!m||!Array.isArray(m.services)||!m.services.length?!1:t.getTime()<o(f,u,m)}),s=(f,u,m)=>{const y=[];let b=0;for(const v of u){const S=f.days[v];if(!(!S||!Array.isArray(S.services)||!S.services.length)&&(y.push(...r(f,v,S)),b+=1,b>=m))break}return y},i=await _e();if(i&&i.days){const f=a(i);if(f.length){const u=s(i,f,e);if(u.length)return u}}const c=i&&Number.isInteger(i.year)&&Number.isInteger(i.monthIndex)?i:{year:t.getFullYear(),monthIndex:t.getMonth()};let d=c.year,l=c.monthIndex+1;l>11&&(l=0,d+=1);const h=await _e(d,l);if(h&&h.days){const f=a(h);if(f.length){const u=s(h,f,e);if(u.length)return u}}if(i&&i.days){const f=Object.keys(i.days).map(Number).sort((u,m)=>u-m);return s(i,f,e)}return[]}const zn="https://azbyka.ru/wp-json/az/v1",Vn=12e3;async function Ve(e){const t=new AbortController,n=setTimeout(()=>t.abort(),Vn);try{const r=await fetch(`${zn}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const o=await r.json();return!o||!o.html?null:{html:String(o.html),link:typeof o.link=="string"?o.link:null,title:typeof o.title=="string"?o.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function Wn(){return Ve("bquote-of-day")}function Yn(){return Ve("question-of-day")}function Gn(){return Ve("term-of-day")}const Kn="./images/common/hero.jpg",Xn="./images/common/hero_winter.jpg";function Ot(e=ue()){return e?Xn:Kn}function Pt(e,t,n=""){const r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");n&&o.setAttribute("class",n),o.setAttribute("aria-hidden","true"),o.setAttribute("focusable","false");const a=document.createElementNS(r,"use");return a.setAttribute("href",`${e}#${t}`),o.appendChild(a),o}const We=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,Ut=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,Ht=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Qn=`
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
    </svg>`,jt=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,Jn=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${We}</svg>`,Zn=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],er=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function tr(e){const t=document.getElementById(e);if(!t)return;const n=Ot();let r=[];try{r=await Bt(1)}catch{r=[]}const o=r.length?r[0]:null,a=o?`${Zn[o.date.getDay()]}, ${o.day} ${er[o.monthIndex]}`:"",s=r.length===1?`<div class="note-time">${o.time||"—:—"}</div>
           <div class="note-type">${o.name}</div>`:`<ul class="note-services">
               ${r.map(d=>`
                   <li class="note-service">
                       <span class="note-service-time">${d.time||"—:—"}</span>
                       <span class="note-service-name">${d.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Jn}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${o?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${jt}</span> Ближайшее богослужение</div>
                    <div class="note-date">${a}</div>
                    ${s}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const i=t.querySelector(".hero");i&&nr(i,n);const c=t.querySelector(".hero h1");c&&rr(c)}function nr(e,t){const n=a=>{const s=new URL(a,document.baseURI).href;e.style.setProperty("--hero-image",`url("${s}")`)},r=Ot(!1);if(n(t),t===r)return;const o=new Image;o.onerror=()=>n(r),o.src=new URL(t,document.baseURI).href}function rr(e){function t(){e.style.fontSize="";const o=e.parentElement,a=o?o.clientWidth:e.clientWidth;if(!a)return;let s=parseFloat(getComputedStyle(e).fontSize)||38,i=0;for(;e.scrollWidth>a+1&&s>12&&i<60;)s-=1,e.style.fontSize=s+"px",i++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const or=new URL("./assets/icons/chram.png",document.baseURI).href,ie={home:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${or}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},ar=[{href:"#home",page:"home",label:"Главная",icon:ie.home},{href:"#services",page:"services",label:"Службы",icon:ie.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:ie.calendar},{href:"#church",page:"church",label:"О храме",icon:ie.about}],sr=ar.filter(e=>e.page!=="calendar"),ir=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],cr=["gallery","contacts"];function lr(){const e=(location.hash||"#home").slice(1)||"home",t=e==="about"?"church":e;return t==="calendar"?"home":t}function dr(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${ir.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${sr.map(i=>`
                <a href="${i.href}" data-page="${i.page}" class="${i.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${i.icon}</span>
                    <span class="mobile-nav-label">${i.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${ie.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),o=document.getElementById("mobileMoreBackdrop"),a=()=>{const i=n.classList.contains("open"),c=cr.includes(lr());r.classList.toggle("active",i||c),r.setAttribute("aria-expanded",String(i)),o&&o.classList.toggle("open",i)},s=()=>{n.classList.remove("open"),a()};r.addEventListener("click",()=>{n.classList.toggle("open"),a()}),o&&o.addEventListener("click",s),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",s)}),ze().then(i=>{const c=i&&i.social&&i.social.vk;if(!c)return;const d=document.createElement("a");d.href=c,d.textContent="Группа ВКонтакте",d.target="_blank",d.rel="noopener noreferrer",d.addEventListener("click",s),n.appendChild(d)}).catch(()=>{}),window.addEventListener("hashchange",s),a()}function ur(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,o=new Date().getHours();let a="Добро пожаловать";o>=5&&o<12?a="Доброе утро":o>=12&&o<18?a="Добрый день":a="Добрый вечер";const s=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],d=`${s.getDate()} ${c[s.getMonth()]}, ${i[s.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${d}</p>
            <h1 class="welcome-title">${a},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const hr=180,fr=60,mr="Храм Георгия Победоносца, Монино",pr="-//Храм Георгия Победоносца в Монино//Расписание//RU";function oe(e){return String(e).padStart(2,"0")}function ae(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function lt(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function gr(e){if(lt(e)<=75)return e;const t=[];let n="",r=0;for(const o of e){const a=lt(o);r+a>75&&n?(t.push(n),n=" "+o,r=1+a):(n+=o,r+=a)}return n&&t.push(n),t.join(`\r
`)}function ve(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+oe(t.getUTCMonth()+1)+oe(t.getUTCDate())+"T"+oe(t.getUTCHours())+oe(t.getUTCMinutes())+oe(t.getUTCSeconds())+"Z"}function ke(e,t,n,r){const o=String(r||"").match(/(\d{1,2}):(\d{2})/),a=o?parseInt(o[1],10):0,s=o?parseInt(o[2],10):0,i=Date.UTC(e,t,n,a,s,0,0)-hr*60*1e3;return new Date(i)}function we(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",o=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:o}}function dt(e,t,n,r,o={}){const a=Date.now(),s=o.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((i,c)=>{const{time:d,name:l}=we(i),h=ke(e,t,n,d);return{year:e,monthIndex:t,day:n,time:d,name:l,index:c,location:o.location,description:o.description,_startMs:h.getTime()}}).filter(i=>!s||i._startMs>a).map(({_startMs:i,...c})=>c)}function yr(e,t,n){const r=e.time||"",o=e.name||"Богослужение",a=e.location||mr,s=ke(e.year,e.monthIndex,e.day,r),i=new Date(s.getTime()+fr*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${ve(s).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${ve(s)}`,`DTEND:${ve(i)}`,`SUMMARY:${ae(o)}`,`DESCRIPTION:${ae(e.description||o)}`,`LOCATION:${ae(a)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ae(o)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ae(o)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function De(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=ve(n),o=n.getTime(),a=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${pr}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((s,i)=>{ke(s.year,s.monthIndex,s.day,s.time||"").getTime()<=o||a.push(...yr(s,r,i))}),a.push("END:VCALENDAR"),a.map(gr).join(`\r
`)+`\r
`}function br(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const Ft=112,zt=72,Vt=89,Wt=115;let Le;function vr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function wr(e){let t=-1;Le||(Le=vr());for(let n=0;n<e.length;n++)t=Le[(t^e[n])&255]^t>>>8;return t^-1}function Sr(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===Ft&&e[n-2]===zt&&e[n-1]===Vt&&e[n]===Wt)return n-3;return 0}function kr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=Ft,r[1]=zt,r[2]=Vt,r[3]=Wt,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const o=wr(r),a=new Uint8Array(4);if(a[0]=o>>>24,a[1]=o>>>16,a[2]=o>>>8,a[3]=o&255,n){const s=Sr(e);return e.set(r,s),e.set(a,s+13),e}else{const s=new Uint8Array(4);s[0]=0,s[1]=0,s[2]=0,s[3]=9;const i=new Uint8Array(54);return i.set(e,0),i.set(s,33),i.set(r,37),i.set(a,50),i}}const Yt="[modern-screenshot]",K=typeof window!="undefined",$r=K&&"Worker"in window,Er=K&&"atob"in window;var Rt;const Ye=K?(Rt=window.navigator)==null?void 0:Rt.userAgent:"",Gt=Ye.includes("Chrome"),Se=Ye.includes("AppleWebKit")&&!Gt,Ge=Ye.includes("Firefox"),Tr=e=>e&&"__CONTEXT__"in e,xr=e=>e.constructor.name==="CSSFontFaceRule",Mr=e=>e.constructor.name==="CSSImportRule",Ar=e=>e.constructor.name==="CSSLayerBlockRule",F=e=>e.nodeType===1,he=e=>typeof e.className=="object",Kt=e=>e.tagName==="image",Lr=e=>e.tagName==="use",ce=e=>F(e)&&typeof e.style!="undefined"&&!he(e),Cr=e=>e.nodeType===8,Ir=e=>e.nodeType===3,te=e=>e.tagName==="IMG",$e=e=>e.tagName==="VIDEO",Nr=e=>e.tagName==="CANVAS",Rr=e=>e.tagName==="TEXTAREA",_r=e=>e.tagName==="INPUT",Dr=e=>e.tagName==="STYLE",qr=e=>e.tagName==="SCRIPT",Br=e=>e.tagName==="SELECT",Or=e=>e.tagName==="SLOT",Pr=e=>e.tagName==="IFRAME",Ur=(...e)=>console.warn(Yt,...e);function Hr(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const qe=e=>e.startsWith("data:");function Xt(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(K&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!K)return e;const n=Ee().implementation.createHTMLDocument(),r=n.createElement("base"),o=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(o),t&&(r.href=t),o.href=e,o.href}function Ee(e){var t;return(t=e&&F(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Te="http://www.w3.org/2000/svg";function jr(e,t,n){const r=Ee(n).createElementNS(Te,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function Fr(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function zr(e,t="image/png",n=1){try{return await new Promise((r,o)=>{e.toBlob(a=>{a?r(a):o(new Error("Blob is null"))},t,n)})}catch(r){if(Er)return Vr(e.toDataURL(t,n));throw r}}function Vr(e){var i,c;const[t,n]=e.split(","),r=(c=(i=t.match(/data:(.+);/))==null?void 0:i[1])!=null?c:void 0,o=window.atob(n),a=o.length,s=new Uint8Array(a);for(let d=0;d<a;d+=1)s[d]=o.charCodeAt(d);return new Blob([s],{type:r})}function Qt(e,t){return new Promise((n,r)=>{const o=new FileReader;o.onload=()=>n(o.result),o.onerror=()=>r(o.error),o.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?o.readAsDataURL(e):t==="arrayBuffer"&&o.readAsArrayBuffer(e)})}const Wr=e=>Qt(e,"dataUrl"),Yr=e=>Qt(e,"arrayBuffer");function Z(e,t){const n=Ee(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function le(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:o,onError:a,onWarn:s}=t!=null?t:{},i=typeof e=="string"?Z(e,Ee(o)):e;let c=null,d=null;function l(){n(i),c&&clearTimeout(c),d==null||d()}if(r&&(c=setTimeout(l,r)),$e(i)){const h=i.currentSrc||i.src;if(!h)return i.poster?le(i.poster,t).then(n):l();if(i.readyState>=2)return l();const f=l,u=m=>{s==null||s("Failed video load",h,m),a==null||a(m),l()};d=()=>{i.removeEventListener("loadeddata",f),i.removeEventListener("error",u)},i.addEventListener("loadeddata",f,{once:!0}),i.addEventListener("error",u,{once:!0})}else{const h=Kt(i)?i.href.baseVal:i.currentSrc||i.src;if(!h)return l();const f=async()=>{if(te(i)&&"decode"in i)try{await i.decode()}catch(m){s==null||s("Failed to decode image, trying to render anyway",i.dataset.originalSrc||h,m)}l()},u=m=>{s==null||s("Failed image load",i.dataset.originalSrc||h,m),l()};if(te(i)&&i.complete)return f();d=()=>{i.removeEventListener("load",f),i.removeEventListener("error",u)},i.addEventListener("load",f,{once:!0}),i.addEventListener("error",u,{once:!0})}})}async function Gr(e,t){ce(e)&&(te(e)||$e(e)?await le(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>le(r,t)))))}const Jt=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function Zt(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let ut=0;function Kr(e){const t=`${Yt}[#${ut}]`;return ut++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&Ur(...n)}}function Xr(e){return{cache:e?"no-cache":"force-cache"}}async function Ke(e,t){return Tr(e)?e:Qr(e,{...t,autoDestruct:!0})}async function Qr(e,t){var u,m,y,b,v;const{scale:n=1,workerUrl:r,workerNumber:o=1}=t||{},a=!!(t!=null&&t.debug),s=(u=t==null?void 0:t.features)!=null?u:!0,i=(m=e.ownerDocument)!=null?m:K?window.document:void 0,c=(b=(y=e.ownerDocument)==null?void 0:y.defaultView)!=null?b:K?window:void 0,d=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:{requestInit:Xr((v=t==null?void 0:t.fetch)==null?void 0:v.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:o,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:Kr(a),node:e,ownerDocument:i,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:en(i),svgDefsElement:i==null?void 0:i.createElementNS(Te,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:$r&&r&&o?o:0})].map(()=>{try{const S=new Worker(r);return S.onmessage=async p=>{var M,C,N,E;const{url:w,result:$}=p.data;$?(C=(M=d.get(w))==null?void 0:M.resolve)==null||C.call(M,$):(E=(N=d.get(w))==null?void 0:N.reject)==null||E.call(N,new Error(`Error receiving message from worker: ${w}`))},S.onmessageerror=p=>{var $,M;const{url:w}=p.data;(M=($=d.get(w))==null?void 0:$.reject)==null||M.call($,new Error(`Error receiving message from worker: ${w}`))},S}catch(S){return l.log.warn("Failed to new Worker",S),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[Hr(i)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:d,drawImageCount:0,tasks:[],features:s,isEnable:S=>{var p,w;return S==="restoreScrollPosition"?typeof s=="boolean"?!1:(p=s[S])!=null?p:!1:typeof s=="boolean"?s:(w=s[S])!=null?w:!0},shadowRoots:[]};l.log.time("wait until load"),await Gr(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:h,height:f}=Jr(e,l);return l.width=h,l.height=f,l}function en(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function Jr(e,t){let{width:n,height:r}=t;if(F(e)&&(!n||!r)){const o=e.getBoundingClientRect();n=n||o.width||Number(e.getAttribute("width"))||0,r=r||o.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function Zr(e,t){const{log:n,timeout:r,drawImageCount:o,drawImageInterval:a}=t;n.time("image to canvas");const s=await le(e,{timeout:r,onWarn:t.log.warn}),{canvas:i,context2d:c}=eo(e.ownerDocument,t),d=()=>{try{c==null||c.drawImage(s,0,0,i.width,i.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(d(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<o;l++)await new Promise(h=>{setTimeout(()=>{c==null||c.clearRect(0,0,i.width,i.height),d(),h()},l+a)});return t.drawImageCount=0,n.timeEnd("image to canvas"),i}function eo(e,t){const{width:n,height:r,scale:o,backgroundColor:a,maximumCanvasSize:s}=t,i=e.createElement("canvas");i.width=Math.floor(n*o),i.height=Math.floor(r*o),i.style.width=`${n}px`,i.style.height=`${r}px`,s&&(i.width>s||i.height>s)&&(i.width>s&&i.height>s?i.width>i.height?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s):i.width>s?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s));const c=i.getContext("2d");return c&&a&&(c.fillStyle=a,c.fillRect(0,0,i.width,i.height)),{canvas:i,context2d:c}}function tn(e,t){if(e.ownerDocument)try{const a=e.toDataURL();if(a!=="data:,")return Z(a,e.ownerDocument)}catch(a){t.log.warn("Failed to clone canvas",a)}const n=e.cloneNode(!1),r=e.getContext("2d"),o=n.getContext("2d");try{return r&&o&&o.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(a){t.log.warn("Failed to clone canvas",a)}return n}function to(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return Xe(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function no(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function ro(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return Z(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let o=!0;if(await le(n,{onError:()=>o=!1,onWarn:t.log.warn}),!o)return e.poster?Z(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(s=>{n.addEventListener("seeked",s,{once:!0})});const a=r.createElement("canvas");a.width=e.offsetWidth,a.height=e.offsetHeight;try{const s=a.getContext("2d");s&&s.drawImage(n,0,0,a.width,a.height)}catch(s){return t.log.warn("Failed to clone video",s),e.poster?Z(e.poster,e.ownerDocument):n}return tn(a,t)}return n}function oo(e,t){return Nr(e)?tn(e,t):Pr(e)?to(e,t):te(e)?no(e):$e(e)?ro(e,t):e.cloneNode(!1)}function ao(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${Jt()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const so=["width","height","-webkit-text-fill-color"],io=["stroke","fill"];function nn(e,t,n){const{defaultComputedStyles:r}=n,o=e.nodeName.toLowerCase(),a=he(e)&&o!=="svg",s=a?io.map(y=>[y,e.getAttribute(y)]).filter(([,y])=>y!==null):[],i=[a&&"svg",o,s.map((y,b)=>`${y}=${b}`).join(","),t].filter(Boolean).join(":");if(r.has(i))return r.get(i);const c=ao(n),d=c==null?void 0:c.contentWindow;if(!d)return new Map;const l=d==null?void 0:d.document;let h,f;a?(h=l.createElementNS(Te,"svg"),f=h.ownerDocument.createElementNS(h.namespaceURI,o),s.forEach(([y,b])=>{f.setAttributeNS(null,y,b)}),h.appendChild(f)):h=f=l.createElement(o),f.textContent=" ",l.body.appendChild(h);const u=d.getComputedStyle(f,t),m=new Map;for(let y=u.length,b=0;b<y;b++){const v=u.item(b);so.includes(v)||m.set(v,u.getPropertyValue(v))}return l.body.removeChild(h),r.set(i,m),m}function rn(e,t,n){var i;const r=new Map,o=[],a=new Map;if(n)for(const c of n)s(c);else for(let c=e.length,d=0;d<c;d++){const l=e.item(d);s(l)}for(let c=o.length,d=0;d<c;d++)(i=a.get(o[d]))==null||i.forEach((l,h)=>r.set(h,l));function s(c){const d=e.getPropertyValue(c),l=e.getPropertyPriority(c),h=c.lastIndexOf("-"),f=h>-1?c.substring(0,h):void 0;if(f){let u=a.get(f);u||(u=new Map,a.set(f,u)),u.set(c,[d,l])}t.get(c)===d&&!l||(f?o.push(f):r.set(c,[d,l]))}return r}function co(e,t,n,r){var h,f,u,m;const{ownerWindow:o,includeStyleProperties:a,currentParentNodeStyle:s}=r,i=t.style,c=o.getComputedStyle(e),d=nn(e,null,r);s==null||s.forEach((y,b)=>{d.delete(b)});const l=rn(c,d,a);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((h=l.get("background-clip"))==null?void 0:h[0])==="text"&&t.classList.add("______background-clip--text"),Gt&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((f=l.get("overflow-x"))==null?void 0:f[0])==="hidden"||((u=l.get("overflow-y"))==null?void 0:u[0])==="hidden")&&((m=l.get("text-overflow"))==null?void 0:m[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let y=i.length,b=0;b<y;b++)i.removeProperty(i.item(b));return l.forEach(([y,b],v)=>{i.setProperty(v,y,b)}),l}function lo(e,t){(Rr(e)||_r(e)||Br(e))&&t.setAttribute("value",e.value)}const uo=["::before","::after"],ho=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function fo(e,t,n,r,o){const{ownerWindow:a,svgStyleElement:s,svgStyles:i,currentNodeStyle:c}=r;if(!s||!a)return;function d(l){var p;const h=a.getComputedStyle(e,l);let f=h.getPropertyValue("content");if(!f||f==="none")return;o==null||o(f),f=f.replace(/(')|(")|(counter\(.+\))/g,"");const u=[Jt()],m=nn(e,l,r);c==null||c.forEach((w,$)=>{m.delete($)});const y=rn(h,m,r.includeStyleProperties);y.delete("content"),y.delete("-webkit-locale"),((p=y.get("background-clip"))==null?void 0:p[0])==="text"&&t.classList.add("______background-clip--text");const b=[`content: '${f}';`];if(y.forEach(([w,$],M)=>{b.push(`${M}: ${w}${$?" !important":""};`)}),b.length===1)return;try{t.className=[t.className,...u].join(" ")}catch(w){r.log.warn("Failed to copyPseudoClass",w);return}const v=b.join(`
  `);let S=i.get(v);S||(S=[],i.set(v,S)),S.push(`.${u[0]}${l}`)}uo.forEach(d),n&&ho.forEach(d)}const ht=new Set(["symbol"]);async function ft(e,t,n,r,o){if(F(n)&&(Dr(n)||qr(n))||r.filter&&!r.filter(n))return;ht.has(t.nodeName)||ht.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const a=await Xe(n,r,!1,o);r.isEnable("restoreScrollPosition")&&mo(e,a),t.appendChild(a)}async function mt(e,t,n,r){var a;let o=e.firstChild;F(e)&&e.shadowRoot&&(o=(a=e.shadowRoot)==null?void 0:a.firstChild,n.shadowRoots.push(e.shadowRoot));for(let s=o;s;s=s.nextSibling)if(!Cr(s))if(F(s)&&Or(s)&&typeof s.assignedNodes=="function"){const i=s.assignedNodes();for(let c=0;c<i.length;c++)await ft(e,t,i[c],n,r)}else await ft(e,t,s,n,r)}function mo(e,t){if(!ce(e)||!ce(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:o}=t.style,a=new DOMMatrix(o),{a:s,b:i,c,d}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-r,-n),a.a=s,a.b=i,a.c=c,a.d=d,t.style.transform=a.toString()}function po(e,t){const{backgroundColor:n,width:r,height:o,style:a}=t,s=e.style;if(n&&s.setProperty("background-color",n,"important"),r&&s.setProperty("width",`${r}px`,"important"),o&&s.setProperty("height",`${o}px`,"important"),a)for(const i in a)s[i]=a[i]}const go=/^[\w-:]+$/;async function Xe(e,t,n=!1,r){var d,l,h,f;const{ownerDocument:o,ownerWindow:a,fontFamilies:s,onCloneEachNode:i}=t;if(o&&Ir(e))return r&&/\S/.test(e.data)&&r(e.data),o.createTextNode(e.data);if(o&&a&&F(e)&&(ce(e)||he(e))){const u=await oo(e,t);if(t.isEnable("removeAbnormalAttributes")){const p=u.getAttributeNames();for(let w=p.length,$=0;$<w;$++){const M=p[$];go.test(M)||u.removeAttribute(M)}}const m=t.currentNodeStyle=co(e,u,n,t);n&&po(u,t);let y=!1;if(t.isEnable("copyScrollbar")){const p=[(d=m.get("overflow-x"))==null?void 0:d[0],(l=m.get("overflow-y"))==null?void 0:l[0]];y=p.includes("scroll")||(p.includes("auto")||p.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const b=(h=m.get("text-transform"))==null?void 0:h[0],v=Zt((f=m.get("font-family"))==null?void 0:f[0]),S=v?p=>{b==="uppercase"?p=p.toUpperCase():b==="lowercase"?p=p.toLowerCase():b==="capitalize"&&(p=p[0].toUpperCase()+p.substring(1)),v.forEach(w=>{let $=s.get(w);$||s.set(w,$=new Set),p.split("").forEach(M=>$.add(M))})}:void 0;return fo(e,u,y,t,S),lo(e,u),$e(e)||await mt(e,u,t,S),await(i==null?void 0:i(u)),u}const c=e.cloneNode(!1);return await mt(e,c,t),await(i==null?void 0:i(c)),c}function yo(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function bo(e){const{url:t,timeout:n,responseType:r,...o}=e,a=new AbortController,s=n?setTimeout(()=>a.abort(),n):void 0;return fetch(t,{signal:a.signal,...o}).then(i=>{if(!i.ok)throw new Error("Failed fetch, not 2xx response",{cause:i});switch(r){case"arrayBuffer":return i.arrayBuffer();case"dataUrl":return i.blob().then(Wr);default:return i.text()}}).finally(()=>clearTimeout(s))}function de(e,t){const{url:n,requestType:r="text",responseType:o="text",imageDom:a}=t;let s=n;const{timeout:i,acceptOfImage:c,requests:d,fetchFn:l,fetch:{requestInit:h,bypassingCache:f,placeholderImage:u},font:m,workers:y,fontFamilies:b}=e;r==="image"&&(Se||Ge)&&e.drawImageCount++;let v=d.get(n);if(!v){f&&f instanceof RegExp&&f.test(s)&&(s+=(/\?/.test(s)?"&":"?")+new Date().getTime());const S=r.startsWith("font")&&m&&m.minify,p=new Set;S&&r.split(";")[1].split(",").forEach(C=>{b.has(C)&&b.get(C).forEach(N=>p.add(N))});const w=S&&p.size,$={url:s,timeout:i,responseType:w?"arrayBuffer":o,headers:r==="image"?{accept:c}:void 0,...h};v={type:r,resolve:void 0,reject:void 0,response:null},v.response=(async()=>{if(l&&r==="image"){const M=await l(n);if(M)return M}return!Se&&n.startsWith("http")&&y.length?new Promise((M,C)=>{y[d.size&y.length-1].postMessage({rawUrl:n,...$}),v.resolve=M,v.reject=C}):bo($)})().catch(M=>{if(d.delete(n),r==="image"&&u)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",s),typeof u=="string"?u:u(a);throw M}),d.set(n,v)}return v.response}async function on(e,t,n,r){if(!an(e))return e;for(const[o,a]of vo(e,t))try{const s=await de(n,{url:a,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(wo(o),`$1${s}$3`)}catch(s){n.log.warn("Failed to fetch css data url",o,s)}return e}function an(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const sn=/url\((['"]?)([^'"]+?)\1\)/g;function vo(e,t){const n=[];return e.replace(sn,(r,o,a)=>(n.push([a,Xt(a,t)]),r)),n.filter(([r])=>!qe(r))}function wo(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const So=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function ko(e,t){return So.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((Se||Ge)&&t.drawImageCount++,on(r,null,t,!0).then(o=>{!o||r===o||e.setProperty(n,o,e.getPropertyPriority(n))}))}).filter(Boolean)}function $o(e,t){if(te(e)){const n=e.currentSrc||e.src;if(!qe(n))return[de(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(Se||Ge)&&t.drawImageCount++}else if(he(e)&&!qe(e.href.baseVal)){const n=e.href.baseVal;return[de(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function Eo(e,t){var i;const{ownerDocument:n,svgDefsElement:r}=t,o=(i=e.getAttribute("href"))!=null?i:e.getAttribute("xlink:href");if(!o)return[];const[a,s]=o.split("#");if(s){const c=`#${s}`,d=t.shadowRoots.reduce((l,h)=>l!=null?l:h.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(a&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(d)return r==null||r.appendChild(d.cloneNode(!0)),[];if(a)return[de(t,{url:a,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function cn(e,t){const{tasks:n}=t;F(e)&&((te(e)||Kt(e))&&n.push(...$o(e,t)),Lr(e)&&n.push(...Eo(e,t))),ce(e)&&n.push(...ko(e.style,t)),e.childNodes.forEach(r=>{cn(r,t)})}async function To(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:o,fontCssTexts:a,tasks:s,font:i}=t;if(!(!n||!r||!o.size))if(i&&i.cssText){const c=gt(i.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(u=>{try{return"cssRules"in u&&!!u.cssRules.length}catch(m){return t.log.warn(`Error while reading CSS rules from ${u.href}`,m),!1}}),d=n.implementation.createHTMLDocument(""),l=d.createElement("style");d.head.appendChild(l);const h=l.sheet;await Promise.all(c.flatMap(u=>Array.from(u.cssRules).map(async m=>{if(Mr(m)){const y=m.href;let b="";try{b=await de(t,{url:y,requestType:"text",responseType:"text"})}catch(S){t.log.warn(`Error fetch remote css import from ${y}`,S)}const v=b.replace(sn,(S,p,w)=>S.replace(w,Xt(w,y)));for(const S of Mo(v))try{h.insertRule(S,h.cssRules.length)}catch(p){t.log.warn("Error inserting rule from remote css import",{rule:S,error:p})}}}))),h.cssRules.length&&c.push(h);const f=[];c.forEach(u=>{Be(u.cssRules,f)}),f.filter(u=>{var m;return xr(u)&&an(u.style.getPropertyValue("src"))&&((m=Zt(u.style.getPropertyValue("font-family")))==null?void 0:m.some(y=>o.has(y)))}).forEach(u=>{const m=u,y=a.get(m.cssText);y?r.appendChild(n.createTextNode(`${y}
`)):s.push(on(m.cssText,m.parentStyleSheet?m.parentStyleSheet.href:null,t).then(b=>{b=gt(b,t),a.set(m.cssText,b),r.appendChild(n.createTextNode(`${b}
`))}))})}}const xo=/(\/\*[\s\S]*?\*\/)/g,pt=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Mo(e){if(e==null)return[];const t=[];let n=e.replace(xo,"");for(;;){const a=pt.exec(n);if(!a)break;t.push(a[0])}n=n.replace(pt,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let a=r.exec(n);if(a)o.lastIndex=r.lastIndex;else if(a=o.exec(n),a)r.lastIndex=o.lastIndex;else break;t.push(a[0])}return t}const Ao=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Lo=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function gt(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(Lo,o=>{for(;;){const[a,,s]=Ao.exec(o)||[];if(!s)return"";if(s===r)return`src: ${a};`}}):e}function Be(e,t=[]){for(const n of Array.from(e))Ar(n)?t.push(...Be(n.cssRules)):"cssRules"in n?Be(n.cssRules,t):t.push(n);return t}const Co=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Io(e){return Co.test(e.innerHTML)}async function No(e,t){const n=await Ke(e,t);if(F(n.node)&&he(n.node)&&!Io(n.node))return n.node;const{ownerDocument:r,log:o,tasks:a,svgStyleElement:s,svgDefsElement:i,svgStyles:c,font:d,progress:l,autoDestruct:h,onCloneNode:f,onEmbedNode:u,onCreateForeignObjectSvg:m}=n;o.time("clone node");const y=await Xe(n.node,n,!0);if(s&&r){let w="";c.forEach(($,M)=>{w+=`${$.join(`,
`)} {
  ${M}
}
`}),s.appendChild(r.createTextNode(w))}o.timeEnd("clone node"),await(f==null?void 0:f(y)),d!==!1&&F(y)&&(o.time("embed web font"),await To(y,n),o.timeEnd("embed web font")),o.time("embed node"),cn(y,n);const b=a.length;let v=0;const S=async()=>{for(;;){const w=a.pop();if(!w)break;try{await w}catch($){n.log.warn("Failed to run task",$)}l==null||l(++v,b)}};l==null||l(v,b),await Promise.all([...Array.from({length:4})].map(S)),o.timeEnd("embed node"),await(u==null?void 0:u(y));const p=Ro(y,n);return i&&p.insertBefore(i,p.children[0]),s&&p.insertBefore(s,p.children[0]),h&&yo(n),await(m==null?void 0:m(p)),p}function Ro(e,t){const{width:n,height:r}=t,o=jr(n,r,e.ownerDocument),a=o.ownerDocument.createElementNS(o.namespaceURI,"foreignObject");return a.setAttributeNS(null,"x","0%"),a.setAttributeNS(null,"y","0%"),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.append(e),o.appendChild(a),o}async function _o(e,t){var s;const n=await Ke(e,t),r=await No(n),o=Fr(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=en(n.ownerDocument),n.svgDefsElement=(s=n.ownerDocument)==null?void 0:s.createElementNS(Te,"defs"),n.svgStyles.clear());const a=Z(o,r.ownerDocument);return await Zr(a,n)}async function Do(e,t){const n=await Ke(e,t),{log:r,type:o,quality:a,dpi:s}=n,i=await _o(n);r.time("canvas to blob");const c=await zr(i,o,a);if(["image/png","image/jpeg"].includes(o)&&s){const d=await Yr(c.slice(0,33));let l=new Uint8Array(d);return o==="image/png"?l=kr(l,s):o==="image/jpeg"&&(l=br(l,s)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:o})}return r.timeEnd("canvas to blob"),c}let U=null,yt=null;function H(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!U||!document.body.contains(U))&&(U=document.createElement("div"),U.id="app-toast",U.className="app-toast",U.setAttribute("role","status"),U.setAttribute("aria-live","polite"),document.body.appendChild(U)),U.textContent=n,U.offsetWidth,U.classList.add("visible"),clearTimeout(yt),yt=setTimeout(()=>{U&&U.classList.remove("visible")},t))}function Oe(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function qo(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function Bo(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),o=Math.max(1,Math.round(r.width||e.offsetWidth||0)),a=Math.max(1,Math.round(r.height||e.offsetHeight||0)),i=await Do(e,{width:o,height:a,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([i],t,{type:"image/png"});return{blob:i,file:c}}function ln(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Pe(e,{title:t="",text:n="",downloadName:r}={}){const o=r||e.name||"file";if(qo())try{const s=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(s);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}let a="";try{a=URL.createObjectURL(e)}catch{a=""}if(a)try{if(window.open(a,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(a)}catch{}},6e4),"opened"}catch{}try{if(ln(e,o),a)try{URL.revokeObjectURL(a)}catch{}return"downloaded"}catch{if(a)try{URL.revokeObjectURL(a)}catch{}return"failed"}}async function Oo(e,t,{title:n="",text:r="",downloadName:o}={}){const a=o||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return ln(t,a),"downloaded"}catch{return"failed"}}function Ue(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&H(r)}function Po(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&H(n)}let fe=null;function He(e={}){return fe&&fe(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",o=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",a=e.confirmText||"Продолжить",s=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${o}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${s}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${a}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let i=!1;const c=h=>{i||(i=!0,fe=null,n.classList.remove("visible"),document.removeEventListener("keydown",d),setTimeout(()=>n.remove(),200),t(h))},d=h=>{h.key==="Escape"?c(!1):h.key==="Enter"&&(h.preventDefault(),c(!0))};fe=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",h=>{h.target===n&&c(!1)}),document.addEventListener("keydown",d);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const Uo=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],me=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ho=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],jo=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],W=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),Qe=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,Fo=Qe("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),zo=Qe("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),Vo=Qe("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),Q=()=>new Date(Date.now()+108e5),Wo=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},Yo=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function bt(e){return!Array.isArray(e)||!e.length?[]:Yo.filter(t=>e.some(n=>t.re.test(n)))}const Go='<svg aria-hidden="true" viewBox="0 0 42 50">'+We+"</svg>";async function Ko(e,t,n,r=_e){var tt,nt,rt;const o=document.getElementById(e);if(!o)return;const a={year:Q().getUTCFullYear(),month:Q().getUTCMonth()};let s,i,c=0,d=!1,l=!1,h="days",f=!1;try{localStorage.getItem("parish.view")==="month"&&(h="month")}catch{}o.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${zo}По дням</button>
            <button data-act="month">${Vo}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${ct}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const u=o.querySelector("#calendar-content"),m=o.querySelector("[data-act=export]"),y=o.querySelector(".pc-memo"),b=()=>new Date(a.year,a.month+1,0).getDate(),v=g=>new Date(a.year,a.month,g).getDay(),S=()=>{const g=Q();return a.year===g.getUTCFullYear()&&a.month===g.getUTCMonth()?g.getUTCDate():0},p=()=>Object.keys((s==null?void 0:s.days)||{}).map(Number).filter(g=>{var T,x;return g>=1&&g<=b()&&((x=(T=s.days[g])==null?void 0:T.services)==null?void 0:x.length)}).sort((g,T)=>g-T),w=()=>p().find(g=>C(g,s.days[g].services)),$=g=>g+" "+Ho[a.month];function M(g){return String(g).padStart(2,"0")}function C(g,T){if(!Array.isArray(T)||!T.length)return!1;const x=Date.now();return T.some(L=>{const{time:D}=we(L);return ke(a.year,a.month,g,D).getTime()>x})}function N(){return!s||!s.days?!1:Object.keys(s.days).some(g=>{const T=s.days[g];return T&&C(Number(g),T.services)})}function E(){return p().flatMap(g=>dt(a.year,a.month,g,s.days[g].services))}async function A(g,T){const x=s&&s.days?s.days[g]:null;if(!x||!Array.isArray(x.services)||!x.services.length)return;const L=dt(a.year,a.month,g,x.services);if(!(!L.length||!await He())){T&&(T.disabled=!0);try{const _=De(L),B=`sluzhba-${a.year}-${M(a.month+1)}-${M(g)}.ics`,R=Oe(_,B),O=await Pe(R,{title:"Богослужение",text:"Богослужение",downloadName:B});Ue(O,{calendar:!0})}catch(_){console.error("[Calendar] Не удалось собрать .ics дня:",_),H("Не удалось сохранить файл")}finally{T&&(T.disabled=!1)}}}async function I(){const g=E();if(!(!g.length||!await He())){m&&(m.disabled=!0);try{const x=De(g),L=`raspisanie-${a.year}-${M(a.month+1)}.ics`,D=Oe(x,L),_=await Pe(D,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:L});Ue(_,{calendar:!0})}catch(x){console.error("[Calendar] Не удалось собрать .ics месяца:",x),H("Не удалось сохранить файл")}finally{m&&(m.disabled=!N())}}}async function k(g=0,T=0){const x=new Date(a.year,a.month+g,1);a.month=x.getMonth(),a.year=x.getFullYear();const L=++c;s=null,f=!1,d=!1,o.querySelector("h2").textContent=jo[a.month]+" "+a.year,y.innerHTML="",ne(!0);try{const _=await r(a.year,a.month,!0);if(L!==c)return;s=_}catch{if(L!==c)return;f=!0}i=T||S()&&w()||S()||p()[0]||1;const D=(s==null?void 0:s.month_notes)||[];D.length&&(y.innerHTML="<h3>Прихожанам на заметку</h3><div>"+D.map(_=>`<p>${/пост\b|пост\s/i.test(_)?Go:jt}<span>${W(_).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),ne()}function q(g){var x;const T=g+(7-v(g))%7;return((x=s.weeks)==null?void 0:x[T])||""}function P(g){return g.length?g.map(T=>{const{time:x,name:L}=we(T);return`<div class="pc-line"><b>${W(x)}</b><span>${W(L)}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function X(g,T){return`<div class="pc-actions">
            ${C(g,T)?`<button data-act="save" data-d="${g}">${ct}В календарь</button>`:""}
            <button data-act="share" data-d="${g}">${Fo}Поделиться</button>
          </div>`}function wn(g){var B;const T=s.days[g]||{},x=T.services||[],L=S()&&w()===g,D=[(B=s.weeks)==null?void 0:B[g],T.saint,...T.notes||[]].filter(Boolean),_=L&&x.find(R=>C(g,[R]));return`<article class="pc-card ${i===g&&!L?"pc-chosen":""} ${L?"pc-near":""}" data-date="${g}">
          ${_?`<div class="pc-next-label">Ближайшая служба${x.length>1?" в "+W(we(_).time):""}</div>`:""}
          <header>
            <h3>${$(g)}</h3>
            <span class="${v(g)===0?"pc-red":""}">${me[v(g)]}</span>
          </header>
          ${D.map(R=>'<p class="pc-caption">'+W(R)+"</p>").join("")}
          ${P(x)}
          ${x.length?X(g,x):""}
        </article>`}function Sn(g){const T=s.days[g]||{},x=T.services||[],L=q(g),D=[T.saint,...T.notes||[]].filter(Boolean),_=p().filter(R=>R<g).pop(),B=p().find(R=>R>g);return`<article class="pc-card pc-detail" data-date="${g}">
          <header class="pc-head">
            <button data-act="day" data-d="${_||0}" ${_?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${$(g)}</h3>
              <span class="${v(g)===0?"pc-red":""}">${me[v(g)]}</span>
            </div>
            <button data-act="day" data-d="${B||0}" ${B?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${L?`<p class="pc-week">${W(L)}</p>`:""}
          ${P(x)}
          ${D.length?`<div class="pc-note">${D.map(R=>'<p class="pc-caption">'+W(R)+"</p>").join("")}</div>`:""}
          ${x.length?X(g,x):""}
        </article>`}function kn(){const g=p(),T=g.filter(L=>C(L,s.days[L].services)),x=S()?T.slice(0,5):g;return g.length?`<div class="pc-list">
            ${x.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(d?g:x).map(L=>wn(L)).join("")}
            ${x.length<g.length?`<button class="pc-more" data-act="all" aria-expanded="${d}">${d?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function $n(){var B;const g=(v(1)+6)%7,T=l&&Wo(),x=T?Math.floor((i+g-1)/7)*7:0,L=T?x+7:Math.ceil((b()+g)/7)*7;let D=Uo.map(R=>"<span>"+R+"</span>").join("");for(let R=x;R<L;R++){const O=R+1-g;if(O<1||O>b()){D+="<span></span>";continue}const V=s.days[O],xe=(V==null?void 0:V.services)||[],Tn=bt(xe);D+=`<button data-act="day" data-d="${O}" aria-pressed="${i===O}"
                ${S()===O?'aria-current="date"':""}
                aria-label="${$(O)}, ${me[v(O)]}. ${W(xe.join(", ")||"Нет служб")}"
                class="${xe.length?"pc-busy":""} ${(V==null?void 0:V.type)==="feast"||(B=V==null?void 0:V.notes)!=null&&B.some(Me=>/праздник/i.test(Me))?"pc-feast":""}">
                ${O}<span>${Tn.map(Me=>'<i class="pc-'+Me.id+'"></i>').join("")}</span></button>`}const _=bt(Object.values(s.days).flatMap(R=>(R==null?void 0:R.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${D}</div>
          ${_.length?`<div class="pc-key">${_.map(R=>`<span><i class="pc-${R.id}"></i>${R.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!l}">${l?"Весь месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${Sn(i)}</aside></div>`}function ne(g=!1){m.disabled=!N(),o.querySelectorAll(".pc-tabs button").forEach(T=>T.setAttribute("aria-pressed",T.dataset.act===h)),u.innerHTML=g?'<p class="pc-center">Загрузка…</p>':f?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':s!=null&&s.days?h==="days"?kn():$n():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function En(g){const T=s.days[g],x=["Храм Георгия Победоносца, Монино",$(g)+" "+a.year+" · "+me[v(g)],q(g),T.saint,...T.services,...T.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:x});await navigator.clipboard.writeText(x),H("Расписание скопировано")}catch(L){L.name!=="AbortError"&&window.prompt("Скопируйте расписание",x)}}function et(g,T=!1){if(g<1||g>b())return;i=g,ne();const x=T?u.querySelector(`.pc-head button[data-d="${g}"]:not([disabled])`)||u.querySelector(".pc-head button:not([disabled])"):u.querySelector(`.pc-grid [data-d="${g}"]`);x==null||x.focus({preventScroll:!0})}o.addEventListener("click",g=>{var D,_,B,R;const T=g.target.closest("button[data-act]");if(!T||T.disabled)return;const{act:x,d:L}=T.dataset;switch(x){case"today":return a.year=Q().getUTCFullYear(),a.month=Q().getUTCMonth(),h==="days"&&(h="month"),k(0,Q().getUTCDate());case"next":return k(1);case"prev":return k(-1);case"retry":return k();case"export":return I();case"save":return A(+L,T);case"share":return En(+L);case"day":return et(+L,!!T.closest(".pc-head"));case"week":l=!l;break;case"all":d=!d;break;case"days":case"month":h=x;try{localStorage.setItem("parish.view",h)}catch{}h==="days"&&S()&&!((D=s==null?void 0:s.days)!=null&&D[i])&&(i=w()||S()),h==="days"&&S()&&((_=s==null?void 0:s.days)!=null&&_[i])&&(d=!p().filter(O=>C(O,s.days[O].services)).slice(0,5).includes(i))}ne(),x==="days"&&((B=u.querySelector(`[data-date="${i}"]`))==null||B.scrollIntoView({block:"nearest"})),x==="all"&&o.scrollIntoView({block:"start"}),x==="week"&&((R=u.querySelector(".pc-collapse"))==null||R.focus({preventScroll:!0}))});let re;u.addEventListener("touchstart",g=>{re=g.touches.length===1&&g.target.closest("aside")&&!g.target.closest("button")?g.touches[0]:null},{passive:!0}),u.addEventListener("touchend",g=>{if(!re)return;const T=g.changedTouches[0],x=T.clientX-re.clientX,L=T.clientY-re.clientY;re=null,Math.abs(x)>Math.max(55,Math.abs(L)*1.5)&&et(i-Math.sign(x))}),(rt=(tt=window.matchMedia)==null?void 0:(nt=tt.call(window,"(max-width: 767px)")).addEventListener)==null||rt.call(nt,"change",()=>{h==="month"&&s&&ne()}),await k()}async function Xo(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const i=await fetch("./sw.js");if(i.ok){const d=(await i.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(n=d[1])}}catch(i){console.warn("Не удалось получить версию из sw.js",i)}const r="toprotor@protonmail.com",o=encodeURIComponent("Предложение по улучшению сайта храма"),a=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),s=`mailto:${r}?subject=${o}&body=${a}`;t.innerHTML=`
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
                            <a href="${s}">Обратная связь</a>
                        </div>
                    </div>
                </div>

                <div class="footer-bottom">
                    <span>&copy; ${new Date().getFullYear()} Храм Георгия Победоносца, пгт Монино</span>
                    <span class="footer-meta-links">
                        <span>Версия: ${n}</span>
                        <a href="${s}">Обратная связь</a>
                    </span>
                </div>

                <!-- Мобильный компактный блок: версия, обратная связь, ВКонтакте -->
                <div class="footer-mobile">
                    <span class="footer-mobile-version">Версия ${n}</span>
                    <div class="footer-mobile-links">
                        <a class="footer-mobile-feedback" href="${s}">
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
    `,t.querySelectorAll("[data-footer-vk]").forEach(i=>{i.appendChild(Pt("./assets/icons/contacts-icons.svg","icon-vk"))})}const Qo={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},vt=50;async function Jo(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await On(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,o)=>{const a=Qo[r.id]||"";return`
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
                        ${ea(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Zo(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".history-period"),a=r.closest(".history-period-media");a&&a.remove(),o&&o.classList.add("history-period--no-media")})})}}function Zo(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),o=e.querySelector('[data-stage-nav="next"]');let a=Math.max(0,t.findIndex(i=>i.classList.contains("active")));const s=i=>{if(i<0||i>=n.length)return;a=i,t.forEach((d,l)=>{const h=l===i;d.classList.toggle("active",h),d.setAttribute("aria-pressed",h?"true":"false")}),n.forEach((d,l)=>{d.hidden=l!==i}),r&&(r.disabled=i===0),o&&(o.disabled=i===n.length-1);const c=t[i];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((i,c)=>{i.addEventListener("click",()=>s(c))}),r&&r.addEventListener("click",()=>s(a-1)),o&&o.addEventListener("click",()=>s(a+1)),r&&(r.disabled=a===0),o&&(o.disabled=a===n.length-1),n.forEach(i=>{let c=null,d=null;i.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,d=null;return}c=l.touches[0].clientX,d=l.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",l=>{if(c===null)return;const h=l.changedTouches&&l.changedTouches[0],f=h?h.clientX-c:0,u=h?h.clientY-d:0;c=null,d=null,!(Math.abs(u)>Math.abs(f))&&(f<=-vt?s(a+1):f>=vt&&s(a-1))},{passive:!0}),i.addEventListener("touchcancel",()=>{c=null,d=null},{passive:!0})})}function ea(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function ta(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Fn(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(a=>/настоятел/i.test(a.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${na(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${ra(r)}
            </div>
        </article>
    `;const o=e.querySelector(".rector-photo img");o&&o.addEventListener("error",()=>{const a=document.createElement("div");a.className="rector-photo rector-photo--placeholder",a.textContent="✥";const s=o.closest(".rector-photo");s&&s.replaceWith(a)})}function na(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function ra(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function oa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Pn(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((o,a)=>(o.level||0)-(a.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(sa).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(o=>{o.addEventListener("error",()=>{const a=o.closest(".hierarchy-step-photo");a&&a.remove()})})}function aa(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function sa(e){const t=aa(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function ia(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Un(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],o=t&&Array.isArray(t.links)?t.links.filter(s=>s&&s.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const a=ca(t.image);e.innerHTML=`
        <article class="patron">
            ${a?`
            <div class="patron-media">
                <img src="${a}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${r.length?`<div class="patron-life">${r.map(s=>`<p>${s}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${o.length?`
                <div class="patron-links">
                    ${o.map(s=>`<a class="patron-link" href="${s.url}" target="_blank" rel="noopener">${s.label||s.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(s=>{const i=()=>{const c=s.closest(".patron-media");c&&c.remove()};if(s.complete&&s.naturalWidth===0){i();return}s.addEventListener("error",i)})}function ca(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const la=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],da={history:Jo,rector:ta,hierarchy:oa,patron:ia};function ua(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${la.map(c=>`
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),o=t.querySelector(".church-screen-content"),a=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const d=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){d();return}c.addEventListener("error",d)});const s=()=>{r.hidden=!0,n.hidden=!1,delete o.dataset.tab,o.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=c=>{const d=da[c];d&&(n.hidden=!0,r.hidden=!1,o.dataset.tab=c,o.innerHTML="",d(o),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>i(c.dataset.section))}),a.addEventListener("click",s)}async function ha(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([ze(),qt()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const o=r&&r.schedule_info,a=o&&o.title?String(o.title):"",s=o&&Array.isArray(o.items)?o.items.filter(c=>c&&(c.name||c.time)):[];a&&s.length&&`${a}${s.map(c=>{const d=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${d}${d&&l?" — ":""}${l}</li>`}).join("")}`;const i=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function fa(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(o=>o&&typeof o.url=="string"&&o.url.trim()).map(o=>({label:typeof o.label=="string"&&o.label.trim()?o.label.trim():"Открыть 3D-тур",url:o.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function ma(e){var I;const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([ze(),qt()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const o=n.working_hours.map(k=>`<li>${k}</li>`).join(""),a=r&&r.schedule_info,s=a&&a.title?String(a.title):"",i=a&&Array.isArray(a.items)?a.items.filter(k=>k&&(k.name||k.time)):[],c=s&&i.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${s}</h3>
                <ul class="contacts-schedule-list">
                    ${i.map(k=>{const q=k.name?`<strong>${k.name}</strong>`:"",P=k.time?String(k.time):"";return`<li class="contacts-schedule-item">${q}${q&&P?" — ":""}${P}</li>`}).join("")}
                </ul>
            </div>`:"",d="55.828678, 38.201837",[l,h]=d.split(",").map(k=>k.trim()),f=`https://yandex.ru/map-widget/v1/?ll=${h}%2C${l}&z=16&pt=${h},${l}&l=map`,u=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${d}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${d}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${h},${l}`}],m=fa(n),y=`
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
                    ${u.map(k=>`
                        <a href="${k.url}" target="_blank" rel="noopener" class="route-option">
                            ${k.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,v=m?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${m.title}</p>
            <p class="action-menu-text">${m.description}</p>
            <div class="action-options">
                ${m.links.map(k=>`<a href="${k.url}" target="_blank" rel="noopener" class="action-option">${k.label}</a>`).join("")}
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
                    ${m?`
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
        ${b}
    `;const S="./assets/icons/contacts-icons.svg",p=document.getElementById("social-vk");p&&p.appendChild(Pt(S,"icon-vk","icon-social-small"));const w=t.querySelector(".contacts-actions"),$=Array.from(t.querySelectorAll(".action-btn")),M=(k=null)=>{$.forEach(q=>{if(q===k)return;const P=document.getElementById(q.getAttribute("aria-controls"));P&&P.classList.remove("open"),q.classList.remove("is-open"),q.setAttribute("aria-expanded","false")})};$.forEach(k=>{const q=document.getElementById(k.getAttribute("aria-controls"));q&&k.addEventListener("click",P=>{P.stopPropagation();const X=!q.classList.contains("open");M(k),q.classList.toggle("open",X),k.classList.toggle("is-open",X),k.setAttribute("aria-expanded",String(X))})}),w&&document.addEventListener("click",k=>{w.contains(k.target)||M()}),document.addEventListener("keydown",k=>{k.key==="Escape"&&M()});const C=t.querySelector("#routeBtn"),N=t.querySelector("#routeSheet"),E=()=>{N&&(N.hidden=!1,requestAnimationFrame(()=>N.classList.add("open")),C&&C.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},A=()=>{N&&(N.classList.remove("open"),C&&C.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{N&&!N.classList.contains("open")&&(N.hidden=!0)},250))};C==null||C.addEventListener("click",k=>{k.stopPropagation(),E()}),t.querySelectorAll("[data-close-route]").forEach(k=>{k.addEventListener("click",A)}),document.addEventListener("keydown",k=>{k.key==="Escape"&&N&&!N.hidden&&A()})}function je(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(i=>`<li>${i}</li>`).join("")}</ul>`:`<p class="info-message">${e.message||""}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${e.title||"Информация"}</h3>
                ${r}
                <button class="info-btn">${e.buttonText||"Понятно"}</button>
                ${e.thanksText?`<p class="info-thanks">${e.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const o=n.querySelector(".modal-close"),a=n.querySelector(".info-btn"),s=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};o.addEventListener("click",s),a.addEventListener("click",s),n.addEventListener("click",i=>{i.target===n&&s()})}function pa(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function ga(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return pa(t)}async function dn(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const o=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([o]),!0}catch{}return ga(r)}const G={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},ya="Скопировано",wt=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Ht}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Поделиться фото" aria-label="Поделиться цитатой как фото">
            ${Ut}
        </button>
    </div>`;async function ba(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=i=>{var c,d;(c=i.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>va(i,n)),(d=i.querySelector(".quote-share-btn"))==null||d.addEventListener("click",()=>Sa(i,n))},o=i=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${wt}
            </div>
            <div class="quote-text-wrapper">
                ${i.html}
            </div>
        `,n={isFallback:!1,data:i},r(c))},a=()=>{const i=document.getElementById("az_quote_wrap");i&&(i.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${wt}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${G.text}</blockquote>
                <cite class="quote-fallback-source">${G.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:G.text,link:G.link,title:G.source}},r(i))};let s=null;try{s=await Wn()}catch(i){console.warn("[Quote] Цитата дня Азбуки недоступна:",i)}s&&s.html?o(s):a()}function va(e,t){const n=wa(e,t),r=`<blockquote>${St(n.text)}</blockquote><p><em>${St(n.source)}</em></p>`,o=`> ${n.text}

_${n.source}_`;dn(r,o).then(a=>{H(a?ya:"Не удалось скопировать")})}function wa(e,t){if(t&&t.isFallback)return{text:G.text,source:G.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",o="";if(n){const a=Array.from(n.children).filter(s=>(s.innerText||"").trim());a.length>=2?(r=a[0].innerText.trim(),o=a.slice(1).map(s=>s.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!o){const a=t&&t.data&&t.data.title;o=a&&a.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:o}}function St(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function Sa(e,t){const n=e.querySelector(".quote-share-btn");n&&(n.disabled=!0);try{const r=ka(e,t),o={files:[r]};if(typeof navigator.share=="function"&&(!navigator.canShare||navigator.canShare(o))){await navigator.share(o);return}const a=document.createElement("a");a.href=URL.createObjectURL(r),a.download=r.name,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),3e4),H("Пересылка недоступна. Скачиваем фото")}catch(r){if(r.name==="AbortError")return;console.error("[Quote] Ошибка отправки фото:",r),H("Не удалось поделиться фото")}finally{n&&(n.disabled=!1)}}function kt(e,t,n){const r=[];for(const o of t.trim().split(/\n+/)){let a="";for(const s of o.trim().split(/\s+/)){const i=a?a+" "+s:s;if(e.measureText(i).width<=n){a=i;continue}a&&r.push(a),a="";for(const c of s)a&&e.measureText(a+c).width>n&&(r.push(a),a=""),a+=c}a&&r.push(a)}return r}function ka(e,t){const n=e.querySelector(".quote-text-wrapper"),r=n.cloneNode(!0),o=r.lastElementChild;let a="";o&&(o.matches("cite, a, small, footer")||o.querySelector("a, cite")||r.children.length>1&&o.textContent.trim().length<90)&&(a=o.textContent.trim(),o.remove()),r.querySelectorAll("br").forEach(E=>E.replaceWith(`
`)),r.querySelectorAll("p, div, blockquote").forEach(E=>E.append(`
`));let s=r.textContent.trim();s||(s=n.innerText.trim(),a=""),!a&&(t!=null&&t.data.title)&&!s.includes(t.data.title)&&(a=t.data.title.trim());const i=getComputedStyle(e),c=E=>i.getPropertyValue("--"+E).trim(),d=c("font-main")||"Georgia, serif",l="italic 54px "+d,h="bold 33px "+d,f=document.createElement("canvas"),u=f.getContext("2d"),m=1080,y=84;u.font=l;const b=kt(u,s,m-y*2);u.font=h;const v=kt(u,a,m-y*2),S=164+b.length*72,p=S+(v.length?50+v.length*46:0)+y,w=Math.min(1,8192/p);f.width=Math.ceil(m*w),f.height=Math.ceil(p*w),u.scale(w,w);const $=u.createLinearGradient(0,0,m,p);$.addColorStop(0,c("paper-2")),$.addColorStop(1,c("surface")),u.fillStyle=$,u.fillRect(0,0,m,p),u.strokeStyle=c("gold"),u.lineWidth=2,u.globalAlpha=.55,u.strokeRect(29,29,m-58,p-58),u.globalAlpha=1,u.textAlign="center",u.fillStyle=c("primary"),u.font="bold 28px "+d,u.fillText("ЦИТАТА ДНЯ",m/2,112),u.fillStyle=c("gold");for(const E of[y,m-y-300])u.fillRect(E,101,300,2);u.fillStyle=c("primary"),u.font=l,b.forEach((E,A)=>u.fillText(E,m/2,215+A*72)),v.length&&(u.fillStyle=c("gold"),u.fillRect(m/2-45,S+24,90,3),u.fillStyle=c("text"),u.font=h,v.forEach((E,A)=>u.fillText(E,m/2,S+83+A*46)));const M=f.toDataURL("image/png").split(",")[1];if(!M)throw new Error("Ошибка экспорта PNG");const C=atob(M),N=new Uint8Array(C.length);for(let E=0;E<N.length;E++)N[E]=C.charCodeAt(E);return new File([N],"цитата-дня.png",{type:"image/png"})}function $a(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function un(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:o="",showButton:a=!0,buttonText:s="Читать на Азбуке.ру →"}=n,i=t.link||$a(t.html,null),c=a&&!!i;return e.innerHTML=`
        <div class="azbyka-widget ${o}">
            <div class="azbyka-label">${r}</div>
            <div class="azbyka-text">${t.html}</div>
            ${c?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${s}
                    </a>
                </div>`:""}
        </div>
    `,!0}function hn(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function fn(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:o="",text:a="",message:s="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:i="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,d=!!(o||a),l=d?`
            <div class="azbyka-text azbyka-fallback">
                ${o?`<h3 class="azbyka-fallback-title">${o}</h3>`:""}
                ${a?`<p class="azbyka-fallback-text">${a}</p>`:""}
            </div>`:`<p class="azbyka-empty">${s}</p>`,h=["azbyka-widget",d?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${h}">
            <div class="azbyka-label">${n}</div>
            ${l}
            ${i?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${c}
                    </a>
                </div>`:""}
        </div>
    `}const Ce="Вопрос дня",$t={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function Ea(e){const t=document.getElementById(e);if(!t)return;hn(t,Ce);let n=null;try{n=await Yn()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){fn(t,{label:Ce,modifier:"azbyka-question",heading:$t.heading,text:$t.text});return}un(t,n,{label:Ce,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const Ie="Термин дня",Et={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Ta(e){const t=document.getElementById(e);if(!t)return;hn(t,Ie);let n=null;try{n=await Gn()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){fn(t,{label:Ie,modifier:"azbyka-term",heading:Et.heading,text:Et.text});return}un(t,n,{label:Ie,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const xa="https://azbyka.ru/days/widgets/presentations.json",Je="Святые дня",Ma=12e3;async function Aa(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${Je}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await La(Ma),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");Ca(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),Ia(t)}}}async function La(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),o=await fetch(`${xa}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!o.ok)throw new Error(`HTTP ${o.status}`);return await o.json()}finally{clearTimeout(n)}}function Ca(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],o=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${Je}</div>
        <div class="azbyka-saints-body">
            ${o?`<div class="days-image">${o}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(a=>{a.target||(a.target="_blank",a.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(a=>{if(a.style.width="",a.style.height="",a.style.maxWidth="",a.removeAttribute("width"),a.removeAttribute("height"),!a.alt){const s=a.closest("a");a.alt=s&&s.title||"Икона святого дня"}a.loading="lazy",a.decoding="async"})}function Ia(e){e.innerHTML=`
        <div class="azbyka-label">${Je}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function Na(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function Ra(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function _a(e){const s=[],i=e.length;let c=0,d=128,l=72,h=e.lastIndexOf("-");h<0&&(h=0);for(let f=0;f<h;f++){const u=e.charCodeAt(f);if(u>=128)throw new Error("bad punycode");s.push(u)}for(let f=h>0?h+1:0;f<i;){const u=c;let m=1;for(let b=36;;b+=36){if(f>=i)throw new Error("bad punycode");const v=Na(e.charCodeAt(f++));if(v<0)throw new Error("bad punycode digit");c+=v*m;const S=b<=l?1:b>=l+26?26:b-l;if(v<S)break;m*=36-S}const y=s.length+1;l=Ra(c-u,y,u===0),d+=Math.floor(c/y),c%=y,s.splice(c,0,d),c++}return s.map(f=>String.fromCodePoint(f)).join("")}function Da(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return _a(t.slice(4))}catch{return t}}).join(".")}function qa(){try{const e=location.origin,t=location.hostname,n=Da(t),r=e.replace(`://${t}`,`://${n}`),o=`${location.pathname}#services`;return{href:`${e}${o}`,display:`${r}${o}`}}catch{return{href:"#services",display:"#services"}}}const Ba=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Oa=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function Pa(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function Ua(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${Pa(r)}`}const Ha="Скопировано";function pe(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function ja(e,t){const{href:n,display:r}=qa(),o=e.map(d=>{const l=pe(d.time||"—:—"),h=pe(d.name||"Богослужение");return`<li>${l} — ${h}</li>`}).join(""),a=e.map(d=>{const l=d.time||"—:—",h=d.name||"Богослужение";return`• ${l} — ${h}`}).join(`
`),i=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${pe(t)}</strong></p><ul>${o}</ul></blockquote><p>Открыть календарь: <a href="${n}">${pe(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${a}

Открыть календарь: ${r}`;return{html:i,plain:c}}let se=null;function Fa(e,t,n){se&&(clearTimeout(se),se=null);let r=null;if(t.forEach(d=>{const l=String(d.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const h=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||h>r)&&(r=h)}),r===null)return;const o=Math.floor(r/60),a=r%60,i=new Date(n.date.getFullYear(),n.monthIndex,n.day,o,a,0,0).getTime()+3600*1e3-Date.now();if(i<=0)return;const c=Math.min(i+1e3,1440*60*1e3);se=setTimeout(()=>{se=null,mn(e)},c)}async function mn(e){var c,d,l;const t=document.getElementById(e);if(!t)return;const n=await Bt(1);if(!n.length){t.innerHTML="";return}const r=n[0],o=`${Oa[r.date.getDay()]}, ${r.day} ${Ba[r.monthIndex]||""}`,a=Ua(r.date),s=n.map(h=>`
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
                        ${Ut}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Qn}
                    </button>
                </div>
            </div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${o}</span>
                <span class="mob-nearest-until">${a}</span>
            </div>
            <ul class="mob-nearest-list">${s}</ul>
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `;const i=t.querySelector(".mob-nearest");(c=i.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:h,plain:f}=ja(n,o);dn(h,f).then(u=>{H(u?Ha:"Не удалось скопировать")})}),(d=i.querySelector(".mob-photo-btn"))==null||d.addEventListener("click",async h=>{const f=h.currentTarget;f.disabled=!0;try{const{blob:u,file:m}=await Bo(i,{filename:"ближайшая-служба.png"}),y=await Oo(m,u,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});Po(y)}catch(u){console.error("[Nearest] Не удалось сделать скриншот:",u),H("Не удалось создать картинку")}finally{f.disabled=!1}}),(l=i.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async h=>{const f=h.currentTarget,u=r.date.getFullYear(),m=n.map((b,v)=>({year:u,monthIndex:b.monthIndex,day:b.day,time:b.time,name:b.name||"Богослужение",index:v}));if(!(!m.length||!await He())){f.disabled=!0;try{const b=De(m),v=`sluzhba-${u}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,S=Oe(b,v),p=await Pe(S,{title:"Богослужение",text:"Богослужение",downloadName:v});Ue(p,{calendar:!0})}catch(b){console.error("[Nearest] Не удалось собрать .ics:",b),H("Не удалось сохранить файл")}finally{f.disabled=!1}}}),Fa(e,n,r)}const za={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Y=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),ge=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function pn(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await Bn()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,pn(e)};return}const r=(n||[]).filter(p=>p&&p.src&&!p.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const o=new Map;r.forEach((p,w)=>{const $=p.category||"";o.has($)||o.set($,{label:p.categoryLabel||za[$]||($?$.replace(/_/g," "):"Другие фотографии"),indices:[]}),o.get($).indices.push(w)});const a=4,s=p=>{const w=p.filter($=>Number.isFinite(Number(r[$].cover))).sort(($,M)=>Number(r[$].cover)-Number(r[M].cover)).slice(0,a);return w.length?w:[p[0]]},i=[...o.values()].map(p=>({...p,coverIndices:s(p.indices)})),c=[];for(const p of i){const w=p.coverIndices[0];if(Number.isInteger(w)&&!c.includes(w)&&c.push(w),c.length===a)break}for(let p=0;p<r.length&&c.length<a;p++)c.includes(p)||c.push(p);const d=[{label:"Все фотографии",indices:r.map((p,w)=>w),coverIndices:c},...i];let l=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${d.map((p,w)=>{const $=p.coverIndices||[p.indices[0]];return`<button type="button" class="gallery-album" data-album="${w}">
                        <div class="gallery-album-cover${$.length>1?" gallery-album-cover--collage":""}" data-count="${$.length}">
                            ${$.map(M=>`<img src="${Y(r[M].src)}" alt="" loading="lazy" decoding="async">`).join("")}
                        </div>
                        <span class="gallery-album-info">${Y(p.label)}<small>${p.indices.length} фото</small></span>
                    </button>`}).join("")}
            </div>
            <section class="gallery-detail" hidden>
                <button type="button" class="gallery-back">← Назад к альбомам</button>
                <h2 class="gallery-album-title" tabindex="-1"></h2>
                <p class="gallery-album-count"></p>
                <div class="gallery-grid gallery-photos"></div>
            </section>
        </div>`;const h=t.querySelector(".gallery-albums"),f=t.querySelector(".gallery-detail"),u=t.querySelector(".gallery-photos"),m=t.querySelector(".gallery-album-title");let y=null,b=0;const v=t.querySelector(".gallery-page-head"),S=()=>l?l.indices.map(p=>r[p]):[];h.addEventListener("click",p=>{const w=p.target.closest("[data-album]");w&&(l=d[Number(w.dataset.album)],l&&(y=w,b=window.scrollY,m.textContent=l.label,f.querySelector(".gallery-album-count").textContent=`${l.indices.length} фото`,u.innerHTML=l.indices.map($=>Va(r[$],$)).join(""),Wa(u),h.hidden=!0,v.hidden=!0,f.hidden=!1,m.focus({preventScroll:!0}),f.scrollIntoView({block:"start",behavior:"instant"})))}),f.querySelector(".gallery-back").addEventListener("click",()=>{f.hidden=!0,u.replaceChildren(),l=null,h.hidden=!1,v.hidden=!1,y==null||y.focus({preventScroll:!0}),window.scrollTo({top:b,behavior:"instant"})}),h.querySelectorAll("img").forEach(p=>{const w=()=>{p.style.visibility="hidden"};p.addEventListener("error",w),p.complete&&!p.naturalWidth&&w()}),Ya({grid:u,photos:r,getVisiblePhotos:S})}function Va(e,t){const n=e.alt||"",r=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${Y(r)}" data-index="${t}"
                aria-label="${Y(n||"Открыть фотографию")}">
            <img src="${Y(e.src)}" alt="${Y(n)}" loading="lazy" decoding="async">
        </button>`}function Wa(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),o=document.createElement("span");o.className="gallery-item-placeholder",o.textContent="✥",t.replaceWith(o),r&&(r.dataset.broken="1",r.disabled=!0,r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function Ya({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const o=r.querySelector(".gallery-lightbox-stage"),a=r.querySelector(".gallery-lightbox-img"),s=r.querySelector(".gallery-lightbox-counter"),i=r.querySelector(".gallery-lightbox-caption"),c=r.querySelector(".gallery-lightbox-thumbs"),d=r.querySelector(".gallery-lightbox-close"),l=r.querySelector('[data-dir="prev"]'),h=r.querySelector('[data-dir="next"]');let f=[],u=0,m=!1,y=null;a.addEventListener("error",()=>{m&&(a.hidden=!0,i.textContent="Не удалось загрузить фотографию",i.hidden=!1)});let b=0;const v=()=>{c.innerHTML=f.map((E,A)=>{const k=E.alt||""||`Фото ${A+1} из ${f.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${A}"
                        aria-label="${Y(k)}">
                    <img src="${Y(E.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},S=(E=ge())=>{const A=c.querySelectorAll(".gallery-lightbox-thumb");A.forEach((k,q)=>{const P=q===u;k.classList.toggle("active",P),P?k.setAttribute("aria-current","true"):k.removeAttribute("aria-current")});const I=A[u];I&&typeof I.scrollIntoView=="function"&&I.scrollIntoView({behavior:E,inline:"center",block:"nearest"})},p=({scroll:E=ge()}={})=>{const A=f[u];if(!A)return;a.hidden=!1,s.textContent=`${u+1} / ${f.length}`,a.src=A.src;const I=A.alt||"";a.alt=I,i.textContent=I,i.hidden=!I;const k=f.length>1;l.hidden=!k,h.hidden=!k,c.hidden=!k,S(E)},w=E=>{f.length<=1||(u=(u+E+f.length)%f.length,p({scroll:ge()}))},$=(E,A)=>{const I=new Set([...e.querySelectorAll(".gallery-item:disabled")].map(k=>t[Number(k.dataset.index)]));f=n().filter(k=>!I.has(k)),f.length&&(u=f.indexOf(t[E]),u<0&&(u=0),y=A||null,r.hidden=!1,m=!0,document.body.classList.add("gallery-lightbox-open"),v(),p({scroll:"auto"}),d.focus({preventScroll:!0}))},M=()=>{m&&(r.hidden=!0,m=!1,a.removeAttribute("src"),c.replaceChildren(),f=[],document.body.classList.remove("gallery-lightbox-open"),y&&document.contains(y)&&y.focus({preventScroll:!0}),y=null)};e.addEventListener("click",E=>{const A=E.target.closest(".gallery-item");if(!A||A.dataset.broken==="1")return;const I=Number(A.dataset.index);Number.isInteger(I)&&$(I,A)}),c.addEventListener("click",E=>{const A=E.target.closest(".gallery-lightbox-thumb");if(!A)return;const I=Number(A.dataset.thumbIndex);!Number.isInteger(I)||I===u||(u=I,p({scroll:ge()}))}),d.addEventListener("click",M),l.addEventListener("click",()=>w(-1)),h.addEventListener("click",()=>w(1)),r.addEventListener("click",E=>{Date.now()-b<350||(E.target===r||E.target===o)&&M()});let C=null,N=null;o.addEventListener("touchstart",E=>{E.touches.length===1&&(C=E.touches[0].clientX,N=E.touches[0].clientY)},{passive:!0}),o.addEventListener("touchcancel",()=>{C=N=null}),o.addEventListener("touchend",E=>{if(C===null)return;const A=E.changedTouches[0],I=A.clientX-C,k=A.clientY-N;C=null,N=null,!(Math.abs(I)<40||Math.abs(I)<=Math.abs(k))&&(b=Date.now(),w(I<0?1:-1))},{passive:!0}),document.addEventListener("keydown",E=>{if(m)if(E.key==="Tab"){const A=[...r.querySelectorAll("button:not([disabled])")].filter(q=>q.getClientRects().length),I=A[0],k=A[A.length-1];E.shiftKey&&(document.activeElement===I||!r.contains(document.activeElement))?(E.preventDefault(),k==null||k.focus()):!E.shiftKey&&(document.activeElement===k||!r.contains(document.activeElement))&&(E.preventDefault(),I==null||I.focus())}else E.key==="Escape"?M():E.key==="ArrowLeft"?(E.preventDefault(),w(-1)):E.key==="ArrowRight"&&(E.preventDefault(),w(1))})}const Tt="install_prompt_shown";function Ga(e){try{return localStorage.getItem(e)}catch{return null}}function Ka(e,t){try{localStorage.setItem(e,t)}catch{}}function Xa(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Ga(Tt))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let o=null,a=null,s=!1;const i=document.createElement("div");i.className="install-prompt",document.body.appendChild(i);const c=()=>{s=!0,i.classList.remove("visible"),Ka(Tt,"true"),setTimeout(()=>i.remove(),300)},d=l=>{if(s||a===l)return;a=l;let h="",f="";n?(h='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',f='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(h="Нажмите кнопку ниже, чтобы установить приложение.",f=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(h="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",f='<button type="button" class="install-prompt-close">Понятно</button>')),i.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${h}</p>
                </div>
                <div class="install-prompt-actions">
                    ${f}
                </div>
            </div>
        `;const u=i.querySelector(".install-prompt-close");u&&u.addEventListener("click",c);const m=i.querySelector("#nativeInstallBtn");m&&m.addEventListener("click",async()=>{o&&(o.prompt(),await o.userChoice,o=null,c())}),setTimeout(()=>i.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),o=l,d("native")}),window.addEventListener("appinstalled",()=>{o=null,c()}),setTimeout(()=>{a||d("fallback")},2e3)}const gn="weather_snow_cache",Qa=1800*1e3,Ja=5e3,Za=55.835,es=38.185,ts=new Set([71,73,75,77,85,86]),ns=`https://api.open-meteo.com/v1/forecast?latitude=${Za}&longitude=${es}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let ye=null;function rs(){try{const e=localStorage.getItem(gn);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function os(e){try{localStorage.setItem(gn,JSON.stringify(e))}catch{}}async function as(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},Ja);try{const n=await fetch(ns,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),o=r&&r.current;if(!o)throw new Error("в ответе нет блока current");const a=Number(o.weather_code),s=Number(o.snowfall||0);return ts.has(a)||s>0}finally{clearTimeout(t)}}async function ss(){const e=rs();return e&&Date.now()-e.ts<Qa?e.snowing:(ye||(ye=as().then(t=>(os({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{ye=null})),ye)}const xt="snow-layer",is="snowflake",cs=26,ls=14,yn="(max-width: 767px)",Fe="snow_override";let j=null,Mt=!1,At=0,Ne=null;function ds(e){try{return localStorage.getItem(e)}catch{return null}}function Lt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function us(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Ze(){return!!(window.matchMedia&&window.matchMedia(yn).matches)}function bn(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function hs(){return Ze()?ls:cs}function vn(){const e=ds(Fe);return e==="on"||e==="off"?e:null}function ee(e){e==="on"||e==="off"?Lt(Fe,e):Lt(Fe,null)}function fs(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?ee("on"):["0","false","off","no"].includes(t)?ee("off"):ee(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function ms(){return Ne||(Ne=ss()),Ne}function ps(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function gs(e){const t=document.createElement("span");t.className=is;const n=(e+1)*7919,r=h=>ps(n+h),o=3+Math.round(r(1)*4),a=r(2)*100,s=9+r(3)*10,i=-(r(4)*19),c=Math.round(r(5)*60-30),d=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${o}px`,t.style.height=`${o}px`,t.style.left=`${a.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${s.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${i.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",d.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function ys(){if(j||document.querySelector(`.${xt}`))return;j=document.createElement("div"),j.className=xt,j.setAttribute("aria-hidden","true");const e=hs();for(let t=0;t<e;t+=1)j.appendChild(gs(t));document.body.appendChild(j)}function bs(){j&&(j.remove(),j=null)}async function vs(){if(us())return!1;const e=vn();if(e==="on")return!0;if(e==="off"||!ue()||!Ze()||!bn())return!1;const t=await ms();return t===null?!0:t}async function Ct(){const e=At+=1,t=await vs();e===At&&(t?ys():bs())}function be(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Ct()):setTimeout(()=>Ct(),0)}function ws(){if(!Mt){if(Mt=!0,fs(),window.addEventListener("hashchange",be),window.matchMedia){const e=window.matchMedia(yn);e.addEventListener?e.addEventListener("change",be):e.addListener&&e.addListener(be)}be()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{ee("on"),window.location.reload()},off:()=>{ee("off"),window.location.reload()},auto:()=>{ee(null),window.location.reload()},state:()=>({override:vn(),winter:ue(),mobile:Ze(),home:bn(),layer:!!j})});const Ss=["home","services","calendar","church","gallery","contacts"];function ks(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return t==="calendar"?"home":Ss.includes(t)?t:"home"}let It=!1;function Nt(){const e=ks();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="gallery"&&!It&&(It=!0,pn("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{qn(),ws(),Nn("header-root"),tr("hero-root"),dr("mobile-nav-root"),ba("azbyka-quote-root"),mn("home-nearest-root"),Ea("azbyka-question-root"),Ta("azbyka-term-root"),Aa("azbyka-saints-root"),ha("church-intro"),ua("church-root"),ma("contacts-root"),ur("services-welcome-root",!0),Ko("calendar-root"),Xo("footer-root"),window.addEventListener("hashchange",Nt),Nt(),Xa(),await $s()});async function $s(){if(!localStorage.getItem("welcome_shown")){je({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await it();r&&localStorage.setItem("app_version",r.version);return}const t=await it();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(je({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Es()}async function Es(){const e=await jn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),o=t.find(a=>{if(!a||a.enabled===!1||a.id&&n.includes(a.id))return!1;if(a.until){const s=Date.parse(a.until);if(!Number.isNaN(s)&&r>s)return!1}return!0});o&&(je({type:o.type||"announcement",title:o.title,message:o.message,items:o.items,buttonText:o.buttonText,thanksText:o.thanksText}),o.id&&(n.push(o.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
