(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();const Ye="season_override",Yn=[11,0,1];function Gn(e){try{return localStorage.getItem(e)}catch{return null}}function vt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Zt(e=new Date){return Yn.includes(e.getMonth())?"winter":"summer"}function en(){const e=Gn(Ye);return e==="winter"||e==="summer"?e:null}function re(e){e==="winter"||e==="summer"?vt(Ye,e):vt(Ye,null)}function Kn(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?re("winter"):["0","false","off","no"].includes(t)?re("summer"):re(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function be(){return(en()||Zt())==="winter"}function Xn(){Kn();const e=be();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{re("winter"),window.location.reload()},off:()=>{re("summer"),window.location.reload()},auto:()=>{re(null),window.location.reload()},state:()=>({winter:be(),dateSeason:Zt(),override:en()})});const je=new Map;async function Y(e){if(je.has(e))return je.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return je.set(e,n),n}async function Qn(){try{const e=await Y("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function Jn(){try{const e=await Y("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Zn(){try{const e=await Y("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function er(){try{return await Y("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function tr(e){return String(e).padStart(2,"0")}const wt=new Set;async function Ie(e,t,n=!1){const r=new Date,o=Number.isInteger(e)?e:r.getFullYear(),a=Number.isInteger(t)?t:r.getMonth(),s=[`./data/schedule/${o}/${tr(a+1)}.json`,`./data/schedule/${o}/${a+1}.json`];for(const i of new Set(s))if(!wt.has(i))try{const c=await Y(i);return c&&c.year===void 0&&(c.year=o),c&&c.monthIndex===void 0&&(c.monthIndex=a),c}catch(c){if(c.status===404)wt.add(i);else if(n)throw c}return null}async function kt(e){const t=Number.isInteger(e)?e:new Date().getFullYear();try{const n=await Y(`./data/news/${t}/index.json`);return Array.isArray(n)?n:n.news||[]}catch{return[]}}async function tn(){try{return await Y("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function at(){try{return await Y("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function St(){try{return await Y("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function nn(){try{const e=await Y("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function nr(){try{const e=await Y("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function rn(e=3,t=new Date){const n=h=>{const u=String(h==null?"":h).match(/(\d{1,2}):(\d{2})/);return u?parseInt(u[1],10)*60+parseInt(u[2],10):null},r=(h,u,p)=>{const{year:y,monthIndex:v}=h,k=new Date(y,v,u);return(p.services||[]).map($=>{const m=$.match(/(\d{1,2}:\d{2})/);return{date:k,day:u,monthIndex:v,time:m?m[1]:"",name:(m?$.replace(m[0],""):$).trim(),saint:p.saint||""}})},o=(h,u,p)=>{const{year:y,monthIndex:v}=h;let k=null;if((p.services||[]).forEach(w=>{const T=n(w);T!=null&&(k===null||T>k)&&(k=T)}),k===null)return new Date(y,v,u+1,0,0,0,0).getTime();const $=Math.floor(k/60),m=k%60;return new Date(y,v,u,$,m,0,0).getTime()+36e5},a=h=>Object.keys(h.days).map(Number).sort((u,p)=>u-p).filter(u=>{const p=h.days[u];return!p||!Array.isArray(p.services)||!p.services.length?!1:t.getTime()<o(h,u,p)}),s=(h,u,p)=>{const y=[];let v=0;for(const k of u){const $=h.days[k];if(!(!$||!Array.isArray($.services)||!$.services.length)&&(y.push(...r(h,k,$)),v+=1,v>=p))break}return y},i=await Ie();if(i&&i.days){const h=a(i);if(h.length){const u=s(i,h,e);if(u.length)return u}}const c=i&&Number.isInteger(i.year)&&Number.isInteger(i.monthIndex)?i:{year:t.getFullYear(),monthIndex:t.getMonth()};let d=c.year,l=c.monthIndex+1;l>11&&(l=0,d+=1);const f=await Ie(d,l);if(f&&f.days){const h=a(f);if(h.length){const u=s(f,h,e);if(u.length)return u}}if(i&&i.days){const h=Object.keys(i.days).map(Number).sort((u,p)=>u-p);return s(i,h,e)}return[]}const rr="https://azbyka.ru/wp-json/az/v1",or=12e3;async function st(e){const t=new AbortController,n=setTimeout(()=>t.abort(),or);try{const r=await fetch(`${rr}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const o=await r.json();return!o||!o.html?null:{html:String(o.html),link:typeof o.link=="string"?o.link:null,title:typeof o.title=="string"?o.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function ar(){return st("bquote-of-day")}function sr(){return st("question-of-day")}function ir(){return st("term-of-day")}const cr="./images/common/hero.jpg",lr="./images/common/hero_winter.jpg";function on(e=be()){return e?lr:cr}const Q=(e,t)=>{const n=document.createElement(e);return t&&(n.textContent=t),n};async function dr(){const e=document.getElementById("parish-feed");if(!e)return;const t=new Date().getFullYear(),[n,r,o]=await Promise.all([nn(),kt(t),kt(t-1)]),a=Date.now(),s=n.filter(c=>c&&c.enabled!==!1&&(!c.until||Date.parse(c.until)>=a)&&(!c.date||Date.parse(c.date)<=a)),i=[...r,...o].filter(c=>c&&c.enabled!==!1&&(!c.date||Date.parse(c.date)<=a)).sort((c,d)=>String(d.date||"").localeCompare(String(c.date||""))).slice(0,10);e.replaceChildren();for(const[c,d]of[["Объявления",s],["Новости прихода",i]]){if(!d.length)continue;const l=Q("section");l.className="lit-card parish-feed-card",l.append(Q("h2",c));for(const f of d){const h=Q("article");if(h.append(Q("h3",f.title||"Объявление")),f.date&&h.append(Q("small",f.date)),typeof f.image=="string"&&/^\.?\/?images\/[^?#]+$/i.test(f.image)&&!f.image.includes("..")){const u=Q("img");u.src=f.image,u.alt=f.title||"Объявление",u.loading="lazy",h.append(u)}if((f.message||f.text)&&h.append(Q("p",f.message||f.text)),Array.isArray(f.items)){const u=Q("ul");for(const p of f.items)u.append(Q("li",String(p)));h.append(u)}l.append(h)}e.append(l)}}function ur(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function fr(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function $t(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const hr=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,pr=`<img class="brand-symbol" src="${hr}" alt="" aria-hidden="true">`,mr=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#prayers",page:"prayers",label:"Молитвослов"},{href:"#church",page:"church",label:"Храм"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],gr=mr;function yr(e){const t=document.getElementById(e);if(!t)return;ur(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${pr}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${gr.map(o=>`<a href="${o.href}" data-page="${o.page}" class="${o.page==="home"?"active":""}">${o.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=o=>{const a=o==="dark";n.setAttribute("aria-pressed",String(a)),n.setAttribute("aria-label",a?"Включить светлую тему":"Включить тёмную тему")};r($t()),n.addEventListener("click",()=>{r(fr())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r($t())})}function an(e,t,n=""){const r="http://www.w3.org/2000/svg",o=document.createElementNS(r,"svg");n&&o.setAttribute("class",n),o.setAttribute("aria-hidden","true"),o.setAttribute("focusable","false");const a=document.createElementNS(r,"use");return a.setAttribute("href",`${e}#${t}`),o.appendChild(a),o}const it=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,sn=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,cn=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,br=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,Et=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,ln=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,vr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${it}</svg>`,wr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],kr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Sr(e){const t=document.getElementById(e);if(!t)return;const n=on();let r=[];try{r=await rn(1)}catch{r=[]}const o=r.length?r[0]:null,a=o?`${wr[o.date.getDay()]}, ${o.day} ${kr[o.monthIndex]}`:"",s=r.length===1?`<div class="note-time">${o.time||"—:—"}</div>
           <div class="note-type">${o.name}</div>`:`<ul class="note-services">
               ${r.map(d=>`
                   <li class="note-service">
                       <span class="note-service-time">${d.time||"—:—"}</span>
                       <span class="note-service-name">${d.name}</span>
                   </li>`).join("")}
           </ul>`;t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${vr}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a>

                ${o?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${ln}</span> Ближайшее богослужение</div>
                    <div class="note-date">${a}</div>
                    ${s}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const i=t.querySelector(".hero");i&&$r(i,n);const c=t.querySelector(".hero h1");c&&Er(c)}function $r(e,t){const n=a=>{const s=new URL(a,document.baseURI).href;e.style.setProperty("--hero-image",`url("${s}")`)},r=on(!1);if(n(t),t===r)return;const o=new Image;o.onerror=()=>n(r),o.src=new URL(t,document.baseURI).href}function Er(e){function t(){e.style.fontSize="";const o=e.parentElement,a=o?o.clientWidth:e.clientWidth;if(!a)return;let s=parseFloat(getComputedStyle(e).fontSize)||38,i=0;for(;e.scrollWidth>a+1&&s>12&&i<60;)s-=1,e.style.fontSize=s+"px",i++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const Tr=new URL("./assets/icons/chram.png",document.baseURI).href,pe={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${it}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Tr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},xr=[{href:"#home",page:"home",label:"Главная",icon:pe.home},{href:"#services",page:"services",label:"Службы",icon:pe.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:pe.calendar},{href:"#church",page:"church",label:"О храме",icon:pe.about}],Lr=xr,Ar=[{href:"#prayers",label:"Молитвослов"},{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"}],Mr=["gallery","contacts","prayers"];function Cr(){const e=(location.hash||"#home").slice(1)||"home";return e==="about"?"church":e}function Ir(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Ar.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Lr.map(i=>`
                <a href="${i.href}" data-page="${i.page}" class="${i.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${i.icon}</span>
                    <span class="mobile-nav-label">${i.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${pe.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),o=document.getElementById("mobileMoreBackdrop"),a=()=>{const i=n.classList.contains("open"),c=Mr.includes(Cr());r.classList.toggle("active",i||c),r.setAttribute("aria-expanded",String(i)),o&&o.classList.toggle("open",i)},s=()=>{n.classList.remove("open"),a()};r.addEventListener("click",()=>{n.classList.toggle("open"),a()}),o&&o.addEventListener("click",s),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",s)}),at().then(i=>{const c=i&&i.social&&i.social.vk;if(!c)return;const d=document.createElement("a");d.href=c,d.textContent="Группа ВКонтакте",d.target="_blank",d.rel="noopener noreferrer",d.addEventListener("click",s),n.appendChild(d)}).catch(()=>{}),window.addEventListener("hashchange",s),a()}function Nr(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,o=new Date().getHours();let a="Добро пожаловать";o>=5&&o<12?a="Доброе утро":o>=12&&o<18?a="Добрый день":a="Добрый вечер";const s=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],d=`${s.getDate()} ${c[s.getMonth()]}, ${i[s.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${d}</p>
            <h1 class="welcome-title">${a},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const _r=180,Dr=60,Rr="Храм Георгия Победоносца, Монино",Br="-//Храм Георгия Победоносца в Монино//Расписание//RU";function de(e){return String(e).padStart(2,"0")}function ue(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function Tt(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function qr(e){if(Tt(e)<=75)return e;const t=[];let n="",r=0;for(const o of e){const a=Tt(o);r+a>75&&n?(t.push(n),n=" "+o,r=1+a):(n+=o,r+=a)}return n&&t.push(n),t.join(`\r
`)}function Ae(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+de(t.getUTCMonth()+1)+de(t.getUTCDate())+"T"+de(t.getUTCHours())+de(t.getUTCMinutes())+de(t.getUTCSeconds())+"Z"}function De(e,t,n,r){const o=String(r||"").match(/(\d{1,2}):(\d{2})/),a=o?parseInt(o[1],10):0,s=o?parseInt(o[2],10):0,i=Date.UTC(e,t,n,a,s,0,0)-_r*60*1e3;return new Date(i)}function Me(e){const t=String(e==null?"":e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",o=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:o}}function xt(e,t,n,r,o={}){const a=Date.now(),s=o.onlyFuture!==!1;return(Array.isArray(r)?r:[]).map((i,c)=>{const{time:d,name:l}=Me(i),f=De(e,t,n,d);return{year:e,monthIndex:t,day:n,time:d,name:l,index:c,location:o.location,description:o.description,_startMs:f.getTime()}}).filter(i=>!s||i._startMs>a).map(({_startMs:i,...c})=>c)}function Or(e,t,n){const r=e.time||"",o=e.name||"Богослужение",a=e.location||Rr,s=De(e.year,e.monthIndex,e.day,r),i=new Date(s.getTime()+Dr*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${Ae(s).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${Ae(s)}`,`DTEND:${Ae(i)}`,`SUMMARY:${ue(o)}`,`DESCRIPTION:${ue(e.description||o)}`,`LOCATION:${ue(a)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ue(o)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ue(o)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Ge(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=Ae(n),o=n.getTime(),a=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${Br}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((s,i)=>{De(s.year,s.monthIndex,s.day,s.time||"").getTime()<=o||a.push(...Or(s,r,i))}),a.push("END:VCALENDAR"),a.map(qr).join(`\r
`)+`\r
`}function Pr(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const dn=112,un=72,fn=89,hn=115;let He;function Ur(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function jr(e){let t=-1;He||(He=Ur());for(let n=0;n<e.length;n++)t=He[(t^e[n])&255]^t>>>8;return t^-1}function Hr(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===dn&&e[n-2]===un&&e[n-1]===fn&&e[n]===hn)return n-3;return 0}function Fr(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=dn,r[1]=un,r[2]=fn,r[3]=hn,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const o=jr(r),a=new Uint8Array(4);if(a[0]=o>>>24,a[1]=o>>>16,a[2]=o>>>8,a[3]=o&255,n){const s=Hr(e);return e.set(r,s),e.set(a,s+13),e}else{const s=new Uint8Array(4);s[0]=0,s[1]=0,s[2]=0,s[3]=9;const i=new Uint8Array(54);return i.set(e,0),i.set(s,33),i.set(r,37),i.set(a,50),i}}const pn="[modern-screenshot]",te=typeof window!="undefined",zr=te&&"Worker"in window,Vr=te&&"atob"in window;var Jt;const ct=te?(Jt=window.navigator)==null?void 0:Jt.userAgent:"",mn=ct.includes("Chrome"),Ne=ct.includes("AppleWebKit")&&!mn,lt=ct.includes("Firefox"),Wr=e=>e&&"__CONTEXT__"in e,Yr=e=>e.constructor.name==="CSSFontFaceRule",Gr=e=>e.constructor.name==="CSSImportRule",Kr=e=>e.constructor.name==="CSSLayerBlockRule",K=e=>e.nodeType===1,ve=e=>typeof e.className=="object",gn=e=>e.tagName==="image",Xr=e=>e.tagName==="use",me=e=>K(e)&&typeof e.style!="undefined"&&!ve(e),Qr=e=>e.nodeType===8,Jr=e=>e.nodeType===3,ie=e=>e.tagName==="IMG",Re=e=>e.tagName==="VIDEO",Zr=e=>e.tagName==="CANVAS",eo=e=>e.tagName==="TEXTAREA",to=e=>e.tagName==="INPUT",no=e=>e.tagName==="STYLE",ro=e=>e.tagName==="SCRIPT",oo=e=>e.tagName==="SELECT",ao=e=>e.tagName==="SLOT",so=e=>e.tagName==="IFRAME",io=(...e)=>console.warn(pn,...e);function co(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const Ke=e=>e.startsWith("data:");function yn(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(te&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!te)return e;const n=Be().implementation.createHTMLDocument(),r=n.createElement("base"),o=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(o),t&&(r.href=t),o.href=e,o.href}function Be(e){var t;return(t=e&&K(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const qe="http://www.w3.org/2000/svg";function lo(e,t,n){const r=Be(n).createElementNS(qe,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function uo(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function fo(e,t="image/png",n=1){try{return await new Promise((r,o)=>{e.toBlob(a=>{a?r(a):o(new Error("Blob is null"))},t,n)})}catch(r){if(Vr)return ho(e.toDataURL(t,n));throw r}}function ho(e){var i,c;const[t,n]=e.split(","),r=(c=(i=t.match(/data:(.+);/))==null?void 0:i[1])!=null?c:void 0,o=window.atob(n),a=o.length,s=new Uint8Array(a);for(let d=0;d<a;d+=1)s[d]=o.charCodeAt(d);return new Blob([s],{type:r})}function bn(e,t){return new Promise((n,r)=>{const o=new FileReader;o.onload=()=>n(o.result),o.onerror=()=>r(o.error),o.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?o.readAsDataURL(e):t==="arrayBuffer"&&o.readAsArrayBuffer(e)})}const po=e=>bn(e,"dataUrl"),mo=e=>bn(e,"arrayBuffer");function oe(e,t){const n=Be(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function ge(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:o,onError:a,onWarn:s}=t!=null?t:{},i=typeof e=="string"?oe(e,Be(o)):e;let c=null,d=null;function l(){n(i),c&&clearTimeout(c),d==null||d()}if(r&&(c=setTimeout(l,r)),Re(i)){const f=i.currentSrc||i.src;if(!f)return i.poster?ge(i.poster,t).then(n):l();if(i.readyState>=2)return l();const h=l,u=p=>{s==null||s("Failed video load",f,p),a==null||a(p),l()};d=()=>{i.removeEventListener("loadeddata",h),i.removeEventListener("error",u)},i.addEventListener("loadeddata",h,{once:!0}),i.addEventListener("error",u,{once:!0})}else{const f=gn(i)?i.href.baseVal:i.currentSrc||i.src;if(!f)return l();const h=async()=>{if(ie(i)&&"decode"in i)try{await i.decode()}catch(p){s==null||s("Failed to decode image, trying to render anyway",i.dataset.originalSrc||f,p)}l()},u=p=>{s==null||s("Failed image load",i.dataset.originalSrc||f,p),l()};if(ie(i)&&i.complete)return h();d=()=>{i.removeEventListener("load",h),i.removeEventListener("error",u)},i.addEventListener("load",h,{once:!0}),i.addEventListener("error",u,{once:!0})}})}async function go(e,t){me(e)&&(ie(e)||Re(e)?await ge(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>ge(r,t)))))}const vn=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function wn(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let Lt=0;function yo(e){const t=`${pn}[#${Lt}]`;return Lt++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&io(...n)}}function bo(e){return{cache:e?"no-cache":"force-cache"}}async function dt(e,t){return Wr(e)?e:vo(e,{...t,autoDestruct:!0})}async function vo(e,t){var u,p,y,v,k;const{scale:n=1,workerUrl:r,workerNumber:o=1}=t||{},a=!!(t!=null&&t.debug),s=(u=t==null?void 0:t.features)!=null?u:!0,i=(p=e.ownerDocument)!=null?p:te?window.document:void 0,c=(v=(y=e.ownerDocument)==null?void 0:y.defaultView)!=null?v:te?window:void 0,d=new Map,l={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:a,fetch:{requestInit:bo((k=t==null?void 0:t.fetch)==null?void 0:k.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:o,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:yo(a),node:e,ownerDocument:i,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:kn(i),svgDefsElement:i==null?void 0:i.createElementNS(qe,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:zr&&r&&o?o:0})].map(()=>{try{const $=new Worker(r);return $.onmessage=async m=>{var T,M,N,E;const{url:S,result:w}=m.data;w?(M=(T=d.get(S))==null?void 0:T.resolve)==null||M.call(T,w):(E=(N=d.get(S))==null?void 0:N.reject)==null||E.call(N,new Error(`Error receiving message from worker: ${S}`))},$.onmessageerror=m=>{var w,T;const{url:S}=m.data;(T=(w=d.get(S))==null?void 0:w.reject)==null||T.call(w,new Error(`Error receiving message from worker: ${S}`))},$}catch($){return l.log.warn("Failed to new Worker",$),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[co(i)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:d,drawImageCount:0,tasks:[],features:s,isEnable:$=>{var m,S;return $==="restoreScrollPosition"?typeof s=="boolean"?!1:(m=s[$])!=null?m:!1:typeof s=="boolean"?s:(S=s[$])!=null?S:!0},shadowRoots:[]};l.log.time("wait until load"),await go(e,{timeout:l.timeout,onWarn:l.log.warn}),l.log.timeEnd("wait until load");const{width:f,height:h}=wo(e,l);return l.width=f,l.height=h,l}function kn(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function wo(e,t){let{width:n,height:r}=t;if(K(e)&&(!n||!r)){const o=e.getBoundingClientRect();n=n||o.width||Number(e.getAttribute("width"))||0,r=r||o.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function ko(e,t){const{log:n,timeout:r,drawImageCount:o,drawImageInterval:a}=t;n.time("image to canvas");const s=await ge(e,{timeout:r,onWarn:t.log.warn}),{canvas:i,context2d:c}=So(e.ownerDocument,t),d=()=>{try{c==null||c.drawImage(s,0,0,i.width,i.height)}catch(l){t.log.warn("Failed to drawImage",l)}};if(d(),t.isEnable("fixSvgXmlDecode"))for(let l=0;l<o;l++)await new Promise(f=>{setTimeout(()=>{c==null||c.clearRect(0,0,i.width,i.height),d(),f()},l+a)});return t.drawImageCount=0,n.timeEnd("image to canvas"),i}function So(e,t){const{width:n,height:r,scale:o,backgroundColor:a,maximumCanvasSize:s}=t,i=e.createElement("canvas");i.width=Math.floor(n*o),i.height=Math.floor(r*o),i.style.width=`${n}px`,i.style.height=`${r}px`,s&&(i.width>s||i.height>s)&&(i.width>s&&i.height>s?i.width>i.height?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s):i.width>s?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s));const c=i.getContext("2d");return c&&a&&(c.fillStyle=a,c.fillRect(0,0,i.width,i.height)),{canvas:i,context2d:c}}function Sn(e,t){if(e.ownerDocument)try{const a=e.toDataURL();if(a!=="data:,")return oe(a,e.ownerDocument)}catch(a){t.log.warn("Failed to clone canvas",a)}const n=e.cloneNode(!1),r=e.getContext("2d"),o=n.getContext("2d");try{return r&&o&&o.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(a){t.log.warn("Failed to clone canvas",a)}return n}function $o(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return ut(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function Eo(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function To(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return oe(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let o=!0;if(await ge(n,{onError:()=>o=!1,onWarn:t.log.warn}),!o)return e.poster?oe(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(s=>{n.addEventListener("seeked",s,{once:!0})});const a=r.createElement("canvas");a.width=e.offsetWidth,a.height=e.offsetHeight;try{const s=a.getContext("2d");s&&s.drawImage(n,0,0,a.width,a.height)}catch(s){return t.log.warn("Failed to clone video",s),e.poster?oe(e.poster,e.ownerDocument):n}return Sn(a,t)}return n}function xo(e,t){return Zr(e)?Sn(e,t):so(e)?$o(e,t):ie(e)?Eo(e):Re(e)?To(e,t):e.cloneNode(!1)}function Lo(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${vn()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const Ao=["width","height","-webkit-text-fill-color"],Mo=["stroke","fill"];function $n(e,t,n){const{defaultComputedStyles:r}=n,o=e.nodeName.toLowerCase(),a=ve(e)&&o!=="svg",s=a?Mo.map(y=>[y,e.getAttribute(y)]).filter(([,y])=>y!==null):[],i=[a&&"svg",o,s.map((y,v)=>`${y}=${v}`).join(","),t].filter(Boolean).join(":");if(r.has(i))return r.get(i);const c=Lo(n),d=c==null?void 0:c.contentWindow;if(!d)return new Map;const l=d==null?void 0:d.document;let f,h;a?(f=l.createElementNS(qe,"svg"),h=f.ownerDocument.createElementNS(f.namespaceURI,o),s.forEach(([y,v])=>{h.setAttributeNS(null,y,v)}),f.appendChild(h)):f=h=l.createElement(o),h.textContent=" ",l.body.appendChild(f);const u=d.getComputedStyle(h,t),p=new Map;for(let y=u.length,v=0;v<y;v++){const k=u.item(v);Ao.includes(k)||p.set(k,u.getPropertyValue(k))}return l.body.removeChild(f),r.set(i,p),p}function En(e,t,n){var i;const r=new Map,o=[],a=new Map;if(n)for(const c of n)s(c);else for(let c=e.length,d=0;d<c;d++){const l=e.item(d);s(l)}for(let c=o.length,d=0;d<c;d++)(i=a.get(o[d]))==null||i.forEach((l,f)=>r.set(f,l));function s(c){const d=e.getPropertyValue(c),l=e.getPropertyPriority(c),f=c.lastIndexOf("-"),h=f>-1?c.substring(0,f):void 0;if(h){let u=a.get(h);u||(u=new Map,a.set(h,u)),u.set(c,[d,l])}t.get(c)===d&&!l||(h?o.push(h):r.set(c,[d,l]))}return r}function Co(e,t,n,r){var f,h,u,p;const{ownerWindow:o,includeStyleProperties:a,currentParentNodeStyle:s}=r,i=t.style,c=o.getComputedStyle(e),d=$n(e,null,r);s==null||s.forEach((y,v)=>{d.delete(v)});const l=En(c,d,a);l.delete("transition-property"),l.delete("all"),l.delete("d"),l.delete("content"),n&&(l.delete("position"),l.delete("margin-top"),l.delete("margin-right"),l.delete("margin-bottom"),l.delete("margin-left"),l.delete("margin-block-start"),l.delete("margin-block-end"),l.delete("margin-inline-start"),l.delete("margin-inline-end"),l.set("box-sizing",["border-box",""])),((f=l.get("background-clip"))==null?void 0:f[0])==="text"&&t.classList.add("______background-clip--text"),mn&&(l.has("font-kerning")||l.set("font-kerning",["normal",""]),(((h=l.get("overflow-x"))==null?void 0:h[0])==="hidden"||((u=l.get("overflow-y"))==null?void 0:u[0])==="hidden")&&((p=l.get("text-overflow"))==null?void 0:p[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&l.set("text-overflow",["clip",""]));for(let y=i.length,v=0;v<y;v++)i.removeProperty(i.item(v));return l.forEach(([y,v],k)=>{i.setProperty(k,y,v)}),l}function Io(e,t){(eo(e)||to(e)||oo(e))&&t.setAttribute("value",e.value)}const No=["::before","::after"],_o=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function Do(e,t,n,r,o){const{ownerWindow:a,svgStyleElement:s,svgStyles:i,currentNodeStyle:c}=r;if(!s||!a)return;function d(l){var m;const f=a.getComputedStyle(e,l);let h=f.getPropertyValue("content");if(!h||h==="none")return;o==null||o(h),h=h.replace(/(')|(")|(counter\(.+\))/g,"");const u=[vn()],p=$n(e,l,r);c==null||c.forEach((S,w)=>{p.delete(w)});const y=En(f,p,r.includeStyleProperties);y.delete("content"),y.delete("-webkit-locale"),((m=y.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text");const v=[`content: '${h}';`];if(y.forEach(([S,w],T)=>{v.push(`${T}: ${S}${w?" !important":""};`)}),v.length===1)return;try{t.className=[t.className,...u].join(" ")}catch(S){r.log.warn("Failed to copyPseudoClass",S);return}const k=v.join(`
  `);let $=i.get(k);$||($=[],i.set(k,$)),$.push(`.${u[0]}${l}`)}No.forEach(d),n&&_o.forEach(d)}const At=new Set(["symbol"]);async function Mt(e,t,n,r,o){if(K(n)&&(no(n)||ro(n))||r.filter&&!r.filter(n))return;At.has(t.nodeName)||At.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const a=await ut(n,r,!1,o);r.isEnable("restoreScrollPosition")&&Ro(e,a),t.appendChild(a)}async function Ct(e,t,n,r){var a;let o=e.firstChild;K(e)&&e.shadowRoot&&(o=(a=e.shadowRoot)==null?void 0:a.firstChild,n.shadowRoots.push(e.shadowRoot));for(let s=o;s;s=s.nextSibling)if(!Qr(s))if(K(s)&&ao(s)&&typeof s.assignedNodes=="function"){const i=s.assignedNodes();for(let c=0;c<i.length;c++)await Mt(e,t,i[c],n,r)}else await Mt(e,t,s,n,r)}function Ro(e,t){if(!me(e)||!me(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:o}=t.style,a=new DOMMatrix(o),{a:s,b:i,c,d}=a;a.a=1,a.b=0,a.c=0,a.d=1,a.translateSelf(-r,-n),a.a=s,a.b=i,a.c=c,a.d=d,t.style.transform=a.toString()}function Bo(e,t){const{backgroundColor:n,width:r,height:o,style:a}=t,s=e.style;if(n&&s.setProperty("background-color",n,"important"),r&&s.setProperty("width",`${r}px`,"important"),o&&s.setProperty("height",`${o}px`,"important"),a)for(const i in a)s[i]=a[i]}const qo=/^[\w-:]+$/;async function ut(e,t,n=!1,r){var d,l,f,h;const{ownerDocument:o,ownerWindow:a,fontFamilies:s,onCloneEachNode:i}=t;if(o&&Jr(e))return r&&/\S/.test(e.data)&&r(e.data),o.createTextNode(e.data);if(o&&a&&K(e)&&(me(e)||ve(e))){const u=await xo(e,t);if(t.isEnable("removeAbnormalAttributes")){const m=u.getAttributeNames();for(let S=m.length,w=0;w<S;w++){const T=m[w];qo.test(T)||u.removeAttribute(T)}}const p=t.currentNodeStyle=Co(e,u,n,t);n&&Bo(u,t);let y=!1;if(t.isEnable("copyScrollbar")){const m=[(d=p.get("overflow-x"))==null?void 0:d[0],(l=p.get("overflow-y"))==null?void 0:l[0]];y=m.includes("scroll")||(m.includes("auto")||m.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const v=(f=p.get("text-transform"))==null?void 0:f[0],k=wn((h=p.get("font-family"))==null?void 0:h[0]),$=k?m=>{v==="uppercase"?m=m.toUpperCase():v==="lowercase"?m=m.toLowerCase():v==="capitalize"&&(m=m[0].toUpperCase()+m.substring(1)),k.forEach(S=>{let w=s.get(S);w||s.set(S,w=new Set),m.split("").forEach(T=>w.add(T))})}:void 0;return Do(e,u,y,t,$),Io(e,u),Re(e)||await Ct(e,u,t,$),await(i==null?void 0:i(u)),u}const c=e.cloneNode(!1);return await Ct(e,c,t),await(i==null?void 0:i(c)),c}function Oo(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Po(e){const{url:t,timeout:n,responseType:r,...o}=e,a=new AbortController,s=n?setTimeout(()=>a.abort(),n):void 0;return fetch(t,{signal:a.signal,...o}).then(i=>{if(!i.ok)throw new Error("Failed fetch, not 2xx response",{cause:i});switch(r){case"arrayBuffer":return i.arrayBuffer();case"dataUrl":return i.blob().then(po);default:return i.text()}}).finally(()=>clearTimeout(s))}function ye(e,t){const{url:n,requestType:r="text",responseType:o="text",imageDom:a}=t;let s=n;const{timeout:i,acceptOfImage:c,requests:d,fetchFn:l,fetch:{requestInit:f,bypassingCache:h,placeholderImage:u},font:p,workers:y,fontFamilies:v}=e;r==="image"&&(Ne||lt)&&e.drawImageCount++;let k=d.get(n);if(!k){h&&h instanceof RegExp&&h.test(s)&&(s+=(/\?/.test(s)?"&":"?")+new Date().getTime());const $=r.startsWith("font")&&p&&p.minify,m=new Set;$&&r.split(";")[1].split(",").forEach(M=>{v.has(M)&&v.get(M).forEach(N=>m.add(N))});const S=$&&m.size,w={url:s,timeout:i,responseType:S?"arrayBuffer":o,headers:r==="image"?{accept:c}:void 0,...f};k={type:r,resolve:void 0,reject:void 0,response:null},k.response=(async()=>{if(l&&r==="image"){const T=await l(n);if(T)return T}return!Ne&&n.startsWith("http")&&y.length?new Promise((T,M)=>{y[d.size&y.length-1].postMessage({rawUrl:n,...w}),k.resolve=T,k.reject=M}):Po(w)})().catch(T=>{if(d.delete(n),r==="image"&&u)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",s),typeof u=="string"?u:u(a);throw T}),d.set(n,k)}return k.response}async function Tn(e,t,n,r){if(!xn(e))return e;for(const[o,a]of Uo(e,t))try{const s=await ye(n,{url:a,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(jo(o),`$1${s}$3`)}catch(s){n.log.warn("Failed to fetch css data url",o,s)}return e}function xn(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const Ln=/url\((['"]?)([^'"]+?)\1\)/g;function Uo(e,t){const n=[];return e.replace(Ln,(r,o,a)=>(n.push([a,yn(a,t)]),r)),n.filter(([r])=>!Ke(r))}function jo(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Ho=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Fo(e,t){return Ho.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((Ne||lt)&&t.drawImageCount++,Tn(r,null,t,!0).then(o=>{!o||r===o||e.setProperty(n,o,e.getPropertyPriority(n))}))}).filter(Boolean)}function zo(e,t){if(ie(e)){const n=e.currentSrc||e.src;if(!Ke(n))return[ye(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(Ne||lt)&&t.drawImageCount++}else if(ve(e)&&!Ke(e.href.baseVal)){const n=e.href.baseVal;return[ye(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function Vo(e,t){var i;const{ownerDocument:n,svgDefsElement:r}=t,o=(i=e.getAttribute("href"))!=null?i:e.getAttribute("xlink:href");if(!o)return[];const[a,s]=o.split("#");if(s){const c=`#${s}`,d=t.shadowRoots.reduce((l,f)=>l!=null?l:f.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(a&&e.setAttribute("href",c),r!=null&&r.querySelector(c))return[];if(d)return r==null||r.appendChild(d.cloneNode(!0)),[];if(a)return[ye(t,{url:a,responseType:"text"}).then(l=>{r==null||r.insertAdjacentHTML("beforeend",l)})]}return[]}function An(e,t){const{tasks:n}=t;K(e)&&((ie(e)||gn(e))&&n.push(...zo(e,t)),Xr(e)&&n.push(...Vo(e,t))),me(e)&&n.push(...Fo(e.style,t)),e.childNodes.forEach(r=>{An(r,t)})}async function Wo(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:o,fontCssTexts:a,tasks:s,font:i}=t;if(!(!n||!r||!o.size))if(i&&i.cssText){const c=Nt(i.cssText,t);r.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(u=>{try{return"cssRules"in u&&!!u.cssRules.length}catch(p){return t.log.warn(`Error while reading CSS rules from ${u.href}`,p),!1}}),d=n.implementation.createHTMLDocument(""),l=d.createElement("style");d.head.appendChild(l);const f=l.sheet;await Promise.all(c.flatMap(u=>Array.from(u.cssRules).map(async p=>{if(Gr(p)){const y=p.href;let v="";try{v=await ye(t,{url:y,requestType:"text",responseType:"text"})}catch($){t.log.warn(`Error fetch remote css import from ${y}`,$)}const k=v.replace(Ln,($,m,S)=>$.replace(S,yn(S,y)));for(const $ of Go(k))try{f.insertRule($,f.cssRules.length)}catch(m){t.log.warn("Error inserting rule from remote css import",{rule:$,error:m})}}}))),f.cssRules.length&&c.push(f);const h=[];c.forEach(u=>{Xe(u.cssRules,h)}),h.filter(u=>{var p;return Yr(u)&&xn(u.style.getPropertyValue("src"))&&((p=wn(u.style.getPropertyValue("font-family")))==null?void 0:p.some(y=>o.has(y)))}).forEach(u=>{const p=u,y=a.get(p.cssText);y?r.appendChild(n.createTextNode(`${y}
`)):s.push(Tn(p.cssText,p.parentStyleSheet?p.parentStyleSheet.href:null,t).then(v=>{v=Nt(v,t),a.set(p.cssText,v),r.appendChild(n.createTextNode(`${v}
`))}))})}}const Yo=/(\/\*[\s\S]*?\*\/)/g,It=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function Go(e){if(e==null)return[];const t=[];let n=e.replace(Yo,"");for(;;){const a=It.exec(n);if(!a)break;t.push(a[0])}n=n.replace(It,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let a=r.exec(n);if(a)o.lastIndex=r.lastIndex;else if(a=o.exec(n),a)r.lastIndex=o.lastIndex;else break;t.push(a[0])}return t}const Ko=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,Xo=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Nt(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(Xo,o=>{for(;;){const[a,,s]=Ko.exec(o)||[];if(!s)return"";if(s===r)return`src: ${a};`}}):e}function Xe(e,t=[]){for(const n of Array.from(e))Kr(n)?t.push(...Xe(n.cssRules)):"cssRules"in n?Xe(n.cssRules,t):t.push(n);return t}const Qo=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function Jo(e){return Qo.test(e.innerHTML)}async function Zo(e,t){const n=await dt(e,t);if(K(n.node)&&ve(n.node)&&!Jo(n.node))return n.node;const{ownerDocument:r,log:o,tasks:a,svgStyleElement:s,svgDefsElement:i,svgStyles:c,font:d,progress:l,autoDestruct:f,onCloneNode:h,onEmbedNode:u,onCreateForeignObjectSvg:p}=n;o.time("clone node");const y=await ut(n.node,n,!0);if(s&&r){let S="";c.forEach((w,T)=>{S+=`${w.join(`,
`)} {
  ${T}
}
`}),s.appendChild(r.createTextNode(S))}o.timeEnd("clone node"),await(h==null?void 0:h(y)),d!==!1&&K(y)&&(o.time("embed web font"),await Wo(y,n),o.timeEnd("embed web font")),o.time("embed node"),An(y,n);const v=a.length;let k=0;const $=async()=>{for(;;){const S=a.pop();if(!S)break;try{await S}catch(w){n.log.warn("Failed to run task",w)}l==null||l(++k,v)}};l==null||l(k,v),await Promise.all([...Array.from({length:4})].map($)),o.timeEnd("embed node"),await(u==null?void 0:u(y));const m=ea(y,n);return i&&m.insertBefore(i,m.children[0]),s&&m.insertBefore(s,m.children[0]),f&&Oo(n),await(p==null?void 0:p(m)),m}function ea(e,t){const{width:n,height:r}=t,o=lo(n,r,e.ownerDocument),a=o.ownerDocument.createElementNS(o.namespaceURI,"foreignObject");return a.setAttributeNS(null,"x","0%"),a.setAttributeNS(null,"y","0%"),a.setAttributeNS(null,"width","100%"),a.setAttributeNS(null,"height","100%"),a.append(e),o.appendChild(a),o}async function ta(e,t){var s;const n=await dt(e,t),r=await Zo(n),o=uo(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=kn(n.ownerDocument),n.svgDefsElement=(s=n.ownerDocument)==null?void 0:s.createElementNS(qe,"defs"),n.svgStyles.clear());const a=oe(o,r.ownerDocument);return await ko(a,n)}async function na(e,t){const n=await dt(e,t),{log:r,type:o,quality:a,dpi:s}=n,i=await ta(n);r.time("canvas to blob");const c=await fo(i,o,a);if(["image/png","image/jpeg"].includes(o)&&s){const d=await mo(c.slice(0,33));let l=new Uint8Array(d);return o==="image/png"?l=Fr(l,s):o==="image/jpeg"&&(l=Pr(l,s)),r.timeEnd("canvas to blob"),new Blob([l,c.slice(33)],{type:o})}return r.timeEnd("canvas to blob"),c}let z=null,_t=null;function W(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!z||!document.body.contains(z))&&(z=document.createElement("div"),z.id="app-toast",z.className="app-toast",z.setAttribute("role","status"),z.setAttribute("aria-live","polite"),document.body.appendChild(z)),z.textContent=n,z.offsetWidth,z.classList.add("visible"),clearTimeout(_t),_t=setTimeout(()=>{z&&z.classList.remove("visible")},t))}function Qe(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function ra(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function oa(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),o=Math.max(1,Math.round(r.width||e.offsetWidth||0)),a=Math.max(1,Math.round(r.height||e.offsetHeight||0)),i=await na(e,{width:o,height:a,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([i],t,{type:"image/png"});return{blob:i,file:c}}function Mn(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Je(e,{title:t="",text:n="",downloadName:r}={}){const o=r||e.name||"file";if(ra())try{const s=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(s);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}let a="";try{a=URL.createObjectURL(e)}catch{a=""}if(a)try{if(window.open(a,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(a)}catch{}},6e4),"opened"}catch{}try{if(Mn(e,o),a)try{URL.revokeObjectURL(a)}catch{}return"downloaded"}catch{if(a)try{URL.revokeObjectURL(a)}catch{}return"failed"}}async function aa(e,t,{title:n="",text:r="",downloadName:o}={}){const a=o||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return Mn(t,a),"downloaded"}catch{return"failed"}}function Ze(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&W(r)}function sa(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&W(n)}let ke=null;function et(e={}){return ke&&ke(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",o=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",a=e.confirmText||"Продолжить",s=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${o}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${s}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${a}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let i=!1;const c=f=>{i||(i=!0,ke=null,n.classList.remove("visible"),document.removeEventListener("keydown",d),setTimeout(()=>n.remove(),200),t(f))},d=f=>{f.key==="Escape"?c(!1):f.key==="Enter"&&(f.preventDefault(),c(!0))};ke=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",f=>{f.target===n&&c(!1)}),document.addEventListener("keydown",d);const l=n.querySelector(".ics-confirm-ok");l&&l.focus()})}const ia=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],Se=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],ca=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],la=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],J=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),ft=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,da=ft("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),ua=ft("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),fa=ft("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),ne=()=>new Date(Date.now()+108e5),ha=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},pa=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function Dt(e){return!Array.isArray(e)||!e.length?[]:pa.filter(t=>e.some(n=>t.re.test(n)))}const ma='<svg aria-hidden="true" viewBox="0 0 42 50">'+it+"</svg>";async function ga(e,t,n,r=Ie){var gt,yt,bt;const o=document.getElementById(e);if(!o)return;const a={year:ne().getUTCFullYear(),month:ne().getUTCMonth()};let s,i,c=0,d=!1,l=!1,f="days",h=!1;try{localStorage.getItem("parish.view")==="month"&&(f="month")}catch{}o.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${ua}По дням</button>
            <button data-act="month">${fa}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${Et}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const u=o.querySelector("#calendar-content"),p=o.querySelector("[data-act=export]"),y=o.querySelector(".pc-memo"),v=()=>new Date(a.year,a.month+1,0).getDate(),k=g=>new Date(a.year,a.month,g).getDay(),$=()=>{const g=ne();return a.year===g.getUTCFullYear()&&a.month===g.getUTCMonth()?g.getUTCDate():0},m=()=>Object.keys((s==null?void 0:s.days)||{}).map(Number).filter(g=>{var x,L;return g>=1&&g<=v()&&((L=(x=s.days[g])==null?void 0:x.services)==null?void 0:L.length)}).sort((g,x)=>g-x),S=()=>m().find(g=>M(g,s.days[g].services)),w=g=>g+" "+ca[a.month];function T(g){return String(g).padStart(2,"0")}function M(g,x){if(!Array.isArray(x)||!x.length)return!1;const L=Date.now();return x.some(_=>{const{time:P}=Me(_);return De(a.year,a.month,g,P).getTime()>L})}function N(){return!s||!s.days?!1:Object.keys(s.days).some(g=>{const x=s.days[g];return x&&M(Number(g),x.services)})}function E(){return m().flatMap(g=>xt(a.year,a.month,g,s.days[g].services))}async function A(g,x){const L=s&&s.days?s.days[g]:null;if(!L||!Array.isArray(L.services)||!L.services.length)return;const _=xt(a.year,a.month,g,L.services);if(!(!_.length||!await et())){x&&(x.disabled=!0);try{const q=Ge(_),H=`sluzhba-${a.year}-${T(a.month+1)}-${T(g)}.ics`,B=Qe(q,H),F=await Je(B,{title:"Богослужение",text:"Богослужение",downloadName:H});Ze(F,{calendar:!0})}catch(q){console.error("[Calendar] Не удалось собрать .ics дня:",q),W("Не удалось сохранить файл")}finally{x&&(x.disabled=!1)}}}async function C(){const g=E();if(!(!g.length||!await et())){p&&(p.disabled=!0);try{const L=Ge(g),_=`raspisanie-${a.year}-${T(a.month+1)}.ics`,P=Qe(L,_),q=await Je(P,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:_});Ze(q,{calendar:!0})}catch(L){console.error("[Calendar] Не удалось собрать .ics месяца:",L),W("Не удалось сохранить файл")}finally{p&&(p.disabled=!N())}}}async function b(g=0,x=0){const L=new Date(a.year,a.month+g,1);a.month=L.getMonth(),a.year=L.getFullYear();const _=++c;s=null,h=!1,d=!1,o.querySelector("h2").textContent=la[a.month]+" "+a.year,y.innerHTML="",ce(!0);try{const q=await r(a.year,a.month,!0);if(_!==c)return;s=q}catch{if(_!==c)return;h=!0}i=x||$()&&S()||$()||m()[0]||1;const P=(s==null?void 0:s.month_notes)||[];P.length&&(y.innerHTML="<h3>Прихожанам на заметку</h3><div>"+P.map(q=>`<p>${/пост\b|пост\s/i.test(q)?ma:ln}<span>${J(q).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),ce()}function R(g){var L;const x=g+(7-k(g))%7;return((L=s.weeks)==null?void 0:L[x])||""}function O(g){return g.length?g.map(x=>{const{time:L,name:_}=Me(x);return`<div class="pc-line"><b>${J(L)}</b><span>${J(_)}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function j(g,x){return`<div class="pc-actions">
            ${M(g,x)?`<button data-act="save" data-d="${g}">${Et}В календарь</button>`:""}
            <button data-act="share" data-d="${g}">${da}Поделиться</button>
          </div>`}function Oe(g){var H;const x=s.days[g]||{},L=x.services||[],_=$()&&S()===g,P=[(H=s.weeks)==null?void 0:H[g],x.saint,...x.notes||[]].filter(Boolean),q=_&&L.find(B=>M(g,[B]));return`<article class="pc-card ${i===g&&!_?"pc-chosen":""} ${_?"pc-near":""}" data-date="${g}">
          ${q?`<div class="pc-next-label">Ближайшая служба${L.length>1?" в "+J(Me(q).time):""}</div>`:""}
          <header>
            <h3>${w(g)}</h3>
            <span class="${k(g)===0?"pc-red":""}">${Se[k(g)]}</span>
          </header>
          ${P.map(B=>'<p class="pc-caption">'+J(B)+"</p>").join("")}
          ${O(L)}
          ${L.length?j(g,L):""}
        </article>`}function Hn(g){const x=s.days[g]||{},L=x.services||[],_=R(g),P=[x.saint,...x.notes||[]].filter(Boolean),q=m().filter(B=>B<g).pop(),H=m().find(B=>B>g);return`<article class="pc-card pc-detail" data-date="${g}">
          <header class="pc-head">
            <button data-act="day" data-d="${q||0}" ${q?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${w(g)}</h3>
              <span class="${k(g)===0?"pc-red":""}">${Se[k(g)]}</span>
            </div>
            <button data-act="day" data-d="${H||0}" ${H?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${_?`<p class="pc-week">${J(_)}</p>`:""}
          ${O(L)}
          ${P.length?`<div class="pc-note">${P.map(B=>'<p class="pc-caption">'+J(B)+"</p>").join("")}</div>`:""}
          ${L.length?j(g,L):""}
        </article>`}function Fn(){const g=m(),x=g.filter(_=>M(_,s.days[_].services)),L=$()?x.slice(0,5):g;return g.length?`<div class="pc-list">
            ${L.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(d?g:L).map(_=>Oe(_)).join("")}
            ${L.length<g.length?`<button class="pc-more" data-act="all" aria-expanded="${d}">${d?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function zn(){var H;const g=(k(1)+6)%7,x=l&&ha(),L=x?Math.floor((i+g-1)/7)*7:0,_=x?L+7:Math.ceil((v()+g)/7)*7;let P=ia.map(B=>"<span>"+B+"</span>").join("");for(let B=L;B<_;B++){const F=B+1-g;if(F<1||F>v()){P+="<span></span>";continue}const X=s.days[F],Pe=(X==null?void 0:X.services)||[],Wn=Dt(Pe);P+=`<button data-act="day" data-d="${F}" aria-pressed="${i===F}"
                ${$()===F?'aria-current="date"':""}
                aria-label="${w(F)}, ${Se[k(F)]}. ${J(Pe.join(", ")||"Нет служб")}"
                class="${Pe.length?"pc-busy":""} ${(X==null?void 0:X.type)==="feast"||(H=X==null?void 0:X.notes)!=null&&H.some(Ue=>/праздник/i.test(Ue))?"pc-feast":""}">
                ${F}<span>${Wn.map(Ue=>'<i class="pc-'+Ue.id+'"></i>').join("")}</span></button>`}const q=Dt(Object.values(s.days).flatMap(B=>(B==null?void 0:B.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${P}</div>
          ${q.length?`<div class="pc-key">${q.map(B=>`<span><i class="pc-${B.id}"></i>${B.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!l}">${l?"Весь месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${Hn(i)}</aside></div>`}function ce(g=!1){p.disabled=!N(),o.querySelectorAll(".pc-tabs button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.act===f)),u.innerHTML=g?'<p class="pc-center">Загрузка…</p>':h?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':s!=null&&s.days?f==="days"?Fn():zn():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function Vn(g){const x=s.days[g],L=["Храм Георгия Победоносца, Монино",w(g)+" "+a.year+" · "+Se[k(g)],R(g),x.saint,...x.services,...x.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:L});await navigator.clipboard.writeText(L),W("Расписание скопировано")}catch(_){_.name!=="AbortError"&&window.prompt("Скопируйте расписание",L)}}function mt(g,x=!1){if(g<1||g>v())return;i=g,ce();const L=x?u.querySelector(`.pc-head button[data-d="${g}"]:not([disabled])`)||u.querySelector(".pc-head button:not([disabled])"):u.querySelector(`.pc-grid [data-d="${g}"]`);L==null||L.focus({preventScroll:!0})}o.addEventListener("click",g=>{var P,q,H,B;const x=g.target.closest("button[data-act]");if(!x||x.disabled)return;const{act:L,d:_}=x.dataset;switch(L){case"today":return a.year=ne().getUTCFullYear(),a.month=ne().getUTCMonth(),f==="days"&&(f="month"),b(0,ne().getUTCDate());case"next":return b(1);case"prev":return b(-1);case"retry":return b();case"export":return C();case"save":return A(+_,x);case"share":return Vn(+_);case"day":return mt(+_,!!x.closest(".pc-head"));case"week":l=!l;break;case"all":d=!d;break;case"days":case"month":f=L;try{localStorage.setItem("parish.view",f)}catch{}f==="days"&&$()&&!((P=s==null?void 0:s.days)!=null&&P[i])&&(i=S()||$()),f==="days"&&$()&&((q=s==null?void 0:s.days)!=null&&q[i])&&(d=!m().filter(F=>M(F,s.days[F].services)).slice(0,5).includes(i))}ce(),L==="days"&&((H=u.querySelector(`[data-date="${i}"]`))==null||H.scrollIntoView({block:"nearest"})),L==="all"&&o.scrollIntoView({block:"start"}),L==="week"&&((B=u.querySelector(".pc-collapse"))==null||B.focus({preventScroll:!0}))});let le;u.addEventListener("touchstart",g=>{le=g.touches.length===1&&g.target.closest("aside")&&!g.target.closest("button")?g.touches[0]:null},{passive:!0}),u.addEventListener("touchend",g=>{if(!le)return;const x=g.changedTouches[0],L=x.clientX-le.clientX,_=x.clientY-le.clientY;le=null,Math.abs(L)>Math.max(55,Math.abs(_)*1.5)&&mt(i-Math.sign(L))}),(bt=(gt=window.matchMedia)==null?void 0:(yt=gt.call(window,"(max-width: 767px)")).addEventListener)==null||bt.call(yt,"change",()=>{f==="month"&&s&&ce()}),await b()}const U=e=>Array.isArray(e)?e:[],we=e=>typeof e=="string"?e.trim():"",V=(e,t,n)=>{const r=document.createElement(e);return t&&(r.textContent=t),n&&(r.className=n),r},D=(e,t,n)=>{we(t)&&e.append(V("p",t,n))},ae=(e,t)=>{we(t)&&e.append(V("h3",t))};function tt(e,t,n){const r=V("details");return r.append(V("summary",t)),r.addEventListener("toggle",()=>{r.open&&!r.dataset.loaded&&(r.dataset.loaded="1",n(r))}),e.append(r),r}function Cn(e,t,n){try{const r=new URL(t);if(!["https:","http:"].includes(r.protocol))return;const o=V("a",n||"Источник","lit-ref");o.href=r.href,o.target="_blank",o.rel="noopener noreferrer",e.append(o)}catch{}}function _e(e){return/^\d{4}-\d{2}-\d{2}$/.test(e||"")?new Date(e+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"}):""}function ya(e,t,n){var a,s,i,c;ae(e,(a=t.day)==null?void 0:a.name),D(e,_e(t.churchDate)?_e(t.churchDate)+" по старому стилю":"","lit-note"),n!=null&&n.tone&&D(e,"Глас "+n.tone,"lit-note");const r=[(s=t.memories)==null?void 0:s.primary,...U((i=t.memories)==null?void 0:i.secondary)].filter(Boolean);if(r.length){ae(e,"Память святых");for(const d of r)D(e,d.name)}const o=U((c=t.day)==null?void 0:c.readings);if(o.length){ae(e,"Чтения дня");for(const d of o)tt(e,d.title||"Чтение",l=>{var f;for(const h of U(d.items)){const u=h.pericope;if(D(l,[u==null?void 0:u.textName,h.description||(u==null?void 0:u.label)].filter(Boolean).join(" · "),"lit-note"),U(u==null?void 0:u.verses).length)for(const p of u.verses)D(l,p.content);else D(l,((f=h.text)==null?void 0:f.name)||h.cite),D(l,"Полный текст в ответе календаря отсутствует.","lit-note")}})}}function ba(e,t){const n=U(t.variants);for(const[o,a]of n.entries()){const s=V("details");s.open=o===0,s.append(V("summary",a.label||"Вариант устава")),D(s,a.markLabel,"lit-note"),D(s,a.fastingLabel),D(s,a.why,"lit-note");for(const i of U(a.stoyaniya)){ae(s,[_e(i.civil),i.partLabel].filter(Boolean).join(" · "));const c=U(i.services);for(const d of c){const l=typeof d=="string"?U(a.services).find(f=>f.key===d):d;D(s,l==null?void 0:l.label)}}if(!U(a.stoyaniya).length)for(const i of U(a.services))D(s,i.label);e.append(s)}const r=t.kafizmy||{};for(const[o,a]of[["matins","На утрене"],["vespers","На вечерне"],["hours","На часах"],["midnight","На полунощнице"]])U(r[o]).length&&D(e,a+": кафизмы "+r[o].join(", "),"lit-note")}function va(e,t){for(const n of U(t)){const r=V("p");for(const o of U(n.runs))o.s==="cite"&&o.href?Cn(r,o.href,o.t):o.s==="rule"?o.label&&r.append(V("span"," ["+o.label+"]","lit-note")):we(o.t)&&r.append(V(o.s==="b"?"strong":"span",o.t));r.childNodes.length&&e.append(r)}}function wa(e,t){if(!t||typeof t!="object")return;const n=[t.performer,t.verse_label,t.tone?"глас "+t.tone:""].filter(Boolean).join(" · ");D(e,n,"lit-note"),D(e,t.text),t.repeat_count>1&&D(e,"Повторить: "+t.repeat_count,"lit-note"),(t.missing||!we(t.text))&&D(e,t.missing?"Текст требует уточнения.":"Текст не предоставлен.","lit-note"),t.source_url&&Cn(e,t.source_url,t.book_label||"Источник")}function ka(e,t){for(const n of U(t)){const r=V("div",null,"lit-step");n.kind==="include"?ae(r,n.label):D(r,n.label,"lit-step-label"),D(r,n.speaker,"lit-note"),D(r,n.condition_text,"lit-note"),D(r,n.count_hint,"lit-note"),n.optional&&D(r,"Необязательный элемент","lit-note"),D(r,n.text,n.kind==="action"?"lit-note":""),n.kind==="psalmody"&&(n.psalm_ref&&D(r,"Псалом "+n.psalm_ref),n.kafisma&&D(r,"Кафизма "+n.kafisma),D(r,"Текст псалмопения может отсутствовать в пакете.","lit-note"),D(r,n.psalmody_end));for(const o of U(n.items))wa(r,o);n.repeat_count>1&&D(r,"Повторить: "+n.repeat_count,"lit-note"),n.kind==="text"&&!we(n.text)&&D(r,"Текст не предоставлен.","lit-note"),r.childNodes.length&&e.append(r)}}function Sa(e,t){var n;D(e,"Уставный вариант, не расписание прихода. Тексты могут содержать пропуски и требуют сверки.","lit-note"),D(e,(n=t.ustav)==null?void 0:n.label,"lit-note");for(const r of U(t.services))tt(e,[r.label,_e(r.civil),r.partLabel].filter(Boolean).join(" · "),o=>{if(r.error&&D(o,"Последование недоступно.","lit-note"),U(r.ukazaniya).length){const a=V("section");ae(a,"Богослужебные указания"),va(a,r.ukazaniya),o.append(a)}U(r.steps).length?tt(o,"Читать последование",a=>ka(a,r.steps)):D(o,"Текст последования отсутствует.","lit-note")})}const $a="./data/liturgical/",I=(e,t,n)=>{const r=document.createElement(e);return t!=null&&(r.textContent=String(t)),n&&(r.className=n),r},Fe=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Moscow"}).format(new Date);async function Ce(e){try{const t=await fetch($a+e);return t.ok?await t.json():null}catch{return null}}function nt(e,t){const n=I("a",e);return n.href=t,n.target="_blank",n.rel="noopener noreferrer",n}function In(e){const t=I("p",null,"lit-source");t.append(nt("Корпус «Уставные чтения» (typikon.info), CC BY 4.0","https://www.typikon.info/license")),e.append(t)}function Ea(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=I("div",null,"lit-card"),r=I("div",null,"lit-card");t.append(n,r);const o=I("input");o.type="date",o.value=Fe();const a=I("div",null,"lit-controls");for(const[c,d]of[["‹",-1],["Сегодня",0],["›",1]]){const l=I("button",c);l.onclick=()=>{const f=new Date(o.value||Fe());f.setUTCDate(f.getUTCDate()+d),o.value=d?f.toISOString().slice(0,10):Fe(),i()},a.append(l)}n.append(I("h2","Выбор дня"),o,a,I("p","Церковный календарь не заменяет расписание прихода.","lit-source"));let s=0;async function i(){var m,S;if(!o.value)return;const c=++s,d=o.value;r.replaceChildren(I("p","Загрузка…"));const[l,f,h]=d.split("-").map(Number),[u,p,y,v]=await Promise.all([Ce("calendar/"+d+".json"),Ce("ordo/"+d+".json"),Ce("services/"+d+".json"),Ie(l,f-1,!0).catch(()=>null)]);if(c!==s)return;r.replaceChildren(I("h2",new Date(d+"T12:00:00").toLocaleDateString("ru-RU",{dateStyle:"full"})));const k=I("section",null,"lit-field");k.append(I("h3","В нашем храме"));const $=(m=v==null?void 0:v.days)==null?void 0:m[h];for(const w of($==null?void 0:$.services)||[])k.append(I("p",w));(S=$==null?void 0:$.services)!=null&&S.length||k.append(I("p","Нет опубликованных сведений на эту дату.")),r.append(k);for(const[w,T]of[["Церковный день",u],["Уставные сведения (предварительно)",p],["Последования (предварительно)",y]]){const M=I("details");M.open=w==="Церковный день",M.append(I("summary",w)),T?T===u?ya(M,u,p):T===p?ba(M,p):Sa(M,y):M.append(I("p","Данные ещё не загружены.")),r.append(M)}r.append(nt("Официальные богослужебные указания","https://patriarchia.ru/bu/"+d),I("p"),nt("Святые дня на Азбуке","https://azbyka.ru/days/"+d)),In(r)}o.onchange=i,i()}const Rt=[["Ежедневные молитвы",[["utrennie","Утренние молитвы"],["na-son","Вечерние молитвы"]]],["Святое Причащение",[["ko-prichashcheniyu","Последование ко Причащению"],["blagodarstvennye","Благодарственные молитвы"]]],["Псалтирь",Array.from({length:20},(e,t)=>["psaltir-kafizma-"+(t+1),"Кафизма "+(t+1)])]],$e=e=>String(e!=null?e:"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ё/g,"е");function Ta(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout prayer-layout",t.replaceChildren();const n=I("div",null,"lit-card prayer-menu"),r=I("article",null,"lit-card lit-reader");t.append(n,r);const o=I("input");o.type="search",o.placeholder="Название или слова молитвы",o.setAttribute("aria-label","Поиск молитв");const a=I("div"),s=I("p",null,"lit-source");n.append(I("h2","Молитвослов"),o,s,a);const i=I("button","‹ К молитвослову","prayer-back");i.onclick=()=>{t.classList.remove("prayer-reading"),n.scrollIntoView({block:"start"})};const c=I("div",null,"lit-controls");let d=20;try{d=Math.min(32,Math.max(16,Number(localStorage.getItem("lit-font"))||20))}catch{}const l=I("div",null,"lit-prayer-text");l.style.fontSize=d+"px";for(const[w,T]of[["А−",-2],["А+",2]]){const M=I("button",w);M.onclick=()=>{d=Math.max(16,Math.min(32,d+T)),l.style.fontSize=d+"px";try{localStorage.setItem("lit-font",d)}catch{}},c.append(M)}const f=I("input");f.type="checkbox",f.checked=!0;const h=I("label");h.append(f," Пояснения"),f.onchange=()=>l.classList.toggle("hide-notes",!f.checked),c.append(h),r.append(i,c,l),l.append(I("p","Выберите молитву в каталоге."));const u=new Map,p=w=>(u.has(w)||u.set(w,Ce("prayers/"+w+".json")),u.get(w));let y=0,v=0;async function k(w,T,M=""){t.classList.add("prayer-reading"),r.scrollIntoView({block:"start"});const N=++y;l.replaceChildren(I("p","Загрузка…"));const E=await p(w);if(N!==y)return;if(l.replaceChildren(I("h2",T)),!Array.isArray(E==null?void 0:E.rows)){l.append(I("p","Текст пока не загружен."));return}let A=null,C=null;for(const b of E.rows){b.label&&b.label!==A&&l.append(I("h3",b.label)),A=b.label;for(const[R,O]of[[b.lead,""],[b.note,"lit-note"],[b.text,""],[b.repeatCount>1?"Повторить: "+b.repeatCount:null,"lit-note"],[b.poklon,"lit-note"]]){if(!R)continue;const j=I("p",R,O);M&&$e(R).includes(M)&&(j.classList.add("prayer-match"),C||(C=j)),l.append(j)}}In(l),C&&C.scrollIntoView({block:"center"})}function $(w,T,M=""){const N=I("button",T,"prayer-entry");return N.onclick=()=>{k(w,T,M)},N}async function m(){const w=++v,T=$e(o.value.trim());if(a.replaceChildren(),s.textContent="",!T){for(const[A,C]of Rt){const b=I("details");b.open=A!=="Псалтирь",b.append(I("summary",A));for(const[R,O]of C)b.append($(R,O));a.append(b)}return}s.textContent="Поиск по текстам…";const M=Rt.flatMap(A=>A[1]),N=await Promise.all(M.map(async([A,C])=>{var O;const b=await p(A),R=(O=b==null?void 0:b.rows)==null?void 0:O.find(j=>[j.label,j.lead,j.text,j.note].some(Oe=>$e(Oe).includes(T)));return{k:A,t:C,row:R,match:$e(C).includes(T)||!!R}}));if(w!==v)return;const E=N.filter(A=>A.match);s.textContent=E.length?"Найдено: "+E.length:"Ничего не найдено";for(const{k:A,t:C,row:b}of E){const R=$(A,C,T);b&&R.append(I("small",String(b.text||b.label||b.note||b.lead||"").slice(0,150))),a.append(R)}}let S;o.oninput=()=>{clearTimeout(S),v++,S=setTimeout(m,180)},m()}async function xa(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const i=await fetch("./sw.js");if(i.ok){const d=(await i.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(n=d[1])}}catch(i){console.warn("Не удалось получить версию из sw.js",i)}const r="toprotor@protonmail.com",o=encodeURIComponent("Предложение по улучшению сайта храма"),a=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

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
    `,t.querySelectorAll("[data-footer-vk]").forEach(i=>{i.appendChild(an("./assets/icons/contacts-icons.svg","icon-vk"))})}const La={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Bt=50;async function Aa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await Jn(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,o)=>{const a=La[r.id]||"";return`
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
                        ${Ca(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Ma(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".history-period"),a=r.closest(".history-period-media");a&&a.remove(),o&&o.classList.add("history-period--no-media")})})}}function Ma(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),o=e.querySelector('[data-stage-nav="next"]');let a=Math.max(0,t.findIndex(i=>i.classList.contains("active")));const s=i=>{if(i<0||i>=n.length)return;a=i,t.forEach((d,l)=>{const f=l===i;d.classList.toggle("active",f),d.setAttribute("aria-pressed",f?"true":"false")}),n.forEach((d,l)=>{d.hidden=l!==i}),r&&(r.disabled=i===0),o&&(o.disabled=i===n.length-1);const c=t[i];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((i,c)=>{i.addEventListener("click",()=>s(c))}),r&&r.addEventListener("click",()=>s(a-1)),o&&o.addEventListener("click",()=>s(a+1)),r&&(r.disabled=a===0),o&&(o.disabled=a===n.length-1),n.forEach(i=>{let c=null,d=null;i.addEventListener("touchstart",l=>{if(l.touches.length!==1){c=null,d=null;return}c=l.touches[0].clientX,d=l.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",l=>{if(c===null)return;const f=l.changedTouches&&l.changedTouches[0],h=f?f.clientX-c:0,u=f?f.clientY-d:0;c=null,d=null,!(Math.abs(u)>Math.abs(h))&&(h<=-Bt?s(a+1):h>=Bt&&s(a-1))},{passive:!0}),i.addEventListener("touchcancel",()=>{c=null,d=null},{passive:!0})})}function Ca(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function Ia(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await nr(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(a=>/настоятел/i.test(a.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${Na(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${_a(r)}
            </div>
        </article>
    `;const o=e.querySelector(".rector-photo img");o&&o.addEventListener("error",()=>{const a=document.createElement("div");a.className="rector-photo rector-photo--placeholder",a.textContent="✥";const s=o.closest(".rector-photo");s&&s.replaceWith(a)})}function Na(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function _a(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function Da(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Zn(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((o,a)=>(o.level||0)-(a.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(Ba).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(o=>{o.addEventListener("error",()=>{const a=o.closest(".hierarchy-step-photo");a&&a.remove()})})}function Ra(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function Ba(e){const t=Ra(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function qa(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await er(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],o=t&&Array.isArray(t.links)?t.links.filter(s=>s&&s.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const a=Oa(t.image);e.innerHTML=`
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
    `,e.querySelectorAll(".patron-media img").forEach(s=>{const i=()=>{const c=s.closest(".patron-media");c&&c.remove()};if(s.complete&&s.naturalWidth===0){i();return}s.addEventListener("error",i)})}function Oa(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const Pa=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],Ua={history:Aa,rector:Ia,hierarchy:Da,patron:qa};function ja(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${Pa.map(c=>`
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
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),o=t.querySelector(".church-screen-content"),a=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const d=()=>{const l=c.closest(".church-hub-media");l&&l.remove()};if(c.complete&&c.naturalWidth===0){d();return}c.addEventListener("error",d)});const s=()=>{r.hidden=!0,n.hidden=!1,delete o.dataset.tab,o.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=c=>{const d=Ua[c];d&&(n.hidden=!0,r.hidden=!1,o.dataset.tab=c,o.innerHTML="",d(o),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>i(c.dataset.section))}),a.addEventListener("click",s)}async function Ha(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([at(),tn()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const o=r&&r.schedule_info,a=o&&o.title?String(o.title):"",s=o&&Array.isArray(o.items)?o.items.filter(c=>c&&(c.name||c.time)):[];a&&s.length&&`${a}${s.map(c=>{const d=c.name?`<strong>${c.name}</strong>`:"",l=c.time?String(c.time):"";return`<li class="church-schedule-item">${d}${d&&l?" — ":""}${l}</li>`}).join("")}`;const i=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function Fa(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(o=>o&&typeof o.url=="string"&&o.url.trim()).map(o=>({label:typeof o.label=="string"&&o.label.trim()?o.label.trim():"Открыть 3D-тур",url:o.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function za(e){var C;const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([at(),tn()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const o=n.working_hours.map(b=>`<li>${b}</li>`).join(""),a=r&&r.schedule_info,s=a&&a.title?String(a.title):"",i=a&&Array.isArray(a.items)?a.items.filter(b=>b&&(b.name||b.time)):[],c=s&&i.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${s}</h3>
                <ul class="contacts-schedule-list">
                    ${i.map(b=>{const R=b.name?`<strong>${b.name}</strong>`:"",O=b.time?String(b.time):"";return`<li class="contacts-schedule-item">${R}${R&&O?" — ":""}${O}</li>`}).join("")}
                </ul>
            </div>`:"",d="55.828678, 38.201837",[l,f]=d.split(",").map(b=>b.trim()),h=`https://yandex.ru/map-widget/v1/?ll=${f}%2C${l}&z=16&pt=${f},${l}&l=map`,u=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${d}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${d}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${f},${l}`}],p=Fa(n),y=`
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
        </div>`,v=`
        <div class="route-sheet" id="routeSheet" role="dialog" aria-modal="true" aria-label="Открыть маршрут" hidden>
            <div class="route-sheet-backdrop" data-close-route></div>
            <div class="route-sheet-panel" role="document">
                <div class="route-sheet-handle" aria-hidden="true"></div>
                <h3 class="route-sheet-title">Открыть маршрут</h3>
                <div class="route-sheet-options">
                    ${u.map(b=>`
                        <a href="${b.url}" target="_blank" rel="noopener" class="route-option">
                            ${b.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,k=p?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${p.title}</p>
            <p class="action-menu-text">${p.description}</p>
            <div class="action-options">
                ${p.links.map(b=>`<a href="${b.url}" target="_blank" rel="noopener" class="action-option">${b.label}</a>`).join("")}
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
                    ${p?`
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
        ${v}
    `;const $="./assets/icons/contacts-icons.svg",m=document.getElementById("social-vk");m&&m.appendChild(an($,"icon-vk","icon-social-small"));const S=t.querySelector(".contacts-actions"),w=Array.from(t.querySelectorAll(".action-btn")),T=(b=null)=>{w.forEach(R=>{if(R===b)return;const O=document.getElementById(R.getAttribute("aria-controls"));O&&O.classList.remove("open"),R.classList.remove("is-open"),R.setAttribute("aria-expanded","false")})};w.forEach(b=>{const R=document.getElementById(b.getAttribute("aria-controls"));R&&b.addEventListener("click",O=>{O.stopPropagation();const j=!R.classList.contains("open");T(b),R.classList.toggle("open",j),b.classList.toggle("is-open",j),b.setAttribute("aria-expanded",String(j))})}),S&&document.addEventListener("click",b=>{S.contains(b.target)||T()}),document.addEventListener("keydown",b=>{b.key==="Escape"&&T()});const M=t.querySelector("#routeBtn"),N=t.querySelector("#routeSheet"),E=()=>{N&&(N.hidden=!1,requestAnimationFrame(()=>N.classList.add("open")),M&&M.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},A=()=>{N&&(N.classList.remove("open"),M&&M.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{N&&!N.classList.contains("open")&&(N.hidden=!0)},250))};M==null||M.addEventListener("click",b=>{b.stopPropagation(),E()}),t.querySelectorAll("[data-close-route]").forEach(b=>{b.addEventListener("click",A)}),document.addEventListener("keydown",b=>{b.key==="Escape"&&N&&!N.hidden&&A()})}const fe=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function rt(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.items?`<ul class="info-list">${e.items.map(i=>`<li>${fe(i)}</li>`).join("")}</ul>`:`<p class="info-message">${fe(e.message||"")}</p>`;n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${fe(e.title||"Информация")}</h3>
                ${r}
                <button class="info-btn">${fe(e.buttonText||"Понятно")}</button>
                ${e.thanksText?`<p class="info-thanks">${fe(e.thanksText)}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const o=n.querySelector(".modal-close"),a=n.querySelector(".info-btn"),s=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};o.addEventListener("click",s),a.addEventListener("click",s),n.addEventListener("click",i=>{i.target===n&&s()})}function Va(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function Wa(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return Va(t)}async function Nn(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const o=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([o]),!0}catch{}return Wa(r)}const ee={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},Ya="Скопировано",qt=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${cn}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Поделиться фото" aria-label="Поделиться цитатой как фото">
            ${sn}
        </button>
    </div>`;async function Ga(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=i=>{var c,d;(c=i.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>Ka(i,n)),(d=i.querySelector(".quote-share-btn"))==null||d.addEventListener("click",()=>Qa(i,n))},o=i=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${qt}
            </div>
            <div class="quote-text-wrapper">
                ${i.html}
            </div>
        `,n={isFallback:!1,data:i},r(c))},a=()=>{const i=document.getElementById("az_quote_wrap");i&&(i.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${qt}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${ee.text}</blockquote>
                <cite class="quote-fallback-source">${ee.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:ee.text,link:ee.link,title:ee.source}},r(i))};let s=null;try{s=await ar()}catch(i){console.warn("[Quote] Цитата дня Азбуки недоступна:",i)}s&&s.html?o(s):a()}function Ka(e,t){const n=Xa(e,t),r=`<blockquote>${Ot(n.text)}</blockquote><p><em>${Ot(n.source)}</em></p>`,o=`> ${n.text}

_${n.source}_`;Nn(r,o).then(a=>{W(a?Ya:"Не удалось скопировать")})}function Xa(e,t){if(t&&t.isFallback)return{text:ee.text,source:ee.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",o="";if(n){const a=Array.from(n.children).filter(s=>(s.innerText||"").trim());a.length>=2?(r=a[0].innerText.trim(),o=a.slice(1).map(s=>s.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!o){const a=t&&t.data&&t.data.title;o=a&&a.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:o}}function Ot(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function Qa(e,t){const n=e.querySelector(".quote-share-btn");n&&(n.disabled=!0);try{const r=Ja(e,t),o={files:[r]};if(typeof navigator.share=="function"&&(!navigator.canShare||navigator.canShare(o))){await navigator.share(o);return}const a=document.createElement("a");a.href=URL.createObjectURL(r),a.download=r.name,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(a.href),3e4),W("Пересылка недоступна. Скачиваем фото")}catch(r){if(r.name==="AbortError")return;console.error("[Quote] Ошибка отправки фото:",r),W("Не удалось поделиться фото")}finally{n&&(n.disabled=!1)}}function Pt(e,t,n){const r=[];for(const o of t.trim().split(/\n+/)){let a="";for(const s of o.trim().split(/\s+/)){const i=a?a+" "+s:s;if(e.measureText(i).width<=n){a=i;continue}a&&r.push(a),a="";for(const c of s)a&&e.measureText(a+c).width>n&&(r.push(a),a=""),a+=c}a&&r.push(a)}return r}function Ja(e,t){const n=e.querySelector(".quote-text-wrapper"),r=n.cloneNode(!0),o=r.lastElementChild;let a="";o&&(o.matches("cite, a, small, footer")||o.querySelector("a, cite")||r.children.length>1&&o.textContent.trim().length<90)&&(a=o.textContent.trim(),o.remove()),r.querySelectorAll("br").forEach(E=>E.replaceWith(`
`)),r.querySelectorAll("p, div, blockquote").forEach(E=>E.append(`
`));let s=r.textContent.trim();s||(s=n.innerText.trim(),a=""),!a&&(t!=null&&t.data.title)&&!s.includes(t.data.title)&&(a=t.data.title.trim());const i=getComputedStyle(e),c=E=>i.getPropertyValue("--"+E).trim(),d=c("font-main")||"Georgia, serif",l="italic 54px "+d,f="bold 33px "+d,h=document.createElement("canvas"),u=h.getContext("2d"),p=1080,y=84;u.font=l;const v=Pt(u,s,p-y*2);u.font=f;const k=Pt(u,a,p-y*2),$=164+v.length*72,m=$+(k.length?50+k.length*46:0)+y,S=Math.min(1,8192/m);h.width=Math.ceil(p*S),h.height=Math.ceil(m*S),u.scale(S,S);const w=u.createLinearGradient(0,0,p,m);w.addColorStop(0,c("paper-2")),w.addColorStop(1,c("surface")),u.fillStyle=w,u.fillRect(0,0,p,m),u.strokeStyle=c("gold"),u.lineWidth=2,u.globalAlpha=.55,u.strokeRect(29,29,p-58,m-58),u.globalAlpha=1,u.textAlign="center",u.fillStyle=c("primary"),u.font="bold 28px "+d,u.fillText("ЦИТАТА ДНЯ",p/2,112),u.fillStyle=c("gold");for(const E of[y,p-y-300])u.fillRect(E,101,300,2);u.fillStyle=c("primary"),u.font=l,v.forEach((E,A)=>u.fillText(E,p/2,215+A*72)),k.length&&(u.fillStyle=c("gold"),u.fillRect(p/2-45,$+24,90,3),u.fillStyle=c("text"),u.font=f,k.forEach((E,A)=>u.fillText(E,p/2,$+83+A*46)));const T=h.toDataURL("image/png").split(",")[1];if(!T)throw new Error("Ошибка экспорта PNG");const M=atob(T),N=new Uint8Array(M.length);for(let E=0;E<N.length;E++)N[E]=M.charCodeAt(E);return new File([N],"цитата-дня.png",{type:"image/png"})}function Za(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function _n(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:o="",showButton:a=!0,buttonText:s="Читать на Азбуке.ру →"}=n,i=t.link||Za(t.html,null),c=a&&!!i;return e.innerHTML=`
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
    `,!0}function Dn(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Rn(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:o="",text:a="",message:s="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:i="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,d=!!(o||a),l=d?`
            <div class="azbyka-text azbyka-fallback">
                ${o?`<h3 class="azbyka-fallback-title">${o}</h3>`:""}
                ${a?`<p class="azbyka-fallback-text">${a}</p>`:""}
            </div>`:`<p class="azbyka-empty">${s}</p>`,f=["azbyka-widget",d?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${f}">
            <div class="azbyka-label">${n}</div>
            ${l}
            ${i?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${c}
                    </a>
                </div>`:""}
        </div>
    `}const ze="Вопрос дня",Ut={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function es(e){const t=document.getElementById(e);if(!t)return;Dn(t,ze);let n=null;try{n=await sr()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){Rn(t,{label:ze,modifier:"azbyka-question",heading:Ut.heading,text:Ut.text});return}_n(t,n,{label:ze,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const Ve="Термин дня",jt={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function ts(e){const t=document.getElementById(e);if(!t)return;Dn(t,Ve);let n=null;try{n=await ir()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){Rn(t,{label:Ve,modifier:"azbyka-term",heading:jt.heading,text:jt.text});return}_n(t,n,{label:Ve,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const ns="https://azbyka.ru/days/widgets/presentations.json",ht="Святые дня",rs=12e3;async function os(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${ht}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await as(rs),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");ss(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),is(t)}}}async function as(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),o=await fetch(`${ns}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!o.ok)throw new Error(`HTTP ${o.status}`);return await o.json()}finally{clearTimeout(n)}}function ss(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],o=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${ht}</div>
        <div class="azbyka-saints-body">
            ${o?`<div class="days-image">${o}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(a=>{a.target||(a.target="_blank",a.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(a=>{if(a.style.width="",a.style.height="",a.style.maxWidth="",a.removeAttribute("width"),a.removeAttribute("height"),!a.alt){const s=a.closest("a");a.alt=s&&s.title||"Икона святого дня"}a.loading="lazy",a.decoding="async"})}function is(e){e.innerHTML=`
        <div class="azbyka-label">${ht}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function cs(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function ls(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function ds(e){const s=[],i=e.length;let c=0,d=128,l=72,f=e.lastIndexOf("-");f<0&&(f=0);for(let h=0;h<f;h++){const u=e.charCodeAt(h);if(u>=128)throw new Error("bad punycode");s.push(u)}for(let h=f>0?f+1:0;h<i;){const u=c;let p=1;for(let v=36;;v+=36){if(h>=i)throw new Error("bad punycode");const k=cs(e.charCodeAt(h++));if(k<0)throw new Error("bad punycode digit");c+=k*p;const $=v<=l?1:v>=l+26?26:v-l;if(k<$)break;p*=36-$}const y=s.length+1;l=ls(c-u,y,u===0),d+=Math.floor(c/y),c%=y,s.splice(c,0,d),c++}return s.map(h=>String.fromCodePoint(h)).join("")}function us(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return ds(t.slice(4))}catch{return t}}).join(".")}function fs(){try{const e=location.origin,t=location.hostname,n=us(t),r=e.replace(`://${t}`,`://${n}`),o=`${location.pathname}#services`;return{href:`${e}${o}`,display:`${r}${o}`}}catch{return{href:"#services",display:"#services"}}}const hs=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],ps=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function ms(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function gs(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${ms(r)}`}const ys="Скопировано";function Ee(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function bs(e,t){const{href:n,display:r}=fs(),o=e.map(d=>{const l=Ee(d.time||"—:—"),f=Ee(d.name||"Богослужение");return`<li>${l} — ${f}</li>`}).join(""),a=e.map(d=>{const l=d.time||"—:—",f=d.name||"Богослужение";return`• ${l} — ${f}`}).join(`
`),i=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${Ee(t)}</strong></p><ul>${o}</ul></blockquote><p>Открыть календарь: <a href="${n}">${Ee(r)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${a}

Открыть календарь: ${r}`;return{html:i,plain:c}}let he=null;function vs(e,t,n){he&&(clearTimeout(he),he=null);let r=null;if(t.forEach(d=>{const l=String(d.time||"").match(/(\d{1,2}):(\d{2})/);if(!l)return;const f=parseInt(l[1],10)*60+parseInt(l[2],10);(r===null||f>r)&&(r=f)}),r===null)return;const o=Math.floor(r/60),a=r%60,i=new Date(n.date.getFullYear(),n.monthIndex,n.day,o,a,0,0).getTime()+3600*1e3-Date.now();if(i<=0)return;const c=Math.min(i+1e3,1440*60*1e3);he=setTimeout(()=>{he=null,Bn(e)},c)}async function Bn(e){var c,d,l;const t=document.getElementById(e);if(!t)return;const n=await rn(1);if(!n.length){t.innerHTML="";return}const r=n[0],o=`${ps[r.date.getDay()]}, ${r.day} ${hs[r.monthIndex]||""}`,a=gs(r.date),s=n.map(f=>`
        <li class="mob-svc">
            <span class="mob-svc-time">${f.time||"—:—"}</span>
            <span class="mob-svc-name">${f.name}</span>
        </li>`).join("");t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${cn}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${sn}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${br}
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
    `;const i=t.querySelector(".mob-nearest");(c=i.querySelector(".mob-copy-btn"))==null||c.addEventListener("click",()=>{const{html:f,plain:h}=bs(n,o);Nn(f,h).then(u=>{W(u?ys:"Не удалось скопировать")})}),(d=i.querySelector(".mob-photo-btn"))==null||d.addEventListener("click",async f=>{const h=f.currentTarget;h.disabled=!0;try{const{blob:u,file:p}=await oa(i,{filename:"ближайшая-служба.png"}),y=await aa(p,u,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});sa(y)}catch(u){console.error("[Nearest] Не удалось сделать скриншот:",u),W("Не удалось создать картинку")}finally{h.disabled=!1}}),(l=i.querySelector(".mob-alarm-btn"))==null||l.addEventListener("click",async f=>{const h=f.currentTarget,u=r.date.getFullYear(),p=n.map((v,k)=>({year:u,monthIndex:v.monthIndex,day:v.day,time:v.time,name:v.name||"Богослужение",index:k}));if(!(!p.length||!await et())){h.disabled=!0;try{const v=Ge(p),k=`sluzhba-${u}-${String(r.monthIndex+1).padStart(2,"0")}-${String(r.day).padStart(2,"0")}.ics`,$=Qe(v,k),m=await Je($,{title:"Богослужение",text:"Богослужение",downloadName:k});Ze(m,{calendar:!0})}catch(v){console.error("[Nearest] Не удалось собрать .ics:",v),W("Не удалось сохранить файл")}finally{h.disabled=!1}}}),vs(e,n,r)}const ws={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Z=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),Te=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function qn(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await Qn()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,qn(e)};return}const r=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const o=new Map;r.forEach((m,S)=>{const w=m.category||"";o.has(w)||o.set(w,{label:m.categoryLabel||ws[w]||(w?w.replace(/_/g," "):"Другие фотографии"),indices:[]}),o.get(w).indices.push(S)});const a=4,s=m=>{const S=m.filter(w=>Number.isFinite(Number(r[w].cover))).sort((w,T)=>Number(r[w].cover)-Number(r[T].cover)).slice(0,a);return S.length?S:[m[0]]},i=[...o.values()].map(m=>({...m,coverIndices:s(m.indices)})),c=[];for(const m of i){const S=m.coverIndices[0];if(Number.isInteger(S)&&!c.includes(S)&&c.push(S),c.length===a)break}for(let m=0;m<r.length&&c.length<a;m++)c.includes(m)||c.push(m);const d=[{label:"Все фотографии",indices:r.map((m,S)=>S),coverIndices:c},...i];let l=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${d.map((m,S)=>{const w=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${S}">
                        <div class="gallery-album-cover${w.length>1?" gallery-album-cover--collage":""}" data-count="${w.length}">
                            ${w.map(T=>`<img src="${Z(r[T].src)}" alt="" loading="lazy" decoding="async">`).join("")}
                        </div>
                        <span class="gallery-album-info">${Z(m.label)}<small>${m.indices.length} фото</small></span>
                    </button>`}).join("")}
            </div>
            <section class="gallery-detail" hidden>
                <button type="button" class="gallery-back">← Назад к альбомам</button>
                <h2 class="gallery-album-title" tabindex="-1"></h2>
                <p class="gallery-album-count"></p>
                <div class="gallery-grid gallery-photos"></div>
            </section>
        </div>`;const f=t.querySelector(".gallery-albums"),h=t.querySelector(".gallery-detail"),u=t.querySelector(".gallery-photos"),p=t.querySelector(".gallery-album-title");let y=null,v=0;const k=t.querySelector(".gallery-page-head"),$=()=>l?l.indices.map(m=>r[m]):[];f.addEventListener("click",m=>{const S=m.target.closest("[data-album]");S&&(l=d[Number(S.dataset.album)],l&&(y=S,v=window.scrollY,p.textContent=l.label,h.querySelector(".gallery-album-count").textContent=`${l.indices.length} фото`,u.innerHTML=l.indices.map(w=>ks(r[w],w)).join(""),Ss(u),f.hidden=!0,k.hidden=!0,h.hidden=!1,p.focus({preventScroll:!0}),h.scrollIntoView({block:"start",behavior:"instant"})))}),h.querySelector(".gallery-back").addEventListener("click",()=>{h.hidden=!0,u.replaceChildren(),l=null,f.hidden=!1,k.hidden=!1,y==null||y.focus({preventScroll:!0}),window.scrollTo({top:v,behavior:"instant"})}),f.querySelectorAll("img").forEach(m=>{const S=()=>{m.style.visibility="hidden"};m.addEventListener("error",S),m.complete&&!m.naturalWidth&&S()}),$s({grid:u,photos:r,getVisiblePhotos:$})}function ks(e,t){const n=e.alt||"",r=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${Z(r)}" data-index="${t}"
                aria-label="${Z(n||"Открыть фотографию")}">
            <img src="${Z(e.src)}" alt="${Z(n)}" loading="lazy" decoding="async">
        </button>`}function Ss(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),o=document.createElement("span");o.className="gallery-item-placeholder",o.textContent="✥",t.replaceWith(o),r&&(r.dataset.broken="1",r.disabled=!0,r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function $s({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const o=r.querySelector(".gallery-lightbox-stage"),a=r.querySelector(".gallery-lightbox-img"),s=r.querySelector(".gallery-lightbox-counter"),i=r.querySelector(".gallery-lightbox-caption"),c=r.querySelector(".gallery-lightbox-thumbs"),d=r.querySelector(".gallery-lightbox-close"),l=r.querySelector('[data-dir="prev"]'),f=r.querySelector('[data-dir="next"]');let h=[],u=0,p=!1,y=null;a.addEventListener("error",()=>{p&&(a.hidden=!0,i.textContent="Не удалось загрузить фотографию",i.hidden=!1)});let v=0;const k=()=>{c.innerHTML=h.map((E,A)=>{const b=E.alt||""||`Фото ${A+1} из ${h.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${A}"
                        aria-label="${Z(b)}">
                    <img src="${Z(E.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},$=(E=Te())=>{const A=c.querySelectorAll(".gallery-lightbox-thumb");A.forEach((b,R)=>{const O=R===u;b.classList.toggle("active",O),O?b.setAttribute("aria-current","true"):b.removeAttribute("aria-current")});const C=A[u];C&&typeof C.scrollIntoView=="function"&&C.scrollIntoView({behavior:E,inline:"center",block:"nearest"})},m=({scroll:E=Te()}={})=>{const A=h[u];if(!A)return;a.hidden=!1,s.textContent=`${u+1} / ${h.length}`,a.src=A.src;const C=A.alt||"";a.alt=C,i.textContent=C,i.hidden=!C;const b=h.length>1;l.hidden=!b,f.hidden=!b,c.hidden=!b,$(E)},S=E=>{h.length<=1||(u=(u+E+h.length)%h.length,m({scroll:Te()}))},w=(E,A)=>{const C=new Set([...e.querySelectorAll(".gallery-item:disabled")].map(b=>t[Number(b.dataset.index)]));h=n().filter(b=>!C.has(b)),h.length&&(u=h.indexOf(t[E]),u<0&&(u=0),y=A||null,r.hidden=!1,p=!0,document.body.classList.add("gallery-lightbox-open"),k(),m({scroll:"auto"}),d.focus({preventScroll:!0}))},T=()=>{p&&(r.hidden=!0,p=!1,a.removeAttribute("src"),c.replaceChildren(),h=[],document.body.classList.remove("gallery-lightbox-open"),y&&document.contains(y)&&y.focus({preventScroll:!0}),y=null)};e.addEventListener("click",E=>{const A=E.target.closest(".gallery-item");if(!A||A.dataset.broken==="1")return;const C=Number(A.dataset.index);Number.isInteger(C)&&w(C,A)}),c.addEventListener("click",E=>{const A=E.target.closest(".gallery-lightbox-thumb");if(!A)return;const C=Number(A.dataset.thumbIndex);!Number.isInteger(C)||C===u||(u=C,m({scroll:Te()}))}),d.addEventListener("click",T),l.addEventListener("click",()=>S(-1)),f.addEventListener("click",()=>S(1)),r.addEventListener("click",E=>{Date.now()-v<350||(E.target===r||E.target===o)&&T()});let M=null,N=null;o.addEventListener("touchstart",E=>{E.touches.length===1&&(M=E.touches[0].clientX,N=E.touches[0].clientY)},{passive:!0}),o.addEventListener("touchcancel",()=>{M=N=null}),o.addEventListener("touchend",E=>{if(M===null)return;const A=E.changedTouches[0],C=A.clientX-M,b=A.clientY-N;M=null,N=null,!(Math.abs(C)<40||Math.abs(C)<=Math.abs(b))&&(v=Date.now(),S(C<0?1:-1))},{passive:!0}),document.addEventListener("keydown",E=>{if(p)if(E.key==="Tab"){const A=[...r.querySelectorAll("button:not([disabled])")].filter(R=>R.getClientRects().length),C=A[0],b=A[A.length-1];E.shiftKey&&(document.activeElement===C||!r.contains(document.activeElement))?(E.preventDefault(),b==null||b.focus()):!E.shiftKey&&(document.activeElement===b||!r.contains(document.activeElement))&&(E.preventDefault(),C==null||C.focus())}else E.key==="Escape"?T():E.key==="ArrowLeft"?(E.preventDefault(),S(-1)):E.key==="ArrowRight"&&(E.preventDefault(),S(1))})}const Ht="install_prompt_shown";function Es(e){try{return localStorage.getItem(e)}catch{return null}}function Ts(e,t){try{localStorage.setItem(e,t)}catch{}}function xs(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0||Es(Ht))return;const t=window.navigator.userAgent.toLowerCase(),n=/iphone|ipad|ipod/.test(t),r=/android/.test(t);if(!n&&!r)return;let o=null,a=null,s=!1;const i=document.createElement("div");i.className="install-prompt",document.body.appendChild(i);const c=()=>{s=!0,i.classList.remove("visible"),Ts(Ht,"true"),setTimeout(()=>i.remove(),300)},d=l=>{if(s||a===l)return;a=l;let f="",h="";n?(f='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',h='<button type="button" class="install-prompt-close">Понятно</button>'):r&&(l==="native"?(f="Нажмите кнопку ниже, чтобы установить приложение.",h=`
                    <button type="button" class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button type="button" class="install-prompt-close">Понятно</button>
                `):(f="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",h='<button type="button" class="install-prompt-close">Понятно</button>')),i.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${f}</p>
                </div>
                <div class="install-prompt-actions">
                    ${h}
                </div>
            </div>
        `;const u=i.querySelector(".install-prompt-close");u&&u.addEventListener("click",c);const p=i.querySelector("#nativeInstallBtn");p&&p.addEventListener("click",async()=>{o&&(o.prompt(),await o.userChoice,o=null,c())}),setTimeout(()=>i.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),o=l,d("native")}),window.addEventListener("appinstalled",()=>{o=null,c()}),setTimeout(()=>{a||d("fallback")},2e3)}const On="weather_snow_cache",Ls=1800*1e3,As=5e3,Ms=55.835,Cs=38.185,Is=new Set([71,73,75,77,85,86]),Ns=`https://api.open-meteo.com/v1/forecast?latitude=${Ms}&longitude=${Cs}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let xe=null;function _s(){try{const e=localStorage.getItem(On);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function Ds(e){try{localStorage.setItem(On,JSON.stringify(e))}catch{}}async function Rs(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},As);try{const n=await fetch(Ns,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),o=r&&r.current;if(!o)throw new Error("в ответе нет блока current");const a=Number(o.weather_code),s=Number(o.snowfall||0);return Is.has(a)||s>0}finally{clearTimeout(t)}}async function Bs(){const e=_s();return e&&Date.now()-e.ts<Ls?e.snowing:(xe||(xe=Rs().then(t=>(Ds({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{xe=null})),xe)}const Ft="snow-layer",qs="snowflake",Os=26,Ps=14,Pn="(max-width: 767px)",ot="snow_override";let G=null,zt=!1,Vt=0,We=null;function Us(e){try{return localStorage.getItem(e)}catch{return null}}function Wt(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function js(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function pt(){return!!(window.matchMedia&&window.matchMedia(Pn).matches)}function Un(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function Hs(){return pt()?Ps:Os}function jn(){const e=Us(ot);return e==="on"||e==="off"?e:null}function se(e){e==="on"||e==="off"?Wt(ot,e):Wt(ot,null)}function Fs(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?se("on"):["0","false","off","no"].includes(t)?se("off"):se(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function zs(){return We||(We=Bs()),We}function Vs(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function Ws(e){const t=document.createElement("span");t.className=qs;const n=(e+1)*7919,r=f=>Vs(n+f),o=3+Math.round(r(1)*4),a=r(2)*100,s=9+r(3)*10,i=-(r(4)*19),c=Math.round(r(5)*60-30),d=.35+r(6)*.5,l=.6+r(7)*.9;return t.style.width=`${o}px`,t.style.height=`${o}px`,t.style.left=`${a.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${s.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${i.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",d.toFixed(2)),t.style.setProperty("--snow-scale",l.toFixed(2)),t}function Ys(){if(G||document.querySelector(`.${Ft}`))return;G=document.createElement("div"),G.className=Ft,G.setAttribute("aria-hidden","true");const e=Hs();for(let t=0;t<e;t+=1)G.appendChild(Ws(t));document.body.appendChild(G)}function Gs(){G&&(G.remove(),G=null)}async function Ks(){if(js())return!1;const e=jn();if(e==="on")return!0;if(e==="off"||!be()||!pt()||!Un())return!1;const t=await zs();return t===null?!0:t}async function Yt(){const e=Vt+=1,t=await Ks();e===Vt&&(t?Ys():Gs())}function Le(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Yt()):setTimeout(()=>Yt(),0)}function Xs(){if(!zt){if(zt=!0,Fs(),window.addEventListener("hashchange",Le),window.matchMedia){const e=window.matchMedia(Pn);e.addEventListener?e.addEventListener("change",Le):e.addListener&&e.addListener(Le)}Le()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{se("on"),window.location.reload()},off:()=>{se("off"),window.location.reload()},auto:()=>{se(null),window.location.reload()},state:()=>({override:jn(),winter:be(),mobile:pt(),home:Un(),layer:!!G})});const Qs=["home","services","calendar","prayers","church","gallery","contacts"];function Js(){const e=(location.hash||"#home").slice(1),t=e==="about"?"church":e;return Qs.includes(t)?t:"home"}let Gt=!1,Kt=!1,Xt=!1;function Qt(){const e=Js();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="calendar"&&!Gt&&(Gt=!0,Ea("orthodox-calendar-root")),e==="prayers"&&!Kt&&(Kt=!0,Ta("prayer-root")),e==="gallery"&&!Xt&&(Xt=!0,qn("gallery-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{Xn(),Xs(),yr("header-root"),Sr("hero-root"),dr(),Ir("mobile-nav-root"),Ga("azbyka-quote-root"),Bn("home-nearest-root"),es("azbyka-question-root"),ts("azbyka-term-root"),os("azbyka-saints-root"),Ha("church-intro"),ja("church-root"),za("contacts-root"),Nr("services-welcome-root",!0),ga("calendar-root"),xa("footer-root"),window.addEventListener("hashchange",Qt),Qt(),xs(),await Zs()});async function Zs(){if(!localStorage.getItem("welcome_shown")){rt({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await St();r&&localStorage.setItem("app_version",r.version);return}const t=await St();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(rt({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await ei()}async function ei(){const e=await nn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),o=t.find(a=>{if(!a||a.enabled===!1||a.popup===!1||a.date&&Date.parse(a.date)>r||a.id&&n.includes(a.id))return!1;if(a.until){const s=Date.parse(a.until);if(!Number.isNaN(s)&&r>s)return!1}return!0});o&&(rt({type:o.type||"announcement",title:o.title,message:o.message,items:o.items,buttonText:o.buttonText,thanksText:o.thanksText}),o.id&&(n.push(o.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
