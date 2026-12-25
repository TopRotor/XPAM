(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const Ht="season_override",er=[11,0,1];function tr(e){try{return localStorage.getItem(e)}catch{return null}}function kn(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function oa(e=new Date){return er.includes(e.getMonth())?"winter":"summer"}function sa(){const e=tr(Ht);return e==="winter"||e==="summer"?e:null}function Be(e){e==="winter"||e==="summer"?kn(Ht,e):kn(Ht,null)}function nr(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?Be("winter"):["0","false","off","no"].includes(t)?Be("summer"):Be(null),e.delete("winter");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function rt(){return(sa()||oa())==="winter"}function ar(){nr();const e=rt();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{Be("winter"),window.location.reload()},off:()=>{Be("summer"),window.location.reload()},auto:()=>{Be(null),window.location.reload()},state:()=>({winter:rt(),dateSeason:oa(),override:sa()})});function Mt(e){if(typeof e=="string")return e;if(e&&typeof e=="object"){if(typeof e.text=="string")return e.text;if(typeof e.service=="string")return e.service}return""}function we(e){if(e&&typeof e=="object"&&(e.cancelled===!0||e.cancel===!0))return!0;const t=Mt(e);return/^\s*[×✕!]\s*/.test(t)||/отмен/i.test(t)}function ia(e){return e&&typeof e=="object"&&typeof e.note=="string"?e.note.trim():""}function Jt(e){return Mt(e).replace(/^\s*[×✕!]\s*/,"").replace(/\s*[—–-]?\s*\(?отмен[а-яё]*\)?\s*$/i,"").trim()}const Dt=new Map;async function oe(e){if(Dt.has(e))return Dt.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return Dt.set(e,n),n}async function rr(){try{const e=await oe("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function or(){try{const e=await oe("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function sr(){try{const e=await oe("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function ir(){try{return await oe("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function lr(e){return String(e).padStart(2,"0")}const Sn=new Set;async function wt(e,t,n=!1){const a=new Date,r=Number.isInteger(e)?e:a.getFullYear(),o=Number.isInteger(t)?t:a.getMonth(),s=[`./data/schedule/${r}/${lr(o+1)}.json`,`./data/schedule/${r}/${o+1}.json`];for(const i of new Set(s))if(!Sn.has(i))try{const l=await oe(i);return l&&l.year===void 0&&(l.year=r),l&&l.monthIndex===void 0&&(l.monthIndex=o),l}catch(l){if(l.status===404)Sn.add(i);else if(n)throw l}return null}async function $n(e){const t=Number.isInteger(e)?e:new Date().getFullYear();try{const n=await oe(`./data/news/${t}/index.json`);return Array.isArray(n)?n:n.news||[]}catch{return[]}}async function la(){try{return await oe("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function en(){try{return await oe("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function En(){try{return await oe("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function ca(){try{const e=await oe("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function cr(){try{const e=await oe("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function da(e=3,t=new Date){const n=h=>{const u=Mt(h).match(/(\d{1,2}):(\d{2})/);return u?parseInt(u[1],10)*60+parseInt(u[2],10):null},a=(h,u,g)=>{const{year:v,monthIndex:y}=h,w=new Date(v,y,u);return(g.services||[]).map($=>{const m=Jt($),b=m.match(/(\d{1,2}:\d{2})/);return{date:w,day:u,monthIndex:y,time:b?b[1]:"",name:(b?m.replace(b[0],""):m).trim(),cancelled:we($),note:ia($),saint:g.saint||""}})},r=(h,u,g)=>{const{year:v,monthIndex:y}=h;let w=null;if((g.services||[]).forEach(S=>{const p=n(S);p!=null&&(w===null||p>w)&&(w=p)}),w===null)return new Date(v,y,u+1,0,0,0,0).getTime();const $=Math.floor(w/60),m=w%60;return new Date(v,y,u,$,m,0,0).getTime()+36e5},o=h=>Object.keys(h.days).map(Number).sort((u,g)=>u-g).filter(u=>{const g=h.days[u];return!g||!Array.isArray(g.services)||!g.services.length?!1:t.getTime()<r(h,u,g)}),s=(h,u,g)=>{const v=[];let y=0;for(const w of u){const $=h.days[w];if(!(!$||!Array.isArray($.services)||!$.services.length)&&(v.push(...a(h,w,$)),y+=1,y>=g))break}return v},i=await wt();if(i&&i.days){const h=o(i);if(h.length){const u=s(i,h,e);if(u.length)return u}}const l=i&&Number.isInteger(i.year)&&Number.isInteger(i.monthIndex)?i:{year:t.getFullYear(),monthIndex:t.getMonth()};let c=l.year,d=l.monthIndex+1;d>11&&(d=0,c+=1);const f=await wt(c,d);if(f&&f.days){const h=o(f);if(h.length){const u=s(f,h,e);if(u.length)return u}}if(i&&i.days){const h=Object.keys(i.days).map(Number).sort((u,g)=>u-g);return s(i,h,e)}return[]}const dr="https://azbyka.ru/wp-json/az/v1",ur=12e3;async function tn(e){const t=new AbortController,n=setTimeout(()=>t.abort(),ur);try{const a=await fetch(`${dr}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);const r=await a.json();return!r||!r.html?null:{html:String(r.html),link:typeof r.link=="string"?r.link:null,title:typeof r.title=="string"?r.title:""}}catch(a){return console.warn(`[dataService] Азбука (${e}) недоступна:`,a),null}finally{clearTimeout(n)}}function fr(){return tn("bquote-of-day")}function pr(){return tn("question-of-day")}function hr(){return tn("term-of-day")}const mr="./images/common/hero.jpg",gr="./images/common/hero_winter.jpg";function ua(e=rt()){return e?gr:mr}const ie=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function yr(e){const t=typeof e=="string"?e.trim():"";return/^(#|\/|\.\/|https?:\/\/|mailto:|tel:)/i.test(t)?t:""}function br(e){const t=typeof e=="string"?e.trim():"";return/^\.?\/?images\/[^?#]+$/i.test(t)&&!t.includes("..")?t:""}function kt(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const a=e.message?`<p class="info-message">${ie(e.message)}</p>`:"",r=Array.isArray(e.items)&&e.items.length?`<ul class="info-list">${e.items.map(w=>`<li>${ie(w)}</li>`).join("")}</ul>`:"",o=yr(e.actionHref),s=e.actionText||"Подробнее",i=/^https?:\/\//i.test(o),l=o?`<a class="info-btn info-btn--action" href="${ie(o)}"${i?' target="_blank" rel="noopener noreferrer"':""}>${ie(s)}</a>`:"",c=br(e.image),d=c?`<a class="poster-link" href="${ie(c)}" target="_blank" rel="noopener" aria-label="Открыть афишу в полном размере"><img class="info-image" src="${ie(c)}" alt="${ie(e.imageAlt||e.title||"Объявление")}" loading="lazy" decoding="async"></a>`:"";n.innerHTML=`
        <div class="modal-content info-modal${c?" with-poster":""}" role="dialog" aria-modal="true" aria-labelledby="info-heading">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 id="info-heading" class="info-title">${ie(e.title||"Информация")}</h3>
                ${d}
                ${a}
                ${r}
                <div class="info-actions">
                    ${l}
                    <button type="button" class="info-btn info-ok${o?" info-btn--ghost":""}">${ie(e.buttonText||"Понятно")}</button>
                </div>
                ${e.thanksText?`<p class="info-thanks">${ie(e.thanksText)}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const f=n.querySelector(".modal-close"),h=n.querySelector(".info-ok"),u=n.querySelector(".info-btn--action"),g=n.querySelector(".info-image");g&&g.addEventListener("error",()=>{g.parentElement.remove(),n.querySelector(".info-modal").classList.remove("with-poster")},{once:!0});const v=document.activeElement;n.addEventListener("keydown",w=>{if(w.key==="Escape"&&y(),w.key!=="Tab")return;const $=n.querySelectorAll("button,a[href]"),m=$[$.length-1];w.shiftKey&&w.target===f&&(w.preventDefault(),m.focus()),!w.shiftKey&&w.target===m&&(w.preventDefault(),f.focus())}),setTimeout(()=>{n.classList.contains("active")&&f.focus({preventScroll:!0})},50);const y=()=>{v!=null&&v.isConnected&&v.focus({preventScroll:!0}),n.classList.remove("active"),setTimeout(()=>n.remove(),300)};f.addEventListener("click",y),h.addEventListener("click",y),u&&u.addEventListener("click",y),n.addEventListener("click",w=>{w.target===n&&y()})}const Z=(e,t)=>{const n=document.createElement(e);return t&&(n.textContent=t),n};function vr(e){kt({type:e.type||"announcement",title:e.title||"Объявление",message:e.message||e.text||e.short||"",items:e.items,image:e.image,imageAlt:e.title||"Объявление",buttonText:e.buttonText||"Понятно",thanksText:e.thanksText,actionText:e.actionText,actionHref:e.actionHref})}async function wr(){const e=document.getElementById("parish-feed");if(!e)return;const t=e.parentNode,n=e.nextSibling,a=window.matchMedia("(min-width: 768px)");let r=[],o=[],s=!1;const i=()=>document.querySelector("#hero-root .hero-inner");function l(y,w,$){if($==="announcement"){const b=Z("section");b.className="notice-stack",b.setAttribute("aria-label",y);for(const S of w){const p=Z("button");p.type="button",p.className="notice-pill",p.setAttribute("aria-haspopup","dialog");const x=S.title||S.date;x&&x!=="Объявление"&&p.append(Z("strong",x));const C=Z("span","→");C.setAttribute("aria-hidden","true"),p.append(Z("span","Объявление"),C),p.onclick=()=>vr(S),b.append(p)}return b}const m=Z("section");m.className="lit-card parish-feed-card parish-feed-card--"+$,m.append(Z("h2",y));for(const b of w){const S=Z("article");S.append(Z("h3",b.title||"Объявление")),b.date&&S.append(Z("small",b.date));const p=typeof b.image=="string"&&/^\.?\/?images\/[^?#]+$/i.test(b.image)&&!b.image.includes("..")?b.image:"",x=typeof b.short=="string"?b.short.trim():"",C=b.message||b.text||"",T=Array.isArray(b.items)&&b.items.length?b.items:null;if(p){const N=Z("img");N.src=p,N.alt=b.title||"Объявление",N.loading="lazy",S.append(N)}if(C?S.append(Z("p",C)):x&&S.append(Z("p",x)),T){const N=Z("ul");for(const R of T)N.append(Z("li",String(R)));S.append(N)}m.append(S)}return m}function c(){s&&(e.replaceChildren(),r.length&&e.append(l("Объявления",r,"announcement")),o.length&&e.append(l("Новости прихода",o,"news")))}function d(){if(a.matches){const y=i();if(!y)return;const w=y.querySelector(".hero-service"),$=w?e.previousElementSibling===w:y.lastElementChild===e;(e.parentNode!==y||!$)&&(w?y.insertBefore(e,w.nextSibling):y.append(e)),e.className="parish-feed parish-feed--hero"}else e.parentNode!==t&&t.insertBefore(e,n),e.className="container parish-feed";c()}document.addEventListener("hero:rendered",d),a.addEventListener?a.addEventListener("change",d):a.addListener&&a.addListener(d);const f=new Date().getFullYear(),[h,u,g]=await Promise.all([ca(),$n(f),$n(f-1)]),v=Date.now();r=h.filter(y=>y&&y.enabled!==!1&&(!y.until||Date.parse(y.until)>=v)&&(!y.date||Date.parse(y.date)<=v)),o=[...u,...g].filter(y=>y&&y.enabled!==!1&&(!y.date||Date.parse(y.date)<=v)).sort((y,w)=>String(w.date||"").localeCompare(String(y.date||""))).slice(0,10),s=!0,d()}function kr(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Sr(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function xn(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let a=e==="dark"||!e&&t?"dark":"light";return n&&(a="light"),document.body.classList.toggle("dark-theme",a==="dark"),a}const $r=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,Er=`<img class="brand-symbol" src="${$r}" alt="" aria-hidden="true">`,xr=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#readings",page:"readings",label:"Чтения"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Tr=xr.filter(e=>e.page!=="calendar");function Mr(e){const t=document.getElementById(e);if(!t)return;kr(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Er}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Tr.map(r=>`<a href="${r.href}" data-page="${r.page}" class="${r.page==="home"?"active":""}">${r.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),a=r=>{const o=r==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};a(xn()),n.addEventListener("click",()=>{a(Sr())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{a(xn())})}function fa(e,t,n=""){const a="http://www.w3.org/2000/svg",r=document.createElementNS(a,"svg");n&&r.setAttribute("class",n),r.setAttribute("aria-hidden","true"),r.setAttribute("focusable","false");const o=document.createElementNS(a,"use");return o.setAttribute("href",`${e}#${t}`),r.appendChild(o),r}const nn=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,pa=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,ha=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Ar=`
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
    </svg>`,ma=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,Lr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${nn}</svg>`,Cr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ir=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Nr(e){const t=document.getElementById(e);if(!t)return;const n=ua();let a=[];try{a=await da(3)}catch{a=[]}const r=p=>{const x=String(p.time||"").match(/(\d{1,2}):(\d{2})/),C=new Date(p.date);return C.setHours(x?+x[1]:0,x?+x[2]:0,0,0),C.getTime()},o=Date.now();let s=a.filter(p=>!p.cancelled&&r(p)>o);s.length||(s=a.filter(p=>!p.cancelled));const i=s[0]||a[0]||null,l=i?new Date(i.date).getTime():0,c=i?(s.length?s:a).filter(p=>new Date(p.date).getTime()===l):[],d=i?a.filter(p=>p.cancelled&&r(p)>o&&(new Date(p.date).getTime()===l||r(p)<=r(i))).slice(0,3):[],f=i,h=f?`${Cr[f.date.getDay()]}, ${f.day} ${Ir[f.monthIndex]}`:"",u=p=>String(p!=null?p:"").replace(/[&<>"]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[x]),g=["вс","пн","вт","ср","чт","пт","сб"],v=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],y=p=>`<div class="note-time${p.cancelled?" is-cancelled":""}">${p.time||"—:—"}</div>
           <div class="note-type${p.cancelled?" is-cancelled":""}">${u(p.name)}${p.note?` <small class="note-note">${u(p.note)}</small>`:""}${p.cancelled?' <span class="svc-cancel-tag">отмена</span>':""}</div>`,w=p=>`<li class="note-service${p.cancelled?" is-cancelled":""}">
                       <span class="note-service-time">${p.time||"—:—"}</span>
                       <span class="note-service-name">${u(p.name)}</span>
                       ${p.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
                   </li>`,$=c.length===1?y(c[0]):`<ul class="note-services">${c.map(w).join("")}</ul>`,m=d.length?`<div class="hero-cancel">${d.map(p=>`<div class="hero-cancel-item"><s>${g[p.date.getDay()]} ${p.day} ${v[p.monthIndex]||""} · ${u(p.time||"")} ${u(p.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}</div>`:"";t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Lr}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <div class="hero-actions"><a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a><a class="pill-button pill-button--ghost" href="#readings">Помолиться <span>›</span></a></div>

                ${f?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${ma}</span> Ближайшее богослужение</div>
                    <div class="note-date">${h}</div>
                    ${$}
                    ${m}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const b=t.querySelector(".hero");b&&Dr(b,n);const S=t.querySelector(".hero h1");S&&Rr(S),document.dispatchEvent(new Event("hero:rendered"))}function Dr(e,t){const n=o=>{const s=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${s}")`)},a=ua(!1);if(n(t),t===a)return;const r=new Image;r.onerror=()=>n(a),r.src=new URL(t,document.baseURI).href}function Rr(e){function t(){e.style.fontSize="";const r=e.parentElement,o=r?r.clientWidth:e.clientWidth;if(!o)return;let s=parseFloat(getComputedStyle(e).fontSize)||38,i=0;for(;e.scrollWidth>o+1&&s>12&&i<60;)s-=1,e.style.fontSize=s+"px",i++}t();let n=null;const a=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",a),window.addEventListener("orientationchange",a),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(a).observe(e.parentElement||e)}const _r=new URL("./assets/icons/chram.png",document.baseURI).href,qe={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${nn}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${_r}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},qr=[{href:"#home",page:"home",label:"Главная",icon:qe.home},{href:"#services",page:"services",label:"Службы",icon:qe.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:qe.calendar},{href:"#readings",page:"readings",label:"Чтения",icon:qe.readings},{href:"#church",page:"church",label:"О храме",icon:qe.about}],Br=qr.filter(e=>e.page!=="calendar"),Or=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"},{href:"#install",label:"Установить приложение"}],Pr=["gallery","install","contacts"];function Hr(){const e=(location.hash||"#home").slice(1)||"home";let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":t}function jr(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Or.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Br.map(i=>`
                <a href="${i.href}" data-page="${i.page}" class="${i.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${i.icon}</span>
                    <span class="mobile-nav-label">${i.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${qe.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),a=document.getElementById("mobileMoreBtn"),r=document.getElementById("mobileMoreBackdrop"),o=()=>{const i=n.classList.contains("open"),l=Pr.includes(Hr());a.classList.toggle("active",i||l),a.setAttribute("aria-expanded",String(i)),r&&r.classList.toggle("open",i)},s=()=>{n.classList.remove("open"),o()};a.addEventListener("click",()=>{n.classList.toggle("open"),o()}),r&&r.addEventListener("click",s),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",s)}),en().then(i=>{const l=i&&i.social&&i.social.vk;if(!l)return;const c=document.createElement("a");c.href=l,c.textContent="Группа ВКонтакте",c.target="_blank",c.rel="noopener noreferrer",c.addEventListener("click",s),n.appendChild(c)}).catch(()=>{}),window.addEventListener("hashchange",s),o()}function Ur(e,t={}){const n=document.getElementById(e);if(!n)return;const a=typeof t=="boolean"?t:!!t.compact,r=new Date().getHours();let o="Добро пожаловать";r>=5&&r<12?o="Доброе утро":r>=12&&r<18?o="Добрый день":o="Добрый вечер";const s=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],l=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],c=`${s.getDate()} ${l[s.getMonth()]}, ${i[s.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${a?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${c}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Fr=180,zr=60,Vr="Храм Георгия Победоносца, Монино",Wr="-//Храм Георгия Победоносца в Монино//Расписание//RU";function Ve(e){return String(e).padStart(2,"0")}function We(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function Mn(e){let t=0;for(const n of e){const a=n.codePointAt(0);a<=127?t+=1:a<=2047?t+=2:a<=65535?t+=3:t+=4}return t}function Yr(e){if(Mn(e)<=75)return e;const t=[];let n="",a=0;for(const r of e){const o=Mn(r);a+o>75&&n?(t.push(n),n=" "+r,a=1+o):(n+=r,a+=o)}return n&&t.push(n),t.join(`\r
`)}function bt(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+Ve(t.getUTCMonth()+1)+Ve(t.getUTCDate())+"T"+Ve(t.getUTCHours())+Ve(t.getUTCMinutes())+Ve(t.getUTCSeconds())+"Z"}function At(e,t,n,a){const r=String(a||"").match(/(\d{1,2}):(\d{2})/),o=r?parseInt(r[1],10):0,s=r?parseInt(r[2],10):0,i=Date.UTC(e,t,n,o,s,0,0)-Fr*60*1e3;return new Date(i)}function Ke(e){const t=Jt(e),n=t.match(/(\d{1,2}:\d{2})/),a=n?n[1]:"",r=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:a,name:r}}function An(e,t,n,a,r={}){const o=Date.now(),s=r.onlyFuture!==!1;return(Array.isArray(a)?a:[]).filter(i=>!we(i)).map((i,l)=>{const{time:c,name:d}=Ke(i),f=At(e,t,n,c);return{year:e,monthIndex:t,day:n,time:c,name:d,index:l,location:r.location,description:r.description,_startMs:f.getTime()}}).filter(i=>!s||i._startMs>o).map(({_startMs:i,...l})=>l)}function Gr(e,t,n){const a=e.time||"",r=e.name||"Богослужение",o=e.location||Vr,s=At(e.year,e.monthIndex,e.day,a),i=new Date(s.getTime()+zr*60*1e3),l=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${bt(s).replace(/Z$/,"")}-${l}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${bt(s)}`,`DTEND:${bt(i)}`,`SUMMARY:${We(r)}`,`DESCRIPTION:${We(e.description||r)}`,`LOCATION:${We(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${We(r)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${We(r)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function jt(e,t={}){const n=t.now instanceof Date?t.now:new Date,a=bt(n),r=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${Wr}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((s,i)=>{At(s.year,s.monthIndex,s.day,s.time||"").getTime()<=r||o.push(...Gr(s,a,i))}),o.push("END:VCALENDAR"),o.map(Yr).join(`\r
`)+`\r
`}function Kr(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const ga=112,ya=72,ba=89,va=115;let Rt;function Xr(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let a=0;a<8;a++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function Qr(e){let t=-1;Rt||(Rt=Xr());for(let n=0;n<e.length;n++)t=Rt[(t^e[n])&255]^t>>>8;return t^-1}function Zr(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===ga&&e[n-2]===ya&&e[n-1]===ba&&e[n]===va)return n-3;return 0}function Jr(e,t,n=!1){const a=new Uint8Array(13);t*=39.3701,a[0]=ga,a[1]=ya,a[2]=ba,a[3]=va,a[4]=t>>>24,a[5]=t>>>16,a[6]=t>>>8,a[7]=t&255,a[8]=a[4],a[9]=a[5],a[10]=a[6],a[11]=a[7],a[12]=1;const r=Qr(a),o=new Uint8Array(4);if(o[0]=r>>>24,o[1]=r>>>16,o[2]=r>>>8,o[3]=r&255,n){const s=Zr(e);return e.set(a,s),e.set(o,s+13),e}else{const s=new Uint8Array(4);s[0]=0,s[1]=0,s[2]=0,s[3]=9;const i=new Uint8Array(54);return i.set(e,0),i.set(s,33),i.set(a,37),i.set(o,50),i}}const wa="[modern-screenshot]",Me=typeof window!="undefined",eo=Me&&"Worker"in window,to=Me&&"atob"in window;var ra;const an=Me?(ra=window.navigator)==null?void 0:ra.userAgent:"",ka=an.includes("Chrome"),St=an.includes("AppleWebKit")&&!ka,rn=an.includes("Firefox"),no=e=>e&&"__CONTEXT__"in e,ao=e=>e.constructor.name==="CSSFontFaceRule",ro=e=>e.constructor.name==="CSSImportRule",oo=e=>e.constructor.name==="CSSLayerBlockRule",ce=e=>e.nodeType===1,ot=e=>typeof e.className=="object",Sa=e=>e.tagName==="image",so=e=>e.tagName==="use",Je=e=>ce(e)&&typeof e.style!="undefined"&&!ot(e),io=e=>e.nodeType===8,lo=e=>e.nodeType===3,je=e=>e.tagName==="IMG",Lt=e=>e.tagName==="VIDEO",co=e=>e.tagName==="CANVAS",uo=e=>e.tagName==="TEXTAREA",fo=e=>e.tagName==="INPUT",po=e=>e.tagName==="STYLE",ho=e=>e.tagName==="SCRIPT",mo=e=>e.tagName==="SELECT",go=e=>e.tagName==="SLOT",yo=e=>e.tagName==="IFRAME",bo=(...e)=>console.warn(wa,...e);function vo(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const Ut=e=>e.startsWith("data:");function $a(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(Me&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!Me)return e;const n=Ct().implementation.createHTMLDocument(),a=n.createElement("base"),r=n.createElement("a");return n.head.appendChild(a),n.body.appendChild(r),t&&(a.href=t),r.href=e,r.href}function Ct(e){var t;return(t=e&&ce(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const It="http://www.w3.org/2000/svg";function wo(e,t,n){const a=Ct(n).createElementNS(It,"svg");return a.setAttributeNS(null,"width",e.toString()),a.setAttributeNS(null,"height",t.toString()),a.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),a}function ko(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function So(e,t="image/png",n=1){try{return await new Promise((a,r)=>{e.toBlob(o=>{o?a(o):r(new Error("Blob is null"))},t,n)})}catch(a){if(to)return $o(e.toDataURL(t,n));throw a}}function $o(e){var i,l;const[t,n]=e.split(","),a=(l=(i=t.match(/data:(.+);/))==null?void 0:i[1])!=null?l:void 0,r=window.atob(n),o=r.length,s=new Uint8Array(o);for(let c=0;c<o;c+=1)s[c]=r.charCodeAt(c);return new Blob([s],{type:a})}function Ea(e,t){return new Promise((n,a)=>{const r=new FileReader;r.onload=()=>n(r.result),r.onerror=()=>a(r.error),r.onabort=()=>a(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?r.readAsDataURL(e):t==="arrayBuffer"&&r.readAsArrayBuffer(e)})}const Eo=e=>Ea(e,"dataUrl"),xo=e=>Ea(e,"arrayBuffer");function Oe(e,t){const n=Ct(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function et(e,t){return new Promise(n=>{const{timeout:a,ownerDocument:r,onError:o,onWarn:s}=t!=null?t:{},i=typeof e=="string"?Oe(e,Ct(r)):e;let l=null,c=null;function d(){n(i),l&&clearTimeout(l),c==null||c()}if(a&&(l=setTimeout(d,a)),Lt(i)){const f=i.currentSrc||i.src;if(!f)return i.poster?et(i.poster,t).then(n):d();if(i.readyState>=2)return d();const h=d,u=g=>{s==null||s("Failed video load",f,g),o==null||o(g),d()};c=()=>{i.removeEventListener("loadeddata",h),i.removeEventListener("error",u)},i.addEventListener("loadeddata",h,{once:!0}),i.addEventListener("error",u,{once:!0})}else{const f=Sa(i)?i.href.baseVal:i.currentSrc||i.src;if(!f)return d();const h=async()=>{if(je(i)&&"decode"in i)try{await i.decode()}catch(g){s==null||s("Failed to decode image, trying to render anyway",i.dataset.originalSrc||f,g)}d()},u=g=>{s==null||s("Failed image load",i.dataset.originalSrc||f,g),d()};if(je(i)&&i.complete)return h();c=()=>{i.removeEventListener("load",h),i.removeEventListener("error",u)},i.addEventListener("load",h,{once:!0}),i.addEventListener("error",u,{once:!0})}})}async function To(e,t){Je(e)&&(je(e)||Lt(e)?await et(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(a=>et(a,t)))))}const xa=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function Ta(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let Ln=0;function Mo(e){const t=`${wa}[#${Ln}]`;return Ln++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&bo(...n)}}function Ao(e){return{cache:e?"no-cache":"force-cache"}}async function on(e,t){return no(e)?e:Lo(e,{...t,autoDestruct:!0})}async function Lo(e,t){var u,g,v,y,w;const{scale:n=1,workerUrl:a,workerNumber:r=1}=t||{},o=!!(t!=null&&t.debug),s=(u=t==null?void 0:t.features)!=null?u:!0,i=(g=e.ownerDocument)!=null?g:Me?window.document:void 0,l=(y=(v=e.ownerDocument)==null?void 0:v.defaultView)!=null?y:Me?window:void 0,c=new Map,d={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:Ao((w=t==null?void 0:t.fetch)==null?void 0:w.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:r,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:Mo(o),node:e,ownerDocument:i,ownerWindow:l,dpi:n===1?null:96*n,svgStyleElement:Ma(i),svgDefsElement:i==null?void 0:i.createElementNS(It,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:eo&&a&&r?r:0})].map(()=>{try{const $=new Worker(a);return $.onmessage=async m=>{var p,x,C,T;const{url:b,result:S}=m.data;S?(x=(p=c.get(b))==null?void 0:p.resolve)==null||x.call(p,S):(T=(C=c.get(b))==null?void 0:C.reject)==null||T.call(C,new Error(`Error receiving message from worker: ${b}`))},$.onmessageerror=m=>{var S,p;const{url:b}=m.data;(p=(S=c.get(b))==null?void 0:S.reject)==null||p.call(S,new Error(`Error receiving message from worker: ${b}`))},$}catch($){return d.log.warn("Failed to new Worker",$),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[vo(i)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:c,drawImageCount:0,tasks:[],features:s,isEnable:$=>{var m,b;return $==="restoreScrollPosition"?typeof s=="boolean"?!1:(m=s[$])!=null?m:!1:typeof s=="boolean"?s:(b=s[$])!=null?b:!0},shadowRoots:[]};d.log.time("wait until load"),await To(e,{timeout:d.timeout,onWarn:d.log.warn}),d.log.timeEnd("wait until load");const{width:f,height:h}=Co(e,d);return d.width=f,d.height=h,d}function Ma(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function Co(e,t){let{width:n,height:a}=t;if(ce(e)&&(!n||!a)){const r=e.getBoundingClientRect();n=n||r.width||Number(e.getAttribute("width"))||0,a=a||r.height||Number(e.getAttribute("height"))||0}return{width:n,height:a}}async function Io(e,t){const{log:n,timeout:a,drawImageCount:r,drawImageInterval:o}=t;n.time("image to canvas");const s=await et(e,{timeout:a,onWarn:t.log.warn}),{canvas:i,context2d:l}=No(e.ownerDocument,t),c=()=>{try{l==null||l.drawImage(s,0,0,i.width,i.height)}catch(d){t.log.warn("Failed to drawImage",d)}};if(c(),t.isEnable("fixSvgXmlDecode"))for(let d=0;d<r;d++)await new Promise(f=>{setTimeout(()=>{l==null||l.clearRect(0,0,i.width,i.height),c(),f()},d+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),i}function No(e,t){const{width:n,height:a,scale:r,backgroundColor:o,maximumCanvasSize:s}=t,i=e.createElement("canvas");i.width=Math.floor(n*r),i.height=Math.floor(a*r),i.style.width=`${n}px`,i.style.height=`${a}px`,s&&(i.width>s||i.height>s)&&(i.width>s&&i.height>s?i.width>i.height?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s):i.width>s?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s));const l=i.getContext("2d");return l&&o&&(l.fillStyle=o,l.fillRect(0,0,i.width,i.height)),{canvas:i,context2d:l}}function Aa(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return Oe(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),a=e.getContext("2d"),r=n.getContext("2d");try{return a&&r&&r.putImageData(a.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function Do(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return sn(e.contentDocument.documentElement,t)}catch(a){t.log.warn("Failed to clone iframe",a)}return e.cloneNode(!1)}function Ro(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function _o(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return Oe(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const a=n.ownerDocument;if(a){let r=!0;if(await et(n,{onError:()=>r=!1,onWarn:t.log.warn}),!r)return e.poster?Oe(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(s=>{n.addEventListener("seeked",s,{once:!0})});const o=a.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const s=o.getContext("2d");s&&s.drawImage(n,0,0,o.width,o.height)}catch(s){return t.log.warn("Failed to clone video",s),e.poster?Oe(e.poster,e.ownerDocument):n}return Aa(o,t)}return n}function qo(e,t){return co(e)?Aa(e,t):yo(e)?Do(e,t):je(e)?Ro(e):Lt(e)?_o(e,t):e.cloneNode(!1)}function Bo(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${xa()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(a){e.log.warn("Failed to getSandBox",a)}}return t}const Oo=["width","height","-webkit-text-fill-color"],Po=["stroke","fill"];function La(e,t,n){const{defaultComputedStyles:a}=n,r=e.nodeName.toLowerCase(),o=ot(e)&&r!=="svg",s=o?Po.map(v=>[v,e.getAttribute(v)]).filter(([,v])=>v!==null):[],i=[o&&"svg",r,s.map((v,y)=>`${v}=${y}`).join(","),t].filter(Boolean).join(":");if(a.has(i))return a.get(i);const l=Bo(n),c=l==null?void 0:l.contentWindow;if(!c)return new Map;const d=c==null?void 0:c.document;let f,h;o?(f=d.createElementNS(It,"svg"),h=f.ownerDocument.createElementNS(f.namespaceURI,r),s.forEach(([v,y])=>{h.setAttributeNS(null,v,y)}),f.appendChild(h)):f=h=d.createElement(r),h.textContent=" ",d.body.appendChild(f);const u=c.getComputedStyle(h,t),g=new Map;for(let v=u.length,y=0;y<v;y++){const w=u.item(y);Oo.includes(w)||g.set(w,u.getPropertyValue(w))}return d.body.removeChild(f),a.set(i,g),g}function Ca(e,t,n){var i;const a=new Map,r=[],o=new Map;if(n)for(const l of n)s(l);else for(let l=e.length,c=0;c<l;c++){const d=e.item(c);s(d)}for(let l=r.length,c=0;c<l;c++)(i=o.get(r[c]))==null||i.forEach((d,f)=>a.set(f,d));function s(l){const c=e.getPropertyValue(l),d=e.getPropertyPriority(l),f=l.lastIndexOf("-"),h=f>-1?l.substring(0,f):void 0;if(h){let u=o.get(h);u||(u=new Map,o.set(h,u)),u.set(l,[c,d])}t.get(l)===c&&!d||(h?r.push(h):a.set(l,[c,d]))}return a}function Ho(e,t,n,a){var f,h,u,g;const{ownerWindow:r,includeStyleProperties:o,currentParentNodeStyle:s}=a,i=t.style,l=r.getComputedStyle(e),c=La(e,null,a);s==null||s.forEach((v,y)=>{c.delete(y)});const d=Ca(l,c,o);d.delete("transition-property"),d.delete("all"),d.delete("d"),d.delete("content"),n&&(d.delete("position"),d.delete("margin-top"),d.delete("margin-right"),d.delete("margin-bottom"),d.delete("margin-left"),d.delete("margin-block-start"),d.delete("margin-block-end"),d.delete("margin-inline-start"),d.delete("margin-inline-end"),d.set("box-sizing",["border-box",""])),((f=d.get("background-clip"))==null?void 0:f[0])==="text"&&t.classList.add("______background-clip--text"),ka&&(d.has("font-kerning")||d.set("font-kerning",["normal",""]),(((h=d.get("overflow-x"))==null?void 0:h[0])==="hidden"||((u=d.get("overflow-y"))==null?void 0:u[0])==="hidden")&&((g=d.get("text-overflow"))==null?void 0:g[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&d.set("text-overflow",["clip",""]));for(let v=i.length,y=0;y<v;y++)i.removeProperty(i.item(y));return d.forEach(([v,y],w)=>{i.setProperty(w,v,y)}),d}function jo(e,t){(uo(e)||fo(e)||mo(e))&&t.setAttribute("value",e.value)}const Uo=["::before","::after"],Fo=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function zo(e,t,n,a,r){const{ownerWindow:o,svgStyleElement:s,svgStyles:i,currentNodeStyle:l}=a;if(!s||!o)return;function c(d){var m;const f=o.getComputedStyle(e,d);let h=f.getPropertyValue("content");if(!h||h==="none")return;r==null||r(h),h=h.replace(/(')|(")|(counter\(.+\))/g,"");const u=[xa()],g=La(e,d,a);l==null||l.forEach((b,S)=>{g.delete(S)});const v=Ca(f,g,a.includeStyleProperties);v.delete("content"),v.delete("-webkit-locale"),((m=v.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text");const y=[`content: '${h}';`];if(v.forEach(([b,S],p)=>{y.push(`${p}: ${b}${S?" !important":""};`)}),y.length===1)return;try{t.className=[t.className,...u].join(" ")}catch(b){a.log.warn("Failed to copyPseudoClass",b);return}const w=y.join(`
  `);let $=i.get(w);$||($=[],i.set(w,$)),$.push(`.${u[0]}${d}`)}Uo.forEach(c),n&&Fo.forEach(c)}const Cn=new Set(["symbol"]);async function In(e,t,n,a,r){if(ce(n)&&(po(n)||ho(n))||a.filter&&!a.filter(n))return;Cn.has(t.nodeName)||Cn.has(n.nodeName)?a.currentParentNodeStyle=void 0:a.currentParentNodeStyle=a.currentNodeStyle;const o=await sn(n,a,!1,r);a.isEnable("restoreScrollPosition")&&Vo(e,o),t.appendChild(o)}async function Nn(e,t,n,a){var o;let r=e.firstChild;ce(e)&&e.shadowRoot&&(r=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let s=r;s;s=s.nextSibling)if(!io(s))if(ce(s)&&go(s)&&typeof s.assignedNodes=="function"){const i=s.assignedNodes();for(let l=0;l<i.length;l++)await In(e,t,i[l],n,a)}else await In(e,t,s,n,a)}function Vo(e,t){if(!Je(e)||!Je(t))return;const{scrollTop:n,scrollLeft:a}=e;if(!n&&!a)return;const{transform:r}=t.style,o=new DOMMatrix(r),{a:s,b:i,c:l,d:c}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-a,-n),o.a=s,o.b=i,o.c=l,o.d=c,t.style.transform=o.toString()}function Wo(e,t){const{backgroundColor:n,width:a,height:r,style:o}=t,s=e.style;if(n&&s.setProperty("background-color",n,"important"),a&&s.setProperty("width",`${a}px`,"important"),r&&s.setProperty("height",`${r}px`,"important"),o)for(const i in o)s[i]=o[i]}const Yo=/^[\w-:]+$/;async function sn(e,t,n=!1,a){var c,d,f,h;const{ownerDocument:r,ownerWindow:o,fontFamilies:s,onCloneEachNode:i}=t;if(r&&lo(e))return a&&/\S/.test(e.data)&&a(e.data),r.createTextNode(e.data);if(r&&o&&ce(e)&&(Je(e)||ot(e))){const u=await qo(e,t);if(t.isEnable("removeAbnormalAttributes")){const m=u.getAttributeNames();for(let b=m.length,S=0;S<b;S++){const p=m[S];Yo.test(p)||u.removeAttribute(p)}}const g=t.currentNodeStyle=Ho(e,u,n,t);n&&Wo(u,t);let v=!1;if(t.isEnable("copyScrollbar")){const m=[(c=g.get("overflow-x"))==null?void 0:c[0],(d=g.get("overflow-y"))==null?void 0:d[0]];v=m.includes("scroll")||(m.includes("auto")||m.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const y=(f=g.get("text-transform"))==null?void 0:f[0],w=Ta((h=g.get("font-family"))==null?void 0:h[0]),$=w?m=>{y==="uppercase"?m=m.toUpperCase():y==="lowercase"?m=m.toLowerCase():y==="capitalize"&&(m=m[0].toUpperCase()+m.substring(1)),w.forEach(b=>{let S=s.get(b);S||s.set(b,S=new Set),m.split("").forEach(p=>S.add(p))})}:void 0;return zo(e,u,v,t,$),jo(e,u),Lt(e)||await Nn(e,u,t,$),await(i==null?void 0:i(u)),u}const l=e.cloneNode(!1);return await Nn(e,l,t),await(i==null?void 0:i(l)),l}function Go(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function Ko(e){const{url:t,timeout:n,responseType:a,...r}=e,o=new AbortController,s=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...r}).then(i=>{if(!i.ok)throw new Error("Failed fetch, not 2xx response",{cause:i});switch(a){case"arrayBuffer":return i.arrayBuffer();case"dataUrl":return i.blob().then(Eo);default:return i.text()}}).finally(()=>clearTimeout(s))}function tt(e,t){const{url:n,requestType:a="text",responseType:r="text",imageDom:o}=t;let s=n;const{timeout:i,acceptOfImage:l,requests:c,fetchFn:d,fetch:{requestInit:f,bypassingCache:h,placeholderImage:u},font:g,workers:v,fontFamilies:y}=e;a==="image"&&(St||rn)&&e.drawImageCount++;let w=c.get(n);if(!w){h&&h instanceof RegExp&&h.test(s)&&(s+=(/\?/.test(s)?"&":"?")+new Date().getTime());const $=a.startsWith("font")&&g&&g.minify,m=new Set;$&&a.split(";")[1].split(",").forEach(x=>{y.has(x)&&y.get(x).forEach(C=>m.add(C))});const b=$&&m.size,S={url:s,timeout:i,responseType:b?"arrayBuffer":r,headers:a==="image"?{accept:l}:void 0,...f};w={type:a,resolve:void 0,reject:void 0,response:null},w.response=(async()=>{if(d&&a==="image"){const p=await d(n);if(p)return p}return!St&&n.startsWith("http")&&v.length?new Promise((p,x)=>{v[c.size&v.length-1].postMessage({rawUrl:n,...S}),w.resolve=p,w.reject=x}):Ko(S)})().catch(p=>{if(c.delete(n),a==="image"&&u)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",s),typeof u=="string"?u:u(o);throw p}),c.set(n,w)}return w.response}async function Ia(e,t,n,a){if(!Na(e))return e;for(const[r,o]of Xo(e,t))try{const s=await tt(n,{url:o,requestType:a?"image":"text",responseType:"dataUrl"});e=e.replace(Qo(r),`$1${s}$3`)}catch(s){n.log.warn("Failed to fetch css data url",r,s)}return e}function Na(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const Da=/url\((['"]?)([^'"]+?)\1\)/g;function Xo(e,t){const n=[];return e.replace(Da,(a,r,o)=>(n.push([o,$a(o,t)]),a)),n.filter(([a])=>!Ut(a))}function Qo(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const Zo=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function Jo(e,t){return Zo.map(n=>{const a=e.getPropertyValue(n);return!a||a==="none"?null:((St||rn)&&t.drawImageCount++,Ia(a,null,t,!0).then(r=>{!r||a===r||e.setProperty(n,r,e.getPropertyPriority(n))}))}).filter(Boolean)}function es(e,t){if(je(e)){const n=e.currentSrc||e.src;if(!Ut(n))return[tt(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(a=>{a&&(e.srcset="",e.dataset.originalSrc=n,e.src=a||"")})];(St||rn)&&t.drawImageCount++}else if(ot(e)&&!Ut(e.href.baseVal)){const n=e.href.baseVal;return[tt(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(a=>{a&&(e.dataset.originalSrc=n,e.href.baseVal=a||"")})]}return[]}function ts(e,t){var i;const{ownerDocument:n,svgDefsElement:a}=t,r=(i=e.getAttribute("href"))!=null?i:e.getAttribute("xlink:href");if(!r)return[];const[o,s]=r.split("#");if(s){const l=`#${s}`,c=t.shadowRoots.reduce((d,f)=>d!=null?d:f.querySelector(`svg ${l}`),n==null?void 0:n.querySelector(`svg ${l}`));if(o&&e.setAttribute("href",l),a!=null&&a.querySelector(l))return[];if(c)return a==null||a.appendChild(c.cloneNode(!0)),[];if(o)return[tt(t,{url:o,responseType:"text"}).then(d=>{a==null||a.insertAdjacentHTML("beforeend",d)})]}return[]}function Ra(e,t){const{tasks:n}=t;ce(e)&&((je(e)||Sa(e))&&n.push(...es(e,t)),so(e)&&n.push(...ts(e,t))),Je(e)&&n.push(...Jo(e.style,t)),e.childNodes.forEach(a=>{Ra(a,t)})}async function ns(e,t){const{ownerDocument:n,svgStyleElement:a,fontFamilies:r,fontCssTexts:o,tasks:s,font:i}=t;if(!(!n||!a||!r.size))if(i&&i.cssText){const l=Rn(i.cssText,t);a.appendChild(n.createTextNode(`${l}
`))}else{const l=Array.from(n.styleSheets).filter(u=>{try{return"cssRules"in u&&!!u.cssRules.length}catch(g){return t.log.warn(`Error while reading CSS rules from ${u.href}`,g),!1}}),c=n.implementation.createHTMLDocument(""),d=c.createElement("style");c.head.appendChild(d);const f=d.sheet;await Promise.all(l.flatMap(u=>Array.from(u.cssRules).map(async g=>{if(ro(g)){const v=g.href;let y="";try{y=await tt(t,{url:v,requestType:"text",responseType:"text"})}catch($){t.log.warn(`Error fetch remote css import from ${v}`,$)}const w=y.replace(Da,($,m,b)=>$.replace(b,$a(b,v)));for(const $ of rs(w))try{f.insertRule($,f.cssRules.length)}catch(m){t.log.warn("Error inserting rule from remote css import",{rule:$,error:m})}}}))),f.cssRules.length&&l.push(f);const h=[];l.forEach(u=>{Ft(u.cssRules,h)}),h.filter(u=>{var g;return ao(u)&&Na(u.style.getPropertyValue("src"))&&((g=Ta(u.style.getPropertyValue("font-family")))==null?void 0:g.some(v=>r.has(v)))}).forEach(u=>{const g=u,v=o.get(g.cssText);v?a.appendChild(n.createTextNode(`${v}
`)):s.push(Ia(g.cssText,g.parentStyleSheet?g.parentStyleSheet.href:null,t).then(y=>{y=Rn(y,t),o.set(g.cssText,y),a.appendChild(n.createTextNode(`${y}
`))}))})}}const as=/(\/\*[\s\S]*?\*\/)/g,Dn=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function rs(e){if(e==null)return[];const t=[];let n=e.replace(as,"");for(;;){const o=Dn.exec(n);if(!o)break;t.push(o[0])}n=n.replace(Dn,"");const a=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,r=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=a.exec(n);if(o)r.lastIndex=a.lastIndex;else if(o=r.exec(n),o)a.lastIndex=r.lastIndex;else break;t.push(o[0])}return t}const os=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,ss=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Rn(e,t){const{font:n}=t,a=n?n==null?void 0:n.preferredFormat:void 0;return a?e.replace(ss,r=>{for(;;){const[o,,s]=os.exec(r)||[];if(!s)return"";if(s===a)return`src: ${o};`}}):e}function Ft(e,t=[]){for(const n of Array.from(e))oo(n)?t.push(...Ft(n.cssRules)):"cssRules"in n?Ft(n.cssRules,t):t.push(n);return t}const is=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function ls(e){return is.test(e.innerHTML)}async function cs(e,t){const n=await on(e,t);if(ce(n.node)&&ot(n.node)&&!ls(n.node))return n.node;const{ownerDocument:a,log:r,tasks:o,svgStyleElement:s,svgDefsElement:i,svgStyles:l,font:c,progress:d,autoDestruct:f,onCloneNode:h,onEmbedNode:u,onCreateForeignObjectSvg:g}=n;r.time("clone node");const v=await sn(n.node,n,!0);if(s&&a){let b="";l.forEach((S,p)=>{b+=`${S.join(`,
`)} {
  ${p}
}
`}),s.appendChild(a.createTextNode(b))}r.timeEnd("clone node"),await(h==null?void 0:h(v)),c!==!1&&ce(v)&&(r.time("embed web font"),await ns(v,n),r.timeEnd("embed web font")),r.time("embed node"),Ra(v,n);const y=o.length;let w=0;const $=async()=>{for(;;){const b=o.pop();if(!b)break;try{await b}catch(S){n.log.warn("Failed to run task",S)}d==null||d(++w,y)}};d==null||d(w,y),await Promise.all([...Array.from({length:4})].map($)),r.timeEnd("embed node"),await(u==null?void 0:u(v));const m=ds(v,n);return i&&m.insertBefore(i,m.children[0]),s&&m.insertBefore(s,m.children[0]),f&&Go(n),await(g==null?void 0:g(m)),m}function ds(e,t){const{width:n,height:a}=t,r=wo(n,a,e.ownerDocument),o=r.ownerDocument.createElementNS(r.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),r.appendChild(o),r}async function us(e,t){var s;const n=await on(e,t),a=await cs(n),r=ko(a,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=Ma(n.ownerDocument),n.svgDefsElement=(s=n.ownerDocument)==null?void 0:s.createElementNS(It,"defs"),n.svgStyles.clear());const o=Oe(r,a.ownerDocument);return await Io(o,n)}async function fs(e,t){const n=await on(e,t),{log:a,type:r,quality:o,dpi:s}=n,i=await us(n);a.time("canvas to blob");const l=await So(i,r,o);if(["image/png","image/jpeg"].includes(r)&&s){const c=await xo(l.slice(0,33));let d=new Uint8Array(c);return r==="image/png"?d=Jr(d,s):r==="image/jpeg"&&(d=Kr(d,s)),a.timeEnd("canvas to blob"),new Blob([d,l.slice(33)],{type:r})}return a.timeEnd("canvas to blob"),l}let te=null,_n=null;function ee(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!te||!document.body.contains(te))&&(te=document.createElement("div"),te.id="app-toast",te.className="app-toast",te.setAttribute("role","status"),te.setAttribute("aria-live","polite"),document.body.appendChild(te)),te.textContent=n,te.offsetWidth,te.classList.add("visible"),clearTimeout(_n),_n=setTimeout(()=>{te&&te.classList.remove("visible")},t))}function zt(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function ps(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function hs(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const a=e.getBoundingClientRect(),r=Math.max(1,Math.round(a.width||e.offsetWidth||0)),o=Math.max(1,Math.round(a.height||e.offsetHeight||0)),i=await fs(e,{width:r,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),l=new File([i],t,{type:"image/png"});return{blob:i,file:l}}function _a(e,t){const n=URL.createObjectURL(e),a=document.createElement("a");a.href=n,a.download=t,a.rel="noopener",a.style.display="none",document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Vt(e,{title:t="",text:n="",downloadName:a}={}){const r=a||e.name||"file";if(ps())try{const s=await e.text(),l=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(s);return window.location.href=l,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(_a(e,r),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function ms(e,t,{title:n="",text:a="",downloadName:r}={}){const o=r||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:a}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return _a(t,o),"downloaded"}catch{return"failed"}}function Wt(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const a=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];a&&ee(a)}function gs(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&ee(n)}let ft=null;function Yt(e={}){return ft&&ft(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const a=e.title||"Добавить в календарь?",r=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",s=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${a}</div>
                <p class="ics-confirm-text">${r}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${s}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let i=!1;const l=f=>{i||(i=!0,ft=null,n.classList.remove("visible"),document.removeEventListener("keydown",c),setTimeout(()=>n.remove(),200),t(f))},c=f=>{f.key==="Escape"?l(!1):f.key==="Enter"&&(f.preventDefault(),l(!0))};ft=l,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>l(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>l(!1)),n.addEventListener("click",f=>{f.target===n&&l(!1)}),document.addEventListener("keydown",c);const d=n.querySelector(".ics-confirm-ok");d&&d.focus()})}const ys=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],pt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],bs=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],vs=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],fe=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),ln=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,ws=ln("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),ks=ln("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),Ss=ln("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),De=()=>new Date(Date.now()+108e5),$s=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},Es=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function qn(e){return!Array.isArray(e)||!e.length?[]:Es.filter(t=>e.some(n=>!we(n)&&t.re.test(Mt(n))))}const xs='<svg aria-hidden="true" viewBox="0 0 42 50">'+nn+"</svg>";async function Ts(e,t,n,a=wt){var Ce,Ie,ye;const r=document.getElementById(e);if(!r)return;const o={year:De().getUTCFullYear(),month:De().getUTCMonth()};let s,i,l=0,c=!1,d=!1,f="days",h=!1;try{localStorage.getItem("parish.view")==="month"&&(f="month")}catch{}r.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${ks}По дням</button>
            <button data-act="month">${Ss}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${Tn}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const u=r.querySelector("#calendar-content"),g=r.querySelector("[data-act=export]"),v=r.querySelector(".pc-memo"),y=()=>new Date(o.year,o.month+1,0).getDate(),w=k=>new Date(o.year,o.month,k).getDay(),$=()=>{const k=De();return o.year===k.getUTCFullYear()&&o.month===k.getUTCMonth()?k.getUTCDate():0},m=()=>Object.keys((s==null?void 0:s.days)||{}).map(Number).filter(k=>{var L,I;return k>=1&&k<=y()&&((I=(L=s.days[k])==null?void 0:L.services)==null?void 0:I.length)}).sort((k,L)=>k-L),b=()=>m().find(k=>x(k,s.days[k].services)),S=k=>k+" "+bs[o.month];function p(k){return String(k).padStart(2,"0")}function x(k,L){if(!Array.isArray(L)||!L.length)return!1;const I=Date.now();return L.some(_=>{if(we(_))return!1;const{time:F}=Ke(_);return At(o.year,o.month,k,F).getTime()>I})}function C(){return!s||!s.days?!1:Object.keys(s.days).some(k=>{const L=s.days[k];return L&&x(Number(k),L.services)})}function T(){return m().flatMap(k=>An(o.year,o.month,k,(s.days[k].services||[]).filter(L=>!we(L))))}async function N(k,L){const I=s&&s.days?s.days[k]:null;if(!I||!Array.isArray(I.services)||!I.services.length)return;const _=An(o.year,o.month,k,I.services);if(!(!_.length||!await Yt())){L&&(L.disabled=!0);try{const H=jt(_),V=`sluzhba-${o.year}-${p(o.month+1)}-${p(k)}.ics`,j=zt(H,V),K=await Vt(j,{title:"Богослужение",text:"Богослужение",downloadName:V});Wt(K,{calendar:!0})}catch(H){console.error("[Calendar] Не удалось собрать .ics дня:",H),ee("Не удалось сохранить файл")}finally{L&&(L.disabled=!1)}}}async function R(){const k=T();if(!(!k.length||!await Yt())){g&&(g.disabled=!0);try{const I=jt(k),_=`raspisanie-${o.year}-${p(o.month+1)}.ics`,F=zt(I,_),H=await Vt(F,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:_});Wt(H,{calendar:!0})}catch(I){console.error("[Calendar] Не удалось собрать .ics месяца:",I),ee("Не удалось сохранить файл")}finally{g&&(g.disabled=!C())}}}async function M(k=0,L=0){const I=new Date(o.year,o.month+k,1);o.month=I.getMonth(),o.year=I.getFullYear();const _=++l;s=null,h=!1,c=!1,r.querySelector("h2").textContent=vs[o.month]+" "+o.year,v.innerHTML="",me(!0);try{const H=await a(o.year,o.month,!0);if(_!==l)return;s=H}catch{if(_!==l)return;h=!0}i=L||$()&&b()||$()||m()[0]||1;const F=(s==null?void 0:s.month_notes)||[];F.length&&(v.innerHTML="<h3>Прихожанам на заметку</h3><div>"+F.map(H=>`<p>${/пост\b|пост\s/i.test(H)?xs:ma}<span>${fe(H).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),me()}function z(k){var I;const L=k+(7-w(k))%7;return((I=s.weeks)==null?void 0:I[L])||""}function Y(k){return k.length?k.map(L=>{const{time:I,name:_}=Ke(L),F=we(L),H=ia(L);return`<div class="pc-line${F?" pc-cancelled":""}"><b class="pc-line-time">${fe(I)}</b><span class="pc-line-entry"><span class="pc-line-name">${fe(_)}</span>${F?'<span class="svc-cancel-tag">отмена</span>':""}${H?`<span class="pc-line-note">${fe(H)}</span>`:""}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function de(k,L){return`<div class="pc-actions">
            ${x(k,L)?`<button data-act="save" data-d="${k}">${Tn}В календарь</button>`:""}
            <button data-act="share" data-d="${k}">${ws}Поделиться</button>
          </div>`}function ue(k){var V;const L=s.days[k]||{},I=L.services||[],_=$()&&b()===k,F=[(V=s.weeks)==null?void 0:V[k],L.saint,...L.notes||[]].filter(Boolean),H=_&&I.find(j=>x(k,[j]));return`<article class="pc-card ${i===k&&!_?"pc-chosen":""} ${_?"pc-near":""}" data-date="${k}">
          ${H?`<div class="pc-next-label">Ближайшая служба${I.filter(j=>!we(j)).length>1?" в "+fe(Ke(H).time):""}</div>`:""}
          <header>
            <h3>${S(k)}</h3>
            <span class="${w(k)===0?"pc-red":""}">${pt[w(k)]}</span>
          </header>
          ${F.map(j=>'<p class="pc-caption">'+fe(j)+"</p>").join("")}
          ${Y(I)}
          ${I.length?de(k,I):""}
        </article>`}function lt(k){const L=s.days[k]||{},I=L.services||[],_=z(k),F=[L.saint,...L.notes||[]].filter(Boolean),H=m().filter(j=>j<k).pop(),V=m().find(j=>j>k);return`<article class="pc-card pc-detail" data-date="${k}">
          <header class="pc-head">
            <button data-act="day" data-d="${H||0}" ${H?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${S(k)}</h3>
              <span class="${w(k)===0?"pc-red":""}">${pt[w(k)]}</span>
            </div>
            <button data-act="day" data-d="${V||0}" ${V?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${_?`<p class="pc-week">${fe(_)}</p>`:""}
          ${Y(I)}
          ${F.length?`<div class="pc-note">${F.map(j=>'<p class="pc-caption">'+fe(j)+"</p>").join("")}</div>`:""}
          ${I.length?de(k,I):""}
        </article>`}function Ue(){const k=m(),L=k.filter(_=>x(_,s.days[_].services)),I=$()?L.slice(0,5):k;return k.length?`<div class="pc-list">
            ${I.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(c?k:I).map(_=>ue(_)).join("")}
            ${I.length<k.length?`<button class="pc-more" data-act="all" aria-expanded="${c}">${c?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function ct(){var V;const k=(w(1)+6)%7,L=d&&$s(),I=L?Math.floor((i+k-1)/7)*7:0,_=L?I+7:Math.ceil((y()+k)/7)*7;let F=ys.map(j=>"<span>"+j+"</span>").join("");for(let j=I;j<_;j++){const K=j+1-k;if(K<1||K>y()){F+="<span></span>";continue}const ae=s.days[K],Ne=(ae==null?void 0:ae.services)||[],Nt=qn(Ne);F+=`<button data-act="day" data-d="${K}" aria-pressed="${i===K}"
                ${$()===K?'aria-current="date"':""}
                aria-label="${S(K)}, ${pt[w(K)]}. ${fe(Ne.map($e=>Jt($e)).join(", ")||"Нет служб")}"
                class="${Ne.length?"pc-busy":""} ${(ae==null?void 0:ae.type)==="feast"||(V=ae==null?void 0:ae.notes)!=null&&V.some($e=>/праздник/i.test($e))?"pc-feast":""}">
                ${K}<span>${Nt.map($e=>'<i class="pc-'+$e.id+'"></i>').join("")}</span></button>`}const H=qn(Object.values(s.days).flatMap(j=>(j==null?void 0:j.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${F}</div>
          ${H.length?`<div class="pc-key">${H.map(j=>`<span><i class="pc-${j.id}"></i>${j.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!d}">${d?"Весь месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${lt(i)}</aside></div>`}function me(k=!1){g.disabled=!C(),r.querySelectorAll(".pc-tabs button").forEach(L=>L.setAttribute("aria-pressed",L.dataset.act===f)),u.innerHTML=k?'<p class="pc-center">Загрузка…</p>':h?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':s!=null&&s.days?f==="days"?Ue():ct():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function se(k){const L=s.days[k],I=["Храм Георгия Победоносца, Монино",S(k)+" "+o.year+" · "+pt[w(k)],z(k),L.saint,...(L.services||[]).map(_=>{const{time:F,name:H}=Ke(_),V=`${F} ${H}`.trim();return we(_)?`${V} — отмена`:V}),...L.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:I});await navigator.clipboard.writeText(I),ee("Расписание скопировано")}catch(_){_.name!=="AbortError"&&window.prompt("Скопируйте расписание",I)}}function ne(k,L=!1){if(k<1||k>y())return;i=k,me();const I=L?u.querySelector(`.pc-head button[data-d="${k}"]:not([disabled])`)||u.querySelector(".pc-head button:not([disabled])"):u.querySelector(`.pc-grid [data-d="${k}"]`);I==null||I.focus({preventScroll:!0})}r.addEventListener("click",k=>{var F,H,V,j;const L=k.target.closest("button[data-act]");if(!L||L.disabled)return;const{act:I,d:_}=L.dataset;switch(I){case"today":return o.year=De().getUTCFullYear(),o.month=De().getUTCMonth(),f==="days"&&(f="month"),M(0,De().getUTCDate());case"next":return M(1);case"prev":return M(-1);case"retry":return M();case"export":return R();case"save":return N(+_,L);case"share":return se(+_);case"day":return ne(+_,!!L.closest(".pc-head"));case"week":d=!d;break;case"all":c=!c;break;case"days":case"month":f=I;try{localStorage.setItem("parish.view",f)}catch{}f==="days"&&$()&&!((F=s==null?void 0:s.days)!=null&&F[i])&&(i=b()||$()),f==="days"&&$()&&((H=s==null?void 0:s.days)!=null&&H[i])&&(c=!m().filter(K=>x(K,s.days[K].services)).slice(0,5).includes(i))}me(),I==="days"&&((V=u.querySelector(`[data-date="${i}"]`))==null||V.scrollIntoView({block:"nearest"})),I==="all"&&r.scrollIntoView({block:"start"}),I==="week"&&((j=u.querySelector(".pc-collapse"))==null||j.focus({preventScroll:!0}))});let ge;u.addEventListener("touchstart",k=>{ge=k.touches.length===1&&k.target.closest("aside")&&!k.target.closest("button")?k.touches[0]:null},{passive:!0}),u.addEventListener("touchend",k=>{if(!ge)return;const L=k.changedTouches[0],I=L.clientX-ge.clientX,_=L.clientY-ge.clientY;ge=null,Math.abs(I)>Math.max(55,Math.abs(_)*1.5)&&ne(i-Math.sign(I))}),(ye=(Ce=window.matchMedia)==null?void 0:(Ie=Ce.call(window,"(max-width: 767px)")).addEventListener)==null||ye.call(Ie,"change",()=>{f==="month"&&s&&me()}),await M()}const Ms={candle:`<path d="M40 9v-5M27 14l-4-4M53 14l4-4M25 25h-6M55 25h6"/>
 <path fill="var(--gold)" d="M41 10c1 7 8 10 5 17-2 6-12 5-13-2-1-5 5-9 8-15Z"/>
 <path d="M40 33v-8"/><rect x="33" y="33" width="14" height="28" rx="2" fill="var(--surface)"/>
 <path d="M33 38q3-4 5 0v5a2 2 0 0 0 4 0v-4q2-4 5-1M38 49v9M24 61h32q-2 6-12 6l5 6H31l5-6q-10 0-12-6Z" />
 <path d="M36 67h8M27 73h26"/>`,chalice:`<path d="M40 6v14M34 11h12M37 7h6"/>
 <path fill="var(--gold-soft)" d="M20 24h40c-1 14-7 22-20 22S21 38 20 24Z"/>
 <path d="M22 30h36M29 40l-5-9m32 0-5 9M40 32l4 5-4 5-4-5Z"/>
 <rect x="17" y="20" width="46" height="5" rx="2"/>
 <path d="M37 46v6m6-6v6M37 57q0 8-13 11h32q-13-3-13-11"/>
 <rect x="33" y="52" width="14" height="5" rx="2.5"/><rect x="21" y="68" width="38" height="5" rx="2"/>`,book:`<g transform="rotate(-10 40 40)"><path fill="var(--gold-soft)" d="M24 10h37v49H24q-6 0-6 6V16q0-6 6-6Z"/>
 <path d="M26 10v49M61 59q-4 5 0 10H23a5 5 0 0 1 0-10M25 64h30M18 21h8m-8 27h8"/>
 <path d="M43 22v26M36 31h14M39 25h8M39 39l8 4M31 20v-5h5m15 0h5v5M31 49v5h5m15 0h5v-5"/></g>`,star:`<path fill="var(--gold-soft)" d="M21 12h38v60L40 58 21 72Z"/>
 <rect x="18" y="7" width="44" height="6" rx="2"/>
 <path d="M26 14v48l14-10 14 10V14"/>
 <path fill="var(--gold)" d="m40 23 3.8 7.7 8.5 1.2-6.2 6 1.5 8.4-7.6-4-7.6 4 1.5-8.4-6.2-6 8.5-1.2Z"/>`},As=Object.fromEntries(Object.entries(Ms).map(([e,t])=>[e,`<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`])),X=e=>Array.isArray(e)?e:[],st=e=>typeof e=="string"?e.trim():"",re=(e,t,n)=>{const a=document.createElement(e);return t&&(a.textContent=t),n&&(a.className=n),a},P=(e,t,n)=>{st(t)&&e.append(re("p",t,n))},Pe=(e,t)=>{st(t)&&e.append(re("h3",t))};function Gt(e,t,n){const a=re("details");return a.append(re("summary",t)),a.addEventListener("toggle",()=>{a.open&&!a.dataset.loaded&&(a.dataset.loaded="1",n(a))}),e.append(a),a}function qa(e,t,n){try{const a=new URL(t);if(!["https:","http:"].includes(a.protocol))return;const r=re("a",n||"Источник","lit-ref");r.href=a.href,r.target="_blank",r.rel="noopener noreferrer",e.append(r)}catch{}}function $t(e){return/^\d{4}-\d{2}-\d{2}$/.test(e||"")?new Date(e+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"}):""}function Ls(e,t,n){var o,s,i,l;Pe(e,(o=t.day)==null?void 0:o.name),P(e,$t(t.churchDate)?$t(t.churchDate)+" по старому стилю":"","lit-note"),n!=null&&n.tone&&P(e,"Глас "+n.tone,"lit-note");const a=[(s=t.memories)==null?void 0:s.primary,...X((i=t.memories)==null?void 0:i.secondary)].filter(Boolean);if(a.length){Pe(e,"Память святых");for(const c of a)P(e,c.name)}const r=X((l=t.day)==null?void 0:l.readings);if(r.length){Pe(e,"Чтения дня");for(const c of r)Gt(e,c.title||"Чтение",d=>{var f;for(const h of X(c.items)){const u=h.pericope;if(P(d,[u==null?void 0:u.textName,h.description||(u==null?void 0:u.label)].filter(Boolean).join(" · "),"lit-note"),X(u==null?void 0:u.verses).length)for(const g of u.verses)P(d,g.content);else P(d,((f=h.text)==null?void 0:f.name)||h.cite),P(d,"Полный текст в ответе календаря отсутствует.","lit-note")}})}}function Cs(e,t){const n=X(t.variants);for(const[r,o]of n.entries()){const s=re("details");s.open=r===0,s.append(re("summary",o.label||"Вариант устава")),P(s,o.markLabel,"lit-note"),P(s,o.fastingLabel),P(s,o.why,"lit-note");for(const i of X(o.stoyaniya)){Pe(s,[$t(i.civil),i.partLabel].filter(Boolean).join(" · "));const l=X(i.services);for(const c of l){const d=typeof c=="string"?X(o.services).find(f=>f.key===c):c;P(s,d==null?void 0:d.label)}}if(!X(o.stoyaniya).length)for(const i of X(o.services))P(s,i.label);e.append(s)}const a=t.kafizmy||{};for(const[r,o]of[["matins","На утрене"],["vespers","На вечерне"],["hours","На часах"],["midnight","На полунощнице"]])X(a[r]).length&&P(e,o+": кафизмы "+a[r].join(", "),"lit-note")}function Is(e,t){for(const n of X(t)){const a=re("p");for(const r of X(n.runs))r.s==="cite"&&r.href?qa(a,r.href,r.t):r.s==="rule"?r.label&&a.append(re("span"," ["+r.label+"]","lit-note")):st(r.t)&&a.append(re(r.s==="b"?"strong":"span",r.t));a.childNodes.length&&e.append(a)}}function Ns(e,t){if(!t||typeof t!="object")return;const n=[t.performer,t.verse_label,t.tone?"глас "+t.tone:""].filter(Boolean).join(" · ");P(e,n,"lit-note"),P(e,t.text),t.repeat_count>1&&P(e,"Повторить: "+t.repeat_count,"lit-note"),(t.missing||!st(t.text))&&P(e,t.missing?"Текст требует уточнения.":"Текст не предоставлен.","lit-note"),t.source_url&&qa(e,t.source_url,t.book_label||"Источник")}function Ds(e,t){for(const n of X(t)){const a=re("div",null,"lit-step");n.kind==="include"?Pe(a,n.label):P(a,n.label,"lit-step-label"),P(a,n.speaker,"lit-note"),P(a,n.condition_text,"lit-note"),P(a,n.count_hint,"lit-note"),n.optional&&P(a,"Необязательный элемент","lit-note"),P(a,n.text,n.kind==="action"?"lit-note":""),n.kind==="psalmody"&&(n.psalm_ref&&P(a,"Псалом "+n.psalm_ref),n.kafisma&&P(a,"Кафизма "+n.kafisma),P(a,"Текст псалмопения может отсутствовать в пакете.","lit-note"),P(a,n.psalmody_end));for(const r of X(n.items))Ns(a,r);n.repeat_count>1&&P(a,"Повторить: "+n.repeat_count,"lit-note"),n.kind==="text"&&!st(n.text)&&P(a,"Текст не предоставлен.","lit-note"),a.childNodes.length&&e.append(a)}}function Rs(e,t){var n;P(e,"Уставный вариант, не расписание прихода. Тексты могут содержать пропуски и требуют сверки.","lit-note"),P(e,(n=t.ustav)==null?void 0:n.label,"lit-note");for(const a of X(t.services))Gt(e,[a.label,$t(a.civil),a.partLabel].filter(Boolean).join(" · "),r=>{if(a.error&&P(r,"Последование недоступно.","lit-note"),X(a.ukazaniya).length){const o=re("section");Pe(o,"Богослужебные указания"),Is(o,a.ukazaniya),r.append(o)}X(a.steps).length?Gt(r,"Читать последование",o=>Ds(o,a.steps)):P(r,"Текст последования отсутствует.","lit-note")})}const _s="./data/liturgical/",A=(e,t,n)=>{const a=document.createElement(e);return t!=null&&(a.textContent=String(t)),n&&(a.className=n),a},_t=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Moscow"}).format(new Date);async function vt(e){try{const t=await fetch(_s+e);return t.ok?await t.json():null}catch{return null}}function Kt(e,t){const n=A("a",e);return n.href=t,n.target="_blank",n.rel="noopener noreferrer",n}function Ba(e){const t=A("p",null,"lit-source");t.append(Kt("Корпус «Уставные чтения» (typikon.info), CC BY 4.0","https://www.typikon.info/license")),e.append(t)}function qs(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=A("div",null,"lit-card"),a=A("div",null,"lit-card");t.append(n,a);const r=A("input");r.type="date",r.value=_t();const o=A("div",null,"lit-controls");for(const[l,c]of[["‹",-1],["Сегодня",0],["›",1]]){const d=A("button",l);d.onclick=()=>{const f=new Date(r.value||_t());f.setUTCDate(f.getUTCDate()+c),r.value=c?f.toISOString().slice(0,10):_t(),i()},o.append(d)}n.append(A("h2","Выбор дня"),r,o,A("p","Церковный календарь не заменяет расписание прихода.","lit-source"));let s=0;async function i(){var m,b;if(!r.value)return;const l=++s,c=r.value;a.replaceChildren(A("p","Загрузка…"));const[d,f,h]=c.split("-").map(Number),[u,g,v,y]=await Promise.all([vt("calendar/"+c+".json"),vt("ordo/"+c+".json"),vt("services/"+c+".json"),wt(d,f-1,!0).catch(()=>null)]);if(l!==s)return;a.replaceChildren(A("h2",new Date(c+"T12:00:00").toLocaleDateString("ru-RU",{dateStyle:"full"})));const w=A("section",null,"lit-field");w.append(A("h3","В нашем храме"));const $=(m=y==null?void 0:y.days)==null?void 0:m[h];for(const S of($==null?void 0:$.services)||[])w.append(A("p",S));(b=$==null?void 0:$.services)!=null&&b.length||w.append(A("p","Нет опубликованных сведений на эту дату.")),a.append(w);for(const[S,p]of[["Церковный день",u],["Уставные сведения (предварительно)",g],["Последования (предварительно)",v]]){const x=A("details");x.open=S==="Церковный день",x.append(A("summary",S)),p?p===u?Ls(x,u,g):p===g?Cs(x,g):Rs(x,v):x.append(A("p","Данные ещё не загружены.")),a.append(x)}a.append(Kt("Официальные богослужебные указания","https://patriarchia.ru/bu/"+c),A("p"),Kt("Святые дня на Азбуке","https://azbyka.ru/days/"+c)),Ba(a)}r.onchange=i,i()}const ht=[{id:"daily",title:"Ежедневные молитвы",icon:"candle",unit:["молитва","молитвы","молитв"],split:!0,files:[["utrennie","Утренние молитвы"],["na-son","Вечерние молитвы"]]},{id:"communion",title:"Святое Причащение",icon:"chalice",unit:["молитва","молитвы","молитв"],split:!0,files:[["ko-prichashcheniyu","Последование ко Причащению"],["blagodarstvennye","Благодарственные молитвы"]]},{id:"psaltir",title:"Псалтирь",icon:"book",unit:["кафизма","кафизмы","кафизм"],split:!1,files:Array.from({length:20},(e,t)=>["psaltir-kafizma-"+(t+1),"Кафизма "+(t+1)])}],Re="favorites",Bn="xpam-prayer-item-favorites",_e=e=>String(e!=null?e:"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ё/g,"е"),On=(e,t,n,a)=>{const r=e%10,o=e%100;return r===1&&o!==11?t:r>=2&&r<=4&&(o<10||o>=20)?n:a};function Bs(e){const t=[],n=[];let a=null;for(const r of e){const o=r.label||null;o?a&&a.label===o?a.rows.push(r):(a={label:o,rows:[r]},t.push(a)):a?a.rows.push(r):n.push(r)}return n.length&&(t.length?t[0].rows.unshift(...n):t.push({label:"Начало",rows:n})),t}function Os(e){const t=document.getElementById(e);if(!t)return;t.className="prayer-book",t.replaceChildren();let n=[];try{const E=JSON.parse(localStorage.getItem(Bn)||"[]");Array.isArray(E)&&(n=E.filter(D=>typeof D=="string"))}catch{}const a=new Map,r=E=>(a.has(E)||a.set(E,vt("prayers/"+E+".json")),a.get(E));let o=null;const s=()=>(o||(o=(async()=>{const E=[],D=ht.flatMap(q=>q.files.map(([O])=>O));await Promise.all(Array.from({length:4},async()=>{for(;D.length;)await r(D.shift())}));for(const q of ht)for(const[O,W]of q.files){const B=await r(O),U=Array.isArray(B==null?void 0:B.rows)?B.rows:[];q.split?Bs(U).forEach((Q,be)=>{E.push({key:O+"#"+be,file:O,groupId:q.id,title:Q.label,source:W,rows:Q.rows})}):E.push({key:O,file:O,groupId:q.id,title:W,source:q.title,rows:U})}return E})()),o);let i="catalog",l="",c=[],d=0,f="",h=null,u="",g="group",v=[],y=null,w=0,$=0;const m=()=>t.scrollIntoView({block:"start"}),b=A("section",null,"lit-card prayer-view prayer-catalog"),S=A("input");S.type="search",S.placeholder="Название или слова молитвы",S.setAttribute("aria-label","Поиск молитв");const p=A("div",null,"prayer-search-row");p.append(S);const x=A("div",null,"prayer-tiles"),C=A("p",null,"lit-source prayer-status"),T=A("div",null,"prayer-results");b.append(A("h2","Молитвослов"),p,x,C,T);const N=A("section",null,"lit-card prayer-view prayer-group");N.hidden=!0;const R=A("button","‹ Все группы","prayer-btn-back");R.type="button";const M=A("h2",null,"prayer-group-title"),z=A("div",null,"prayer-list"),Y=A("div",null,"prayer-periods");Y.setAttribute("role","group"),Y.setAttribute("aria-label","Время молитвы");let de="utrennie";N.append(R,M,Y,z);const ue=A("section",null,"lit-card prayer-view prayer-reader");ue.hidden=!0;const lt=A("div",null,"prayer-reader-bar"),Ue=A("button","‹ Назад","prayer-btn-back");Ue.type="button";const ct=A("span",null,"prayer-reader-counter"),me=A("div",null,"lit-controls");let se=20;try{se=Math.min(32,Math.max(16,Number(localStorage.getItem("lit-font"))||20))}catch{}const ne=A("div",null,"lit-prayer-text");ne.style.fontSize=se+"px";const ge=()=>{ne.style.fontSize=se+"px";try{localStorage.setItem("lit-font",se)}catch{}},Ce=A("button","А−");Ce.type="button",Ce.onclick=()=>{se=Math.max(16,se-2),ge()};const Ie=A("button","А+");Ie.type="button",Ie.onclick=()=>{se=Math.min(32,se+2),ge()};const ye=A("input");ye.type="checkbox",ye.checked=!0,ye.onchange=()=>ne.classList.toggle("hide-notes",!ye.checked);const k=A("label");k.append(ye," Пояснения");const L=A("button","☆ В избранное","prayer-reader-favorite");L.type="button",L.onclick=()=>{f&&Ne(f)};const I=A("div",null,"prayer-reader-meta");I.append(L,ct),lt.append(Ue,I),me.append(Ce,Ie,k);const _=A("div",null,"prayer-reader-nav"),F=A("button","‹ Предыдущая");F.type="button",F.onclick=()=>Fe(-1);const H=A("button","Следующая ›");H.type="button",H.onclick=()=>Fe(1),_.append(F,H),ue.append(lt,me,ne,_),t.append(b,N,ue);function V(E){i=E,b.hidden=E!=="catalog",N.hidden=E!=="group",ue.hidden=E!=="reader"}function j({id:E,title:D,icon:q,countText:O,extraClass:W}){const B=A("button",null,"prayer-tile"+(W?" "+W:""));B.type="button",B.dataset.group=E;const U=A("span",null,"prayer-tile-icon");U.innerHTML=As[q]||"";const Q=A("span",null,"prayer-tile-body");return Q.append(A("span",D,"prayer-tile-title"),A("span",O||"","prayer-tile-count")),B.append(U,Q),B.onclick=()=>$e(E),B}function K(){x.replaceChildren();for(const D of ht){const q=y?y[D.id]:null,O=q==null?"":q+" "+On(q,D.unit[0],D.unit[1],D.unit[2]);x.append(j({id:D.id,title:D.title,icon:D.icon,countText:O}))}const E=n.length;x.append(j({id:Re,title:"Избранное",icon:"star",countText:E?E+" "+On(E,"молитва","молитвы","молитв"):"пока пусто",extraClass:"prayer-tile--favorites"}))}function ae(E,D){const q=n.includes(E),O=A("button",q?"★":"☆","prayer-favorite");return O.type="button",O.setAttribute("aria-label",(q?"Убрать из избранного: ":"В избранное: ")+D),O.setAttribute("aria-pressed",String(q)),O.onclick=()=>Ne(E),O}function Ne(E){n=n.includes(E)?n.filter(D=>D!==E):[...n,E];try{localStorage.setItem(Bn,JSON.stringify(n))}catch{C.textContent="Не удалось сохранить избранное на устройстве."}Nt()}function Nt(){i==="catalog"?S.value.trim()?vn(S.value):K():i==="group"?(l===Re&&(c=c.filter(E=>n.includes(E.key))),dt()):i==="reader"&&yn()}async function $e(E){var O;l=E,Y.hidden=E!=="daily",Y.replaceChildren(),M.textContent=E===Re?"Избранное":((O=ht.find(W=>W.id===E))==null?void 0:O.title)||"",V("group"),m(),z.replaceChildren(A("p","Загрузка…","prayer-empty"));const D=++$,q=await s();if(D===$){if(E==="daily"){const W=B=>{de=B;for(const U of Y.children)U.setAttribute("aria-pressed",String(U.dataset.file===B));c=q.filter(U=>U.file===B),dt()};for(const[B,U]of[["utrennie","Утренние"],["na-son","Вечерние"]]){const Q=A("button",U);Q.type="button",Q.dataset.file=B,Q.onclick=()=>W(B),Y.append(Q)}W(de);return}E===Re?c=q.filter(W=>n.includes(W.key)).sort((W,B)=>W.title.localeCompare(B.title,"ru")):c=q.filter(W=>W.groupId===E),dt()}}function dt(){if(z.replaceChildren(),!c.length){z.append(A("p",l===Re?"Добавьте молитвы звёздочкой — они появятся здесь.":"Пока нет молитв.","prayer-empty"));return}c.forEach((E,D)=>{const q=A("div",null,"prayer-row"),O=A("button",null,"prayer-entry");O.type="button",O.append(A("span",E.title,"prayer-entry-title")),l!=="daily"&&O.append(A("small",E.source)),O.onclick=()=>gn(D,"group"),q.append(O,ae(E.key,E.title)),z.append(q)})}function gn(E,D="group",q=""){c.length&&(d=(E%c.length+c.length)%c.length,h=c[d],f=h.key,g=D,u=q,V("reader"),m(),bn(h))}function Fe(E){c.length<=1||(d=(d+E+c.length)%c.length,h=c[d],f=h.key,m(),bn(h))}function yn(){const E=c.length;ct.textContent=E?d+1+" / "+E:"",_.hidden=E<=1;const D=n.includes(f);L.hidden=!f,L.textContent=D?"★ В избранном":"☆ В избранное",L.setAttribute("aria-pressed",String(D))}function bn(E){yn();const D=u;ne.replaceChildren(A("h2",E.title));let q=E.title,O=null;const W=E.rows||[];W.length||ne.append(A("p","Текст пока не загружен."));for(const B of W){const U=B.label||null;U&&U!==q&&ne.append(A("h3",U)),U&&(q=U);const Q=[[B.lead,""],[B.note,"lit-note"],[B.text,""],[B.repeatCount>1?"Повторить: "+B.repeatCount:null,"lit-note"],[B.poklon,"lit-note"]];for(const[be,Ee]of Q){if(!be)continue;const ve=A("p",be,Ee);D&&_e(be).includes(D)&&(ve.classList.add("prayer-match"),O||(O=ve)),ne.append(ve)}}Ba(ne),O&&O.scrollIntoView({block:"center"})}R.onclick=()=>{w++,S.value="",v=[],T.replaceChildren(),C.textContent="",x.hidden=!1,K(),V("catalog"),m()},Ue.onclick=()=>{g==="search"?V("catalog"):(l===Re&&(c=c.filter(E=>n.includes(E.key))),dt(),V("group")),m()};function Za(E,D){c=v.slice();const q=c.findIndex(O=>O.key===E.key);l="",gn(q>=0?q:0,"search",D)}async function vn(E){const D=_e(String(E||"").trim()),q=++w;if(T.replaceChildren(),C.textContent="",!D){v=[],x.hidden=!1,K();return}x.hidden=!0,C.textContent="Поиск по текстам…";const O=await s();if(q!==w)return;const W=O.filter(B=>_e(B.title).includes(D)||_e(B.source).includes(D)||(B.rows||[]).some(U=>[U.label,U.lead,U.text,U.note].some(Q=>_e(Q).includes(D))));v=W,C.textContent=W.length?"Найдено: "+W.length:"Ничего не найдено";for(const B of W){const U=(B.rows||[]).find(ve=>[ve.label,ve.lead,ve.text,ve.note].some(Ja=>_e(Ja).includes(D))),Q=U?String(U.text||U.label||U.note||U.lead||"").slice(0,150):"",be=A("div",null,"prayer-row"),Ee=A("button",null,"prayer-entry");Ee.type="button",Ee.append(A("span",B.title,"prayer-entry-title"),A("small",B.source)),Q&&Ee.append(A("small",Q)),Ee.onclick=()=>Za(B,D),be.append(Ee,ae(B.key,B.title)),T.append(be)}}let wn;S.oninput=()=>{clearTimeout(wn),w++,wn=setTimeout(()=>vn(S.value),180)};let ze=null,ut=null;ue.addEventListener("touchstart",E=>{E.touches.length===1&&(ze=E.touches[0].clientX,ut=E.touches[0].clientY)},{passive:!0}),ue.addEventListener("touchcancel",()=>{ze=ut=null}),ue.addEventListener("touchend",E=>{if(ze===null)return;const D=E.changedTouches[0],q=D.clientX-ze,O=D.clientY-ut;ze=ut=null,!(Math.abs(q)<50||Math.abs(q)<=Math.abs(O))&&Fe(q<0?1:-1)},{passive:!0}),document.addEventListener("keydown",E=>{if(i!=="reader"||!t.closest(".page-view.active"))return;const D=E.target&&E.target.tagName;D==="INPUT"||D==="TEXTAREA"||D==="SELECT"||(E.key==="ArrowLeft"?(E.preventDefault(),Fe(-1)):E.key==="ArrowRight"&&(E.preventDefault(),Fe(1)))}),K(),V("catalog"),s().then(E=>{const D={};for(const q of E)D[q.groupId]=(D[q.groupId]||0)+1;y=D,i==="catalog"&&K()}).catch(()=>{})}const Ps=[{key:"prayers",label:"Молитвослов",ready:!0}],Ye=(e,t,n)=>{const a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a};function Hs(e){const t=document.getElementById(e);if(!t)return;t.className="readings",t.replaceChildren();const n=Ps.filter(l=>l.ready),a=Ye("div","readings-panels"),r={},o={},s=Ye("div","readings-tabs");s.setAttribute("role","group"),s.setAttribute("aria-label","Разделы чтений");for(const l of n){const c=Ye("div","readings-panel");if(c.dataset.key=l.key,l.key==="prayers"){const d=Ye("div");d.id="prayer-root",c.append(d)}if(a.append(c),o[l.key]=c,n.length>1){const d=Ye("button","readings-tab",l.label);d.type="button",d.addEventListener("click",()=>i(l.key)),s.append(d),r[l.key]=d}}function i(l){for(const c of Object.keys(o)){o[c].hidden=c!==l;const d=r[c];if(d){const f=c===l;d.classList.toggle("selected",f),d.setAttribute("aria-pressed",String(f))}}}n.length>1?(t.append(s),i(n[0].key)):n.length===1&&(o[n[0].key].hidden=!1),t.append(a),Os("prayer-root")}async function js(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const i=await fetch("./sw.js");if(i.ok){const c=(await i.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);c&&c[1]&&(n=c[1])}}catch(i){console.warn("Не удалось получить версию из sw.js",i)}const a="toprotor@protonmail.com",r=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),s=`mailto:${a}?subject=${r}&body=${o}`;t.innerHTML=`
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
    `,t.querySelectorAll("[data-footer-vk]").forEach(i=>{i.appendChild(fa("./assets/icons/contacts-icons.svg","icon-vk"))})}const Us={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Pn=50;async function Fs(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await or(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((a,r)=>{const o=Us[a.id]||"";return`
                        <button type="button"
                                class="history-stage-chip${r===0?" active":""}"
                                data-stage="${r}"
                                aria-pressed="${r===0?"true":"false"}">
                            <strong class="history-stage-chip-year">${a.year||`Период ${r+1}`}</strong>
                            ${o?`<span class="history-stage-chip-hint">${o}</span>`:""}
                        </button>
                    `}).join("")}
            </div>
            ${t.map((a,r)=>`
                <div class="history-stage-panel"
                     data-stage-panel="${r}"${r===0?"":" hidden"}>
                    <div class="history-cards">
                        ${Vs(a)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,zs(e),e.querySelectorAll(".history-period-media img").forEach(a=>{a.addEventListener("error",()=>{const r=a.closest(".history-period"),o=a.closest(".history-period-media");o&&o.remove(),r&&r.classList.add("history-period--no-media")})})}}function zs(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const a=e.querySelector('[data-stage-nav="prev"]'),r=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(i=>i.classList.contains("active")));const s=i=>{if(i<0||i>=n.length)return;o=i,t.forEach((c,d)=>{const f=d===i;c.classList.toggle("active",f),c.setAttribute("aria-pressed",f?"true":"false")}),n.forEach((c,d)=>{c.hidden=d!==i}),a&&(a.disabled=i===0),r&&(r.disabled=i===n.length-1);const l=t[i];l&&l.scrollIntoView&&l.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((i,l)=>{i.addEventListener("click",()=>s(l))}),a&&a.addEventListener("click",()=>s(o-1)),r&&r.addEventListener("click",()=>s(o+1)),a&&(a.disabled=o===0),r&&(r.disabled=o===n.length-1),n.forEach(i=>{let l=null,c=null;i.addEventListener("touchstart",d=>{if(d.touches.length!==1){l=null,c=null;return}l=d.touches[0].clientX,c=d.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",d=>{if(l===null)return;const f=d.changedTouches&&d.changedTouches[0],h=f?f.clientX-l:0,u=f?f.clientY-c:0;l=null,c=null,!(Math.abs(u)>Math.abs(h))&&(h<=-Pn?s(o+1):h>=Pn&&s(o-1))},{passive:!0}),i.addEventListener("touchcancel",()=>{l=null,c=null},{passive:!0})})}function Vs(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function Ws(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await cr(),n=e.dataset.tab;if(n&&n!=="rector")return;const a=Array.isArray(t)?t.find(o=>/настоятел/i.test(o.role||""))||t[0]:null;if(!a){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${Ys(a)}
            <div class="rector-body">
                ${a.role?`<div class="rector-role">${a.role}</div>`:""}
                <h3 class="rector-name">${a.name||""}</h3>
                ${a.description?`<p class="rector-desc">${a.description}</p>`:""}
                ${Gs(a)}
            </div>
        </article>
    `;const r=e.querySelector(".rector-photo img");r&&r.addEventListener("error",()=>{const o=document.createElement("div");o.className="rector-photo rector-photo--placeholder",o.textContent="✥";const s=r.closest(".rector-photo");s&&s.replaceWith(o)})}function Ys(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function Gs(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
            <div class="rector-fact rector-fact--awards">
                <dt class="rector-fact-label">Награды</dt>
                <dd class="rector-fact-value">
                    <ul class="rector-awards">
                        ${e.awards.map(a=>`
                            <li class="rector-award">
                                <span class="rector-award-year">${a.year}</span>
                                <span class="rector-award-text">${a.text}</span>
                            </li>
                        `).join("")}
                    </ul>
                </dd>
            </div>`:"";return!t.length&&!n?"":`
        <dl class="rector-facts">
            ${t.map(([a,r])=>`
                <div class="rector-fact">
                    <dt class="rector-fact-label">${a}</dt>
                    <dd class="rector-fact-value">${r}</dd>
                </div>
            `).join("")}
            ${n}
        </dl>
    `}async function Ks(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await sr(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const a=[...t].sort((r,o)=>(r.level||0)-(o.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${a.map(Qs).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".hierarchy-step-photo");o&&o.remove()})})}function Xs(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function Qs(e){const t=Xs(e.image),n=t?`<div class="hierarchy-step-photo">
               <img src="${t}" alt="${e.organization||""}" loading="lazy">
           </div>`:"",a=e.site?`<a class="hierarchy-step-site" href="${e.site}" target="_blank" rel="noopener">${e.site}</a>`:"";return`
        <li class="hierarchy-step">
            ${n}
            <div class="hierarchy-step-body">
                <h3 class="hierarchy-step-org">${e.organization||""}</h3>
                ${e.head?`<p class="hierarchy-step-head"><span class="hierarchy-step-label">Глава:</span> ${e.head}</p>`:""}
                ${e.cathedral?`<p class="hierarchy-step-meta">${e.cathedral}</p>`:""}
                ${a}
            </div>
        </li>
    `}async function Zs(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await ir(),n=e.dataset.tab;if(n&&n!=="patron")return;const a=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],r=t&&Array.isArray(t.links)?t.links.filter(s=>s&&s.url):[];if(!t||!t.title&&!a.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const o=Js(t.image);e.innerHTML=`
        <article class="patron">
            ${o?`
            <div class="patron-media">
                <img src="${o}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${a.length?`<div class="patron-life">${a.map(s=>`<p>${s}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${r.length?`
                <div class="patron-links">
                    ${r.map(s=>`<a class="patron-link" href="${s.url}" target="_blank" rel="noopener">${s.label||s.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(s=>{const i=()=>{const l=s.closest(".patron-media");l&&l.remove()};if(s.complete&&s.naturalWidth===0){i();return}s.addEventListener("error",i)})}function Js(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const ei=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],ti={history:Fs,rector:Ws,hierarchy:Ks,patron:Zs};function ni(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${ei.map(l=>`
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
    `;const n=t.querySelector(".church-hub"),a=t.querySelector(".church-screen"),r=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(l=>{const c=()=>{const d=l.closest(".church-hub-media");d&&d.remove()};if(l.complete&&l.naturalWidth===0){c();return}l.addEventListener("error",c)});const s=()=>{a.hidden=!0,n.hidden=!1,delete r.dataset.tab,r.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=l=>{const c=ti[l];c&&(n.hidden=!0,a.hidden=!1,r.dataset.tab=l,r.innerHTML="",c(r),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(l=>{l.addEventListener("click",()=>i(l.dataset.section))}),o.addEventListener("click",s)}async function ai(e){const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([en(),la()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const r=a&&a.schedule_info,o=r&&r.title?String(r.title):"",s=r&&Array.isArray(r.items)?r.items.filter(l=>l&&(l.name||l.time)):[];o&&s.length&&`${o}${s.map(l=>{const c=l.name?`<strong>${l.name}</strong>`:"",d=l.time?String(l.time):"";return`<li class="church-schedule-item">${c}${c&&d?" — ":""}${d}</li>`}).join("")}`;const i=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function ri(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const a=n.filter(r=>r&&typeof r.url=="string"&&r.url.trim()).map(r=>({label:typeof r.label=="string"&&r.label.trim()?r.label.trim():"Открыть 3D-тур",url:r.url.trim()}));return a.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:a}:null}async function oi(e){var R;const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([en(),la()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const r=n.working_hours.map(M=>`<li>${M}</li>`).join(""),o=a&&a.schedule_info,s=o&&o.title?String(o.title):"",i=o&&Array.isArray(o.items)?o.items.filter(M=>M&&(M.name||M.time)):[],l=s&&i.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${s}</h3>
                <ul class="contacts-schedule-list">
                    ${i.map(M=>{const z=M.name?`<strong>${M.name}</strong>`:"",Y=M.time?String(M.time):"";return`<li class="contacts-schedule-item">${z}${z&&Y?" — ":""}${Y}</li>`}).join("")}
                </ul>
            </div>`:"",c="55.828678, 38.201837",[d,f]=c.split(",").map(M=>M.trim()),h=`https://yandex.ru/map-widget/v1/?ll=${f}%2C${d}&z=16&pt=${f},${d}&l=map`,u=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${c}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${c}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${f},${d}`}],g=ri(n),v=`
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
                    ${u.map(M=>`
                        <a href="${M.url}" target="_blank" rel="noopener" class="route-option">
                            ${M.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,w=g?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${g.title}</p>
            <p class="action-menu-text">${g.description}</p>
            <div class="action-options">
                ${g.links.map(M=>`<a href="${M.url}" target="_blank" rel="noopener" class="action-option">${M.label}</a>`).join("")}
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
                        ${w}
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
                        <ul class="info-hours">${r}</ul>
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
    `;const $="./assets/icons/contacts-icons.svg",m=document.getElementById("social-vk");m&&m.appendChild(fa($,"icon-vk","icon-social-small"));const b=t.querySelector(".contacts-actions"),S=Array.from(t.querySelectorAll(".action-btn")),p=(M=null)=>{S.forEach(z=>{if(z===M)return;const Y=document.getElementById(z.getAttribute("aria-controls"));Y&&Y.classList.remove("open"),z.classList.remove("is-open"),z.setAttribute("aria-expanded","false")})};S.forEach(M=>{const z=document.getElementById(M.getAttribute("aria-controls"));z&&M.addEventListener("click",Y=>{Y.stopPropagation();const de=!z.classList.contains("open");p(M),z.classList.toggle("open",de),M.classList.toggle("is-open",de),M.setAttribute("aria-expanded",String(de))})}),b&&document.addEventListener("click",M=>{b.contains(M.target)||p()}),document.addEventListener("keydown",M=>{M.key==="Escape"&&p()});const x=t.querySelector("#routeBtn"),C=t.querySelector("#routeSheet"),T=()=>{C&&(C.hidden=!1,requestAnimationFrame(()=>C.classList.add("open")),x&&x.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},N=()=>{C&&(C.classList.remove("open"),x&&x.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{C&&!C.classList.contains("open")&&(C.hidden=!0)},250))};x==null||x.addEventListener("click",M=>{M.stopPropagation(),T()}),t.querySelectorAll("[data-close-route]").forEach(M=>{M.addEventListener("click",N)}),document.addEventListener("keydown",M=>{M.key==="Escape"&&C&&!C.hidden&&N()})}const Et="install_prompt_shown",si="Храм Георгия Победоносца",ii="Храм",qt="храм-монино.рф",Oa="./assets/icons/icon-192.png",li="./images/common/hero.jpg",ci="Расписание богослужений, история храма, контакты и реквизиты храма великомученика Георгия Победоносца в пгт Монино. Работает без интернета.",di=[{title:"Расписание всегда под рукой",text:"Богослужения, молебны и события прихода — на день и на месяц вперёд."},{title:"Работает без интернета",text:"После первого открытия сайт сохраняется в памяти устройства."},{title:"Как настоящее приложение",text:"Отдельное окно и иконка на экране «Домой» или рабочем столе."},{title:"Обновления сами",text:"Расписание и объявления прихода всегда актуальные."}],ui='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',fi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.6l4.2 4.2L19 7.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',pi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11M12 3l-4 4M12 3l4 4M7 11H5.5A1.5 1.5 0 0 0 4 12.5v6A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 18.5 11H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Hn=!1,cn=!1,dn=!1,Ae=!1,he=!1,Se=null,J=null,G=null,Xe=null;const Qe=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Pa(e){try{return localStorage.getItem(e)}catch{return null}}function Ha(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function xt(){Ha(Et,"true")}function un(){return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0}function fn(){const e=String(window.navigator.userAgent||"").toLowerCase();return/iphone|ipad|ipod/.test(e)||window.navigator.platform==="MacIntel"&&window.navigator.maxTouchPoints>1?"ios":/android/.test(e)?"android":"desktop"}function hi(){const e=String(window.location.host||"");return!e||/xn--/i.test(e)||/localhost|127\.0\.0\.1|^\d+\.\d+\.\d+\.\d+/.test(e)?qt:e}function mi(){let e;try{e=new URLSearchParams(window.location.search)}catch{return null}if(!e.has("install"))return null;const t=String(e.get("install")||"").toLowerCase();let n=null;["1","true","on","yes"].includes(t)?n="1":["0","false","off","no"].includes(t)&&(n="0"),e.delete("install");const a=e.toString(),r=window.location.pathname+(a?`?${a}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}return n}function it(e=!1){if(!J)return;const t=J;J=null,t.classList.remove("visible"),e?t.remove():setTimeout(()=>t.remove(),350)}function Ze(e=!1){!e&&(!cn||he||Ae||G)||J&&document.body.contains(J)||(dn=!0,xt(),J=document.createElement("div"),J.className="install-banner",J.setAttribute("role","region"),J.setAttribute("aria-label","Установка приложения"),J.innerHTML=`
        <div class="install-banner-inner">
            <img class="install-banner-icon" src="${Oa}" alt="">
            <div class="install-banner-text">
                <strong>Установите приложение «${ii}»</strong>
                <span>Расписание всегда под рукой</span>
            </div>
            <div class="install-banner-actions">
                <button type="button" class="install-banner-install">Установить</button>
                <button type="button" class="install-banner-close" aria-label="Закрыть баннер">${ui}</button>
            </div>
        </div>
    `,document.body.appendChild(J),J.querySelector(".install-banner-install").addEventListener("click",()=>pn()),J.querySelector(".install-banner-close").addEventListener("click",()=>{Ae=!0,xt(),it()}),requestAnimationFrame(()=>{J&&J.classList.add("visible")}))}function gi(){const e=Qe(hi());return`
        <div class="install-app-card">
            <div class="install-app-head">
                <img class="install-app-icon" src="${Oa}" alt="">
                <div class="install-app-meta">
                    <span class="install-app-name">Приложение «${Qe(si)}»</span>
                    <span class="install-app-url">${e}</span>
                </div>
            </div>
            <p class="install-app-desc">${Qe(ci)}</p>
            <div class="install-preview" aria-hidden="true">
                <div class="install-preview-bar">
                    <span class="install-preview-dots"><i></i><i></i><i></i></span>
                    <span class="install-preview-url">${e}</span>
                </div>
                <img class="install-preview-img" src="${li}" alt="" loading="lazy" decoding="async">
            </div>
        </div>
    `}function yi(){return`
        <ul class="install-features">
            ${di.map(e=>`
                <li class="install-feature">
                    <span class="install-feature-icon" aria-hidden="true">${fi}</span>
                    <span class="install-feature-text">
                        <strong>${Qe(e.title)}</strong>
                        <span>${Qe(e.text)}</span>
                    </span>
                </li>
            `).join("")}
        </ul>
        <p class="install-note">Установка бесплатна и занимает несколько секунд. Приложение открывает тот же сайт — данные всегда совпадают.</p>
    `}function bi(){const e=fn();return e==="ios"?{sub:"Несколько секунд в Safari",lead:"В Safari приложение добавляется на экран «Домой» вручную:",items:[`Нажмите кнопку «Поделиться» <span class="install-inline-icon">${pi}</span> в нижней панели Safari.`,"Пролистайте меню и выберите «На экран „Домой“».","Нажмите «Добавить» — иконка храма появится на экране «Домой»."]}:e==="android"?{sub:"Несколько секунд в меню браузера",lead:"Браузер не показывает окно установки — добавьте сайт на главный экран вручную:",items:["Откройте меню браузера (⋮ в правом верхнем углу).","Выберите «Установить приложение» или «Добавить на главный экран» — в некоторых браузерах пункт лежит в «Поделиться».","Подтвердите установку — иконка «Храм» появится на экране «Домой»."]}:{sub:"Через меню браузера",lead:"Браузер не показывает окно установки — установите сайт через его меню:",items:["Нажмите значок установки в адресной строке (справа от адреса) или откройте меню браузера (⋮).","Выберите «Установить приложение…»: в Chrome и Edge — «Установить сайт как приложение», в Яндекс Браузере — «Установить приложение».","Нажмите «Установить» — сайт откроется в отдельном окне, а иконка появится на рабочем столе."]}}function vi(e){return`
        <p class="install-steps-lead">${e.lead}</p>
        <ol class="install-steps">
            ${e.items.map(t=>`<li>${t}</li>`).join("")}
        </ol>
    `}function wi(e){if(e==="details"){nt("details");return}if(e==="back"){nt("intro");return}if(e==="cancel"||e==="done"){Le();return}if(e==="guide"){Le(),window.location.hash="#install";return}e==="install"&&Si()}const Xt=new Set;function Tt(){const e=Qt();Xt.forEach(t=>{try{t(e)}catch{}})}function Qt(){return{standalone:un(),platform:fn(),canPrompt:!!Se&&!he,installed:he}}function ki(e){return typeof e!="function"?()=>{}:(Xt.add(e),()=>Xt.delete(e))}async function ja(){if(!Se)return"unavailable";const e=Se;Se=null;let t="dismissed";try{await e.prompt();const n=await e.userChoice;t=n&&n.outcome==="accepted"?"accepted":"dismissed"}catch{return Tt(),"unavailable"}return t==="accepted"&&(he=!0,xt(),Le({restoreBanner:!1}),it(!0),ee("Устанавливаем приложение…")),Tt(),t}async function Si(){if(!Se){nt("instructions");return}const e=await ja();if(e==="unavailable"){nt("instructions");return}e!=="accepted"&&(Ae=!0,Le({restoreBanner:!1}),it(!0))}function nt(e){if(!G)return;const t=G.querySelector(".install-dialog-title"),n=G.querySelector(".install-dialog-sub"),a=G.querySelector(".install-dialog-body"),r=G.querySelector(".install-dialog-actions");if(e==="details")t.textContent="Что даёт приложение",n.textContent="Тот же сайт, но удобнее и всегда с собой",a.innerHTML=yi(),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="back">Назад</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;else if(e==="instructions"){const o=bi();t.textContent="Как установить",n.textContent=o.sub,a.innerHTML=vi(o),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="guide">Инструкция с картинками</button>
            <button type="button" class="install-btn install-btn--primary" data-action="done">Понятно</button>
        `}else t.textContent="Установить приложение",n.textContent="Откройте сайт в отдельном окне — как настоящее приложение",a.innerHTML=gi(),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="details">Подробнее</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;r.querySelectorAll("[data-action]").forEach(o=>{o.addEventListener("click",()=>wi(o.dataset.action))})}function pn(){if(G)return;it(!0),G=document.createElement("div"),G.className="modal-overlay install-modal",G.setAttribute("role","dialog"),G.setAttribute("aria-modal","true"),G.setAttribute("aria-labelledby","installDialogTitle"),G.innerHTML=`
        <div class="modal-content install-dialog">
            <div class="install-dialog-head">
                <h3 class="install-dialog-title" id="installDialogTitle">Установить приложение</h3>
                <p class="install-dialog-sub"></p>
            </div>
            <div class="install-dialog-body"></div>
            <div class="install-dialog-actions"></div>
        </div>
    `,document.body.appendChild(G),nt("intro"),G.addEventListener("click",t=>{t.target===G&&Le()}),Xe=t=>{t.key==="Escape"&&Le()},document.addEventListener("keydown",Xe),requestAnimationFrame(()=>{G&&G.classList.add("active")});const e=G.querySelector(".install-btn--primary");if(e)try{e.focus({preventScroll:!0})}catch{}}function Le({restoreBanner:e=!0}={}){if(!G)return;const t=G;G=null,Xe&&(document.removeEventListener("keydown",Xe),Xe=null),t.classList.remove("active"),setTimeout(()=>t.remove(),320),e&&!he&&!Ae&&Ze()}function jn(e,t=12e3){const n=Date.now(),a=()=>{if(!document.getElementById("infoModal")||Date.now()-n>t){e();return}setTimeout(a,400)};setTimeout(a,700)}function $i(){if(Hn)return;Hn=!0;const e=mi();if(window.addEventListener("beforeinstallprompt",t=>{he||(t.preventDefault(),Se=t,Tt(),!dn&&!Ae&&jn(()=>Ze()))}),window.addEventListener("appinstalled",()=>{he=!0,Se=null,xt(),Le({restoreBanner:!1}),it(!0),ee("Приложение установлено"),Tt()}),e!=="0"&&!un()&&!(!e&&Pa(Et))){if(cn=!0,e==="1"){setTimeout(()=>{Ze(),pn()},800);return}jn(()=>Ze())}}typeof window!="undefined"&&(window.xpamInstall={open:()=>pn(),banner:()=>{Ae=!1,he=!1,cn=!0,Ze(!0)},reset:()=>{Ha(Et,null),window.location.reload()},state:()=>({standalone:un(),platform:fn(),nativePrompt:!!Se,bannerShown:dn,bannerDismissed:Ae,installed:he,stored:Pa(Et)})});const Ei=""+new URL("ios-1-BJ2oeYGB.jpg",import.meta.url).href,xi=""+new URL("ios-2-BYsNFn5i.jpg",import.meta.url).href,Ti=""+new URL("ios-3-CJpq42W4.jpg",import.meta.url).href,Mi=""+new URL("android-1-B_HlFPeG.jpg",import.meta.url).href,Ai=""+new URL("android-2-DJ90yZy9.jpg",import.meta.url).href,Li=""+new URL("android-3-PkZ3Vb6T.jpg",import.meta.url).href,Ci=""+new URL("desktop-1-TkrOeH2k.jpg",import.meta.url).href,Ii=""+new URL("desktop-2-BLVWL3Lu.jpg",import.meta.url).href,Ni=""+new URL("desktop-3-CLpRFF98.jpg",import.meta.url).href,xe=["ios","android","desktop"],at={ios:{tab:"iOS",title:"Установка на iPhone и iPad",steps:[{text:"Откройте сайт храма в <b>Safari</b> и нажмите кнопку «Поделиться» в нижней панели",image:Ei,alt:"Safari на iPhone: кнопка «Поделиться» в нижней панели"},{text:"Пролистайте меню и выберите пункт «На экран „Домой“»",image:xi,alt:"Меню «Поделиться»: пункт «На экран „Домой“»"},{text:"Нажмите «Добавить» — иконка храма появится на экране «Домой»",image:Ti,alt:"Окно «На экран „Домой“»: кнопка «Добавить»"}]},android:{tab:"Android",title:"Установка на Android",steps:[{text:"Откройте сайт в <b>Chrome</b> и нажмите значок «⋮» в правом верхнем углу",image:Mi,alt:"Chrome на Android: значок меню «⋮» в правом верхнем углу"},{text:"Выберите «Установить приложение» — в некоторых браузерах пункт называется «Добавить на главный экран»",image:Ai,alt:"Меню Chrome: пункт «Установить приложение»"},{text:"Подтвердите установку, нажав «Установить»",image:Li,alt:"Окно установки: кнопка «Установить»"}]},desktop:{tab:"Компьютер",title:"Установка на компьютер",steps:[{text:"Откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке",image:Ci,alt:"Адресная строка браузера: значок установки приложения"},{text:"Или откройте меню браузера «⋮» и выберите «Установить приложение…»",image:Ii,alt:"Меню браузера: пункт «Установить приложение…»"},{text:"Нажмите «Установить» — сайт откроется в отдельном окне",image:Ni,alt:"Окно установки: кнопка «Установить»"}]}};function Di(e){return xe.map(t=>{const n=t===e;return`
            <button type="button"
                    class="install-guide-tab${n?" is-active":""}"
                    role="tab"
                    id="install-tab-${t}"
                    data-platform="${t}"
                    aria-controls="install-panel"
                    aria-selected="${n}"
                    tabindex="${n?0:-1}">${at[t].tab}</button>
        `}).join("")}function Un(e){const t=at[e]||at.desktop;return`
        <h2 class="install-guide-panel-title">${t.title}</h2>
        <ol class="install-guide-steps">
            ${t.steps.map((n,a)=>`
                <li class="install-guide-step">
                    <div class="install-guide-step-head">
                        <span class="install-guide-step-num" aria-hidden="true">${a+1}</span>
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
    `}function Ri(e){const t=document.getElementById(e);if(!t||t.dataset.ready==="true")return;t.dataset.ready="true";let n=Qt().platform;at[n]||(n="desktop"),t.innerHTML=`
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
                ${Di(n)}
            </div>
            <section class="install-guide-panel"
                     id="install-panel"
                     role="tabpanel"
                     aria-labelledby="install-tab-${n}">
                ${Un(n)}
            </section>
        </div>
    `;const a=t.querySelector(".install-guide-tabs"),r=t.querySelector(".install-guide-panel"),o=t.querySelector(".install-guide-install"),s=t.querySelector(".install-guide-hint"),i=(c,{focus:d=!1}={})=>{at[c]&&(n=c,a.querySelectorAll(".install-guide-tab").forEach(f=>{const h=f.dataset.platform===c;f.classList.toggle("is-active",h),f.setAttribute("aria-selected",String(h)),f.tabIndex=h?0:-1,h&&d&&f.focus()}),r.setAttribute("aria-labelledby",`install-tab-${c}`),r.innerHTML=Un(c))};a.addEventListener("click",c=>{const d=c.target.closest(".install-guide-tab");d&&i(d.dataset.platform)}),a.addEventListener("keydown",c=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(c.key))return;c.preventDefault();const d=xe.indexOf(n);let f=d;c.key==="ArrowLeft"?f=(d-1+xe.length)%xe.length:c.key==="ArrowRight"?f=(d+1)%xe.length:c.key==="Home"?f=0:c.key==="End"&&(f=xe.length-1),i(xe[f],{focus:!0})});const l=(c=Qt())=>{if(c.standalone){o.disabled=!0,o.textContent="Приложение установлено",s.textContent="Вы уже открываете сайт как приложение — всё работает.";return}if(c.installed){o.disabled=!0,o.textContent="Приложение установлено",s.textContent="Иконка «Храм» появится на экране «Домой» или рабочем столе.";return}o.disabled=!1,o.textContent="Установить приложение",c.canPrompt?s.textContent="Нажмите кнопку — браузер установит приложение за несколько секунд.":c.platform==="ios"?s.textContent="В Safari приложение добавляется на экран «Домой» вручную — шаги ниже.":c.platform==="android"?s.textContent="Браузер не показывает окно установки — добавьте сайт на главный экран, шаги ниже.":s.textContent="Браузер пока не предлагает установку — откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке."};l(),o.addEventListener("click",async()=>{if(o.disabled)return;const c=await ja();if(l(),c==="unavailable"){ee("Установите вручную — шаги ниже");const d=r.querySelector(".install-guide-steps");d&&d.scrollIntoView({behavior:"smooth",block:"start"})}}),ki(l)}function _i(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function qi(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return _i(t)}async function Ua(e,t){const n=String(e==null?"":e),a=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const r=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([a],{type:"text/plain"})});return await navigator.clipboard.write([r]),!0}catch{}return qi(a)}const Te={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},Bi="Скопировано",Fn=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${ha}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Поделиться фото" aria-label="Поделиться цитатой как фото">
            ${pa}
        </button>
    </div>`;async function Oi(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const a=i=>{var l,c;(l=i.querySelector(".quote-copy-btn"))==null||l.addEventListener("click",()=>Pi(i,n)),(c=i.querySelector(".quote-share-btn"))==null||c.addEventListener("click",()=>ji(i,n))},r=i=>{const l=document.getElementById("az_quote_wrap");l&&(l.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Fn}
            </div>
            <div class="quote-text-wrapper">
                ${i.html}
            </div>
        `,n={isFallback:!1,data:i},a(l))},o=()=>{const i=document.getElementById("az_quote_wrap");i&&(i.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Fn}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${Te.text}</blockquote>
                <cite class="quote-fallback-source">${Te.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:Te.text,link:Te.link,title:Te.source}},a(i))};let s=null;try{s=await fr()}catch(i){console.warn("[Quote] Цитата дня Азбуки недоступна:",i)}s&&s.html?r(s):o()}function Pi(e,t){const n=Hi(e,t),a=`<blockquote>${zn(n.text)}</blockquote><p><em>${zn(n.source)}</em></p>`,r=`> ${n.text}

_${n.source}_`;Ua(a,r).then(o=>{ee(o?Bi:"Не удалось скопировать")})}function Hi(e,t){if(t&&t.isFallback)return{text:Te.text,source:Te.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let a="",r="";if(n){const o=Array.from(n.children).filter(s=>(s.innerText||"").trim());o.length>=2?(a=o[0].innerText.trim(),r=o.slice(1).map(s=>s.innerText.trim()).join(" ")):a=(n.innerText||"").trim()}if(!r){const o=t&&t.data&&t.data.title;r=o&&o.trim()||"Азбука веры"}return a&&!/^[«"„]/.test(a)&&(a=`«${a}»`),{text:a,source:r}}function zn(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function ji(e,t){const n=e.querySelector(".quote-share-btn");n&&(n.disabled=!0);try{const a=Ui(e,t),r={files:[a]};if(typeof navigator.share=="function"&&(!navigator.canShare||navigator.canShare(r))){await navigator.share(r);return}const o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=a.name,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),ee("Пересылка недоступна. Скачиваем фото")}catch(a){if(a.name==="AbortError")return;console.error("[Quote] Ошибка отправки фото:",a),ee("Не удалось поделиться фото")}finally{n&&(n.disabled=!1)}}function Vn(e,t,n){const a=[];for(const r of t.trim().split(/\n+/)){let o="";for(const s of r.trim().split(/\s+/)){const i=o?o+" "+s:s;if(e.measureText(i).width<=n){o=i;continue}o&&a.push(o),o="";for(const l of s)o&&e.measureText(o+l).width>n&&(a.push(o),o=""),o+=l}o&&a.push(o)}return a}function Ui(e,t){const n=e.querySelector(".quote-text-wrapper"),a=n.cloneNode(!0),r=a.lastElementChild;let o="";r&&(r.matches("cite, a, small, footer")||r.querySelector("a, cite")||a.children.length>1&&r.textContent.trim().length<90)&&(o=r.textContent.trim(),r.remove()),a.querySelectorAll("br").forEach(T=>T.replaceWith(`
`)),a.querySelectorAll("p, div, blockquote").forEach(T=>T.append(`
`));let s=a.textContent.trim();s||(s=n.innerText.trim(),o=""),!o&&(t!=null&&t.data.title)&&!s.includes(t.data.title)&&(o=t.data.title.trim());const i=getComputedStyle(e),l=T=>i.getPropertyValue("--"+T).trim(),c=l("font-main")||"Georgia, serif",d="italic 54px "+c,f="bold 33px "+c,h=document.createElement("canvas"),u=h.getContext("2d"),g=1080,v=84;u.font=d;const y=Vn(u,s,g-v*2);u.font=f;const w=Vn(u,o,g-v*2),$=164+y.length*72,m=$+(w.length?50+w.length*46:0)+v,b=Math.min(1,8192/m);h.width=Math.ceil(g*b),h.height=Math.ceil(m*b),u.scale(b,b);const S=u.createLinearGradient(0,0,g,m);S.addColorStop(0,l("paper-2")),S.addColorStop(1,l("surface")),u.fillStyle=S,u.fillRect(0,0,g,m),u.strokeStyle=l("gold"),u.lineWidth=2,u.globalAlpha=.55,u.strokeRect(29,29,g-58,m-58),u.globalAlpha=1,u.textAlign="center",u.fillStyle=l("primary"),u.font="bold 28px "+c,u.fillText("ЦИТАТА ДНЯ",g/2,112),u.fillStyle=l("gold");for(const T of[v,g-v-300])u.fillRect(T,101,300,2);u.fillStyle=l("primary"),u.font=d,y.forEach((T,N)=>u.fillText(T,g/2,215+N*72)),w.length&&(u.fillStyle=l("gold"),u.fillRect(g/2-45,$+24,90,3),u.fillStyle=l("text"),u.font=f,w.forEach((T,N)=>u.fillText(T,g/2,$+83+N*46)));const p=h.toDataURL("image/png").split(",")[1];if(!p)throw new Error("Ошибка экспорта PNG");const x=atob(p),C=new Uint8Array(x.length);for(let T=0;T<C.length;T++)C[T]=x.charCodeAt(T);return new File([C],"цитата-дня.png",{type:"image/png"})}function Fi(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function Fa(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:a,modifier:r="",showButton:o=!0,buttonText:s="Читать на Азбуке.ру →"}=n,i=t.link||Fi(t.html,null),l=o&&!!i;return e.innerHTML=`
        <div class="azbyka-widget ${r}">
            <div class="azbyka-label">${a}</div>
            <div class="azbyka-text">${t.html}</div>
            ${l?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${s}
                    </a>
                </div>`:""}
        </div>
    `,!0}function za(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Va(e,t={}){if(!e)return;const{label:n,modifier:a="",heading:r="",text:o="",message:s="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:i="https://azbyka.ru/",linkText:l="Перейти на Азбуку.ру →"}=t,c=!!(r||o),d=c?`
            <div class="azbyka-text azbyka-fallback">
                ${r?`<h3 class="azbyka-fallback-title">${r}</h3>`:""}
                ${o?`<p class="azbyka-fallback-text">${o}</p>`:""}
            </div>`:`<p class="azbyka-empty">${s}</p>`,f=["azbyka-widget",c?"":"azbyka-widget--empty",a].filter(Boolean).join(" ");e.innerHTML=`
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
    `}const Bt="Вопрос дня",Wn={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function zi(e){const t=document.getElementById(e);if(!t)return;za(t,Bt);let n=null;try{n=await pr()}catch(a){console.warn("[Question] Вопрос дня Азбуки недоступен:",a)}if(!n){Va(t,{label:Bt,modifier:"azbyka-question",heading:Wn.heading,text:Wn.text});return}Fa(t,n,{label:Bt,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const Ot="Термин дня",Yn={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Vi(e){const t=document.getElementById(e);if(!t)return;za(t,Ot);let n=null;try{n=await hr()}catch(a){console.warn("[Term] Термин дня Азбуки недоступен:",a)}if(!n){Va(t,{label:Ot,modifier:"azbyka-term",heading:Yn.heading,text:Yn.text});return}Fa(t,n,{label:Ot,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Wi="https://azbyka.ru/days/widgets/presentations.json",hn="Святые дня",Yi=12e3;async function Gi(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${hn}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await Ki(Yi),a=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!a)throw new Error("Пустой ответ");Xi(t,n.imgs,a)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),Qi(t)}}}async function Ki(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const a=new URLSearchParams({image:"1",prevNextLinks:"0"}),r=await fetch(`${Wi}?${a.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.json()}finally{clearTimeout(n)}}function Xi(e,t,n){const a=Array.isArray(t)?t.filter(Boolean):[],r=a.length?a[Math.floor(Math.random()*a.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${hn}</div>
        <div class="azbyka-saints-body">
            ${r?`<div class="days-image">${r}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const s=o.closest("a");o.alt=s&&s.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function Qi(e){e.innerHTML=`
        <div class="azbyka-label">${hn}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function Zi(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function Ji(e,t,n){let l=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),l+=36;return Math.floor(l+36*e/(e+38))}function el(e){const s=[],i=e.length;let l=0,c=128,d=72,f=e.lastIndexOf("-");f<0&&(f=0);for(let h=0;h<f;h++){const u=e.charCodeAt(h);if(u>=128)throw new Error("bad punycode");s.push(u)}for(let h=f>0?f+1:0;h<i;){const u=l;let g=1;for(let y=36;;y+=36){if(h>=i)throw new Error("bad punycode");const w=Zi(e.charCodeAt(h++));if(w<0)throw new Error("bad punycode digit");l+=w*g;const $=y<=d?1:y>=d+26?26:y-d;if(w<$)break;g*=36-$}const v=s.length+1;d=Ji(l-u,v,u===0),c+=Math.floor(l/v),l%=v,s.splice(l,0,c),l++}return s.map(h=>String.fromCodePoint(h)).join("")}function tl(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return el(t.slice(4))}catch{return t}}).join(".")}function nl(){try{const e=location.origin,t=location.hostname,n=tl(t),a=e.replace(`://${t}`,`://${n}`),r=`${location.pathname}#services`;return{href:`${e}${r}`,display:`${a}${r}`}}catch{return{href:"#services",display:"#services"}}}const al=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],rl=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],ol=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function sl(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function il(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const a=Math.round((n-t)/864e5);return a<=0?"сегодня":a===1?"завтра":a===2?"послезавтра":`через ${a} ${sl(a)}`}const ll="Скопировано";function pe(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function cl(e,t){const{href:n,display:a}=nl(),r=e.map(c=>{const d=pe(c.time||"—:—"),f=pe(c.name||"Богослужение");return`<li>${d} — ${f}</li>`}).join(""),o=e.map(c=>{const d=c.time||"—:—",f=c.name||"Богослужение";return`• ${d} — ${f}`}).join(`
`),i=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${pe(t)}</strong></p><ul>${r}</ul></blockquote><p>Открыть календарь: <a href="${n}">${pe(a)}</a></p>`,l=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${a}`;return{html:i,plain:l}}let Ge=null;function dl(e,t,n){Ge&&(clearTimeout(Ge),Ge=null);let a=null;if(t.forEach(c=>{const d=String(c.time||"").match(/(\d{1,2}):(\d{2})/);if(!d)return;const f=parseInt(d[1],10)*60+parseInt(d[2],10);(a===null||f>a)&&(a=f)}),a===null)return;const r=Math.floor(a/60),o=a%60,i=new Date(n.date.getFullYear(),n.monthIndex,n.day,r,o,0,0).getTime()+3600*1e3-Date.now();if(i<=0)return;const l=Math.min(i+1e3,1440*60*1e3);Ge=setTimeout(()=>{Ge=null,Wa(e)},l)}async function Wa(e){var m,b,S;const t=document.getElementById(e);if(!t)return;const n=await da(3);if(!n.length){t.innerHTML="";return}const a=Date.now(),r=p=>{const x=String(p.time||"").match(/(\d{1,2}):(\d{2})/),C=new Date(p.date);return C.setHours(x?+x[1]:0,x?+x[2]:0,0,0),C.getTime()};let o=n.filter(p=>!p.cancelled&&r(p)>a);o.length||(o=n.filter(p=>!p.cancelled));const s=o[0]||n[0],i=new Date(s.date).getTime(),c=(o.length?o:n).filter(p=>new Date(p.date).getTime()===i),d=n.filter(p=>p.cancelled&&r(p)>a&&(new Date(p.date).getTime()===i||r(p)<=r(s))).slice(0,3),f=s,h=`${ol[f.date.getDay()]}, ${f.day} ${rl[f.monthIndex]||""}`,u=il(f.date),g=["вс","пн","вт","ср","чт","пт","сб"],v=p=>`${g[p.date.getDay()]} ${p.day} ${al[p.monthIndex]||""}`.replace(/\s+/g," ").trim(),y=c.map(p=>`
        <li class="mob-svc${p.cancelled?" is-cancelled":""}">
            <span class="mob-svc-time">${p.time||"—:—"}</span>
            <span class="mob-svc-name">${pe(p.name)}${p.note?`<small class="mob-svc-note">${pe(p.note)}</small>`:""}</span>
            ${p.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
        </li>`).join(""),w=d.length?`
        <div class="mob-nearest-cancel">
            ${d.map(p=>`
                <div class="mob-cancel-item"><s>${pe(v(p))} · ${pe(p.time||"")} ${pe(p.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}
        </div>`:"";t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${ha}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${pa}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Ar}
                    </button>
                </div>
            </div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${h}</span>
                <span class="mob-nearest-until">${u}</span>
            </div>
            <ul class="mob-nearest-list">${y}</ul>
            ${w}
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `;const $=t.querySelector(".mob-nearest");(m=$.querySelector(".mob-copy-btn"))==null||m.addEventListener("click",()=>{const{html:p,plain:x}=cl(c,h);Ua(p,x).then(C=>{ee(C?ll:"Не удалось скопировать")})}),(b=$.querySelector(".mob-photo-btn"))==null||b.addEventListener("click",async p=>{const x=p.currentTarget;x.disabled=!0;try{const{blob:C,file:T}=await hs($,{filename:"ближайшая-служба.png"}),N=await ms(T,C,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});gs(N)}catch(C){console.error("[Nearest] Не удалось сделать скриншот:",C),ee("Не удалось создать картинку")}finally{x.disabled=!1}}),(S=$.querySelector(".mob-alarm-btn"))==null||S.addEventListener("click",async p=>{const x=p.currentTarget,C=f.date.getFullYear(),T=c.map((R,M)=>({year:C,monthIndex:R.monthIndex,day:R.day,time:R.time,name:R.name||"Богослужение",index:M}));if(!(!T.length||!await Yt())){x.disabled=!0;try{const R=jt(T),M=`sluzhba-${C}-${String(f.monthIndex+1).padStart(2,"0")}-${String(f.day).padStart(2,"0")}.ics`,z=zt(R,M),Y=await Vt(z,{title:"Богослужение",text:"Богослужение",downloadName:M});Wt(Y,{calendar:!0})}catch(R){console.error("[Nearest] Не удалось собрать .ics:",R),ee("Не удалось сохранить файл")}finally{x.disabled=!1}}}),dl(e,c,f)}const ul={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},ke=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),mt=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function Ya(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await rr()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,Ya(e)};return}const a=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!a.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const r=new Map;a.forEach((m,b)=>{const S=m.category||"";r.has(S)||r.set(S,{label:m.categoryLabel||ul[S]||(S?S.replace(/_/g," "):"Другие фотографии"),indices:[]}),r.get(S).indices.push(b)});const o=4,s=m=>{const b=m.filter(S=>Number.isFinite(Number(a[S].cover))).sort((S,p)=>Number(a[S].cover)-Number(a[p].cover)).slice(0,o);return b.length?b:[m[0]]},i=[...r.values()].map(m=>({...m,coverIndices:s(m.indices)})),l=[];for(const m of i){const b=m.coverIndices[0];if(Number.isInteger(b)&&!l.includes(b)&&l.push(b),l.length===o)break}for(let m=0;m<a.length&&l.length<o;m++)l.includes(m)||l.push(m);const c=[{label:"Все фотографии",indices:a.map((m,b)=>b),coverIndices:l},...i];let d=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${c.map((m,b)=>{const S=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${b}">
                        <div class="gallery-album-cover${S.length>1?" gallery-album-cover--collage":""}" data-count="${S.length}">
                            ${S.map(p=>`<img src="${ke(a[p].src)}" alt="" loading="lazy" decoding="async">`).join("")}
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
        </div>`;const f=t.querySelector(".gallery-albums"),h=t.querySelector(".gallery-detail"),u=t.querySelector(".gallery-photos"),g=t.querySelector(".gallery-album-title");let v=null,y=0;const w=t.querySelector(".gallery-page-head"),$=()=>d?d.indices.map(m=>a[m]):[];f.addEventListener("click",m=>{const b=m.target.closest("[data-album]");b&&(d=c[Number(b.dataset.album)],d&&(v=b,y=window.scrollY,g.textContent=d.label,h.querySelector(".gallery-album-count").textContent=`${d.indices.length} фото`,u.innerHTML=d.indices.map(S=>fl(a[S],S)).join(""),pl(u),f.hidden=!0,w.hidden=!0,h.hidden=!1,g.focus({preventScroll:!0}),h.scrollIntoView({block:"start",behavior:"instant"})))}),h.querySelector(".gallery-back").addEventListener("click",()=>{h.hidden=!0,u.replaceChildren(),d=null,f.hidden=!1,w.hidden=!1,v==null||v.focus({preventScroll:!0}),window.scrollTo({top:y,behavior:"instant"})}),f.querySelectorAll("img").forEach(m=>{const b=()=>{m.style.visibility="hidden"};m.addEventListener("error",b),m.complete&&!m.naturalWidth&&b()}),hl({grid:u,photos:a,getVisiblePhotos:$})}function fl(e,t){const n=e.alt||"",a=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${ke(a)}" data-index="${t}"
                aria-label="${ke(n||"Открыть фотографию")}">
            <img src="${ke(e.src)}" alt="${ke(n)}" loading="lazy" decoding="async">
        </button>`}function pl(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const a=t.closest(".gallery-item"),r=document.createElement("span");r.className="gallery-item-placeholder",r.textContent="✥",t.replaceWith(r),a&&(a.dataset.broken="1",a.disabled=!0,a.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function hl({grid:e,photos:t,getVisiblePhotos:n}){const a=document.createElement("div");a.className="gallery-lightbox",a.hidden=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Просмотр фотографий"),a.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(a);const r=a.querySelector(".gallery-lightbox-stage"),o=a.querySelector(".gallery-lightbox-img"),s=a.querySelector(".gallery-lightbox-counter"),i=a.querySelector(".gallery-lightbox-caption"),l=a.querySelector(".gallery-lightbox-thumbs"),c=a.querySelector(".gallery-lightbox-close"),d=a.querySelector('[data-dir="prev"]'),f=a.querySelector('[data-dir="next"]');let h=[],u=0,g=!1,v=null;o.addEventListener("error",()=>{g&&(o.hidden=!0,i.textContent="Не удалось загрузить фотографию",i.hidden=!1)});let y=0;const w=()=>{l.innerHTML=h.map((T,N)=>{const M=T.alt||""||`Фото ${N+1} из ${h.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${N}"
                        aria-label="${ke(M)}">
                    <img src="${ke(T.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},$=(T=mt())=>{const N=l.querySelectorAll(".gallery-lightbox-thumb");N.forEach((M,z)=>{const Y=z===u;M.classList.toggle("active",Y),Y?M.setAttribute("aria-current","true"):M.removeAttribute("aria-current")});const R=N[u];R&&typeof R.scrollIntoView=="function"&&R.scrollIntoView({behavior:T,inline:"center",block:"nearest"})},m=({scroll:T=mt()}={})=>{const N=h[u];if(!N)return;o.hidden=!1,s.textContent=`${u+1} / ${h.length}`,o.src=N.src;const R=N.alt||"";o.alt=R,i.textContent=R,i.hidden=!R;const M=h.length>1;d.hidden=!M,f.hidden=!M,l.hidden=!M,$(T)},b=T=>{h.length<=1||(u=(u+T+h.length)%h.length,m({scroll:mt()}))},S=(T,N)=>{const R=new Set([...e.querySelectorAll(".gallery-item:disabled")].map(M=>t[Number(M.dataset.index)]));h=n().filter(M=>!R.has(M)),h.length&&(u=h.indexOf(t[T]),u<0&&(u=0),v=N||null,a.hidden=!1,g=!0,document.body.classList.add("gallery-lightbox-open"),w(),m({scroll:"auto"}),c.focus({preventScroll:!0}))},p=()=>{g&&(a.hidden=!0,g=!1,o.removeAttribute("src"),l.replaceChildren(),h=[],document.body.classList.remove("gallery-lightbox-open"),v&&document.contains(v)&&v.focus({preventScroll:!0}),v=null)};e.addEventListener("click",T=>{const N=T.target.closest(".gallery-item");if(!N||N.dataset.broken==="1")return;const R=Number(N.dataset.index);Number.isInteger(R)&&S(R,N)}),l.addEventListener("click",T=>{const N=T.target.closest(".gallery-lightbox-thumb");if(!N)return;const R=Number(N.dataset.thumbIndex);!Number.isInteger(R)||R===u||(u=R,m({scroll:mt()}))}),c.addEventListener("click",p),d.addEventListener("click",()=>b(-1)),f.addEventListener("click",()=>b(1)),a.addEventListener("click",T=>{Date.now()-y<350||(T.target===a||T.target===r)&&p()});let x=null,C=null;r.addEventListener("touchstart",T=>{T.touches.length===1&&(x=T.touches[0].clientX,C=T.touches[0].clientY)},{passive:!0}),r.addEventListener("touchcancel",()=>{x=C=null}),r.addEventListener("touchend",T=>{if(x===null)return;const N=T.changedTouches[0],R=N.clientX-x,M=N.clientY-C;x=null,C=null,!(Math.abs(R)<40||Math.abs(R)<=Math.abs(M))&&(y=Date.now(),b(R<0?1:-1))},{passive:!0}),document.addEventListener("keydown",T=>{if(g)if(T.key==="Tab"){const N=[...a.querySelectorAll("button:not([disabled])")].filter(z=>z.getClientRects().length),R=N[0],M=N[N.length-1];T.shiftKey&&(document.activeElement===R||!a.contains(document.activeElement))?(T.preventDefault(),M==null||M.focus()):!T.shiftKey&&(document.activeElement===M||!a.contains(document.activeElement))&&(T.preventDefault(),R==null||R.focus())}else T.key==="Escape"?p():T.key==="ArrowLeft"?(T.preventDefault(),b(-1)):T.key==="ArrowRight"&&(T.preventDefault(),b(1))})}const Ga="weather_snow_cache",ml=1800*1e3,gl=5e3,yl=55.835,bl=38.185,vl=new Set([71,73,75,77,85,86]),wl=`https://api.open-meteo.com/v1/forecast?latitude=${yl}&longitude=${bl}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let gt=null;function kl(){try{const e=localStorage.getItem(Ga);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function Sl(e){try{localStorage.setItem(Ga,JSON.stringify(e))}catch{}}async function $l(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},gl);try{const n=await fetch(wl,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const a=await n.json(),r=a&&a.current;if(!r)throw new Error("в ответе нет блока current");const o=Number(r.weather_code),s=Number(r.snowfall||0);return vl.has(o)||s>0}finally{clearTimeout(t)}}async function El(){const e=kl();return e&&Date.now()-e.ts<ml?e.snowing:(gt||(gt=$l().then(t=>(Sl({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{gt=null})),gt)}const Gn="snow-layer",xl="snowflake",Tl=26,Ml=14,Ka="(max-width: 767px)",Zt="snow_override";let le=null,Kn=!1,Xn=0,Pt=null;function Al(e){try{return localStorage.getItem(e)}catch{return null}}function Qn(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Ll(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function mn(){return!!(window.matchMedia&&window.matchMedia(Ka).matches)}function Xa(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function Cl(){return mn()?Ml:Tl}function Qa(){const e=Al(Zt);return e==="on"||e==="off"?e:null}function He(e){e==="on"||e==="off"?Qn(Zt,e):Qn(Zt,null)}function Il(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?He("on"):["0","false","off","no"].includes(t)?He("off"):He(null),e.delete("snow");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function Nl(){return Pt||(Pt=El()),Pt}function Dl(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function Rl(e){const t=document.createElement("span");t.className=xl;const n=(e+1)*7919,a=f=>Dl(n+f),r=3+Math.round(a(1)*4),o=a(2)*100,s=9+a(3)*10,i=-(a(4)*19),l=Math.round(a(5)*60-30),c=.35+a(6)*.5,d=.6+a(7)*.9;return t.style.width=`${r}px`,t.style.height=`${r}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${s.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${i.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${l}px`),t.style.setProperty("--snow-opacity",c.toFixed(2)),t.style.setProperty("--snow-scale",d.toFixed(2)),t}function _l(){if(le||document.querySelector(`.${Gn}`))return;le=document.createElement("div"),le.className=Gn,le.setAttribute("aria-hidden","true");const e=Cl();for(let t=0;t<e;t+=1)le.appendChild(Rl(t));document.body.appendChild(le)}function ql(){le&&(le.remove(),le=null)}async function Bl(){if(Ll())return!1;const e=Qa();if(e==="on")return!0;if(e==="off"||!rt()||!mn()||!Xa())return!1;const t=await Nl();return t===null?!0:t}async function Zn(){const e=Xn+=1,t=await Bl();e===Xn&&(t?_l():ql())}function yt(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>Zn()):setTimeout(()=>Zn(),0)}function Ol(){if(!Kn){if(Kn=!0,Il(),window.addEventListener("hashchange",yt),window.matchMedia){const e=window.matchMedia(Ka);e.addEventListener?e.addEventListener("change",yt):e.addListener&&e.addListener(yt)}yt()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{He("on"),window.location.reload()},off:()=>{He("off"),window.location.reload()},auto:()=>{He(null),window.location.reload()},state:()=>({override:Qa(),winter:rt(),mobile:mn(),home:Xa(),layer:!!le})});const Pl=["home","services","calendar","readings","church","gallery","install","contacts"];function Hl(){const e=(location.hash||"#home").slice(1);let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":Pl.includes(t)?t:"home"}let Jn=!1,ea=!1,ta=!1,na=!1;function aa(){const e=Hl();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="calendar"&&!Jn&&(Jn=!0,qs("orthodox-calendar-root")),e==="readings"&&!ea&&(ea=!0,Hs("readings-root")),e==="gallery"&&!ta&&(ta=!0,Ya("gallery-root")),e==="install"&&!na&&(na=!0,Ri("install-guide-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{ar(),Ol(),Mr("header-root"),Nr("hero-root"),wr(),jr("mobile-nav-root"),Oi("azbyka-quote-root"),Wa("home-nearest-root"),zi("azbyka-question-root"),Vi("azbyka-term-root"),Gi("azbyka-saints-root"),ai("church-intro"),ni("church-root"),oi("contacts-root"),Ur("services-welcome-root",!0),Ts("calendar-root"),js("footer-root"),window.addEventListener("hashchange",aa),aa(),$i(),await jl()});async function jl(){if(!localStorage.getItem("welcome_shown")){kt({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const a=await En();a&&localStorage.setItem("app_version",a.version);return}const t=await En();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(kt({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Ul()}async function Ul(){const e=await ca(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const a=Date.now(),r=t.find(o=>{if(!o||o.enabled===!1||o.popup===!1||o.date&&Date.parse(o.date)>a||o.id&&n.includes(o.id))return!1;if(o.until){const s=Date.parse(o.until);if(!Number.isNaN(s)&&a>s)return!1}return!0});r&&(kt({type:r.type||"announcement",title:r.title,message:r.message,items:r.items,image:r.image,imageAlt:r.title||"Объявление",buttonText:r.buttonText,thanksText:r.thanksText,actionText:r.actionText,actionHref:r.actionHref}),r.id&&(n.push(r.id),localStorage.setItem("seen_announcements",JSON.stringify(n))))}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
