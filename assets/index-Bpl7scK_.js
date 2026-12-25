(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function r(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();const Pt="season_override",ea=[11,0,1];function ta(e){try{return localStorage.getItem(e)}catch{return null}}function wn(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function or(e=new Date){return ea.includes(e.getMonth())?"winter":"summer"}function sr(){const e=ta(Pt);return e==="winter"||e==="summer"?e:null}function De(e){e==="winter"||e==="summer"?wn(Pt,e):wn(Pt,null)}function na(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?De("winter"):["0","false","off","no"].includes(t)?De("summer"):De(null),e.delete("winter");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function rt(){return(sr()||or())==="winter"}function ra(){na();const e=rt();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{De("winter"),window.location.reload()},off:()=>{De("summer"),window.location.reload()},auto:()=>{De(null),window.location.reload()},state:()=>({winter:rt(),dateSeason:or(),override:sr()})});function xt(e){if(typeof e=="string")return e;if(e&&typeof e=="object"){if(typeof e.text=="string")return e.text;if(typeof e.service=="string")return e.service}return""}function we(e){if(e&&typeof e=="object"&&(e.cancelled===!0||e.cancel===!0))return!0;const t=xt(e);return/^\s*[×✕!]\s*/.test(t)||/отмен/i.test(t)}function ir(e){return e&&typeof e=="object"&&typeof e.note=="string"?e.note.trim():""}function Jt(e){return xt(e).replace(/^\s*[×✕!]\s*/,"").replace(/\s*[—–-]?\s*\(?отмен[а-яё]*\)?\s*$/i,"").trim()}const It=new Map;async function oe(e){if(It.has(e))return It.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return It.set(e,n),n}async function aa(){try{const e=await oe("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function oa(){try{const e=await oe("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function sa(){try{const e=await oe("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function ia(){try{return await oe("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function la(e){return String(e).padStart(2,"0")}const kn=new Set;async function bt(e,t,n=!1){const r=new Date,a=Number.isInteger(e)?e:r.getFullYear(),o=Number.isInteger(t)?t:r.getMonth(),s=[`./data/schedule/${a}/${la(o+1)}.json`,`./data/schedule/${a}/${o+1}.json`];for(const i of new Set(s))if(!kn.has(i))try{const l=await oe(i);return l&&l.year===void 0&&(l.year=a),l&&l.monthIndex===void 0&&(l.monthIndex=o),l}catch(l){if(l.status===404)kn.add(i);else if(n)throw l}return null}async function Sn(e){const t=Number.isInteger(e)?e:new Date().getFullYear();try{const n=await oe(`./data/news/${t}/index.json`);return Array.isArray(n)?n:n.news||[]}catch{return[]}}async function lr(){try{return await oe("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function Zt(){try{return await oe("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function $n(){try{return await oe("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function cr(){try{const e=await oe("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function ca(){try{const e=await oe("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function dr(e=3,t=new Date){const n=p=>{const u=xt(p).match(/(\d{1,2}):(\d{2})/);return u?parseInt(u[1],10)*60+parseInt(u[2],10):null},r=(p,u,g)=>{const{year:v,monthIndex:y}=p,S=new Date(v,y,u);return(g.services||[]).map($=>{const m=Jt($),b=m.match(/(\d{1,2}:\d{2})/);return{date:S,day:u,monthIndex:y,time:b?b[1]:"",name:(b?m.replace(b[0],""):m).trim(),cancelled:we($),note:ir($),saint:g.saint||""}})},a=(p,u,g)=>{const{year:v,monthIndex:y}=p;let S=null;if((g.services||[]).forEach(k=>{const h=n(k);h!=null&&(S===null||h>S)&&(S=h)}),S===null)return new Date(v,y,u+1,0,0,0,0).getTime();const $=Math.floor(S/60),m=S%60;return new Date(v,y,u,$,m,0,0).getTime()+36e5},o=p=>Object.keys(p.days).map(Number).sort((u,g)=>u-g).filter(u=>{const g=p.days[u];return!g||!Array.isArray(g.services)||!g.services.length?!1:t.getTime()<a(p,u,g)}),s=(p,u,g)=>{const v=[];let y=0;for(const S of u){const $=p.days[S];if(!(!$||!Array.isArray($.services)||!$.services.length)&&(v.push(...r(p,S,$)),y+=1,y>=g))break}return v},i=await bt();if(i&&i.days){const p=o(i);if(p.length){const u=s(i,p,e);if(u.length)return u}}const l=i&&Number.isInteger(i.year)&&Number.isInteger(i.monthIndex)?i:{year:t.getFullYear(),monthIndex:t.getMonth()};let c=l.year,d=l.monthIndex+1;d>11&&(d=0,c+=1);const f=await bt(c,d);if(f&&f.days){const p=o(f);if(p.length){const u=s(f,p,e);if(u.length)return u}}if(i&&i.days){const p=Object.keys(i.days).map(Number).sort((u,g)=>u-g);return s(i,p,e)}return[]}const da="https://azbyka.ru/wp-json/az/v1",ua=12e3;async function en(e){const t=new AbortController,n=setTimeout(()=>t.abort(),ua);try{const r=await fetch(`${da}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!r.ok)throw new Error(`HTTP ${r.status}`);const a=await r.json();return!a||!a.html?null:{html:String(a.html),link:typeof a.link=="string"?a.link:null,title:typeof a.title=="string"?a.title:""}}catch(r){return console.warn(`[dataService] Азбука (${e}) недоступна:`,r),null}finally{clearTimeout(n)}}function fa(){return en("bquote-of-day")}function pa(){return en("question-of-day")}function ha(){return en("term-of-day")}const ma="./images/common/hero.jpg",ga="./images/common/hero_winter.jpg";function ur(e=rt()){return e?ga:ma}const he=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function ya(e){const t=typeof e=="string"?e.trim():"";return/^(#|\/|\.\/|https?:\/\/|mailto:|tel:)/i.test(t)?t:""}function ba(e){const t=typeof e=="string"?e.trim():"";return/^\.?\/?images\/[^?#]+$/i.test(t)&&!t.includes("..")?t:""}function vt(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const r=e.message?`<p class="info-message">${he(e.message)}</p>`:"",a=Array.isArray(e.items)&&e.items.length?`<ul class="info-list">${e.items.map(y=>`<li>${he(y)}</li>`).join("")}</ul>`:"",o=ya(e.actionHref),s=e.actionText||"Подробнее",i=/^https?:\/\//i.test(o),l=o?`<a class="info-btn info-btn--action" href="${he(o)}"${i?' target="_blank" rel="noopener noreferrer"':""}>${he(s)}</a>`:"",c=ba(e.image),d=c?`<img class="info-image" src="${he(c)}" alt="${he(e.imageAlt||e.title||"Объявление")}" loading="lazy" decoding="async">`:"";n.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${he(e.title||"Информация")}</h3>
                ${d}
                ${r}
                ${a}
                <div class="info-actions">
                    ${l}
                    <button type="button" class="info-btn info-ok${o?" info-btn--ghost":""}">${he(e.buttonText||"Понятно")}</button>
                </div>
                ${e.thanksText?`<p class="info-thanks">${he(e.thanksText)}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const f=n.querySelector(".modal-close"),p=n.querySelector(".info-ok"),u=n.querySelector(".info-btn--action"),g=n.querySelector(".info-image");g&&g.addEventListener("error",()=>g.remove(),{once:!0});const v=()=>{n.classList.remove("active"),setTimeout(()=>n.remove(),300)};f.addEventListener("click",v),p.addEventListener("click",v),u&&u.addEventListener("click",v),n.addEventListener("click",y=>{y.target===n&&v()})}const re=(e,t)=>{const n=document.createElement(e);return t&&(n.textContent=t),n};function En(e){vt({type:e.type||"announcement",title:e.title||"Объявление",message:e.message||e.text||"",items:e.items,image:e.image,imageAlt:e.title||"Объявление",buttonText:e.buttonText||"Понятно",thanksText:e.thanksText,actionText:e.actionText,actionHref:e.actionHref})}async function va(){const e=document.getElementById("parish-feed");if(!e)return;const t=e.parentNode,n=e.nextSibling,r=window.matchMedia("(min-width: 768px)");let a=[],o=[],s=!1;const i=()=>document.querySelector("#hero-root .hero-inner");function l(y,S,$){const m=re("section");m.className="lit-card parish-feed-card parish-feed-card--"+$,m.append(re("h2",y));for(const b of S){const k=re("article");k.append(re("h3",b.title||"Объявление")),b.date&&k.append(re("small",b.date));const h=typeof b.image=="string"&&/^\.?\/?images\/[^?#]+$/i.test(b.image)&&!b.image.includes("..")?b.image:"",T=typeof b.short=="string"?b.short.trim():"",I=b.message||b.text||"",L=Array.isArray(b.items)&&b.items.length?b.items:null,D=T||I;if($==="announcement"&&!!(h||L||b.actionHref||T&&I)){k.classList.add("parish-feed-item--short"),D&&k.append(re("p",D));const E=re("button","Подробнее");E.type="button",E.className="parish-feed-more",E.addEventListener("click",F=>{F.stopPropagation(),En(b)}),k.append(E),k.addEventListener("click",()=>En(b))}else{if(h){const E=re("img");E.src=h,E.alt=b.title||"Объявление",E.loading="lazy",k.append(E)}if(I?k.append(re("p",I)):T&&k.append(re("p",T)),L){const E=re("ul");for(const F of L)E.append(re("li",String(F)));k.append(E)}}m.append(k)}return m}function c(){s&&(e.replaceChildren(),a.length&&e.append(l("Объявления",a,"announcement")),o.length&&e.append(l("Новости прихода",o,"news")))}function d(){if(r.matches){const y=i();if(!y)return;const S=y.querySelector(".hero-service"),$=S?e.previousElementSibling===S:y.lastElementChild===e;(e.parentNode!==y||!$)&&(S?y.insertBefore(e,S.nextSibling):y.append(e)),e.className="parish-feed parish-feed--hero"}else e.parentNode!==t&&t.insertBefore(e,n),e.className="container parish-feed";c()}document.addEventListener("hero:rendered",d),r.addEventListener?r.addEventListener("change",d):r.addListener&&r.addListener(d);const f=new Date().getFullYear(),[p,u,g]=await Promise.all([cr(),Sn(f),Sn(f-1)]),v=Date.now();a=p.filter(y=>y&&y.enabled!==!1&&(!y.until||Date.parse(y.until)>=v)&&(!y.date||Date.parse(y.date)<=v)),o=[...u,...g].filter(y=>y&&y.enabled!==!1&&(!y.date||Date.parse(y.date)<=v)).sort((y,S)=>String(S.date||"").localeCompare(String(y.date||""))).slice(0,10),s=!0,d()}function wa(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function ka(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function xn(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let r=e==="dark"||!e&&t?"dark":"light";return n&&(r="light"),document.body.classList.toggle("dark-theme",r==="dark"),r}const Sa=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,$a=`<img class="brand-symbol" src="${Sa}" alt="" aria-hidden="true">`,Ea=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#readings",page:"readings",label:"Чтения"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],xa=Ea.filter(e=>e.page!=="calendar");function Ta(e){const t=document.getElementById(e);if(!t)return;wa(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${$a}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${xa.map(a=>`<a href="${a.href}" data-page="${a.page}" class="${a.page==="home"?"active":""}">${a.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),r=a=>{const o=a==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};r(xn()),n.addEventListener("click",()=>{r(ka())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{r(xn())})}function fr(e,t,n=""){const r="http://www.w3.org/2000/svg",a=document.createElementNS(r,"svg");n&&a.setAttribute("class",n),a.setAttribute("aria-hidden","true"),a.setAttribute("focusable","false");const o=document.createElementNS(r,"use");return o.setAttribute("href",`${e}#${t}`),a.appendChild(o),a}const tn=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,pr=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,hr=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,La=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,Tn=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,mr=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,Aa=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${tn}</svg>`,Ca=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ma=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Ia(e){const t=document.getElementById(e);if(!t)return;const n=ur();let r=[];try{r=await dr(3)}catch{r=[]}const a=h=>{const T=String(h.time||"").match(/(\d{1,2}):(\d{2})/),I=new Date(h.date);return I.setHours(T?+T[1]:0,T?+T[2]:0,0,0),I.getTime()},o=Date.now();let s=r.filter(h=>!h.cancelled&&a(h)>o);s.length||(s=r.filter(h=>!h.cancelled));const i=s[0]||r[0]||null,l=i?new Date(i.date).getTime():0,c=i?(s.length?s:r).filter(h=>new Date(h.date).getTime()===l):[],d=i?r.filter(h=>h.cancelled&&a(h)>o&&(new Date(h.date).getTime()===l||a(h)<=a(i))).slice(0,3):[],f=i,p=f?`${Ca[f.date.getDay()]}, ${f.day} ${Ma[f.monthIndex]}`:"",u=h=>String(h!=null?h:"").replace(/[&<>"]/g,T=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[T]),g=["вс","пн","вт","ср","чт","пт","сб"],v=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],y=h=>`<div class="note-time${h.cancelled?" is-cancelled":""}">${h.time||"—:—"}</div>
           <div class="note-type${h.cancelled?" is-cancelled":""}">${u(h.name)}${h.note?` <small class="note-note">${u(h.note)}</small>`:""}${h.cancelled?' <span class="svc-cancel-tag">отмена</span>':""}</div>`,S=h=>`<li class="note-service${h.cancelled?" is-cancelled":""}">
                       <span class="note-service-time">${h.time||"—:—"}</span>
                       <span class="note-service-name">${u(h.name)}</span>
                       ${h.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
                   </li>`,$=c.length===1?y(c[0]):`<ul class="note-services">${c.map(S).join("")}</ul>`,m=d.length?`<div class="hero-cancel">${d.map(h=>`<div class="hero-cancel-item"><s>${g[h.date.getDay()]} ${h.day} ${v[h.monthIndex]||""} · ${u(h.time||"")} ${u(h.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}</div>`:"";t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Aa}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <div class="hero-actions"><a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a><a class="pill-button pill-button--ghost" href="#readings">Помолиться <span>›</span></a></div>

                ${f?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${mr}</span> Ближайшее богослужение</div>
                    <div class="note-date">${p}</div>
                    ${$}
                    ${m}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const b=t.querySelector(".hero");b&&Na(b,n);const k=t.querySelector(".hero h1");k&&Da(k),document.dispatchEvent(new Event("hero:rendered"))}function Na(e,t){const n=o=>{const s=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${s}")`)},r=ur(!1);if(n(t),t===r)return;const a=new Image;a.onerror=()=>n(r),a.src=new URL(t,document.baseURI).href}function Da(e){function t(){e.style.fontSize="";const a=e.parentElement,o=a?a.clientWidth:e.clientWidth;if(!o)return;let s=parseFloat(getComputedStyle(e).fontSize)||38,i=0;for(;e.scrollWidth>o+1&&s>12&&i<60;)s-=1,e.style.fontSize=s+"px",i++}t();let n=null;const r=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",r),window.addEventListener("orientationchange",r),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(r).observe(e.parentElement||e)}const Ra=new URL("./assets/icons/chram.png",document.baseURI).href,Ne={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${tn}</svg>`,services:`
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
        </svg>`,readings:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--readings" aria-hidden="true" focusable="false" fill="none">
            <path d="M12 6.5C10.2 5.4 7.8 4.8 5.3 4.8c-.8 0-1.6.1-2.3.2v12.7c.7-.1 1.5-.2 2.3-.2 2.5 0 4.9.6 6.7 1.7 1.8-1.1 4.2-1.7 6.7-1.7.8 0 1.6.1 2.3.2V5c-.7-.1-1.5-.2-2.3-.2-2.5 0-4.9.6-6.7 1.7z" stroke="currentColor" stroke-linejoin="round"/>
            <path d="M12 6.5v12.7" stroke="currentColor" stroke-linecap="round"/>
        </svg>`,about:`
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Ra}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},_a=[{href:"#home",page:"home",label:"Главная",icon:Ne.home},{href:"#services",page:"services",label:"Службы",icon:Ne.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:Ne.calendar},{href:"#church",page:"church",label:"О храме",icon:Ne.about},{href:"#readings",page:"readings",label:"Чтения",icon:Ne.readings}],Ba=_a.filter(e=>e.page!=="calendar"),qa=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"},{href:"#install",label:"Установить приложение"}],Oa=["gallery","install","contacts"];function Pa(){const e=(location.hash||"#home").slice(1)||"home";let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":t}function Ha(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${qa.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Ba.map(i=>`
                <a href="${i.href}" data-page="${i.page}" class="${i.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${i.icon}</span>
                    <span class="mobile-nav-label">${i.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${Ne.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),r=document.getElementById("mobileMoreBtn"),a=document.getElementById("mobileMoreBackdrop"),o=()=>{const i=n.classList.contains("open"),l=Oa.includes(Pa());r.classList.toggle("active",i||l),r.setAttribute("aria-expanded",String(i)),a&&a.classList.toggle("open",i)},s=()=>{n.classList.remove("open"),o()};r.addEventListener("click",()=>{n.classList.toggle("open"),o()}),a&&a.addEventListener("click",s),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",s)}),Zt().then(i=>{const l=i&&i.social&&i.social.vk;if(!l)return;const c=document.createElement("a");c.href=l,c.textContent="Группа ВКонтакте",c.target="_blank",c.rel="noopener noreferrer",c.addEventListener("click",s),n.appendChild(c)}).catch(()=>{}),window.addEventListener("hashchange",s),o()}function ja(e,t={}){const n=document.getElementById(e);if(!n)return;const r=typeof t=="boolean"?t:!!t.compact,a=new Date().getHours();let o="Добро пожаловать";a>=5&&a<12?o="Доброе утро":a>=12&&a<18?o="Добрый день":o="Добрый вечер";const s=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],l=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],c=`${s.getDate()} ${l[s.getMonth()]}, ${i[s.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${r?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${c}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Ua=180,Fa=60,za="Храм Георгия Победоносца, Монино",Va="-//Храм Георгия Победоносца в Монино//Расписание//RU";function Fe(e){return String(e).padStart(2,"0")}function ze(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function Ln(e){let t=0;for(const n of e){const r=n.codePointAt(0);r<=127?t+=1:r<=2047?t+=2:r<=65535?t+=3:t+=4}return t}function Wa(e){if(Ln(e)<=75)return e;const t=[];let n="",r=0;for(const a of e){const o=Ln(a);r+o>75&&n?(t.push(n),n=" "+a,r=1+o):(n+=a,r+=o)}return n&&t.push(n),t.join(`\r
`)}function gt(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+Fe(t.getUTCMonth()+1)+Fe(t.getUTCDate())+"T"+Fe(t.getUTCHours())+Fe(t.getUTCMinutes())+Fe(t.getUTCSeconds())+"Z"}function Tt(e,t,n,r){const a=String(r||"").match(/(\d{1,2}):(\d{2})/),o=a?parseInt(a[1],10):0,s=a?parseInt(a[2],10):0,i=Date.UTC(e,t,n,o,s,0,0)-Ua*60*1e3;return new Date(i)}function Ge(e){const t=Jt(e),n=t.match(/(\d{1,2}:\d{2})/),r=n?n[1]:"",a=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:r,name:a}}function An(e,t,n,r,a={}){const o=Date.now(),s=a.onlyFuture!==!1;return(Array.isArray(r)?r:[]).filter(i=>!we(i)).map((i,l)=>{const{time:c,name:d}=Ge(i),f=Tt(e,t,n,c);return{year:e,monthIndex:t,day:n,time:c,name:d,index:l,location:a.location,description:a.description,_startMs:f.getTime()}}).filter(i=>!s||i._startMs>o).map(({_startMs:i,...l})=>l)}function Ya(e,t,n){const r=e.time||"",a=e.name||"Богослужение",o=e.location||za,s=Tt(e.year,e.monthIndex,e.day,r),i=new Date(s.getTime()+Fa*60*1e3),l=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${gt(s).replace(/Z$/,"")}-${l}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${gt(s)}`,`DTEND:${gt(i)}`,`SUMMARY:${ze(a)}`,`DESCRIPTION:${ze(e.description||a)}`,`LOCATION:${ze(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ze(a)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${ze(a)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Ht(e,t={}){const n=t.now instanceof Date?t.now:new Date,r=gt(n),a=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${Va}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((s,i)=>{Tt(s.year,s.monthIndex,s.day,s.time||"").getTime()<=a||o.push(...Ya(s,r,i))}),o.push("END:VCALENDAR"),o.map(Wa).join(`\r
`)+`\r
`}function Ga(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const gr=112,yr=72,br=89,vr=115;let Nt;function Ka(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let r=0;r<8;r++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Xa(e){let t=-1;Nt||(Nt=Ka());for(let n=0;n<e.length;n++)t=Nt[(t^e[n])&255]^t>>>8;return t^-1}function Qa(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===gr&&e[n-2]===yr&&e[n-1]===br&&e[n]===vr)return n-3;return 0}function Ja(e,t,n=!1){const r=new Uint8Array(13);t*=39.3701,r[0]=gr,r[1]=yr,r[2]=br,r[3]=vr,r[4]=t>>>24,r[5]=t>>>16,r[6]=t>>>8,r[7]=t&255,r[8]=r[4],r[9]=r[5],r[10]=r[6],r[11]=r[7],r[12]=1;const a=Xa(r),o=new Uint8Array(4);if(o[0]=a>>>24,o[1]=a>>>16,o[2]=a>>>8,o[3]=a&255,n){const s=Qa(e);return e.set(r,s),e.set(o,s+13),e}else{const s=new Uint8Array(4);s[0]=0,s[1]=0,s[2]=0,s[3]=9;const i=new Uint8Array(54);return i.set(e,0),i.set(s,33),i.set(r,37),i.set(o,50),i}}const wr="[modern-screenshot]",Te=typeof window!="undefined",Za=Te&&"Worker"in window,eo=Te&&"atob"in window;var ar;const nn=Te?(ar=window.navigator)==null?void 0:ar.userAgent:"",kr=nn.includes("Chrome"),wt=nn.includes("AppleWebKit")&&!kr,rn=nn.includes("Firefox"),to=e=>e&&"__CONTEXT__"in e,no=e=>e.constructor.name==="CSSFontFaceRule",ro=e=>e.constructor.name==="CSSImportRule",ao=e=>e.constructor.name==="CSSLayerBlockRule",le=e=>e.nodeType===1,at=e=>typeof e.className=="object",Sr=e=>e.tagName==="image",oo=e=>e.tagName==="use",Je=e=>le(e)&&typeof e.style!="undefined"&&!at(e),so=e=>e.nodeType===8,io=e=>e.nodeType===3,qe=e=>e.tagName==="IMG",Lt=e=>e.tagName==="VIDEO",lo=e=>e.tagName==="CANVAS",co=e=>e.tagName==="TEXTAREA",uo=e=>e.tagName==="INPUT",fo=e=>e.tagName==="STYLE",po=e=>e.tagName==="SCRIPT",ho=e=>e.tagName==="SELECT",mo=e=>e.tagName==="SLOT",go=e=>e.tagName==="IFRAME",yo=(...e)=>console.warn(wr,...e);function bo(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const jt=e=>e.startsWith("data:");function $r(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(Te&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!Te)return e;const n=At().implementation.createHTMLDocument(),r=n.createElement("base"),a=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(a),t&&(r.href=t),a.href=e,a.href}function At(e){var t;return(t=e&&le(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Ct="http://www.w3.org/2000/svg";function vo(e,t,n){const r=At(n).createElementNS(Ct,"svg");return r.setAttributeNS(null,"width",e.toString()),r.setAttributeNS(null,"height",t.toString()),r.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),r}function wo(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function ko(e,t="image/png",n=1){try{return await new Promise((r,a)=>{e.toBlob(o=>{o?r(o):a(new Error("Blob is null"))},t,n)})}catch(r){if(eo)return So(e.toDataURL(t,n));throw r}}function So(e){var i,l;const[t,n]=e.split(","),r=(l=(i=t.match(/data:(.+);/))==null?void 0:i[1])!=null?l:void 0,a=window.atob(n),o=a.length,s=new Uint8Array(o);for(let c=0;c<o;c+=1)s[c]=a.charCodeAt(c);return new Blob([s],{type:r})}function Er(e,t){return new Promise((n,r)=>{const a=new FileReader;a.onload=()=>n(a.result),a.onerror=()=>r(a.error),a.onabort=()=>r(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?a.readAsDataURL(e):t==="arrayBuffer"&&a.readAsArrayBuffer(e)})}const $o=e=>Er(e,"dataUrl"),Eo=e=>Er(e,"arrayBuffer");function Re(e,t){const n=At(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function Ze(e,t){return new Promise(n=>{const{timeout:r,ownerDocument:a,onError:o,onWarn:s}=t!=null?t:{},i=typeof e=="string"?Re(e,At(a)):e;let l=null,c=null;function d(){n(i),l&&clearTimeout(l),c==null||c()}if(r&&(l=setTimeout(d,r)),Lt(i)){const f=i.currentSrc||i.src;if(!f)return i.poster?Ze(i.poster,t).then(n):d();if(i.readyState>=2)return d();const p=d,u=g=>{s==null||s("Failed video load",f,g),o==null||o(g),d()};c=()=>{i.removeEventListener("loadeddata",p),i.removeEventListener("error",u)},i.addEventListener("loadeddata",p,{once:!0}),i.addEventListener("error",u,{once:!0})}else{const f=Sr(i)?i.href.baseVal:i.currentSrc||i.src;if(!f)return d();const p=async()=>{if(qe(i)&&"decode"in i)try{await i.decode()}catch(g){s==null||s("Failed to decode image, trying to render anyway",i.dataset.originalSrc||f,g)}d()},u=g=>{s==null||s("Failed image load",i.dataset.originalSrc||f,g),d()};if(qe(i)&&i.complete)return p();c=()=>{i.removeEventListener("load",p),i.removeEventListener("error",u)},i.addEventListener("load",p,{once:!0}),i.addEventListener("error",u,{once:!0})}})}async function xo(e,t){Je(e)&&(qe(e)||Lt(e)?await Ze(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(r=>Ze(r,t)))))}const xr=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function Tr(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let Cn=0;function To(e){const t=`${wr}[#${Cn}]`;return Cn++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&yo(...n)}}function Lo(e){return{cache:e?"no-cache":"force-cache"}}async function an(e,t){return to(e)?e:Ao(e,{...t,autoDestruct:!0})}async function Ao(e,t){var u,g,v,y,S;const{scale:n=1,workerUrl:r,workerNumber:a=1}=t||{},o=!!(t!=null&&t.debug),s=(u=t==null?void 0:t.features)!=null?u:!0,i=(g=e.ownerDocument)!=null?g:Te?window.document:void 0,l=(y=(v=e.ownerDocument)==null?void 0:v.defaultView)!=null?y:Te?window:void 0,c=new Map,d={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:Lo((S=t==null?void 0:t.fetch)==null?void 0:S.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:a,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:To(o),node:e,ownerDocument:i,ownerWindow:l,dpi:n===1?null:96*n,svgStyleElement:Lr(i),svgDefsElement:i==null?void 0:i.createElementNS(Ct,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:Za&&r&&a?a:0})].map(()=>{try{const $=new Worker(r);return $.onmessage=async m=>{var h,T,I,L;const{url:b,result:k}=m.data;k?(T=(h=c.get(b))==null?void 0:h.resolve)==null||T.call(h,k):(L=(I=c.get(b))==null?void 0:I.reject)==null||L.call(I,new Error(`Error receiving message from worker: ${b}`))},$.onmessageerror=m=>{var k,h;const{url:b}=m.data;(h=(k=c.get(b))==null?void 0:k.reject)==null||h.call(k,new Error(`Error receiving message from worker: ${b}`))},$}catch($){return d.log.warn("Failed to new Worker",$),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[bo(i)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:c,drawImageCount:0,tasks:[],features:s,isEnable:$=>{var m,b;return $==="restoreScrollPosition"?typeof s=="boolean"?!1:(m=s[$])!=null?m:!1:typeof s=="boolean"?s:(b=s[$])!=null?b:!0},shadowRoots:[]};d.log.time("wait until load"),await xo(e,{timeout:d.timeout,onWarn:d.log.warn}),d.log.timeEnd("wait until load");const{width:f,height:p}=Co(e,d);return d.width=f,d.height=p,d}function Lr(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function Co(e,t){let{width:n,height:r}=t;if(le(e)&&(!n||!r)){const a=e.getBoundingClientRect();n=n||a.width||Number(e.getAttribute("width"))||0,r=r||a.height||Number(e.getAttribute("height"))||0}return{width:n,height:r}}async function Mo(e,t){const{log:n,timeout:r,drawImageCount:a,drawImageInterval:o}=t;n.time("image to canvas");const s=await Ze(e,{timeout:r,onWarn:t.log.warn}),{canvas:i,context2d:l}=Io(e.ownerDocument,t),c=()=>{try{l==null||l.drawImage(s,0,0,i.width,i.height)}catch(d){t.log.warn("Failed to drawImage",d)}};if(c(),t.isEnable("fixSvgXmlDecode"))for(let d=0;d<a;d++)await new Promise(f=>{setTimeout(()=>{l==null||l.clearRect(0,0,i.width,i.height),c(),f()},d+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),i}function Io(e,t){const{width:n,height:r,scale:a,backgroundColor:o,maximumCanvasSize:s}=t,i=e.createElement("canvas");i.width=Math.floor(n*a),i.height=Math.floor(r*a),i.style.width=`${n}px`,i.style.height=`${r}px`,s&&(i.width>s||i.height>s)&&(i.width>s&&i.height>s?i.width>i.height?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s):i.width>s?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s));const l=i.getContext("2d");return l&&o&&(l.fillStyle=o,l.fillRect(0,0,i.width,i.height)),{canvas:i,context2d:l}}function Ar(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return Re(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),r=e.getContext("2d"),a=n.getContext("2d");try{return r&&a&&a.putImageData(r.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function No(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return on(e.contentDocument.documentElement,t)}catch(r){t.log.warn("Failed to clone iframe",r)}return e.cloneNode(!1)}function Do(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function Ro(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return Re(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const r=n.ownerDocument;if(r){let a=!0;if(await Ze(n,{onError:()=>a=!1,onWarn:t.log.warn}),!a)return e.poster?Re(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(s=>{n.addEventListener("seeked",s,{once:!0})});const o=r.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const s=o.getContext("2d");s&&s.drawImage(n,0,0,o.width,o.height)}catch(s){return t.log.warn("Failed to clone video",s),e.poster?Re(e.poster,e.ownerDocument):n}return Ar(o,t)}return n}function _o(e,t){return lo(e)?Ar(e,t):go(e)?No(e,t):qe(e)?Do(e):Lt(e)?Ro(e,t):e.cloneNode(!1)}function Bo(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${xr()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(r){e.log.warn("Failed to getSandBox",r)}}return t}const qo=["width","height","-webkit-text-fill-color"],Oo=["stroke","fill"];function Cr(e,t,n){const{defaultComputedStyles:r}=n,a=e.nodeName.toLowerCase(),o=at(e)&&a!=="svg",s=o?Oo.map(v=>[v,e.getAttribute(v)]).filter(([,v])=>v!==null):[],i=[o&&"svg",a,s.map((v,y)=>`${v}=${y}`).join(","),t].filter(Boolean).join(":");if(r.has(i))return r.get(i);const l=Bo(n),c=l==null?void 0:l.contentWindow;if(!c)return new Map;const d=c==null?void 0:c.document;let f,p;o?(f=d.createElementNS(Ct,"svg"),p=f.ownerDocument.createElementNS(f.namespaceURI,a),s.forEach(([v,y])=>{p.setAttributeNS(null,v,y)}),f.appendChild(p)):f=p=d.createElement(a),p.textContent=" ",d.body.appendChild(f);const u=c.getComputedStyle(p,t),g=new Map;for(let v=u.length,y=0;y<v;y++){const S=u.item(y);qo.includes(S)||g.set(S,u.getPropertyValue(S))}return d.body.removeChild(f),r.set(i,g),g}function Mr(e,t,n){var i;const r=new Map,a=[],o=new Map;if(n)for(const l of n)s(l);else for(let l=e.length,c=0;c<l;c++){const d=e.item(c);s(d)}for(let l=a.length,c=0;c<l;c++)(i=o.get(a[c]))==null||i.forEach((d,f)=>r.set(f,d));function s(l){const c=e.getPropertyValue(l),d=e.getPropertyPriority(l),f=l.lastIndexOf("-"),p=f>-1?l.substring(0,f):void 0;if(p){let u=o.get(p);u||(u=new Map,o.set(p,u)),u.set(l,[c,d])}t.get(l)===c&&!d||(p?a.push(p):r.set(l,[c,d]))}return r}function Po(e,t,n,r){var f,p,u,g;const{ownerWindow:a,includeStyleProperties:o,currentParentNodeStyle:s}=r,i=t.style,l=a.getComputedStyle(e),c=Cr(e,null,r);s==null||s.forEach((v,y)=>{c.delete(y)});const d=Mr(l,c,o);d.delete("transition-property"),d.delete("all"),d.delete("d"),d.delete("content"),n&&(d.delete("position"),d.delete("margin-top"),d.delete("margin-right"),d.delete("margin-bottom"),d.delete("margin-left"),d.delete("margin-block-start"),d.delete("margin-block-end"),d.delete("margin-inline-start"),d.delete("margin-inline-end"),d.set("box-sizing",["border-box",""])),((f=d.get("background-clip"))==null?void 0:f[0])==="text"&&t.classList.add("______background-clip--text"),kr&&(d.has("font-kerning")||d.set("font-kerning",["normal",""]),(((p=d.get("overflow-x"))==null?void 0:p[0])==="hidden"||((u=d.get("overflow-y"))==null?void 0:u[0])==="hidden")&&((g=d.get("text-overflow"))==null?void 0:g[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&d.set("text-overflow",["clip",""]));for(let v=i.length,y=0;y<v;y++)i.removeProperty(i.item(y));return d.forEach(([v,y],S)=>{i.setProperty(S,v,y)}),d}function Ho(e,t){(co(e)||uo(e)||ho(e))&&t.setAttribute("value",e.value)}const jo=["::before","::after"],Uo=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function Fo(e,t,n,r,a){const{ownerWindow:o,svgStyleElement:s,svgStyles:i,currentNodeStyle:l}=r;if(!s||!o)return;function c(d){var m;const f=o.getComputedStyle(e,d);let p=f.getPropertyValue("content");if(!p||p==="none")return;a==null||a(p),p=p.replace(/(')|(")|(counter\(.+\))/g,"");const u=[xr()],g=Cr(e,d,r);l==null||l.forEach((b,k)=>{g.delete(k)});const v=Mr(f,g,r.includeStyleProperties);v.delete("content"),v.delete("-webkit-locale"),((m=v.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text");const y=[`content: '${p}';`];if(v.forEach(([b,k],h)=>{y.push(`${h}: ${b}${k?" !important":""};`)}),y.length===1)return;try{t.className=[t.className,...u].join(" ")}catch(b){r.log.warn("Failed to copyPseudoClass",b);return}const S=y.join(`
  `);let $=i.get(S);$||($=[],i.set(S,$)),$.push(`.${u[0]}${d}`)}jo.forEach(c),n&&Uo.forEach(c)}const Mn=new Set(["symbol"]);async function In(e,t,n,r,a){if(le(n)&&(fo(n)||po(n))||r.filter&&!r.filter(n))return;Mn.has(t.nodeName)||Mn.has(n.nodeName)?r.currentParentNodeStyle=void 0:r.currentParentNodeStyle=r.currentNodeStyle;const o=await on(n,r,!1,a);r.isEnable("restoreScrollPosition")&&zo(e,o),t.appendChild(o)}async function Nn(e,t,n,r){var o;let a=e.firstChild;le(e)&&e.shadowRoot&&(a=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let s=a;s;s=s.nextSibling)if(!so(s))if(le(s)&&mo(s)&&typeof s.assignedNodes=="function"){const i=s.assignedNodes();for(let l=0;l<i.length;l++)await In(e,t,i[l],n,r)}else await In(e,t,s,n,r)}function zo(e,t){if(!Je(e)||!Je(t))return;const{scrollTop:n,scrollLeft:r}=e;if(!n&&!r)return;const{transform:a}=t.style,o=new DOMMatrix(a),{a:s,b:i,c:l,d:c}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-r,-n),o.a=s,o.b=i,o.c=l,o.d=c,t.style.transform=o.toString()}function Vo(e,t){const{backgroundColor:n,width:r,height:a,style:o}=t,s=e.style;if(n&&s.setProperty("background-color",n,"important"),r&&s.setProperty("width",`${r}px`,"important"),a&&s.setProperty("height",`${a}px`,"important"),o)for(const i in o)s[i]=o[i]}const Wo=/^[\w-:]+$/;async function on(e,t,n=!1,r){var c,d,f,p;const{ownerDocument:a,ownerWindow:o,fontFamilies:s,onCloneEachNode:i}=t;if(a&&io(e))return r&&/\S/.test(e.data)&&r(e.data),a.createTextNode(e.data);if(a&&o&&le(e)&&(Je(e)||at(e))){const u=await _o(e,t);if(t.isEnable("removeAbnormalAttributes")){const m=u.getAttributeNames();for(let b=m.length,k=0;k<b;k++){const h=m[k];Wo.test(h)||u.removeAttribute(h)}}const g=t.currentNodeStyle=Po(e,u,n,t);n&&Vo(u,t);let v=!1;if(t.isEnable("copyScrollbar")){const m=[(c=g.get("overflow-x"))==null?void 0:c[0],(d=g.get("overflow-y"))==null?void 0:d[0]];v=m.includes("scroll")||(m.includes("auto")||m.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const y=(f=g.get("text-transform"))==null?void 0:f[0],S=Tr((p=g.get("font-family"))==null?void 0:p[0]),$=S?m=>{y==="uppercase"?m=m.toUpperCase():y==="lowercase"?m=m.toLowerCase():y==="capitalize"&&(m=m[0].toUpperCase()+m.substring(1)),S.forEach(b=>{let k=s.get(b);k||s.set(b,k=new Set),m.split("").forEach(h=>k.add(h))})}:void 0;return Fo(e,u,v,t,$),Ho(e,u),Lt(e)||await Nn(e,u,t,$),await(i==null?void 0:i(u)),u}const l=e.cloneNode(!1);return await Nn(e,l,t),await(i==null?void 0:i(l)),l}function Yo(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Go(e){const{url:t,timeout:n,responseType:r,...a}=e,o=new AbortController,s=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...a}).then(i=>{if(!i.ok)throw new Error("Failed fetch, not 2xx response",{cause:i});switch(r){case"arrayBuffer":return i.arrayBuffer();case"dataUrl":return i.blob().then($o);default:return i.text()}}).finally(()=>clearTimeout(s))}function et(e,t){const{url:n,requestType:r="text",responseType:a="text",imageDom:o}=t;let s=n;const{timeout:i,acceptOfImage:l,requests:c,fetchFn:d,fetch:{requestInit:f,bypassingCache:p,placeholderImage:u},font:g,workers:v,fontFamilies:y}=e;r==="image"&&(wt||rn)&&e.drawImageCount++;let S=c.get(n);if(!S){p&&p instanceof RegExp&&p.test(s)&&(s+=(/\?/.test(s)?"&":"?")+new Date().getTime());const $=r.startsWith("font")&&g&&g.minify,m=new Set;$&&r.split(";")[1].split(",").forEach(T=>{y.has(T)&&y.get(T).forEach(I=>m.add(I))});const b=$&&m.size,k={url:s,timeout:i,responseType:b?"arrayBuffer":a,headers:r==="image"?{accept:l}:void 0,...f};S={type:r,resolve:void 0,reject:void 0,response:null},S.response=(async()=>{if(d&&r==="image"){const h=await d(n);if(h)return h}return!wt&&n.startsWith("http")&&v.length?new Promise((h,T)=>{v[c.size&v.length-1].postMessage({rawUrl:n,...k}),S.resolve=h,S.reject=T}):Go(k)})().catch(h=>{if(c.delete(n),r==="image"&&u)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",s),typeof u=="string"?u:u(o);throw h}),c.set(n,S)}return S.response}async function Ir(e,t,n,r){if(!Nr(e))return e;for(const[a,o]of Ko(e,t))try{const s=await et(n,{url:o,requestType:r?"image":"text",responseType:"dataUrl"});e=e.replace(Xo(a),`$1${s}$3`)}catch(s){n.log.warn("Failed to fetch css data url",a,s)}return e}function Nr(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const Dr=/url\((['"]?)([^'"]+?)\1\)/g;function Ko(e,t){const n=[];return e.replace(Dr,(r,a,o)=>(n.push([o,$r(o,t)]),r)),n.filter(([r])=>!jt(r))}function Xo(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Qo=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Jo(e,t){return Qo.map(n=>{const r=e.getPropertyValue(n);return!r||r==="none"?null:((wt||rn)&&t.drawImageCount++,Ir(r,null,t,!0).then(a=>{!a||r===a||e.setProperty(n,a,e.getPropertyPriority(n))}))}).filter(Boolean)}function Zo(e,t){if(qe(e)){const n=e.currentSrc||e.src;if(!jt(n))return[et(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.srcset="",e.dataset.originalSrc=n,e.src=r||"")})];(wt||rn)&&t.drawImageCount++}else if(at(e)&&!jt(e.href.baseVal)){const n=e.href.baseVal;return[et(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(r=>{r&&(e.dataset.originalSrc=n,e.href.baseVal=r||"")})]}return[]}function es(e,t){var i;const{ownerDocument:n,svgDefsElement:r}=t,a=(i=e.getAttribute("href"))!=null?i:e.getAttribute("xlink:href");if(!a)return[];const[o,s]=a.split("#");if(s){const l=`#${s}`,c=t.shadowRoots.reduce((d,f)=>d!=null?d:f.querySelector(`svg ${l}`),n==null?void 0:n.querySelector(`svg ${l}`));if(o&&e.setAttribute("href",l),r!=null&&r.querySelector(l))return[];if(c)return r==null||r.appendChild(c.cloneNode(!0)),[];if(o)return[et(t,{url:o,responseType:"text"}).then(d=>{r==null||r.insertAdjacentHTML("beforeend",d)})]}return[]}function Rr(e,t){const{tasks:n}=t;le(e)&&((qe(e)||Sr(e))&&n.push(...Zo(e,t)),oo(e)&&n.push(...es(e,t))),Je(e)&&n.push(...Jo(e.style,t)),e.childNodes.forEach(r=>{Rr(r,t)})}async function ts(e,t){const{ownerDocument:n,svgStyleElement:r,fontFamilies:a,fontCssTexts:o,tasks:s,font:i}=t;if(!(!n||!r||!a.size))if(i&&i.cssText){const l=Rn(i.cssText,t);r.appendChild(n.createTextNode(`${l}
`))}else{const l=Array.from(n.styleSheets).filter(u=>{try{return"cssRules"in u&&!!u.cssRules.length}catch(g){return t.log.warn(`Error while reading CSS rules from ${u.href}`,g),!1}}),c=n.implementation.createHTMLDocument(""),d=c.createElement("style");c.head.appendChild(d);const f=d.sheet;await Promise.all(l.flatMap(u=>Array.from(u.cssRules).map(async g=>{if(ro(g)){const v=g.href;let y="";try{y=await et(t,{url:v,requestType:"text",responseType:"text"})}catch($){t.log.warn(`Error fetch remote css import from ${v}`,$)}const S=y.replace(Dr,($,m,b)=>$.replace(b,$r(b,v)));for(const $ of rs(S))try{f.insertRule($,f.cssRules.length)}catch(m){t.log.warn("Error inserting rule from remote css import",{rule:$,error:m})}}}))),f.cssRules.length&&l.push(f);const p=[];l.forEach(u=>{Ut(u.cssRules,p)}),p.filter(u=>{var g;return no(u)&&Nr(u.style.getPropertyValue("src"))&&((g=Tr(u.style.getPropertyValue("font-family")))==null?void 0:g.some(v=>a.has(v)))}).forEach(u=>{const g=u,v=o.get(g.cssText);v?r.appendChild(n.createTextNode(`${v}
`)):s.push(Ir(g.cssText,g.parentStyleSheet?g.parentStyleSheet.href:null,t).then(y=>{y=Rn(y,t),o.set(g.cssText,y),r.appendChild(n.createTextNode(`${y}
`))}))})}}const ns=/(\/\*[\s\S]*?\*\/)/g,Dn=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function rs(e){if(e==null)return[];const t=[];let n=e.replace(ns,"");for(;;){const o=Dn.exec(n);if(!o)break;t.push(o[0])}n=n.replace(Dn,"");const r=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,a=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=r.exec(n);if(o)a.lastIndex=r.lastIndex;else if(o=a.exec(n),o)r.lastIndex=a.lastIndex;else break;t.push(o[0])}return t}const as=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,os=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Rn(e,t){const{font:n}=t,r=n?n==null?void 0:n.preferredFormat:void 0;return r?e.replace(os,a=>{for(;;){const[o,,s]=as.exec(a)||[];if(!s)return"";if(s===r)return`src: ${o};`}}):e}function Ut(e,t=[]){for(const n of Array.from(e))ao(n)?t.push(...Ut(n.cssRules)):"cssRules"in n?Ut(n.cssRules,t):t.push(n);return t}const ss=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function is(e){return ss.test(e.innerHTML)}async function ls(e,t){const n=await an(e,t);if(le(n.node)&&at(n.node)&&!is(n.node))return n.node;const{ownerDocument:r,log:a,tasks:o,svgStyleElement:s,svgDefsElement:i,svgStyles:l,font:c,progress:d,autoDestruct:f,onCloneNode:p,onEmbedNode:u,onCreateForeignObjectSvg:g}=n;a.time("clone node");const v=await on(n.node,n,!0);if(s&&r){let b="";l.forEach((k,h)=>{b+=`${k.join(`,
`)} {
  ${h}
}
`}),s.appendChild(r.createTextNode(b))}a.timeEnd("clone node"),await(p==null?void 0:p(v)),c!==!1&&le(v)&&(a.time("embed web font"),await ts(v,n),a.timeEnd("embed web font")),a.time("embed node"),Rr(v,n);const y=o.length;let S=0;const $=async()=>{for(;;){const b=o.pop();if(!b)break;try{await b}catch(k){n.log.warn("Failed to run task",k)}d==null||d(++S,y)}};d==null||d(S,y),await Promise.all([...Array.from({length:4})].map($)),a.timeEnd("embed node"),await(u==null?void 0:u(v));const m=cs(v,n);return i&&m.insertBefore(i,m.children[0]),s&&m.insertBefore(s,m.children[0]),f&&Yo(n),await(g==null?void 0:g(m)),m}function cs(e,t){const{width:n,height:r}=t,a=vo(n,r,e.ownerDocument),o=a.ownerDocument.createElementNS(a.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),a.appendChild(o),a}async function ds(e,t){var s;const n=await an(e,t),r=await ls(n),a=wo(r,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=Lr(n.ownerDocument),n.svgDefsElement=(s=n.ownerDocument)==null?void 0:s.createElementNS(Ct,"defs"),n.svgStyles.clear());const o=Re(a,r.ownerDocument);return await Mo(o,n)}async function us(e,t){const n=await an(e,t),{log:r,type:a,quality:o,dpi:s}=n,i=await ds(n);r.time("canvas to blob");const l=await ko(i,a,o);if(["image/png","image/jpeg"].includes(a)&&s){const c=await Eo(l.slice(0,33));let d=new Uint8Array(c);return a==="image/png"?d=Ja(d,s):a==="image/jpeg"&&(d=Ga(d,s)),r.timeEnd("canvas to blob"),new Blob([d,l.slice(33)],{type:a})}return r.timeEnd("canvas to blob"),l}let ee=null,_n=null;function Z(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!ee||!document.body.contains(ee))&&(ee=document.createElement("div"),ee.id="app-toast",ee.className="app-toast",ee.setAttribute("role","status"),ee.setAttribute("aria-live","polite"),document.body.appendChild(ee)),ee.textContent=n,ee.offsetWidth,ee.classList.add("visible"),clearTimeout(_n),_n=setTimeout(()=>{ee&&ee.classList.remove("visible")},t))}function Ft(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function fs(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function ps(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const r=e.getBoundingClientRect(),a=Math.max(1,Math.round(r.width||e.offsetWidth||0)),o=Math.max(1,Math.round(r.height||e.offsetHeight||0)),i=await us(e,{width:a,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),l=new File([i],t,{type:"image/png"});return{blob:i,file:l}}function _r(e,t){const n=URL.createObjectURL(e),r=document.createElement("a");r.href=n,r.download=t,r.rel="noopener",r.style.display="none",document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function zt(e,{title:t="",text:n="",downloadName:r}={}){const a=r||e.name||"file";if(fs())try{const s=await e.text(),l=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(s);return window.location.href=l,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(_r(e,a),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function hs(e,t,{title:n="",text:r="",downloadName:a}={}){const o=a||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:r}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return _r(t,o),"downloaded"}catch{return"failed"}}function Vt(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const r=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];r&&Z(r)}function ms(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&Z(n)}let ut=null;function Wt(e={}){return ut&&ut(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const r=e.title||"Добавить в календарь?",a=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",s=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${r}</div>
                <p class="ics-confirm-text">${a}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${s}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let i=!1;const l=f=>{i||(i=!0,ut=null,n.classList.remove("visible"),document.removeEventListener("keydown",c),setTimeout(()=>n.remove(),200),t(f))},c=f=>{f.key==="Escape"?l(!1):f.key==="Enter"&&(f.preventDefault(),l(!0))};ut=l,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>l(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>l(!1)),n.addEventListener("click",f=>{f.target===n&&l(!1)}),document.addEventListener("keydown",c);const d=n.querySelector(".ics-confirm-ok");d&&d.focus()})}const gs=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],ft=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],ys=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],bs=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],me=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),sn=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,vs=sn("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),ws=sn("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),ks=sn("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),Me=()=>new Date(Date.now()+108e5),Ss=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},$s=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function Bn(e){return!Array.isArray(e)||!e.length?[]:$s.filter(t=>e.some(n=>!we(n)&&t.re.test(xt(n))))}const Es='<svg aria-hidden="true" viewBox="0 0 42 50">'+tn+"</svg>";async function xs(e,t,n,r=bt){var be,Pe,ue;const a=document.getElementById(e);if(!a)return;const o={year:Me().getUTCFullYear(),month:Me().getUTCMonth()};let s,i,l=0,c=!1,d=!1,f="days",p=!1;try{localStorage.getItem("parish.view")==="month"&&(f="month")}catch{}a.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${ws}По дням</button>
            <button data-act="month">${ks}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${Tn}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const u=a.querySelector("#calendar-content"),g=a.querySelector("[data-act=export]"),v=a.querySelector(".pc-memo"),y=()=>new Date(o.year,o.month+1,0).getDate(),S=w=>new Date(o.year,o.month,w).getDay(),$=()=>{const w=Me();return o.year===w.getUTCFullYear()&&o.month===w.getUTCMonth()?w.getUTCDate():0},m=()=>Object.keys((s==null?void 0:s.days)||{}).map(Number).filter(w=>{var C,M;return w>=1&&w<=y()&&((M=(C=s.days[w])==null?void 0:C.services)==null?void 0:M.length)}).sort((w,C)=>w-C),b=()=>m().find(w=>T(w,s.days[w].services)),k=w=>w+" "+ys[o.month];function h(w){return String(w).padStart(2,"0")}function T(w,C){if(!Array.isArray(C)||!C.length)return!1;const M=Date.now();return C.some(_=>{if(we(_))return!1;const{time:j}=Ge(_);return Tt(o.year,o.month,w,j).getTime()>M})}function I(){return!s||!s.days?!1:Object.keys(s.days).some(w=>{const C=s.days[w];return C&&T(Number(w),C.services)})}function L(){return m().flatMap(w=>An(o.year,o.month,w,(s.days[w].services||[]).filter(C=>!we(C))))}async function D(w,C){const M=s&&s.days?s.days[w]:null;if(!M||!Array.isArray(M.services)||!M.services.length)return;const _=An(o.year,o.month,w,M.services);if(!(!_.length||!await Wt())){C&&(C.disabled=!0);try{const U=Ht(_),G=`sluzhba-${o.year}-${h(o.month+1)}-${h(w)}.ics`,O=Ft(U,G),X=await zt(O,{title:"Богослужение",text:"Богослужение",downloadName:G});Vt(X,{calendar:!0})}catch(U){console.error("[Calendar] Не удалось собрать .ics дня:",U),Z("Не удалось сохранить файл")}finally{C&&(C.disabled=!1)}}}async function R(){const w=L();if(!(!w.length||!await Wt())){g&&(g.disabled=!0);try{const M=Ht(w),_=`raspisanie-${o.year}-${h(o.month+1)}.ics`,j=Ft(M,_),U=await zt(j,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:_});Vt(U,{calendar:!0})}catch(M){console.error("[Calendar] Не удалось собрать .ics месяца:",M),Z("Не удалось сохранить файл")}finally{g&&(g.disabled=!I())}}}async function E(w=0,C=0){const M=new Date(o.year,o.month+w,1);o.month=M.getMonth(),o.year=M.getFullYear();const _=++l;s=null,p=!1,c=!1,a.querySelector("h2").textContent=bs[o.month]+" "+o.year,v.innerHTML="",Q(!0);try{const U=await r(o.year,o.month,!0);if(_!==l)return;s=U}catch{if(_!==l)return;p=!0}i=C||$()&&b()||$()||m()[0]||1;const j=(s==null?void 0:s.month_notes)||[];j.length&&(v.innerHTML="<h3>Прихожанам на заметку</h3><div>"+j.map(U=>`<p>${/пост\b|пост\s/i.test(U)?Es:mr}<span>${me(U).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),Q()}function F(w){var M;const C=w+(7-S(w))%7;return((M=s.weeks)==null?void 0:M[C])||""}function W(w){return w.length?w.map(C=>{const{time:M,name:_}=Ge(C),j=we(C),U=ir(C);return`<div class="pc-line${j?" pc-cancelled":""}"><b class="pc-line-time">${me(M)}</b><span class="pc-line-entry"><span class="pc-line-name">${me(_)}</span>${j?'<span class="svc-cancel-tag">отмена</span>':""}${U?`<span class="pc-line-note">${me(U)}</span>`:""}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function ce(w,C){return`<div class="pc-actions">
            ${T(w,C)?`<button data-act="save" data-d="${w}">${Tn}В календарь</button>`:""}
            <button data-act="share" data-d="${w}">${vs}Поделиться</button>
          </div>`}function Oe(w){var G;const C=s.days[w]||{},M=C.services||[],_=$()&&b()===w,j=[(G=s.weeks)==null?void 0:G[w],C.saint,...C.notes||[]].filter(Boolean),U=_&&M.find(O=>T(w,[O]));return`<article class="pc-card ${i===w&&!_?"pc-chosen":""} ${_?"pc-near":""}" data-date="${w}">
          ${U?`<div class="pc-next-label">Ближайшая служба${M.filter(O=>!we(O)).length>1?" в "+me(Ge(U).time):""}</div>`:""}
          <header>
            <h3>${k(w)}</h3>
            <span class="${S(w)===0?"pc-red":""}">${ft[S(w)]}</span>
          </header>
          ${j.map(O=>'<p class="pc-caption">'+me(O)+"</p>").join("")}
          ${W(M)}
          ${M.length?ce(w,M):""}
        </article>`}function it(w){const C=s.days[w]||{},M=C.services||[],_=F(w),j=[C.saint,...C.notes||[]].filter(Boolean),U=m().filter(O=>O<w).pop(),G=m().find(O=>O>w);return`<article class="pc-card pc-detail" data-date="${w}">
          <header class="pc-head">
            <button data-act="day" data-d="${U||0}" ${U?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${k(w)}</h3>
              <span class="${S(w)===0?"pc-red":""}">${ft[S(w)]}</span>
            </div>
            <button data-act="day" data-d="${G||0}" ${G?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${_?`<p class="pc-week">${me(_)}</p>`:""}
          ${W(M)}
          ${j.length?`<div class="pc-note">${j.map(O=>'<p class="pc-caption">'+me(O)+"</p>").join("")}</div>`:""}
          ${M.length?ce(w,M):""}
        </article>`}function lt(){const w=m(),C=w.filter(_=>T(_,s.days[_].services)),M=$()?C.slice(0,5):w;return w.length?`<div class="pc-list">
            ${M.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(c?w:M).map(_=>Oe(_)).join("")}
            ${M.length<w.length?`<button class="pc-more" data-act="all" aria-expanded="${c}">${c?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function se(){var G;const w=(S(1)+6)%7,C=d&&Ss(),M=C?Math.floor((i+w-1)/7)*7:0,_=C?M+7:Math.ceil((y()+w)/7)*7;let j=gs.map(O=>"<span>"+O+"</span>").join("");for(let O=M;O<_;O++){const X=O+1-w;if(X<1||X>y()){j+="<span></span>";continue}const te=s.days[X],He=(te==null?void 0:te.services)||[],Mt=Bn(He);j+=`<button data-act="day" data-d="${X}" aria-pressed="${i===X}"
                ${$()===X?'aria-current="date"':""}
                aria-label="${k(X)}, ${ft[S(X)]}. ${me(He.map(fe=>Jt(fe)).join(", ")||"Нет служб")}"
                class="${He.length?"pc-busy":""} ${(te==null?void 0:te.type)==="feast"||(G=te==null?void 0:te.notes)!=null&&G.some(fe=>/праздник/i.test(fe))?"pc-feast":""}">
                ${X}<span>${Mt.map(fe=>'<i class="pc-'+fe.id+'"></i>').join("")}</span></button>`}const U=Bn(Object.values(s.days).flatMap(O=>(O==null?void 0:O.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${j}</div>
          ${U.length?`<div class="pc-key">${U.map(O=>`<span><i class="pc-${O.id}"></i>${O.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!d}">${d?"Весь месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${it(i)}</aside></div>`}function Q(w=!1){g.disabled=!I(),a.querySelectorAll(".pc-tabs button").forEach(C=>C.setAttribute("aria-pressed",C.dataset.act===f)),u.innerHTML=w?'<p class="pc-center">Загрузка…</p>':p?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':s!=null&&s.days?f==="days"?lt():se():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function ct(w){const C=s.days[w],M=["Храм Георгия Победоносца, Монино",k(w)+" "+o.year+" · "+ft[S(w)],F(w),C.saint,...(C.services||[]).map(_=>{const{time:j,name:U}=Ge(_),G=`${j} ${U}`.trim();return we(_)?`${G} — отмена`:G}),...C.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:M});await navigator.clipboard.writeText(M),Z("Расписание скопировано")}catch(_){_.name!=="AbortError"&&window.prompt("Скопируйте расписание",M)}}function Ce(w,C=!1){if(w<1||w>y())return;i=w,Q();const M=C?u.querySelector(`.pc-head button[data-d="${w}"]:not([disabled])`)||u.querySelector(".pc-head button:not([disabled])"):u.querySelector(`.pc-grid [data-d="${w}"]`);M==null||M.focus({preventScroll:!0})}a.addEventListener("click",w=>{var j,U,G,O;const C=w.target.closest("button[data-act]");if(!C||C.disabled)return;const{act:M,d:_}=C.dataset;switch(M){case"today":return o.year=Me().getUTCFullYear(),o.month=Me().getUTCMonth(),f==="days"&&(f="month"),E(0,Me().getUTCDate());case"next":return E(1);case"prev":return E(-1);case"retry":return E();case"export":return R();case"save":return D(+_,C);case"share":return ct(+_);case"day":return Ce(+_,!!C.closest(".pc-head"));case"week":d=!d;break;case"all":c=!c;break;case"days":case"month":f=M;try{localStorage.setItem("parish.view",f)}catch{}f==="days"&&$()&&!((j=s==null?void 0:s.days)!=null&&j[i])&&(i=b()||$()),f==="days"&&$()&&((U=s==null?void 0:s.days)!=null&&U[i])&&(c=!m().filter(X=>T(X,s.days[X].services)).slice(0,5).includes(i))}Q(),M==="days"&&((G=u.querySelector(`[data-date="${i}"]`))==null||G.scrollIntoView({block:"nearest"})),M==="all"&&a.scrollIntoView({block:"start"}),M==="week"&&((O=u.querySelector(".pc-collapse"))==null||O.focus({preventScroll:!0}))});let de;u.addEventListener("touchstart",w=>{de=w.touches.length===1&&w.target.closest("aside")&&!w.target.closest("button")?w.touches[0]:null},{passive:!0}),u.addEventListener("touchend",w=>{if(!de)return;const C=w.changedTouches[0],M=C.clientX-de.clientX,_=C.clientY-de.clientY;de=null,Math.abs(M)>Math.max(55,Math.abs(_)*1.5)&&Ce(i-Math.sign(M))}),(ue=(be=window.matchMedia)==null?void 0:(Pe=be.call(window,"(max-width: 767px)")).addEventListener)==null||ue.call(Pe,"change",()=>{f==="month"&&s&&Q()}),await E()}const K=e=>Array.isArray(e)?e:[],ot=e=>typeof e=="string"?e.trim():"",ae=(e,t,n)=>{const r=document.createElement(e);return t&&(r.textContent=t),n&&(r.className=n),r},P=(e,t,n)=>{ot(t)&&e.append(ae("p",t,n))},_e=(e,t)=>{ot(t)&&e.append(ae("h3",t))};function Yt(e,t,n){const r=ae("details");return r.append(ae("summary",t)),r.addEventListener("toggle",()=>{r.open&&!r.dataset.loaded&&(r.dataset.loaded="1",n(r))}),e.append(r),r}function Br(e,t,n){try{const r=new URL(t);if(!["https:","http:"].includes(r.protocol))return;const a=ae("a",n||"Источник","lit-ref");a.href=r.href,a.target="_blank",a.rel="noopener noreferrer",e.append(a)}catch{}}function kt(e){return/^\d{4}-\d{2}-\d{2}$/.test(e||"")?new Date(e+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"}):""}function Ts(e,t,n){var o,s,i,l;_e(e,(o=t.day)==null?void 0:o.name),P(e,kt(t.churchDate)?kt(t.churchDate)+" по старому стилю":"","lit-note"),n!=null&&n.tone&&P(e,"Глас "+n.tone,"lit-note");const r=[(s=t.memories)==null?void 0:s.primary,...K((i=t.memories)==null?void 0:i.secondary)].filter(Boolean);if(r.length){_e(e,"Память святых");for(const c of r)P(e,c.name)}const a=K((l=t.day)==null?void 0:l.readings);if(a.length){_e(e,"Чтения дня");for(const c of a)Yt(e,c.title||"Чтение",d=>{var f;for(const p of K(c.items)){const u=p.pericope;if(P(d,[u==null?void 0:u.textName,p.description||(u==null?void 0:u.label)].filter(Boolean).join(" · "),"lit-note"),K(u==null?void 0:u.verses).length)for(const g of u.verses)P(d,g.content);else P(d,((f=p.text)==null?void 0:f.name)||p.cite),P(d,"Полный текст в ответе календаря отсутствует.","lit-note")}})}}function Ls(e,t){const n=K(t.variants);for(const[a,o]of n.entries()){const s=ae("details");s.open=a===0,s.append(ae("summary",o.label||"Вариант устава")),P(s,o.markLabel,"lit-note"),P(s,o.fastingLabel),P(s,o.why,"lit-note");for(const i of K(o.stoyaniya)){_e(s,[kt(i.civil),i.partLabel].filter(Boolean).join(" · "));const l=K(i.services);for(const c of l){const d=typeof c=="string"?K(o.services).find(f=>f.key===c):c;P(s,d==null?void 0:d.label)}}if(!K(o.stoyaniya).length)for(const i of K(o.services))P(s,i.label);e.append(s)}const r=t.kafizmy||{};for(const[a,o]of[["matins","На утрене"],["vespers","На вечерне"],["hours","На часах"],["midnight","На полунощнице"]])K(r[a]).length&&P(e,o+": кафизмы "+r[a].join(", "),"lit-note")}function As(e,t){for(const n of K(t)){const r=ae("p");for(const a of K(n.runs))a.s==="cite"&&a.href?Br(r,a.href,a.t):a.s==="rule"?a.label&&r.append(ae("span"," ["+a.label+"]","lit-note")):ot(a.t)&&r.append(ae(a.s==="b"?"strong":"span",a.t));r.childNodes.length&&e.append(r)}}function Cs(e,t){if(!t||typeof t!="object")return;const n=[t.performer,t.verse_label,t.tone?"глас "+t.tone:""].filter(Boolean).join(" · ");P(e,n,"lit-note"),P(e,t.text),t.repeat_count>1&&P(e,"Повторить: "+t.repeat_count,"lit-note"),(t.missing||!ot(t.text))&&P(e,t.missing?"Текст требует уточнения.":"Текст не предоставлен.","lit-note"),t.source_url&&Br(e,t.source_url,t.book_label||"Источник")}function Ms(e,t){for(const n of K(t)){const r=ae("div",null,"lit-step");n.kind==="include"?_e(r,n.label):P(r,n.label,"lit-step-label"),P(r,n.speaker,"lit-note"),P(r,n.condition_text,"lit-note"),P(r,n.count_hint,"lit-note"),n.optional&&P(r,"Необязательный элемент","lit-note"),P(r,n.text,n.kind==="action"?"lit-note":""),n.kind==="psalmody"&&(n.psalm_ref&&P(r,"Псалом "+n.psalm_ref),n.kafisma&&P(r,"Кафизма "+n.kafisma),P(r,"Текст псалмопения может отсутствовать в пакете.","lit-note"),P(r,n.psalmody_end));for(const a of K(n.items))Cs(r,a);n.repeat_count>1&&P(r,"Повторить: "+n.repeat_count,"lit-note"),n.kind==="text"&&!ot(n.text)&&P(r,"Текст не предоставлен.","lit-note"),r.childNodes.length&&e.append(r)}}function Is(e,t){var n;P(e,"Уставный вариант, не расписание прихода. Тексты могут содержать пропуски и требуют сверки.","lit-note"),P(e,(n=t.ustav)==null?void 0:n.label,"lit-note");for(const r of K(t.services))Yt(e,[r.label,kt(r.civil),r.partLabel].filter(Boolean).join(" · "),a=>{if(r.error&&P(a,"Последование недоступно.","lit-note"),K(r.ukazaniya).length){const o=ae("section");_e(o,"Богослужебные указания"),As(o,r.ukazaniya),a.append(o)}K(r.steps).length?Yt(a,"Читать последование",o=>Ms(o,r.steps)):P(a,"Текст последования отсутствует.","lit-note")})}const Ns="./data/liturgical/",A=(e,t,n)=>{const r=document.createElement(e);return t!=null&&(r.textContent=String(t)),n&&(r.className=n),r},Dt=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Moscow"}).format(new Date);async function yt(e){try{const t=await fetch(Ns+e);return t.ok?await t.json():null}catch{return null}}function Gt(e,t){const n=A("a",e);return n.href=t,n.target="_blank",n.rel="noopener noreferrer",n}function qr(e){const t=A("p",null,"lit-source");t.append(Gt("Корпус «Уставные чтения» (typikon.info), CC BY 4.0","https://www.typikon.info/license")),e.append(t)}function Ds(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=A("div",null,"lit-card"),r=A("div",null,"lit-card");t.append(n,r);const a=A("input");a.type="date",a.value=Dt();const o=A("div",null,"lit-controls");for(const[l,c]of[["‹",-1],["Сегодня",0],["›",1]]){const d=A("button",l);d.onclick=()=>{const f=new Date(a.value||Dt());f.setUTCDate(f.getUTCDate()+c),a.value=c?f.toISOString().slice(0,10):Dt(),i()},o.append(d)}n.append(A("h2","Выбор дня"),a,o,A("p","Церковный календарь не заменяет расписание прихода.","lit-source"));let s=0;async function i(){var m,b;if(!a.value)return;const l=++s,c=a.value;r.replaceChildren(A("p","Загрузка…"));const[d,f,p]=c.split("-").map(Number),[u,g,v,y]=await Promise.all([yt("calendar/"+c+".json"),yt("ordo/"+c+".json"),yt("services/"+c+".json"),bt(d,f-1,!0).catch(()=>null)]);if(l!==s)return;r.replaceChildren(A("h2",new Date(c+"T12:00:00").toLocaleDateString("ru-RU",{dateStyle:"full"})));const S=A("section",null,"lit-field");S.append(A("h3","В нашем храме"));const $=(m=y==null?void 0:y.days)==null?void 0:m[p];for(const k of($==null?void 0:$.services)||[])S.append(A("p",k));(b=$==null?void 0:$.services)!=null&&b.length||S.append(A("p","Нет опубликованных сведений на эту дату.")),r.append(S);for(const[k,h]of[["Церковный день",u],["Уставные сведения (предварительно)",g],["Последования (предварительно)",v]]){const T=A("details");T.open=k==="Церковный день",T.append(A("summary",k)),h?h===u?Ts(T,u,g):h===g?Ls(T,g):Is(T,v):T.append(A("p","Данные ещё не загружены.")),r.append(T)}r.append(Gt("Официальные богослужебные указания","https://patriarchia.ru/bu/"+c),A("p"),Gt("Святые дня на Азбуке","https://azbyka.ru/days/"+c)),qr(r)}a.onchange=i,i()}const Rt=[{id:"daily",title:"Ежедневные молитвы",icon:"candle",cover:"daily",unit:["молитва","молитвы","молитв"],split:!0,files:[["utrennie","Утренние молитвы"],["na-son","Вечерние молитвы"]]},{id:"communion",title:"Святое Причащение",icon:"chalice",cover:"communion",unit:["молитва","молитвы","молитв"],split:!0,files:[["ko-prichashcheniyu","Последование ко Причащению"],["blagodarstvennye","Благодарственные молитвы"]]},{id:"psaltir",title:"Псалтирь",icon:"book",cover:"psaltir",unit:["кафизма","кафизмы","кафизм"],split:!1,files:Array.from({length:20},(e,t)=>["psaltir-kafizma-"+(t+1),"Кафизма "+(t+1)])}],Ie="favorites",qn="xpam-prayer-item-favorites",Ve=e=>String(e!=null?e:"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ё/g,"е"),On=(e,t,n,r)=>{const a=e%10,o=e%100;return a===1&&o!==11?t:a>=2&&a<=4&&(o<10||o>=20)?n:r},Rs=e=>["./images/prayers/"+e+".jpg","./images/prayers/"+e+".webp","./images/prayers/"+e+".jpeg","./images/prayers/"+e+".png"];function _s(e){const t=[],n=[];let r=null;for(const a of e){const o=a.label||null;o?r&&r.label===o?r.rows.push(a):(r={label:o,rows:[a]},t.push(r)):r?r.rows.push(a):n.push(a)}return n.length&&(t.length?t[0].rows.unshift(...n):t.push({label:"Начало",rows:n})),t}const Bs={candle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.6c-1.3 1.7-2 2.9-2 4a2 2 0 0 0 4 0c0-1.1-.7-2.3-2-4z"/><path d="M12 8.6v1.6"/><rect x="9.3" y="10.2" width="5.4" height="8.2" rx="1.3"/><path d="M7.4 20.4h9.2"/></svg>',chalice:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14c0 4.4-3.1 7.4-7 7.4S5 8.4 5 4z"/><path d="M12 11.4V19"/><path d="M8.5 19h7"/><path d="M12 4v3.2"/><path d="M10.3 6h3.4"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.5C10.2 5.4 7.8 4.8 5.3 4.8c-.8 0-1.6.1-2.3.2v12.7c.7-.1 1.5-.2 2.3-.2 2.5 0 4.9.6 6.7 1.7 1.8-1.1 4.2-1.7 6.7-1.7.8 0 1.6.1 2.3.2V5c-.7-.1-1.5-.2-2.3-.2-2.5 0-4.9.6-6.7 1.7z"/><path d="M12 6.5v12.7"/></svg>',star:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 17l-5.2 2.7 1-5.8L3.5 9.8l5.9-.8z"/></svg>'};function qs(e){const t=document.getElementById(e);if(!t)return;t.className="prayer-book",t.replaceChildren();let n=[];try{const x=JSON.parse(localStorage.getItem(qn)||"[]");Array.isArray(x)&&(n=x.filter(N=>typeof N=="string"))}catch{}const r=new Map,a=x=>(r.has(x)||r.set(x,yt("prayers/"+x+".json")),r.get(x));let o=null;const s=()=>(o||(o=(async()=>{const x=[];for(const N of Rt)for(const[B,q]of N.files){const H=await a(B),z=Array.isArray(H==null?void 0:H.rows)?H.rows:[];N.split?_s(z).forEach((V,ne)=>{x.push({key:B+"#"+ne,file:B,groupId:N.id,title:V.label,source:q,rows:V.rows})}):x.push({key:B,file:B,groupId:N.id,title:q,source:N.title,rows:z})}return x})()),o);let i="catalog",l="",c=[],d=0,f="",p=null,u="",g="group",v=[],y=null,S=0,$=0;const m=()=>t.scrollIntoView({block:"start"}),b=A("section",null,"lit-card prayer-view prayer-catalog"),k=A("input");k.type="search",k.placeholder="Название или слова молитвы",k.setAttribute("aria-label","Поиск молитв");const h=A("div",null,"prayer-search-row");h.append(k);const T=A("div",null,"prayer-tiles"),I=A("p",null,"lit-source prayer-status"),L=A("div",null,"prayer-results");b.append(A("h2","Молитвослов"),h,T,I,L);const D=A("section",null,"lit-card prayer-view prayer-group");D.hidden=!0;const R=A("button","‹ Все группы","prayer-btn-back");R.type="button";const E=A("h2",null,"prayer-group-title"),F=A("div",null,"prayer-list");D.append(R,E,F);const W=A("section",null,"lit-card prayer-view prayer-reader");W.hidden=!0;const ce=A("div",null,"prayer-reader-bar"),Oe=A("button","‹ Назад","prayer-btn-back");Oe.type="button";const it=A("span",null,"prayer-reader-counter"),lt=A("div",null,"lit-controls");let se=20;try{se=Math.min(32,Math.max(16,Number(localStorage.getItem("lit-font"))||20))}catch{}const Q=A("div",null,"lit-prayer-text");Q.style.fontSize=se+"px";const ct=()=>{Q.style.fontSize=se+"px";try{localStorage.setItem("lit-font",se)}catch{}},Ce=A("button","А−");Ce.type="button",Ce.onclick=()=>{se=Math.max(16,se-2),ct()};const de=A("button","А+");de.type="button",de.onclick=()=>{se=Math.min(32,se+2),ct()};const be=A("input");be.type="checkbox",be.checked=!0,be.onchange=()=>Q.classList.toggle("hide-notes",!be.checked);const Pe=A("label");Pe.append(be," Пояснения");const ue=A("button","☆ В избранное","prayer-reader-favorite");ue.type="button",ue.onclick=()=>{f&&te(f)};const w=A("div",null,"prayer-reader-meta");w.append(ue,it),ce.append(Oe,w),lt.append(Ce,de,Pe);const C=A("div",null,"prayer-reader-nav"),M=A("button","‹ Предыдущая");M.type="button",M.onclick=()=>je(-1);const _=A("button","Следующая ›");_.type="button",_.onclick=()=>je(1),C.append(M,_),W.append(ce,lt,Q,C),t.append(b,D,W);function j(x){i=x,b.hidden=x!=="catalog",D.hidden=x!=="group",W.hidden=x!=="reader"}function U({id:x,title:N,icon:B,cover:q,countText:H,extraClass:z}){const V=A("button",null,"prayer-tile"+(z?" "+z:""));V.type="button",V.dataset.group=x;const ne=A("span",null,"prayer-tile-icon");ne.innerHTML=Bs[B]||"",q&&G(ne,q);const pe=A("span",null,"prayer-tile-body");return pe.append(A("span",N,"prayer-tile-title"),A("span",H||"","prayer-tile-count")),V.append(ne,pe),V.onclick=()=>Mt(x),V}function G(x,N){const B=Rs(N);let q=0;const H=A("img");H.alt="",H.loading="lazy",H.decoding="async",H.className="prayer-tile-img",H.addEventListener("error",()=>{q++,q<B.length?H.src=B[q]:H.remove()}),H.src=B[0],x.append(H)}function O(){T.replaceChildren();for(const N of Rt){const B=y?y[N.id]:null,q=B==null?"":B+" "+On(B,N.unit[0],N.unit[1],N.unit[2]);T.append(U({id:N.id,title:N.title,icon:N.icon,cover:N.cover,countText:q}))}const x=n.length;T.append(U({id:Ie,title:"Избранное",icon:"star",cover:"favorites",countText:x?x+" "+On(x,"молитва","молитвы","молитв"):"пока пусто",extraClass:"prayer-tile--favorites"}))}function X(x,N){const B=n.includes(x),q=A("button",B?"★":"☆","prayer-favorite");return q.type="button",q.setAttribute("aria-label",(B?"Убрать из избранного: ":"В избранное: ")+N),q.setAttribute("aria-pressed",String(B)),q.onclick=()=>te(x),q}function te(x){n=n.includes(x)?n.filter(N=>N!==x):[...n,x];try{localStorage.setItem(qn,JSON.stringify(n))}catch{I.textContent="Не удалось сохранить избранное на устройстве."}He()}function He(){i==="catalog"?k.value.trim()?bn(k.value):O():i==="group"?(l===Ie&&(c=c.filter(x=>n.includes(x.key))),fe()):i==="reader"&&gn()}async function Mt(x){var q;l=x,E.textContent=x===Ie?"Избранное":((q=Rt.find(H=>H.id===x))==null?void 0:q.title)||"",j("group"),m(),F.replaceChildren(A("p","Загрузка…","prayer-empty"));const N=++$,B=await s();N===$&&(x===Ie?c=B.filter(H=>n.includes(H.key)).sort((H,z)=>H.title.localeCompare(z.title,"ru")):c=B.filter(H=>H.groupId===x),fe())}function fe(){if(F.replaceChildren(),!c.length){F.append(A("p",l===Ie?"Добавьте молитвы звёздочкой — они появятся здесь.":"Пока нет молитв.","prayer-empty"));return}c.forEach((x,N)=>{const B=A("div",null,"prayer-row"),q=A("button",null,"prayer-entry");q.type="button",q.append(A("span",x.title,"prayer-entry-title"),A("small",x.source)),q.onclick=()=>mn(N,"group"),B.append(q,X(x.key,x.title)),F.append(B)})}function mn(x,N="group",B=""){c.length&&(d=(x%c.length+c.length)%c.length,p=c[d],f=p.key,g=N,u=B,j("reader"),m(),yn(p))}function je(x){c.length<=1||(d=(d+x+c.length)%c.length,p=c[d],f=p.key,yn(p))}function gn(){const x=c.length;it.textContent=x?d+1+" / "+x:"",C.hidden=x<=1;const N=n.includes(f);ue.hidden=!f,ue.textContent=N?"★ В избранном":"☆ В избранное",ue.setAttribute("aria-pressed",String(N))}function yn(x){gn();const N=u;Q.replaceChildren(A("h2",x.title));let B=x.title,q=null;const H=x.rows||[];H.length||Q.append(A("p","Текст пока не загружен."));for(const z of H){const V=z.label||null;V&&V!==B&&Q.append(A("h3",V)),V&&(B=V);const ne=[[z.lead,""],[z.note,"lit-note"],[z.text,""],[z.repeatCount>1?"Повторить: "+z.repeatCount:null,"lit-note"],[z.poklon,"lit-note"]];for(const[pe,$e]of ne){if(!pe)continue;const ve=A("p",pe,$e);N&&Ve(pe).includes(N)&&(ve.classList.add("prayer-match"),q||(q=ve)),Q.append(ve)}}qr(Q),q&&q.scrollIntoView({block:"center"})}R.onclick=()=>{S++,k.value="",v=[],L.replaceChildren(),I.textContent="",T.hidden=!1,O(),j("catalog"),m()},Oe.onclick=()=>{g==="search"?j("catalog"):(l===Ie&&(c=c.filter(x=>n.includes(x.key))),fe(),j("group")),m()};function Jr(x,N){c=v.slice();const B=c.findIndex(q=>q.key===x.key);l="",mn(B>=0?B:0,"search",N)}async function bn(x){const N=Ve(String(x||"").trim()),B=++S;if(L.replaceChildren(),I.textContent="",!N){v=[],T.hidden=!1,O();return}T.hidden=!0,I.textContent="Поиск по текстам…";const q=await s();if(B!==S)return;const H=q.filter(z=>Ve(z.title).includes(N)||(z.rows||[]).some(V=>[V.label,V.lead,V.text,V.note].some(ne=>Ve(ne).includes(N))));v=H,I.textContent=H.length?"Найдено: "+H.length:"Ничего не найдено";for(const z of H){const V=(z.rows||[]).find(ve=>[ve.label,ve.lead,ve.text,ve.note].some(Zr=>Ve(Zr).includes(N))),ne=V?String(V.text||V.label||V.note||V.lead||"").slice(0,150):"",pe=A("div",null,"prayer-row"),$e=A("button",null,"prayer-entry");$e.type="button",$e.append(A("span",z.title,"prayer-entry-title"),A("small",z.source)),ne&&$e.append(A("small",ne)),$e.onclick=()=>Jr(z,N),pe.append($e,X(z.key,z.title)),L.append(pe)}}let vn;k.oninput=()=>{clearTimeout(vn),S++,vn=setTimeout(()=>bn(k.value),180)};let Ue=null,dt=null;W.addEventListener("touchstart",x=>{x.touches.length===1&&(Ue=x.touches[0].clientX,dt=x.touches[0].clientY)},{passive:!0}),W.addEventListener("touchcancel",()=>{Ue=dt=null}),W.addEventListener("touchend",x=>{if(Ue===null)return;const N=x.changedTouches[0],B=N.clientX-Ue,q=N.clientY-dt;Ue=dt=null,!(Math.abs(B)<50||Math.abs(B)<=Math.abs(q))&&je(B<0?1:-1)},{passive:!0}),document.addEventListener("keydown",x=>{if(i!=="reader")return;const N=x.target&&x.target.tagName;N==="INPUT"||N==="TEXTAREA"||N==="SELECT"||(x.key==="ArrowLeft"?(x.preventDefault(),je(-1)):x.key==="ArrowRight"&&(x.preventDefault(),je(1)))}),O(),j("catalog"),s().then(x=>{const N={};for(const B of x)N[B.groupId]=(N[B.groupId]||0)+1;y=N,i==="catalog"&&O()}).catch(()=>{})}const Os=[{key:"prayers",label:"Молитвослов",ready:!0}],We=(e,t,n)=>{const r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r};function Ps(e){const t=document.getElementById(e);if(!t)return;t.className="readings",t.replaceChildren();const n=Os.filter(l=>l.ready),r=We("div","readings-panels"),a={},o={},s=We("div","readings-tabs");s.setAttribute("role","group"),s.setAttribute("aria-label","Разделы чтений");for(const l of n){const c=We("div","readings-panel");if(c.dataset.key=l.key,l.key==="prayers"){const d=We("div");d.id="prayer-root",c.append(d)}if(r.append(c),o[l.key]=c,n.length>1){const d=We("button","readings-tab",l.label);d.type="button",d.addEventListener("click",()=>i(l.key)),s.append(d),a[l.key]=d}}function i(l){for(const c of Object.keys(o)){o[c].hidden=c!==l;const d=a[c];if(d){const f=c===l;d.classList.toggle("selected",f),d.setAttribute("aria-pressed",String(f))}}}n.length>1?(t.append(s),i(n[0].key)):n.length===1&&(o[n[0].key].hidden=!1),t.append(r),qs("prayer-root")}async function Hs(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const i=await fetch("./sw.js");if(i.ok){const c=(await i.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);c&&c[1]&&(n=c[1])}}catch(i){console.warn("Не удалось получить версию из sw.js",i)}const r="toprotor@protonmail.com",a=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),s=`mailto:${r}?subject=${a}&body=${o}`;t.innerHTML=`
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
                            <a href="#install">Установить приложение</a>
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
    `,t.querySelectorAll("[data-footer-vk]").forEach(i=>{i.appendChild(fr("./assets/icons/contacts-icons.svg","icon-vk"))})}const js={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Pn=50;async function Us(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await oa(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((r,a)=>{const o=js[r.id]||"";return`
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
                        ${zs(r)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Fs(e),e.querySelectorAll(".history-period-media img").forEach(r=>{r.addEventListener("error",()=>{const a=r.closest(".history-period"),o=r.closest(".history-period-media");o&&o.remove(),a&&a.classList.add("history-period--no-media")})})}}function Fs(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const r=e.querySelector('[data-stage-nav="prev"]'),a=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(i=>i.classList.contains("active")));const s=i=>{if(i<0||i>=n.length)return;o=i,t.forEach((c,d)=>{const f=d===i;c.classList.toggle("active",f),c.setAttribute("aria-pressed",f?"true":"false")}),n.forEach((c,d)=>{c.hidden=d!==i}),r&&(r.disabled=i===0),a&&(a.disabled=i===n.length-1);const l=t[i];l&&l.scrollIntoView&&l.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((i,l)=>{i.addEventListener("click",()=>s(l))}),r&&r.addEventListener("click",()=>s(o-1)),a&&a.addEventListener("click",()=>s(o+1)),r&&(r.disabled=o===0),a&&(a.disabled=o===n.length-1),n.forEach(i=>{let l=null,c=null;i.addEventListener("touchstart",d=>{if(d.touches.length!==1){l=null,c=null;return}l=d.touches[0].clientX,c=d.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",d=>{if(l===null)return;const f=d.changedTouches&&d.changedTouches[0],p=f?f.clientX-l:0,u=f?f.clientY-c:0;l=null,c=null,!(Math.abs(u)>Math.abs(p))&&(p<=-Pn?s(o+1):p>=Pn&&s(o-1))},{passive:!0}),i.addEventListener("touchcancel",()=>{l=null,c=null},{passive:!0})})}function zs(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function Vs(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await ca(),n=e.dataset.tab;if(n&&n!=="rector")return;const r=Array.isArray(t)?t.find(o=>/настоятел/i.test(o.role||""))||t[0]:null;if(!r){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${Ws(r)}
            <div class="rector-body">
                ${r.role?`<div class="rector-role">${r.role}</div>`:""}
                <h3 class="rector-name">${r.name||""}</h3>
                ${r.description?`<p class="rector-desc">${r.description}</p>`:""}
                ${Ys(r)}
            </div>
        </article>
    `;const a=e.querySelector(".rector-photo img");a&&a.addEventListener("error",()=>{const o=document.createElement("div");o.className="rector-photo rector-photo--placeholder",o.textContent="✥";const s=a.closest(".rector-photo");s&&s.replaceWith(o)})}function Ws(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function Ys(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function Gs(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await sa(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const r=[...t].sort((a,o)=>(a.level||0)-(o.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${r.map(Xs).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(a=>{a.addEventListener("error",()=>{const o=a.closest(".hierarchy-step-photo");o&&o.remove()})})}function Ks(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function Xs(e){const t=Ks(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function Qs(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await ia(),n=e.dataset.tab;if(n&&n!=="patron")return;const r=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],a=t&&Array.isArray(t.links)?t.links.filter(s=>s&&s.url):[];if(!t||!t.title&&!r.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const o=Js(t.image);e.innerHTML=`
        <article class="patron">
            ${o?`
            <div class="patron-media">
                <img src="${o}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${r.length?`<div class="patron-life">${r.map(s=>`<p>${s}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${a.length?`
                <div class="patron-links">
                    ${a.map(s=>`<a class="patron-link" href="${s.url}" target="_blank" rel="noopener">${s.label||s.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(s=>{const i=()=>{const l=s.closest(".patron-media");l&&l.remove()};if(s.complete&&s.naturalWidth===0){i();return}s.addEventListener("error",i)})}function Js(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const Zs=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],ei={history:Us,rector:Vs,hierarchy:Gs,patron:Qs};function ti(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${Zs.map(l=>`
                <button type="button" class="church-hub-card${l.modifier?" "+l.modifier:""}" data-section="${l.section}">
                    <span class="church-hub-media">
                        <img src="${l.image}" alt="${l.alt}" loading="lazy">
                    </span>
                    <span class="church-hub-body">
                        <span class="church-hub-title">${l.title}</span>
                        <span class="church-hub-desc">${l.desc}</span>
                    </span>
                </button>
            `).join("")}
        </div>
        <div class="church-screen" hidden>
            <button type="button" class="church-back-btn">← Назад к разделам</button>
            <div class="church-screen-content"></div>
        </div>
    `;const n=t.querySelector(".church-hub"),r=t.querySelector(".church-screen"),a=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(l=>{const c=()=>{const d=l.closest(".church-hub-media");d&&d.remove()};if(l.complete&&l.naturalWidth===0){c();return}l.addEventListener("error",c)});const s=()=>{r.hidden=!0,n.hidden=!1,delete a.dataset.tab,a.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=l=>{const c=ei[l];c&&(n.hidden=!0,r.hidden=!1,a.dataset.tab=l,a.innerHTML="",c(a),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(l=>{l.addEventListener("click",()=>i(l.dataset.section))}),o.addEventListener("click",s)}async function ni(e){const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Zt(),lr()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const a=r&&r.schedule_info,o=a&&a.title?String(a.title):"",s=a&&Array.isArray(a.items)?a.items.filter(l=>l&&(l.name||l.time)):[];o&&s.length&&`${o}${s.map(l=>{const c=l.name?`<strong>${l.name}</strong>`:"",d=l.time?String(l.time):"";return`<li class="church-schedule-item">${c}${c&&d?" — ":""}${d}</li>`}).join("")}`;const i=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function ri(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const r=n.filter(a=>a&&typeof a.url=="string"&&a.url.trim()).map(a=>({label:typeof a.label=="string"&&a.label.trim()?a.label.trim():"Открыть 3D-тур",url:a.url.trim()}));return r.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:r}:null}async function ai(e){var R;const t=document.getElementById(e);if(!t)return;const[n,r]=await Promise.all([Zt(),lr()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const a=n.working_hours.map(E=>`<li>${E}</li>`).join(""),o=r&&r.schedule_info,s=o&&o.title?String(o.title):"",i=o&&Array.isArray(o.items)?o.items.filter(E=>E&&(E.name||E.time)):[],l=s&&i.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${s}</h3>
                <ul class="contacts-schedule-list">
                    ${i.map(E=>{const F=E.name?`<strong>${E.name}</strong>`:"",W=E.time?String(E.time):"";return`<li class="contacts-schedule-item">${F}${F&&W?" — ":""}${W}</li>`}).join("")}
                </ul>
            </div>`:"",c="55.828678, 38.201837",[d,f]=c.split(",").map(E=>E.trim()),p=`https://yandex.ru/map-widget/v1/?ll=${f}%2C${d}&z=16&pt=${f},${d}&l=map`,u=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${c}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${c}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${f},${d}`}],g=ri(n),v=`
        <div class="contacts-map">
            <div class="contacts-map-frame">
                <iframe
                    src="${p}"
                    loading="lazy"
                    title="Храм Георгия Победоносца в Монино на карте"
                    referrerpolicy="no-referrer-when-downgrade"
                    allowfullscreen
                ></iframe>
            </div>
            <div class="contacts-map-actions">
                <a href="https://yandex.ru/maps/?pt=${f},${d}&z=16&l=map"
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
                    ${u.map(E=>`
                        <a href="${E.url}" target="_blank" rel="noopener" class="route-option">
                            ${E.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,S=g?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${g.title}</p>
            <p class="action-menu-text">${g.description}</p>
            <div class="action-options">
                ${g.links.map(E=>`<a href="${E.url}" target="_blank" rel="noopener" class="action-option">${E.label}</a>`).join("")}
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
                            ${(R=n.social)!=null&&R.vk?`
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
                        ${l}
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
    `;const $="./assets/icons/contacts-icons.svg",m=document.getElementById("social-vk");m&&m.appendChild(fr($,"icon-vk","icon-social-small"));const b=t.querySelector(".contacts-actions"),k=Array.from(t.querySelectorAll(".action-btn")),h=(E=null)=>{k.forEach(F=>{if(F===E)return;const W=document.getElementById(F.getAttribute("aria-controls"));W&&W.classList.remove("open"),F.classList.remove("is-open"),F.setAttribute("aria-expanded","false")})};k.forEach(E=>{const F=document.getElementById(E.getAttribute("aria-controls"));F&&E.addEventListener("click",W=>{W.stopPropagation();const ce=!F.classList.contains("open");h(E),F.classList.toggle("open",ce),E.classList.toggle("is-open",ce),E.setAttribute("aria-expanded",String(ce))})}),b&&document.addEventListener("click",E=>{b.contains(E.target)||h()}),document.addEventListener("keydown",E=>{E.key==="Escape"&&h()});const T=t.querySelector("#routeBtn"),I=t.querySelector("#routeSheet"),L=()=>{I&&(I.hidden=!1,requestAnimationFrame(()=>I.classList.add("open")),T&&T.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},D=()=>{I&&(I.classList.remove("open"),T&&T.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{I&&!I.classList.contains("open")&&(I.hidden=!0)},250))};T==null||T.addEventListener("click",E=>{E.stopPropagation(),L()}),t.querySelectorAll("[data-close-route]").forEach(E=>{E.addEventListener("click",D)}),document.addEventListener("keydown",E=>{E.key==="Escape"&&I&&!I.hidden&&D()})}const St="install_prompt_shown",oi="Храм Георгия Победоносца",si="Храм",_t="храм-монино.рф",Or="./assets/icons/icon-192.png",ii="./images/common/hero.jpg",li="Расписание богослужений, история храма, контакты и реквизиты храма великомученика Георгия Победоносца в пгт Монино. Работает без интернета.",ci=[{title:"Расписание всегда под рукой",text:"Богослужения, молебны и события прихода — на день и на месяц вперёд."},{title:"Работает без интернета",text:"После первого открытия сайт сохраняется в памяти устройства."},{title:"Как настоящее приложение",text:"Отдельное окно и иконка на экране «Домой» или рабочем столе."},{title:"Обновления сами",text:"Расписание и объявления прихода всегда актуальные."}],di='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',ui='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.6l4.2 4.2L19 7.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',fi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11M12 3l-4 4M12 3l4 4M7 11H5.5A1.5 1.5 0 0 0 4 12.5v6A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 18.5 11H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Hn=!1,ln=!1,cn=!1,Le=!1,ye=!1,Se=null,J=null,Y=null,Ke=null;const Xe=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Pr(e){try{return localStorage.getItem(e)}catch{return null}}function Hr(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function $t(){Hr(St,"true")}function dn(){return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0}function un(){const e=String(window.navigator.userAgent||"").toLowerCase();return/iphone|ipad|ipod/.test(e)||window.navigator.platform==="MacIntel"&&window.navigator.maxTouchPoints>1?"ios":/android/.test(e)?"android":"desktop"}function pi(){const e=String(window.location.host||"");return!e||/xn--/i.test(e)||/localhost|127\.0\.0\.1|^\d+\.\d+\.\d+\.\d+/.test(e)?_t:e}function hi(){let e;try{e=new URLSearchParams(window.location.search)}catch{return null}if(!e.has("install"))return null;const t=String(e.get("install")||"").toLowerCase();let n=null;["1","true","on","yes"].includes(t)?n="1":["0","false","off","no"].includes(t)&&(n="0"),e.delete("install");const r=e.toString(),a=window.location.pathname+(r?`?${r}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}return n}function st(e=!1){if(!J)return;const t=J;J=null,t.classList.remove("visible"),e?t.remove():setTimeout(()=>t.remove(),350)}function Qe(e=!1){!e&&(!ln||ye||Le||Y)||J&&document.body.contains(J)||(cn=!0,$t(),J=document.createElement("div"),J.className="install-banner",J.setAttribute("role","region"),J.setAttribute("aria-label","Установка приложения"),J.innerHTML=`
        <div class="install-banner-inner">
            <img class="install-banner-icon" src="${Or}" alt="">
            <div class="install-banner-text">
                <strong>Установите приложение «${si}»</strong>
                <span>Расписание всегда под рукой</span>
            </div>
            <div class="install-banner-actions">
                <button type="button" class="install-banner-install">Установить</button>
                <button type="button" class="install-banner-close" aria-label="Закрыть баннер">${di}</button>
            </div>
        </div>
    `,document.body.appendChild(J),J.querySelector(".install-banner-install").addEventListener("click",()=>fn()),J.querySelector(".install-banner-close").addEventListener("click",()=>{Le=!0,$t(),st()}),requestAnimationFrame(()=>{J&&J.classList.add("visible")}))}function mi(){const e=Xe(pi());return`
        <div class="install-app-card">
            <div class="install-app-head">
                <img class="install-app-icon" src="${Or}" alt="">
                <div class="install-app-meta">
                    <span class="install-app-name">Приложение «${Xe(oi)}»</span>
                    <span class="install-app-url">${e}</span>
                </div>
            </div>
            <p class="install-app-desc">${Xe(li)}</p>
            <div class="install-preview" aria-hidden="true">
                <div class="install-preview-bar">
                    <span class="install-preview-dots"><i></i><i></i><i></i></span>
                    <span class="install-preview-url">${e}</span>
                </div>
                <img class="install-preview-img" src="${ii}" alt="" loading="lazy" decoding="async">
            </div>
        </div>
    `}function gi(){return`
        <ul class="install-features">
            ${ci.map(e=>`
                <li class="install-feature">
                    <span class="install-feature-icon" aria-hidden="true">${ui}</span>
                    <span class="install-feature-text">
                        <strong>${Xe(e.title)}</strong>
                        <span>${Xe(e.text)}</span>
                    </span>
                </li>
            `).join("")}
        </ul>
        <p class="install-note">Установка бесплатна и занимает несколько секунд. Приложение открывает тот же сайт — данные всегда совпадают.</p>
    `}function yi(){const e=un();return e==="ios"?{sub:"Несколько секунд в Safari",lead:"В Safari приложение добавляется на экран «Домой» вручную:",items:[`Нажмите кнопку «Поделиться» <span class="install-inline-icon">${fi}</span> в нижней панели Safari.`,"Пролистайте меню и выберите «На экран „Домой“».","Нажмите «Добавить» — иконка храма появится на экране «Домой»."]}:e==="android"?{sub:"Несколько секунд в меню браузера",lead:"Браузер не показывает окно установки — добавьте сайт на главный экран вручную:",items:["Откройте меню браузера (⋮ в правом верхнем углу).","Выберите «Установить приложение» или «Добавить на главный экран» — в некоторых браузерах пункт лежит в «Поделиться».","Подтвердите установку — иконка «Храм» появится на экране «Домой»."]}:{sub:"Через меню браузера",lead:"Браузер не показывает окно установки — установите сайт через его меню:",items:["Нажмите значок установки в адресной строке (справа от адреса) или откройте меню браузера (⋮).","Выберите «Установить приложение…»: в Chrome и Edge — «Установить сайт как приложение», в Яндекс Браузере — «Установить приложение».","Нажмите «Установить» — сайт откроется в отдельном окне, а иконка появится на рабочем столе."]}}function bi(e){return`
        <p class="install-steps-lead">${e.lead}</p>
        <ol class="install-steps">
            ${e.items.map(t=>`<li>${t}</li>`).join("")}
        </ol>
    `}function vi(e){if(e==="details"){tt("details");return}if(e==="back"){tt("intro");return}if(e==="cancel"||e==="done"){Ae();return}if(e==="guide"){Ae(),window.location.hash="#install";return}e==="install"&&ki()}const Kt=new Set;function Et(){const e=Xt();Kt.forEach(t=>{try{t(e)}catch{}})}function Xt(){return{standalone:dn(),platform:un(),canPrompt:!!Se&&!ye,installed:ye}}function wi(e){return typeof e!="function"?()=>{}:(Kt.add(e),()=>Kt.delete(e))}async function jr(){if(!Se)return"unavailable";const e=Se;Se=null;let t="dismissed";try{await e.prompt();const n=await e.userChoice;t=n&&n.outcome==="accepted"?"accepted":"dismissed"}catch{return Et(),"unavailable"}return t==="accepted"&&(ye=!0,$t(),Ae({restoreBanner:!1}),st(!0),Z("Устанавливаем приложение…")),Et(),t}async function ki(){if(!Se){tt("instructions");return}const e=await jr();if(e==="unavailable"){tt("instructions");return}e!=="accepted"&&(Le=!0,Ae({restoreBanner:!1}),st(!0))}function tt(e){if(!Y)return;const t=Y.querySelector(".install-dialog-title"),n=Y.querySelector(".install-dialog-sub"),r=Y.querySelector(".install-dialog-body"),a=Y.querySelector(".install-dialog-actions");if(e==="details")t.textContent="Что даёт приложение",n.textContent="Тот же сайт, но удобнее и всегда с собой",r.innerHTML=gi(),a.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="back">Назад</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;else if(e==="instructions"){const o=yi();t.textContent="Как установить",n.textContent=o.sub,r.innerHTML=bi(o),a.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="guide">Инструкция с картинками</button>
            <button type="button" class="install-btn install-btn--primary" data-action="done">Понятно</button>
        `}else t.textContent="Установить приложение",n.textContent="Откройте сайт в отдельном окне — как настоящее приложение",r.innerHTML=mi(),a.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="details">Подробнее</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;a.querySelectorAll("[data-action]").forEach(o=>{o.addEventListener("click",()=>vi(o.dataset.action))})}function fn(){if(Y)return;st(!0),Y=document.createElement("div"),Y.className="modal-overlay install-modal",Y.setAttribute("role","dialog"),Y.setAttribute("aria-modal","true"),Y.setAttribute("aria-labelledby","installDialogTitle"),Y.innerHTML=`
        <div class="modal-content install-dialog">
            <div class="install-dialog-head">
                <h3 class="install-dialog-title" id="installDialogTitle">Установить приложение</h3>
                <p class="install-dialog-sub"></p>
            </div>
            <div class="install-dialog-body"></div>
            <div class="install-dialog-actions"></div>
        </div>
    `,document.body.appendChild(Y),tt("intro"),Y.addEventListener("click",t=>{t.target===Y&&Ae()}),Ke=t=>{t.key==="Escape"&&Ae()},document.addEventListener("keydown",Ke),requestAnimationFrame(()=>{Y&&Y.classList.add("active")});const e=Y.querySelector(".install-btn--primary");if(e)try{e.focus({preventScroll:!0})}catch{}}function Ae({restoreBanner:e=!0}={}){if(!Y)return;const t=Y;Y=null,Ke&&(document.removeEventListener("keydown",Ke),Ke=null),t.classList.remove("active"),setTimeout(()=>t.remove(),320),e&&!ye&&!Le&&Qe()}function jn(e,t=12e3){const n=Date.now(),r=()=>{if(!document.getElementById("infoModal")||Date.now()-n>t){e();return}setTimeout(r,400)};setTimeout(r,700)}function Si(){if(Hn)return;Hn=!0;const e=hi();if(window.addEventListener("beforeinstallprompt",t=>{ye||(t.preventDefault(),Se=t,Et(),!cn&&!Le&&jn(()=>Qe()))}),window.addEventListener("appinstalled",()=>{ye=!0,Se=null,$t(),Ae({restoreBanner:!1}),st(!0),Z("Приложение установлено"),Et()}),e!=="0"&&!dn()&&!(!e&&Pr(St))){if(ln=!0,e==="1"){setTimeout(()=>{Qe(),fn()},800);return}jn(()=>Qe())}}typeof window!="undefined"&&(window.xpamInstall={open:()=>fn(),banner:()=>{Le=!1,ye=!1,ln=!0,Qe(!0)},reset:()=>{Hr(St,null),window.location.reload()},state:()=>({standalone:dn(),platform:un(),nativePrompt:!!Se,bannerShown:cn,bannerDismissed:Le,installed:ye,stored:Pr(St)})});const $i=""+new URL("ios-1-BJ2oeYGB.jpg",import.meta.url).href,Ei=""+new URL("ios-2-BYsNFn5i.jpg",import.meta.url).href,xi=""+new URL("ios-3-CJpq42W4.jpg",import.meta.url).href,Ti=""+new URL("android-1-B_HlFPeG.jpg",import.meta.url).href,Li=""+new URL("android-2-DJ90yZy9.jpg",import.meta.url).href,Ai=""+new URL("android-3-PkZ3Vb6T.jpg",import.meta.url).href,Ci=""+new URL("desktop-1-TkrOeH2k.jpg",import.meta.url).href,Mi=""+new URL("desktop-2-BLVWL3Lu.jpg",import.meta.url).href,Ii=""+new URL("desktop-3-CLpRFF98.jpg",import.meta.url).href,Ee=["ios","android","desktop"],nt={ios:{tab:"iOS",title:"Установка на iPhone и iPad",steps:[{text:"Откройте сайт храма в <b>Safari</b> и нажмите кнопку «Поделиться» в нижней панели",image:$i,alt:"Safari на iPhone: кнопка «Поделиться» в нижней панели"},{text:"Пролистайте меню и выберите пункт «На экран „Домой“»",image:Ei,alt:"Меню «Поделиться»: пункт «На экран „Домой“»"},{text:"Нажмите «Добавить» — иконка храма появится на экране «Домой»",image:xi,alt:"Окно «На экран „Домой“»: кнопка «Добавить»"}]},android:{tab:"Android",title:"Установка на Android",steps:[{text:"Откройте сайт в <b>Chrome</b> и нажмите значок «⋮» в правом верхнем углу",image:Ti,alt:"Chrome на Android: значок меню «⋮» в правом верхнем углу"},{text:"Выберите «Установить приложение» — в некоторых браузерах пункт называется «Добавить на главный экран»",image:Li,alt:"Меню Chrome: пункт «Установить приложение»"},{text:"Подтвердите установку, нажав «Установить»",image:Ai,alt:"Окно установки: кнопка «Установить»"}]},desktop:{tab:"Компьютер",title:"Установка на компьютер",steps:[{text:"Откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке",image:Ci,alt:"Адресная строка браузера: значок установки приложения"},{text:"Или откройте меню браузера «⋮» и выберите «Установить приложение…»",image:Mi,alt:"Меню браузера: пункт «Установить приложение…»"},{text:"Нажмите «Установить» — сайт откроется в отдельном окне",image:Ii,alt:"Окно установки: кнопка «Установить»"}]}};function Ni(e){return Ee.map(t=>{const n=t===e;return`
            <button type="button"
                    class="install-guide-tab${n?" is-active":""}"
                    role="tab"
                    id="install-tab-${t}"
                    data-platform="${t}"
                    aria-controls="install-panel"
                    aria-selected="${n}"
                    tabindex="${n?0:-1}">${nt[t].tab}</button>
        `}).join("")}function Un(e){const t=nt[e]||nt.desktop;return`
        <h2 class="install-guide-panel-title">${t.title}</h2>
        <ol class="install-guide-steps">
            ${t.steps.map((n,r)=>`
                <li class="install-guide-step">
                    <div class="install-guide-step-head">
                        <span class="install-guide-step-num" aria-hidden="true">${r+1}</span>
                        <p class="install-guide-step-text">${n.text}</p>
                    </div>
                    <img class="install-guide-shot"
                         src="${n.image}"
                         alt="${n.alt}"
                         width="720" height="960"
                         loading="lazy" decoding="async">
                </li>
            `).join("")}
        </ol>
        <p class="install-guide-note">
            Не получается установить? Откройте сайт в Safari (iPhone), Chrome (Android)
            или Chrome, Edge, Яндекс Браузере (компьютер) — в остальных браузерах
            установка может быть недоступна.
        </p>
    `}function Di(e){const t=document.getElementById(e);if(!t||t.dataset.ready==="true")return;t.dataset.ready="true";let n=Xt().platform;nt[n]||(n="desktop"),t.innerHTML=`
        <div class="install-guide">
            <header class="install-guide-head">
                <div class="kicker">Приложение</div>
                <h1>Как установить приложение</h1>
                <p class="install-guide-lead">
                    Сайт храма устанавливается на телефон и компьютер прямо из браузера —
                    без магазина приложений. Приложение открывается в отдельном окне,
                    работает без интернета, а иконка храма появляется на экране «Домой»
                    или рабочем столе.
                </p>
            </header>

            <section class="install-guide-cta" aria-label="Установка приложения">
                <div class="install-guide-cta-text">
                    <h2 class="install-guide-cta-title">Установить приложение</h2>
                    <p class="install-guide-hint"></p>
                </div>
                <button type="button" class="install-guide-install">Установить приложение</button>
            </section>

            <div class="install-guide-tabs" role="tablist" aria-label="Платформа">
                ${Ni(n)}
            </div>
            <section class="install-guide-panel"
                     id="install-panel"
                     role="tabpanel"
                     aria-labelledby="install-tab-${n}">
                ${Un(n)}
            </section>
        </div>
    `;const r=t.querySelector(".install-guide-tabs"),a=t.querySelector(".install-guide-panel"),o=t.querySelector(".install-guide-install"),s=t.querySelector(".install-guide-hint"),i=(c,{focus:d=!1}={})=>{nt[c]&&(n=c,r.querySelectorAll(".install-guide-tab").forEach(f=>{const p=f.dataset.platform===c;f.classList.toggle("is-active",p),f.setAttribute("aria-selected",String(p)),f.tabIndex=p?0:-1,p&&d&&f.focus()}),a.setAttribute("aria-labelledby",`install-tab-${c}`),a.innerHTML=Un(c))};r.addEventListener("click",c=>{const d=c.target.closest(".install-guide-tab");d&&i(d.dataset.platform)}),r.addEventListener("keydown",c=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(c.key))return;c.preventDefault();const d=Ee.indexOf(n);let f=d;c.key==="ArrowLeft"?f=(d-1+Ee.length)%Ee.length:c.key==="ArrowRight"?f=(d+1)%Ee.length:c.key==="Home"?f=0:c.key==="End"&&(f=Ee.length-1),i(Ee[f],{focus:!0})});const l=(c=Xt())=>{if(c.standalone){o.disabled=!0,o.textContent="Приложение установлено",s.textContent="Вы уже открываете сайт как приложение — всё работает.";return}if(c.installed){o.disabled=!0,o.textContent="Приложение установлено",s.textContent="Иконка «Храм» появится на экране «Домой» или рабочем столе.";return}o.disabled=!1,o.textContent="Установить приложение",c.canPrompt?s.textContent="Нажмите кнопку — браузер установит приложение за несколько секунд.":c.platform==="ios"?s.textContent="В Safari приложение добавляется на экран «Домой» вручную — шаги ниже.":c.platform==="android"?s.textContent="Браузер не показывает окно установки — добавьте сайт на главный экран, шаги ниже.":s.textContent="Браузер пока не предлагает установку — откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке."};l(),o.addEventListener("click",async()=>{if(o.disabled)return;const c=await jr();if(l(),c==="unavailable"){Z("Установите вручную — шаги ниже");const d=a.querySelector(".install-guide-steps");d&&d.scrollIntoView({behavior:"smooth",block:"start"})}}),wi(l)}function Ri(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function _i(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return Ri(t)}async function Ur(e,t){const n=String(e==null?"":e),r=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const a=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([r],{type:"text/plain"})});return await navigator.clipboard.write([a]),!0}catch{}return _i(r)}const xe={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},Bi="Скопировано",Fn=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${hr}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Поделиться фото" aria-label="Поделиться цитатой как фото">
            ${pr}
        </button>
    </div>`;async function qi(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const r=i=>{var l,c;(l=i.querySelector(".quote-copy-btn"))==null||l.addEventListener("click",()=>Oi(i,n)),(c=i.querySelector(".quote-share-btn"))==null||c.addEventListener("click",()=>Hi(i,n))},a=i=>{const l=document.getElementById("az_quote_wrap");l&&(l.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Fn}
            </div>
            <div class="quote-text-wrapper">
                ${i.html}
            </div>
        `,n={isFallback:!1,data:i},r(l))},o=()=>{const i=document.getElementById("az_quote_wrap");i&&(i.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Fn}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${xe.text}</blockquote>
                <cite class="quote-fallback-source">${xe.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:xe.text,link:xe.link,title:xe.source}},r(i))};let s=null;try{s=await fa()}catch(i){console.warn("[Quote] Цитата дня Азбуки недоступна:",i)}s&&s.html?a(s):o()}function Oi(e,t){const n=Pi(e,t),r=`<blockquote>${zn(n.text)}</blockquote><p><em>${zn(n.source)}</em></p>`,a=`> ${n.text}

_${n.source}_`;Ur(r,a).then(o=>{Z(o?Bi:"Не удалось скопировать")})}function Pi(e,t){if(t&&t.isFallback)return{text:xe.text,source:xe.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let r="",a="";if(n){const o=Array.from(n.children).filter(s=>(s.innerText||"").trim());o.length>=2?(r=o[0].innerText.trim(),a=o.slice(1).map(s=>s.innerText.trim()).join(" ")):r=(n.innerText||"").trim()}if(!a){const o=t&&t.data&&t.data.title;a=o&&o.trim()||"Азбука веры"}return r&&!/^[«"„]/.test(r)&&(r=`«${r}»`),{text:r,source:a}}function zn(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function Hi(e,t){const n=e.querySelector(".quote-share-btn");n&&(n.disabled=!0);try{const r=ji(e,t),a={files:[r]};if(typeof navigator.share=="function"&&(!navigator.canShare||navigator.canShare(a))){await navigator.share(a);return}const o=document.createElement("a");o.href=URL.createObjectURL(r),o.download=r.name,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),Z("Пересылка недоступна. Скачиваем фото")}catch(r){if(r.name==="AbortError")return;console.error("[Quote] Ошибка отправки фото:",r),Z("Не удалось поделиться фото")}finally{n&&(n.disabled=!1)}}function Vn(e,t,n){const r=[];for(const a of t.trim().split(/\n+/)){let o="";for(const s of a.trim().split(/\s+/)){const i=o?o+" "+s:s;if(e.measureText(i).width<=n){o=i;continue}o&&r.push(o),o="";for(const l of s)o&&e.measureText(o+l).width>n&&(r.push(o),o=""),o+=l}o&&r.push(o)}return r}function ji(e,t){const n=e.querySelector(".quote-text-wrapper"),r=n.cloneNode(!0),a=r.lastElementChild;let o="";a&&(a.matches("cite, a, small, footer")||a.querySelector("a, cite")||r.children.length>1&&a.textContent.trim().length<90)&&(o=a.textContent.trim(),a.remove()),r.querySelectorAll("br").forEach(L=>L.replaceWith(`
`)),r.querySelectorAll("p, div, blockquote").forEach(L=>L.append(`
`));let s=r.textContent.trim();s||(s=n.innerText.trim(),o=""),!o&&(t!=null&&t.data.title)&&!s.includes(t.data.title)&&(o=t.data.title.trim());const i=getComputedStyle(e),l=L=>i.getPropertyValue("--"+L).trim(),c=l("font-main")||"Georgia, serif",d="italic 54px "+c,f="bold 33px "+c,p=document.createElement("canvas"),u=p.getContext("2d"),g=1080,v=84;u.font=d;const y=Vn(u,s,g-v*2);u.font=f;const S=Vn(u,o,g-v*2),$=164+y.length*72,m=$+(S.length?50+S.length*46:0)+v,b=Math.min(1,8192/m);p.width=Math.ceil(g*b),p.height=Math.ceil(m*b),u.scale(b,b);const k=u.createLinearGradient(0,0,g,m);k.addColorStop(0,l("paper-2")),k.addColorStop(1,l("surface")),u.fillStyle=k,u.fillRect(0,0,g,m),u.strokeStyle=l("gold"),u.lineWidth=2,u.globalAlpha=.55,u.strokeRect(29,29,g-58,m-58),u.globalAlpha=1,u.textAlign="center",u.fillStyle=l("primary"),u.font="bold 28px "+c,u.fillText("ЦИТАТА ДНЯ",g/2,112),u.fillStyle=l("gold");for(const L of[v,g-v-300])u.fillRect(L,101,300,2);u.fillStyle=l("primary"),u.font=d,y.forEach((L,D)=>u.fillText(L,g/2,215+D*72)),S.length&&(u.fillStyle=l("gold"),u.fillRect(g/2-45,$+24,90,3),u.fillStyle=l("text"),u.font=f,S.forEach((L,D)=>u.fillText(L,g/2,$+83+D*46)));const h=p.toDataURL("image/png").split(",")[1];if(!h)throw new Error("Ошибка экспорта PNG");const T=atob(h),I=new Uint8Array(T.length);for(let L=0;L<I.length;L++)I[L]=T.charCodeAt(L);return new File([I],"цитата-дня.png",{type:"image/png"})}function Ui(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function Fr(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:r,modifier:a="",showButton:o=!0,buttonText:s="Читать на Азбуке.ру →"}=n,i=t.link||Ui(t.html,null),l=o&&!!i;return e.innerHTML=`
        <div class="azbyka-widget ${a}">
            <div class="azbyka-label">${r}</div>
            <div class="azbyka-text">${t.html}</div>
            ${l?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${s}
                    </a>
                </div>`:""}
        </div>
    `,!0}function zr(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Vr(e,t={}){if(!e)return;const{label:n,modifier:r="",heading:a="",text:o="",message:s="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:i="https://azbyka.ru/",linkText:l="Перейти на Азбуку.ру →"}=t,c=!!(a||o),d=c?`
            <div class="azbyka-text azbyka-fallback">
                ${a?`<h3 class="azbyka-fallback-title">${a}</h3>`:""}
                ${o?`<p class="azbyka-fallback-text">${o}</p>`:""}
            </div>`:`<p class="azbyka-empty">${s}</p>`,f=["azbyka-widget",c?"":"azbyka-widget--empty",r].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${f}">
            <div class="azbyka-label">${n}</div>
            ${d}
            ${i?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${l}
                    </a>
                </div>`:""}
        </div>
    `}const Bt="Вопрос дня",Wn={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function Fi(e){const t=document.getElementById(e);if(!t)return;zr(t,Bt);let n=null;try{n=await pa()}catch(r){console.warn("[Question] Вопрос дня Азбуки недоступен:",r)}if(!n){Vr(t,{label:Bt,modifier:"azbyka-question",heading:Wn.heading,text:Wn.text});return}Fr(t,n,{label:Bt,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const qt="Термин дня",Yn={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function zi(e){const t=document.getElementById(e);if(!t)return;zr(t,qt);let n=null;try{n=await ha()}catch(r){console.warn("[Term] Термин дня Азбуки недоступен:",r)}if(!n){Vr(t,{label:qt,modifier:"azbyka-term",heading:Yn.heading,text:Yn.text});return}Fr(t,n,{label:qt,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Vi="https://azbyka.ru/days/widgets/presentations.json",pn="Святые дня",Wi=12e3;async function Yi(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${pn}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await Gi(Wi),r=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!r)throw new Error("Пустой ответ");Ki(t,n.imgs,r)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),Xi(t)}}}async function Gi(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const r=new URLSearchParams({image:"1",prevNextLinks:"0"}),a=await fetch(`${Vi}?${r.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!a.ok)throw new Error(`HTTP ${a.status}`);return await a.json()}finally{clearTimeout(n)}}function Ki(e,t,n){const r=Array.isArray(t)?t.filter(Boolean):[],a=r.length?r[Math.floor(Math.random()*r.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${pn}</div>
        <div class="azbyka-saints-body">
            ${a?`<div class="days-image">${a}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const s=o.closest("a");o.alt=s&&s.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function Xi(e){e.innerHTML=`
        <div class="azbyka-label">${pn}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function Qi(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function Ji(e,t,n){let l=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),l+=36;return Math.floor(l+36*e/(e+38))}function Zi(e){const s=[],i=e.length;let l=0,c=128,d=72,f=e.lastIndexOf("-");f<0&&(f=0);for(let p=0;p<f;p++){const u=e.charCodeAt(p);if(u>=128)throw new Error("bad punycode");s.push(u)}for(let p=f>0?f+1:0;p<i;){const u=l;let g=1;for(let y=36;;y+=36){if(p>=i)throw new Error("bad punycode");const S=Qi(e.charCodeAt(p++));if(S<0)throw new Error("bad punycode digit");l+=S*g;const $=y<=d?1:y>=d+26?26:y-d;if(S<$)break;g*=36-$}const v=s.length+1;d=Ji(l-u,v,u===0),c+=Math.floor(l/v),l%=v,s.splice(l,0,c),l++}return s.map(p=>String.fromCodePoint(p)).join("")}function el(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return Zi(t.slice(4))}catch{return t}}).join(".")}function tl(){try{const e=location.origin,t=location.hostname,n=el(t),r=e.replace(`://${t}`,`://${n}`),a=`${location.pathname}#services`;return{href:`${e}${a}`,display:`${r}${a}`}}catch{return{href:"#services",display:"#services"}}}const nl=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],rl=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],al=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function ol(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function sl(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const r=Math.round((n-t)/864e5);return r<=0?"сегодня":r===1?"завтра":r===2?"послезавтра":`через ${r} ${ol(r)}`}const il="Скопировано";function ge(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function ll(e,t){const{href:n,display:r}=tl(),a=e.map(c=>{const d=ge(c.time||"—:—"),f=ge(c.name||"Богослужение");return`<li>${d} — ${f}</li>`}).join(""),o=e.map(c=>{const d=c.time||"—:—",f=c.name||"Богослужение";return`• ${d} — ${f}`}).join(`
`),i=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${ge(t)}</strong></p><ul>${a}</ul></blockquote><p>Открыть календарь: <a href="${n}">${ge(r)}</a></p>`,l=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${r}`;return{html:i,plain:l}}let Ye=null;function cl(e,t,n){Ye&&(clearTimeout(Ye),Ye=null);let r=null;if(t.forEach(c=>{const d=String(c.time||"").match(/(\d{1,2}):(\d{2})/);if(!d)return;const f=parseInt(d[1],10)*60+parseInt(d[2],10);(r===null||f>r)&&(r=f)}),r===null)return;const a=Math.floor(r/60),o=r%60,i=new Date(n.date.getFullYear(),n.monthIndex,n.day,a,o,0,0).getTime()+3600*1e3-Date.now();if(i<=0)return;const l=Math.min(i+1e3,1440*60*1e3);Ye=setTimeout(()=>{Ye=null,Wr(e)},l)}async function Wr(e){var m,b,k;const t=document.getElementById(e);if(!t)return;const n=await dr(3);if(!n.length){t.innerHTML="";return}const r=Date.now(),a=h=>{const T=String(h.time||"").match(/(\d{1,2}):(\d{2})/),I=new Date(h.date);return I.setHours(T?+T[1]:0,T?+T[2]:0,0,0),I.getTime()};let o=n.filter(h=>!h.cancelled&&a(h)>r);o.length||(o=n.filter(h=>!h.cancelled));const s=o[0]||n[0],i=new Date(s.date).getTime(),c=(o.length?o:n).filter(h=>new Date(h.date).getTime()===i),d=n.filter(h=>h.cancelled&&a(h)>r&&(new Date(h.date).getTime()===i||a(h)<=a(s))).slice(0,3),f=s,p=`${al[f.date.getDay()]}, ${f.day} ${rl[f.monthIndex]||""}`,u=sl(f.date),g=["вс","пн","вт","ср","чт","пт","сб"],v=h=>`${g[h.date.getDay()]} ${h.day} ${nl[h.monthIndex]||""}`.replace(/\s+/g," ").trim(),y=c.map(h=>`
        <li class="mob-svc${h.cancelled?" is-cancelled":""}">
            <span class="mob-svc-time">${h.time||"—:—"}</span>
            <span class="mob-svc-name">${ge(h.name)}${h.note?`<small class="mob-svc-note">${ge(h.note)}</small>`:""}</span>
            ${h.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
        </li>`).join(""),S=d.length?`
        <div class="mob-nearest-cancel">
            ${d.map(h=>`
                <div class="mob-cancel-item"><s>${ge(v(h))} · ${ge(h.time||"")} ${ge(h.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}
        </div>`:"";t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${hr}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${pr}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${La}
                    </button>
                </div>
            </div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${p}</span>
                <span class="mob-nearest-until">${u}</span>
            </div>
            <ul class="mob-nearest-list">${y}</ul>
            ${S}
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `;const $=t.querySelector(".mob-nearest");(m=$.querySelector(".mob-copy-btn"))==null||m.addEventListener("click",()=>{const{html:h,plain:T}=ll(c,p);Ur(h,T).then(I=>{Z(I?il:"Не удалось скопировать")})}),(b=$.querySelector(".mob-photo-btn"))==null||b.addEventListener("click",async h=>{const T=h.currentTarget;T.disabled=!0;try{const{blob:I,file:L}=await ps($,{filename:"ближайшая-служба.png"}),D=await hs(L,I,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});ms(D)}catch(I){console.error("[Nearest] Не удалось сделать скриншот:",I),Z("Не удалось создать картинку")}finally{T.disabled=!1}}),(k=$.querySelector(".mob-alarm-btn"))==null||k.addEventListener("click",async h=>{const T=h.currentTarget,I=f.date.getFullYear(),L=c.map((R,E)=>({year:I,monthIndex:R.monthIndex,day:R.day,time:R.time,name:R.name||"Богослужение",index:E}));if(!(!L.length||!await Wt())){T.disabled=!0;try{const R=Ht(L),E=`sluzhba-${I}-${String(f.monthIndex+1).padStart(2,"0")}-${String(f.day).padStart(2,"0")}.ics`,F=Ft(R,E),W=await zt(F,{title:"Богослужение",text:"Богослужение",downloadName:E});Vt(W,{calendar:!0})}catch(R){console.error("[Nearest] Не удалось собрать .ics:",R),Z("Не удалось сохранить файл")}finally{T.disabled=!1}}}),cl(e,c,f)}const dl={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},ke=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),pt=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function Yr(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await aa()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,Yr(e)};return}const r=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!r.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const a=new Map;r.forEach((m,b)=>{const k=m.category||"";a.has(k)||a.set(k,{label:m.categoryLabel||dl[k]||(k?k.replace(/_/g," "):"Другие фотографии"),indices:[]}),a.get(k).indices.push(b)});const o=4,s=m=>{const b=m.filter(k=>Number.isFinite(Number(r[k].cover))).sort((k,h)=>Number(r[k].cover)-Number(r[h].cover)).slice(0,o);return b.length?b:[m[0]]},i=[...a.values()].map(m=>({...m,coverIndices:s(m.indices)})),l=[];for(const m of i){const b=m.coverIndices[0];if(Number.isInteger(b)&&!l.includes(b)&&l.push(b),l.length===o)break}for(let m=0;m<r.length&&l.length<o;m++)l.includes(m)||l.push(m);const c=[{label:"Все фотографии",indices:r.map((m,b)=>b),coverIndices:l},...i];let d=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${c.map((m,b)=>{const k=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${b}">
                        <div class="gallery-album-cover${k.length>1?" gallery-album-cover--collage":""}" data-count="${k.length}">
                            ${k.map(h=>`<img src="${ke(r[h].src)}" alt="" loading="lazy" decoding="async">`).join("")}
                        </div>
                        <span class="gallery-album-info">${ke(m.label)}<small>${m.indices.length} фото</small></span>
                    </button>`}).join("")}
            </div>
            <section class="gallery-detail" hidden>
                <button type="button" class="gallery-back">← Назад к альбомам</button>
                <h2 class="gallery-album-title" tabindex="-1"></h2>
                <p class="gallery-album-count"></p>
                <div class="gallery-grid gallery-photos"></div>
            </section>
        </div>`;const f=t.querySelector(".gallery-albums"),p=t.querySelector(".gallery-detail"),u=t.querySelector(".gallery-photos"),g=t.querySelector(".gallery-album-title");let v=null,y=0;const S=t.querySelector(".gallery-page-head"),$=()=>d?d.indices.map(m=>r[m]):[];f.addEventListener("click",m=>{const b=m.target.closest("[data-album]");b&&(d=c[Number(b.dataset.album)],d&&(v=b,y=window.scrollY,g.textContent=d.label,p.querySelector(".gallery-album-count").textContent=`${d.indices.length} фото`,u.innerHTML=d.indices.map(k=>ul(r[k],k)).join(""),fl(u),f.hidden=!0,S.hidden=!0,p.hidden=!1,g.focus({preventScroll:!0}),p.scrollIntoView({block:"start",behavior:"instant"})))}),p.querySelector(".gallery-back").addEventListener("click",()=>{p.hidden=!0,u.replaceChildren(),d=null,f.hidden=!1,S.hidden=!1,v==null||v.focus({preventScroll:!0}),window.scrollTo({top:y,behavior:"instant"})}),f.querySelectorAll("img").forEach(m=>{const b=()=>{m.style.visibility="hidden"};m.addEventListener("error",b),m.complete&&!m.naturalWidth&&b()}),pl({grid:u,photos:r,getVisiblePhotos:$})}function ul(e,t){const n=e.alt||"",r=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${ke(r)}" data-index="${t}"
                aria-label="${ke(n||"Открыть фотографию")}">
            <img src="${ke(e.src)}" alt="${ke(n)}" loading="lazy" decoding="async">
        </button>`}function fl(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const r=t.closest(".gallery-item"),a=document.createElement("span");a.className="gallery-item-placeholder",a.textContent="✥",t.replaceWith(a),r&&(r.dataset.broken="1",r.disabled=!0,r.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function pl({grid:e,photos:t,getVisiblePhotos:n}){const r=document.createElement("div");r.className="gallery-lightbox",r.hidden=!0,r.setAttribute("role","dialog"),r.setAttribute("aria-modal","true"),r.setAttribute("aria-label","Просмотр фотографий"),r.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(r);const a=r.querySelector(".gallery-lightbox-stage"),o=r.querySelector(".gallery-lightbox-img"),s=r.querySelector(".gallery-lightbox-counter"),i=r.querySelector(".gallery-lightbox-caption"),l=r.querySelector(".gallery-lightbox-thumbs"),c=r.querySelector(".gallery-lightbox-close"),d=r.querySelector('[data-dir="prev"]'),f=r.querySelector('[data-dir="next"]');let p=[],u=0,g=!1,v=null;o.addEventListener("error",()=>{g&&(o.hidden=!0,i.textContent="Не удалось загрузить фотографию",i.hidden=!1)});let y=0;const S=()=>{l.innerHTML=p.map((L,D)=>{const E=L.alt||""||`Фото ${D+1} из ${p.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${D}"
                        aria-label="${ke(E)}">
                    <img src="${ke(L.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},$=(L=pt())=>{const D=l.querySelectorAll(".gallery-lightbox-thumb");D.forEach((E,F)=>{const W=F===u;E.classList.toggle("active",W),W?E.setAttribute("aria-current","true"):E.removeAttribute("aria-current")});const R=D[u];R&&typeof R.scrollIntoView=="function"&&R.scrollIntoView({behavior:L,inline:"center",block:"nearest"})},m=({scroll:L=pt()}={})=>{const D=p[u];if(!D)return;o.hidden=!1,s.textContent=`${u+1} / ${p.length}`,o.src=D.src;const R=D.alt||"";o.alt=R,i.textContent=R,i.hidden=!R;const E=p.length>1;d.hidden=!E,f.hidden=!E,l.hidden=!E,$(L)},b=L=>{p.length<=1||(u=(u+L+p.length)%p.length,m({scroll:pt()}))},k=(L,D)=>{const R=new Set([...e.querySelectorAll(".gallery-item:disabled")].map(E=>t[Number(E.dataset.index)]));p=n().filter(E=>!R.has(E)),p.length&&(u=p.indexOf(t[L]),u<0&&(u=0),v=D||null,r.hidden=!1,g=!0,document.body.classList.add("gallery-lightbox-open"),S(),m({scroll:"auto"}),c.focus({preventScroll:!0}))},h=()=>{g&&(r.hidden=!0,g=!1,o.removeAttribute("src"),l.replaceChildren(),p=[],document.body.classList.remove("gallery-lightbox-open"),v&&document.contains(v)&&v.focus({preventScroll:!0}),v=null)};e.addEventListener("click",L=>{const D=L.target.closest(".gallery-item");if(!D||D.dataset.broken==="1")return;const R=Number(D.dataset.index);Number.isInteger(R)&&k(R,D)}),l.addEventListener("click",L=>{const D=L.target.closest(".gallery-lightbox-thumb");if(!D)return;const R=Number(D.dataset.thumbIndex);!Number.isInteger(R)||R===u||(u=R,m({scroll:pt()}))}),c.addEventListener("click",h),d.addEventListener("click",()=>b(-1)),f.addEventListener("click",()=>b(1)),r.addEventListener("click",L=>{Date.now()-y<350||(L.target===r||L.target===a)&&h()});let T=null,I=null;a.addEventListener("touchstart",L=>{L.touches.length===1&&(T=L.touches[0].clientX,I=L.touches[0].clientY)},{passive:!0}),a.addEventListener("touchcancel",()=>{T=I=null}),a.addEventListener("touchend",L=>{if(T===null)return;const D=L.changedTouches[0],R=D.clientX-T,E=D.clientY-I;T=null,I=null,!(Math.abs(R)<40||Math.abs(R)<=Math.abs(E))&&(y=Date.now(),b(R<0?1:-1))},{passive:!0}),document.addEventListener("keydown",L=>{if(g)if(L.key==="Tab"){const D=[...r.querySelectorAll("button:not([disabled])")].filter(F=>F.getClientRects().length),R=D[0],E=D[D.length-1];L.shiftKey&&(document.activeElement===R||!r.contains(document.activeElement))?(L.preventDefault(),E==null||E.focus()):!L.shiftKey&&(document.activeElement===E||!r.contains(document.activeElement))&&(L.preventDefault(),R==null||R.focus())}else L.key==="Escape"?h():L.key==="ArrowLeft"?(L.preventDefault(),b(-1)):L.key==="ArrowRight"&&(L.preventDefault(),b(1))})}const Gr="weather_snow_cache",hl=1800*1e3,ml=5e3,gl=55.835,yl=38.185,bl=new Set([71,73,75,77,85,86]),vl=`https://api.open-meteo.com/v1/forecast?latitude=${gl}&longitude=${yl}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let ht=null;function wl(){try{const e=localStorage.getItem(Gr);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function kl(e){try{localStorage.setItem(Gr,JSON.stringify(e))}catch{}}async function Sl(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},ml);try{const n=await fetch(vl,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const r=await n.json(),a=r&&r.current;if(!a)throw new Error("в ответе нет блока current");const o=Number(a.weather_code),s=Number(a.snowfall||0);return bl.has(o)||s>0}finally{clearTimeout(t)}}async function $l(){const e=wl();return e&&Date.now()-e.ts<hl?e.snowing:(ht||(ht=Sl().then(t=>(kl({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{ht=null})),ht)}const Gn="snow-layer",El="snowflake",xl=26,Tl=14,Kr="(max-width: 767px)",Qt="snow_override";let ie=null,Kn=!1,Xn=0,Ot=null;function Ll(e){try{return localStorage.getItem(e)}catch{return null}}function Qn(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Al(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function hn(){return!!(window.matchMedia&&window.matchMedia(Kr).matches)}function Xr(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function Cl(){return hn()?Tl:xl}function Qr(){const e=Ll(Qt);return e==="on"||e==="off"?e:null}function Be(e){e==="on"||e==="off"?Qn(Qt,e):Qn(Qt,null)}function Ml(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?Be("on"):["0","false","off","no"].includes(t)?Be("off"):Be(null),e.delete("snow");const n=e.toString(),r=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}}function Il(){return Ot||(Ot=$l()),Ot}function Nl(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function Dl(e){const t=document.createElement("span");t.className=El;const n=(e+1)*7919,r=f=>Nl(n+f),a=3+Math.round(r(1)*4),o=r(2)*100,s=9+r(3)*10,i=-(r(4)*19),l=Math.round(r(5)*60-30),c=.35+r(6)*.5,d=.6+r(7)*.9;return t.style.width=`${a}px`,t.style.height=`${a}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${s.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${i.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${l}px`),t.style.setProperty("--snow-opacity",c.toFixed(2)),t.style.setProperty("--snow-scale",d.toFixed(2)),t}function Rl(){if(ie||document.querySelector(`.${Gn}`))return;ie=document.createElement("div"),ie.className=Gn,ie.setAttribute("aria-hidden","true");const e=Cl();for(let t=0;t<e;t+=1)ie.appendChild(Dl(t));document.body.appendChild(ie)}function _l(){ie&&(ie.remove(),ie=null)}async function Bl(){if(Al())return!1;const e=Qr();if(e==="on")return!0;if(e==="off"||!rt()||!hn()||!Xr())return!1;const t=await Il();return t===null?!0:t}async function Jn(){const e=Xn+=1,t=await Bl();e===Xn&&(t?Rl():_l())}function mt(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Jn()):setTimeout(()=>Jn(),0)}function ql(){if(!Kn){if(Kn=!0,Ml(),window.addEventListener("hashchange",mt),window.matchMedia){const e=window.matchMedia(Kr);e.addEventListener?e.addEventListener("change",mt):e.addListener&&e.addListener(mt)}mt()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{Be("on"),window.location.reload()},off:()=>{Be("off"),window.location.reload()},auto:()=>{Be(null),window.location.reload()},state:()=>({override:Qr(),winter:rt(),mobile:hn(),home:Xr(),layer:!!ie})});const Ol=["home","services","calendar","readings","church","gallery","install","contacts"];function Pl(){const e=(location.hash||"#home").slice(1);let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":Ol.includes(t)?t:"home"}let Zn=!1,er=!1,tr=!1,nr=!1;function rr(){const e=Pl();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="calendar"&&!Zn&&(Zn=!0,Ds("orthodox-calendar-root")),e==="readings"&&!er&&(er=!0,Ps("readings-root")),e==="gallery"&&!tr&&(tr=!0,Yr("gallery-root")),e==="install"&&!nr&&(nr=!0,Di("install-guide-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{ra(),ql(),Ta("header-root"),Ia("hero-root"),va(),Ha("mobile-nav-root"),qi("azbyka-quote-root"),Wr("home-nearest-root"),Fi("azbyka-question-root"),zi("azbyka-term-root"),Yi("azbyka-saints-root"),ni("church-intro"),ti("church-root"),ai("contacts-root"),ja("services-welcome-root",!0),xs("calendar-root"),Hs("footer-root"),window.addEventListener("hashchange",rr),rr(),Si(),await Hl()});async function Hl(){if(!localStorage.getItem("welcome_shown")){vt({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const r=await $n();r&&localStorage.setItem("app_version",r.version);return}const t=await $n();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(vt({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await jl()}async function jl(){const e=await cr(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const r=Date.now(),a=t.find(o=>{if(!o||o.enabled===!1||o.popup===!1||o.date&&Date.parse(o.date)>r||o.id&&n.includes(o.id))return!1;if(o.until){const s=Date.parse(o.until);if(!Number.isNaN(s)&&r>s)return!1}return!0});a&&(vt({type:a.type||"announcement",title:a.title,message:a.message,items:a.items,image:a.image,imageAlt:a.title||"Объявление",buttonText:a.buttonText,thanksText:a.thanksText,actionText:a.actionText,actionHref:a.actionHref}),a.id&&(n.push(a.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
