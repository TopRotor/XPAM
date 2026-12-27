(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const Ut="season_override",sr=[11,0,1];function ir(e){try{return localStorage.getItem(e)}catch{return null}}function xn(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function ua(e=new Date){return sr.includes(e.getMonth())?"winter":"summer"}function fa(){const e=ir(Ut);return e==="winter"||e==="summer"?e:null}function Oe(e){e==="winter"||e==="summer"?xn(Ut,e):xn(Ut,null)}function lr(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?Oe("winter"):["0","false","off","no"].includes(t)?Oe("summer"):Oe(null),e.delete("winter");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function ot(){return(fa()||ua())==="winter"}function cr(){lr();const e=ot();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{Oe("winter"),window.location.reload()},off:()=>{Oe("summer"),window.location.reload()},auto:()=>{Oe(null),window.location.reload()},state:()=>({winter:ot(),dateSeason:ua(),override:fa()})});function At(e){if(typeof e=="string")return e;if(e&&typeof e=="object"){if(typeof e.text=="string")return e.text;if(typeof e.service=="string")return e.service}return""}function we(e){if(e&&typeof e=="object"&&(e.cancelled===!0||e.cancel===!0))return!0;const t=At(e);return/^\s*[×✕!]\s*/.test(t)||/отмен/i.test(t)}function pa(e){return e&&typeof e=="object"&&typeof e.note=="string"?e.note.trim():""}function nn(e){return At(e).replace(/^\s*[×✕!]\s*/,"").replace(/\s*[—–-]?\s*\(?отмен[а-яё]*\)?\s*$/i,"").trim()}const _t=new Map;async function oe(e){if(_t.has(e))return _t.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return _t.set(e,n),n}async function dr(){try{const e=await oe("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function ur(){try{const e=await oe("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function fr(){try{const e=await oe("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function pr(){try{return await oe("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function hr(e){return String(e).padStart(2,"0")}const Tn=new Set;async function St(e,t,n=!1){const a=new Date,r=Number.isInteger(e)?e:a.getFullYear(),o=Number.isInteger(t)?t:a.getMonth(),s=[`./data/schedule/${r}/${hr(o+1)}.json`,`./data/schedule/${r}/${o+1}.json`];for(const i of new Set(s))if(!Tn.has(i))try{const l=await oe(i);return l&&l.year===void 0&&(l.year=r),l&&l.monthIndex===void 0&&(l.monthIndex=o),l}catch(l){if(l.status===404)Tn.add(i);else if(n)throw l}return null}async function Mn(e){const t=Number.isInteger(e)?e:new Date().getFullYear();try{const n=await oe(`./data/news/${t}/index.json`);return Array.isArray(n)?n:n.news||[]}catch{return[]}}async function ha(){try{return await oe("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function an(){try{return await oe("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function Ln(){try{return await oe("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function rn(){try{const e=await oe("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function mr(){try{const e=await oe("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function ma(e=3,t=new Date){const n=p=>{const f=At(p).match(/(\d{1,2}):(\d{2})/);return f?parseInt(f[1],10)*60+parseInt(f[2],10):null},a=(p,f,y)=>{const{year:k,monthIndex:g}=p,b=new Date(k,g,f);return(y.services||[]).map($=>{const m=nn($),v=m.match(/(\d{1,2}:\d{2})/);return{date:b,day:f,monthIndex:g,time:v?v[1]:"",name:(v?m.replace(v[0],""):m).trim(),cancelled:we($),note:pa($),saint:y.saint||""}})},r=(p,f,y)=>{const{year:k,monthIndex:g}=p;let b=null;if((y.services||[]).forEach(S=>{const h=n(S);h!=null&&(b===null||h>b)&&(b=h)}),b===null)return new Date(k,g,f+1,0,0,0,0).getTime();const $=Math.floor(b/60),m=b%60;return new Date(k,g,f,$,m,0,0).getTime()+36e5},o=p=>Object.keys(p.days).map(Number).sort((f,y)=>f-y).filter(f=>{const y=p.days[f];return!y||!Array.isArray(y.services)||!y.services.length?!1:t.getTime()<r(p,f,y)}),s=(p,f,y)=>{const k=[];let g=0;for(const b of f){const $=p.days[b];if(!(!$||!Array.isArray($.services)||!$.services.length)&&(k.push(...a(p,b,$)),g+=1,g>=y))break}return k},i=await St();if(i&&i.days){const p=o(i);if(p.length){const f=s(i,p,e);if(f.length)return f}}const l=i&&Number.isInteger(i.year)&&Number.isInteger(i.monthIndex)?i:{year:t.getFullYear(),monthIndex:t.getMonth()};let c=l.year,d=l.monthIndex+1;d>11&&(d=0,c+=1);const u=await St(c,d);if(u&&u.days){const p=o(u);if(p.length){const f=s(u,p,e);if(f.length)return f}}return[]}const gr="https://azbyka.ru/wp-json/az/v1",yr=12e3;async function on(e){const t=new AbortController,n=setTimeout(()=>t.abort(),yr);try{const a=await fetch(`${gr}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);const r=await a.json();return!r||!r.html?null:{html:String(r.html),link:typeof r.link=="string"?r.link:null,title:typeof r.title=="string"?r.title:""}}catch(a){return console.warn(`[dataService] Азбука (${e}) недоступна:`,a),null}finally{clearTimeout(n)}}function br(){return on("bquote-of-day")}function vr(){return on("question-of-day")}function wr(){return on("term-of-day")}const kr="./images/common/hero.jpg",Sr="./images/common/hero_winter.jpg";function ga(e=ot()){return e?Sr:kr}const ie=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function $r(e){const t=typeof e=="string"?e.trim():"";return/^(#|\/|\.\/|https?:\/\/|mailto:|tel:)/i.test(t)?t:""}function Er(e){const t=typeof e=="string"?e.trim():"";return/^\.?\/?images\/[^?#]+$/i.test(t)&&!t.includes("..")?t:""}function $t(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const a=e.message?`<p class="info-message">${ie(e.message)}</p>`:"",r=Array.isArray(e.items)&&e.items.length?`<ul class="info-list">${e.items.map(b=>`<li>${ie(b)}</li>`).join("")}</ul>`:"",o=$r(e.actionHref),s=e.actionText||"Подробнее",i=/^https?:\/\//i.test(o),l=o?`<a class="info-btn info-btn--action" href="${ie(o)}"${i?' target="_blank" rel="noopener noreferrer"':""}>${ie(s)}</a>`:"",c=Er(e.image),d=c?`<a class="poster-link" href="${ie(c)}" target="_blank" rel="noopener" aria-label="Открыть афишу в полном размере"><img class="info-image" src="${ie(c)}" alt="${ie(e.imageAlt||e.title||"Объявление")}" loading="lazy" decoding="async"></a>`:"";n.innerHTML=`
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
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const u=n.querySelector(".modal-close"),p=n.querySelector(".info-ok"),f=n.querySelector(".info-btn--action"),y=n.querySelector(".info-image");y&&y.addEventListener("error",()=>{y.parentElement.remove(),n.querySelector(".info-modal").classList.remove("with-poster")},{once:!0});const k=document.activeElement;n.addEventListener("keydown",b=>{if(b.key==="Escape"&&g(),b.key!=="Tab")return;const $=n.querySelectorAll("button,a[href]"),m=$[$.length-1];b.shiftKey&&b.target===u&&(b.preventDefault(),m.focus()),!b.shiftKey&&b.target===m&&(b.preventDefault(),u.focus())}),setTimeout(()=>{n.classList.contains("active")&&u.focus({preventScroll:!0})},50);const g=()=>{var b;(b=e.onClose)==null||b.call(e),k!=null&&k.isConnected&&k.focus({preventScroll:!0}),n.classList.remove("active"),setTimeout(()=>n.remove(),300)};u.addEventListener("click",g),p.addEventListener("click",g),f&&f.addEventListener("click",g),n.addEventListener("click",b=>{b.target===n&&g()})}function An(e,t){return Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(e)?e+(t?"T23:59:59.999+03:00":"T00:00:00+03:00"):e)}function Je(e,t=Date.now()){return!!e&&e.enabled!==!1&&(!e.date||An(e.date,!1)<=t)&&(!e.until||An(e.until,!0)>=t)}const Z=(e,t)=>{const n=document.createElement(e);return t&&(n.textContent=t),n};function ya(e){$t({type:e.type||"announcement",title:e.title||"Объявление",message:e.message||e.text||e.short||"",items:e.items,image:e.image,imageAlt:e.title||"Объявление",buttonText:e.buttonText||"Понятно",thanksText:e.thanksText,actionText:e.actionText,actionHref:e.actionHref})}const vt=e=>e.id||e.title+e.message;function Ft(){try{const e=JSON.parse(localStorage.getItem("seen_announcements"));if(Array.isArray(e))return e}catch{}return[]}async function xr(){const e=document.getElementById("parish-feed");if(!e)return;const t=e.parentNode,n=e.nextSibling,a=window.matchMedia("(min-width: 768px)");let r=[],o=[],s=!1;const i=()=>document.querySelector("#hero-root .hero-inner");function l(g,b,$){if($==="announcement"){const v=Z("section");v.className="notice-stack",v.setAttribute("aria-label",g);for(const S of b){const h=Z("button");h.type="button",h.className="notice-pill",h.setAttribute("aria-haspopup","dialog");const x=S.title||S.date;x&&x!=="Объявление"&&h.append(Z("strong",x));const I=Z("span","→");I.setAttribute("aria-hidden","true"),h.append(Z("span","Объявление"),I),h.onclick=()=>{window.dispatchEvent(new CustomEvent("feed-read",{detail:S})),ya(S)},v.append(h)}return v}const m=Z("section");m.className="lit-card parish-feed-card parish-feed-card--"+$,m.append(Z("h2",g));for(const v of b){const S=Z("article");S.append(Z("h3",v.title||"Объявление")),v.date&&S.append(Z("small",v.date));const h=typeof v.image=="string"&&/^\.?\/?images\/[^?#]+$/i.test(v.image)&&!v.image.includes("..")?v.image:"",x=typeof v.short=="string"?v.short.trim():"",I=v.message||v.text||"",T=Array.isArray(v.items)&&v.items.length?v.items:null;if(h){const N=Z("img");N.src=h,N.alt=v.title||"Объявление",N.loading="lazy",S.append(N)}if(I?S.append(Z("p",I)):x&&S.append(Z("p",x)),T){const N=Z("ul");for(const D of T)N.append(Z("li",String(D)));S.append(N)}m.append(S)}return m}function c(){if(!s)return;e.replaceChildren();const g=new Set(Ft()),b=r.filter($=>!g.has(vt($)));b.length&&e.append(l("Объявления",b,"announcement")),o.length&&e.append(l("Новости прихода",o,"news"))}function d(){if(a.matches){const g=i();if(!g)return;const b=g.querySelector(".hero-service"),$=b?e.previousElementSibling===b:g.lastElementChild===e;(e.parentNode!==g||!$)&&(b?g.insertBefore(e,b.nextSibling):g.append(e)),e.className="parish-feed parish-feed--hero"}else e.parentNode!==t&&t.insertBefore(e,n),e.className="container parish-feed";c()}window.addEventListener("notices-changed",c),window.addEventListener("storage",g=>{(!g.key||g.key==="seen_announcements")&&c()}),document.addEventListener("hero:rendered",d),a.addEventListener?a.addEventListener("change",d):a.addListener&&a.addListener(d);const u=new Date().getFullYear(),[p,f,y]=await Promise.all([rn(),Mn(u),Mn(u-1)]),k=Date.now();r=p.filter(g=>Je(g,k)),setInterval(()=>{const g=p.filter(b=>Je(b));(g.length!==r.length||g.some((b,$)=>b!==r[$]))&&(r=g,c())},1e3),o=[...f,...y].filter(g=>g&&g.enabled!==!1&&(!g.date||Date.parse(g.date)<=k)).sort((g,b)=>String(b.date||"").localeCompare(String(g.date||""))).slice(0,10),s=!0,d()}const Tr=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`,Mr=Tr("M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4zM10 21h4");function Lr(){const e=document.createElement("button");e.className="notice-trigger",e.innerHTML=Mr+"<b></b>",document.querySelector(".header-actions").prepend(e);const t=document.createElement("dialog");t.className="inbox",t.setAttribute("aria-label","Уведомления"),t.innerHTML='<header><h2>Уведомления</h2><button aria-label="Закрыть">×</button></header><div></div><button class="mark">Отметить все прочитанными</button>',document.body.append(t),t.querySelector("header button").onclick=()=>t.close(),t.onclick=i=>{if(i.target===t){const l=t.getBoundingClientRect();(i.clientX<l.left||i.clientX>l.right||i.clientY<l.top||i.clientY>l.bottom)&&t.close()}};const n=t.querySelector(".mark");let a=[];window.addEventListener("feed-read",({detail:i})=>r([i]));function r(i){localStorage.setItem("seen_announcements",JSON.stringify([...new Set([...Ft(),...i.map(vt)])])),window.dispatchEvent(new Event("notices-changed")),o()}function o(){const i=a.filter(u=>Je(u)),l=Ft(),c=i.filter(u=>!l.includes(vt(u)));e.querySelector("b").textContent=c.length||"",e.title="Уведомления · "+c.length,e.setAttribute("aria-label",e.title);const d=t.querySelector("div");d.textContent=i.length?"":"Новых объявлений пока нет";for(const u of i){const p=document.createElement("button");p.className=c.includes(u)?"fresh":"";const f=document.createElement("strong");f.textContent=u.title||"Объявление",p.append(f,u.short||u.message||u.text||"Подробнее"),p.onclick=()=>{t.close(),r([u]),ya(u)},d.append(p)}n.hidden=!c.length,n.onclick=()=>r(c)}e.onclick=()=>{o(),t.showModal()},window.addEventListener("storage",o),document.addEventListener("visibilitychange",o);let s="";setInterval(()=>{const i=a.filter(l=>Je(l)).map(vt).join("|");i!==s&&(s=i,o())},1e3),rn().then(i=>{a=i,o()})}function Ar(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Cr(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function Cn(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let a=e==="dark"||!e&&t?"dark":"light";return n&&(a="light"),document.body.classList.toggle("dark-theme",a==="dark"),a}const Ir=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,Nr=`<img class="brand-symbol" src="${Ir}" alt="" aria-hidden="true">`,Rr=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#readings",page:"readings",label:"Чтения"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Dr=Rr.filter(e=>e.page!=="calendar");function _r(e){const t=document.getElementById(e);if(!t)return;Ar(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Nr}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Dr.map(r=>`<a href="${r.href}" data-page="${r.page}" class="${r.page==="home"?"active":""}">${r.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),a=r=>{const o=r==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};a(Cn()),n.addEventListener("click",()=>{a(Cr())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{a(Cn())})}function ba(e,t,n=""){const a="http://www.w3.org/2000/svg",r=document.createElementNS(a,"svg");n&&r.setAttribute("class",n),r.setAttribute("aria-hidden","true"),r.setAttribute("focusable","false");const o=document.createElementNS(a,"use");return o.setAttribute("href",`${e}#${t}`),r.appendChild(o),r}const sn=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,va=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,wa=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,qr=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,In=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,ka=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,Br=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${sn}</svg>`,Or=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Pr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Hr(e){const t=document.getElementById(e);if(!t)return;const n=ga();let a=[];try{a=await ma(3)}catch{a=[]}const r=h=>{const x=String(h.time||"").match(/(\d{1,2}):(\d{2})/),I=new Date(h.date);return I.setHours(x?+x[1]:0,x?+x[2]:0,0,0),I.getTime()},o=Date.now();let s=a.filter(h=>!h.cancelled&&r(h)>o);s.length||(s=a.filter(h=>!h.cancelled));const i=s[0]||a[0]||null,l=i?new Date(i.date).getTime():0,c=i?(s.length?s:a).filter(h=>new Date(h.date).getTime()===l):[],d=i?a.filter(h=>h.cancelled&&r(h)>o&&(new Date(h.date).getTime()===l||r(h)<=r(i))).slice(0,3):[],u=i,p=u?`${Or[u.date.getDay()]}, ${u.day} ${Pr[u.monthIndex]}`:"",f=h=>String(h!=null?h:"").replace(/[&<>"]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[x]),y=["вс","пн","вт","ср","чт","пт","сб"],k=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],g=h=>`<div class="note-time${h.cancelled?" is-cancelled":""}">${h.time||"—:—"}</div>
           <div class="note-type${h.cancelled?" is-cancelled":""}">${f(h.name)}${h.note?` <small class="note-note">${f(h.note)}</small>`:""}${h.cancelled?' <span class="svc-cancel-tag">отмена</span>':""}</div>`,b=h=>`<li class="note-service${h.cancelled?" is-cancelled":""}">
                       <span class="note-service-time">${h.time||"—:—"}</span>
                       <span class="note-service-name">${f(h.name)}</span>
                       ${h.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
                   </li>`,$=c.length===1?g(c[0]):`<ul class="note-services">${c.map(b).join("")}</ul>`,m=d.length?`<div class="hero-cancel">${d.map(h=>`<div class="hero-cancel-item"><s>${y[h.date.getDay()]} ${h.day} ${k[h.monthIndex]||""} · ${f(h.time||"")} ${f(h.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}</div>`:"";t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Br}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <div class="hero-actions"><a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a><a class="pill-button pill-button--ghost" href="#readings">Помолиться <span>›</span></a></div>

                ${u?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${ka}</span> Ближайшее богослужение</div>
                    <div class="note-date">${p}</div>
                    ${$}
                    ${m}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const v=t.querySelector(".hero");v&&jr(v,n);const S=t.querySelector(".hero h1");S&&Ur(S),document.dispatchEvent(new Event("hero:rendered"))}function jr(e,t){const n=o=>{const s=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${s}")`)},a=ga(!1);if(n(t),t===a)return;const r=new Image;r.onerror=()=>n(a),r.src=new URL(t,document.baseURI).href}function Ur(e){function t(){e.style.fontSize="";const r=e.parentElement,o=r?r.clientWidth:e.clientWidth;if(!o)return;let s=parseFloat(getComputedStyle(e).fontSize)||38,i=0;for(;e.scrollWidth>o+1&&s>12&&i<60;)s-=1,e.style.fontSize=s+"px",i++}t();let n=null;const a=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",a),window.addEventListener("orientationchange",a),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(a).observe(e.parentElement||e)}const Fr=new URL("./assets/icons/chram.png",document.baseURI).href,Be={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${sn}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Fr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},zr=[{href:"#home",page:"home",label:"Главная",icon:Be.home},{href:"#services",page:"services",label:"Службы",icon:Be.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:Be.calendar},{href:"#readings",page:"readings",label:"Чтения",icon:Be.readings},{href:"#church",page:"church",label:"О храме",icon:Be.about}],Vr=zr.filter(e=>e.page!=="calendar"),Yr=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"},{href:"#install",label:"Установить приложение"}],Wr=["gallery","install","contacts"];function Gr(){const e=(location.hash||"#home").slice(1)||"home";let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":t}function Kr(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${Yr.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Vr.map(i=>`
                <a href="${i.href}" data-page="${i.page}" class="${i.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${i.icon}</span>
                    <span class="mobile-nav-label">${i.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${Be.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),a=document.getElementById("mobileMoreBtn"),r=document.getElementById("mobileMoreBackdrop"),o=()=>{const i=n.classList.contains("open"),l=Wr.includes(Gr());a.classList.toggle("active",i||l),a.setAttribute("aria-expanded",String(i)),r&&r.classList.toggle("open",i)},s=()=>{n.classList.remove("open"),o()};a.addEventListener("click",()=>{n.classList.toggle("open"),o()}),r&&r.addEventListener("click",s),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",s)}),an().then(i=>{const l=i&&i.social&&i.social.vk;if(!l)return;const c=document.createElement("a");c.href=l,c.textContent="Группа ВКонтакте",c.target="_blank",c.rel="noopener noreferrer",c.addEventListener("click",s),n.appendChild(c)}).catch(()=>{}),window.addEventListener("hashchange",s),o()}function Xr(e,t={}){const n=document.getElementById(e);if(!n)return;const a=typeof t=="boolean"?t:!!t.compact,r=new Date().getHours();let o="Добро пожаловать";r>=5&&r<12?o="Доброе утро":r>=12&&r<18?o="Добрый день":o="Добрый вечер";const s=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],l=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],c=`${s.getDate()} ${l[s.getMonth()]}, ${i[s.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${a?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${c}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Qr=180,Zr=60,Jr="Храм Георгия Победоносца, Монино",eo="-//Храм Георгия Победоносца в Монино//Расписание//RU";function Ye(e){return String(e).padStart(2,"0")}function We(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function Nn(e){let t=0;for(const n of e){const a=n.codePointAt(0);a<=127?t+=1:a<=2047?t+=2:a<=65535?t+=3:t+=4}return t}function to(e){if(Nn(e)<=75)return e;const t=[];let n="",a=0;for(const r of e){const o=Nn(r);a+o>75&&n?(t.push(n),n=" "+r,a=1+o):(n+=r,a+=o)}return n&&t.push(n),t.join(`\r
`)}function wt(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+Ye(t.getUTCMonth()+1)+Ye(t.getUTCDate())+"T"+Ye(t.getUTCHours())+Ye(t.getUTCMinutes())+Ye(t.getUTCSeconds())+"Z"}function Ct(e,t,n,a){const r=String(a||"").match(/(\d{1,2}):(\d{2})/),o=r?parseInt(r[1],10):0,s=r?parseInt(r[2],10):0,i=Date.UTC(e,t,n,o,s,0,0)-Qr*60*1e3;return new Date(i)}function Ke(e){const t=nn(e),n=t.match(/(\d{1,2}:\d{2})/),a=n?n[1]:"",r=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:a,name:r}}function Rn(e,t,n,a,r={}){const o=Date.now(),s=r.onlyFuture!==!1;return(Array.isArray(a)?a:[]).filter(i=>!we(i)).map((i,l)=>{const{time:c,name:d}=Ke(i),u=Ct(e,t,n,c);return{year:e,monthIndex:t,day:n,time:c,name:d,index:l,location:r.location,description:r.description,_startMs:u.getTime()}}).filter(i=>!s||i._startMs>o).map(({_startMs:i,...l})=>l)}function no(e,t,n){const a=e.time||"",r=e.name||"Богослужение",o=e.location||Jr,s=Ct(e.year,e.monthIndex,e.day,a),i=new Date(s.getTime()+Zr*60*1e3),l=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${wt(s).replace(/Z$/,"")}-${l}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${wt(s)}`,`DTEND:${wt(i)}`,`SUMMARY:${We(r)}`,`DESCRIPTION:${We(e.description||r)}`,`LOCATION:${We(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${We(r)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${We(r)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function zt(e,t={}){const n=t.now instanceof Date?t.now:new Date,a=wt(n),r=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${eo}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((s,i)=>{Ct(s.year,s.monthIndex,s.day,s.time||"").getTime()<=r||o.push(...no(s,a,i))}),o.push("END:VCALENDAR"),o.map(to).join(`\r
`)+`\r
`}function ao(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const Sa=112,$a=72,Ea=89,xa=115;let qt;function ro(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let a=0;a<8;a++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function oo(e){let t=-1;qt||(qt=ro());for(let n=0;n<e.length;n++)t=qt[(t^e[n])&255]^t>>>8;return t^-1}function so(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===Sa&&e[n-2]===$a&&e[n-1]===Ea&&e[n]===xa)return n-3;return 0}function io(e,t,n=!1){const a=new Uint8Array(13);t*=39.3701,a[0]=Sa,a[1]=$a,a[2]=Ea,a[3]=xa,a[4]=t>>>24,a[5]=t>>>16,a[6]=t>>>8,a[7]=t&255,a[8]=a[4],a[9]=a[5],a[10]=a[6],a[11]=a[7],a[12]=1;const r=oo(a),o=new Uint8Array(4);if(o[0]=r>>>24,o[1]=r>>>16,o[2]=r>>>8,o[3]=r&255,n){const s=so(e);return e.set(a,s),e.set(o,s+13),e}else{const s=new Uint8Array(4);s[0]=0,s[1]=0,s[2]=0,s[3]=9;const i=new Uint8Array(54);return i.set(e,0),i.set(s,33),i.set(a,37),i.set(o,50),i}}const Ta="[modern-screenshot]",Le=typeof window!="undefined",lo=Le&&"Worker"in window,co=Le&&"atob"in window;var da;const ln=Le?(da=window.navigator)==null?void 0:da.userAgent:"",Ma=ln.includes("Chrome"),Et=ln.includes("AppleWebKit")&&!Ma,cn=ln.includes("Firefox"),uo=e=>e&&"__CONTEXT__"in e,fo=e=>e.constructor.name==="CSSFontFaceRule",po=e=>e.constructor.name==="CSSImportRule",ho=e=>e.constructor.name==="CSSLayerBlockRule",ce=e=>e.nodeType===1,st=e=>typeof e.className=="object",La=e=>e.tagName==="image",mo=e=>e.tagName==="use",et=e=>ce(e)&&typeof e.style!="undefined"&&!st(e),go=e=>e.nodeType===8,yo=e=>e.nodeType===3,Ue=e=>e.tagName==="IMG",It=e=>e.tagName==="VIDEO",bo=e=>e.tagName==="CANVAS",vo=e=>e.tagName==="TEXTAREA",wo=e=>e.tagName==="INPUT",ko=e=>e.tagName==="STYLE",So=e=>e.tagName==="SCRIPT",$o=e=>e.tagName==="SELECT",Eo=e=>e.tagName==="SLOT",xo=e=>e.tagName==="IFRAME",To=(...e)=>console.warn(Ta,...e);function Mo(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const Vt=e=>e.startsWith("data:");function Aa(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(Le&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!Le)return e;const n=Nt().implementation.createHTMLDocument(),a=n.createElement("base"),r=n.createElement("a");return n.head.appendChild(a),n.body.appendChild(r),t&&(a.href=t),r.href=e,r.href}function Nt(e){var t;return(t=e&&ce(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Rt="http://www.w3.org/2000/svg";function Lo(e,t,n){const a=Nt(n).createElementNS(Rt,"svg");return a.setAttributeNS(null,"width",e.toString()),a.setAttributeNS(null,"height",t.toString()),a.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),a}function Ao(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function Co(e,t="image/png",n=1){try{return await new Promise((a,r)=>{e.toBlob(o=>{o?a(o):r(new Error("Blob is null"))},t,n)})}catch(a){if(co)return Io(e.toDataURL(t,n));throw a}}function Io(e){var i,l;const[t,n]=e.split(","),a=(l=(i=t.match(/data:(.+);/))==null?void 0:i[1])!=null?l:void 0,r=window.atob(n),o=r.length,s=new Uint8Array(o);for(let c=0;c<o;c+=1)s[c]=r.charCodeAt(c);return new Blob([s],{type:a})}function Ca(e,t){return new Promise((n,a)=>{const r=new FileReader;r.onload=()=>n(r.result),r.onerror=()=>a(r.error),r.onabort=()=>a(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?r.readAsDataURL(e):t==="arrayBuffer"&&r.readAsArrayBuffer(e)})}const No=e=>Ca(e,"dataUrl"),Ro=e=>Ca(e,"arrayBuffer");function Pe(e,t){const n=Nt(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function tt(e,t){return new Promise(n=>{const{timeout:a,ownerDocument:r,onError:o,onWarn:s}=t!=null?t:{},i=typeof e=="string"?Pe(e,Nt(r)):e;let l=null,c=null;function d(){n(i),l&&clearTimeout(l),c==null||c()}if(a&&(l=setTimeout(d,a)),It(i)){const u=i.currentSrc||i.src;if(!u)return i.poster?tt(i.poster,t).then(n):d();if(i.readyState>=2)return d();const p=d,f=y=>{s==null||s("Failed video load",u,y),o==null||o(y),d()};c=()=>{i.removeEventListener("loadeddata",p),i.removeEventListener("error",f)},i.addEventListener("loadeddata",p,{once:!0}),i.addEventListener("error",f,{once:!0})}else{const u=La(i)?i.href.baseVal:i.currentSrc||i.src;if(!u)return d();const p=async()=>{if(Ue(i)&&"decode"in i)try{await i.decode()}catch(y){s==null||s("Failed to decode image, trying to render anyway",i.dataset.originalSrc||u,y)}d()},f=y=>{s==null||s("Failed image load",i.dataset.originalSrc||u,y),d()};if(Ue(i)&&i.complete)return p();c=()=>{i.removeEventListener("load",p),i.removeEventListener("error",f)},i.addEventListener("load",p,{once:!0}),i.addEventListener("error",f,{once:!0})}})}async function Do(e,t){et(e)&&(Ue(e)||It(e)?await tt(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(a=>tt(a,t)))))}const Ia=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function Na(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let Dn=0;function _o(e){const t=`${Ta}[#${Dn}]`;return Dn++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&To(...n)}}function qo(e){return{cache:e?"no-cache":"force-cache"}}async function dn(e,t){return uo(e)?e:Bo(e,{...t,autoDestruct:!0})}async function Bo(e,t){var f,y,k,g,b;const{scale:n=1,workerUrl:a,workerNumber:r=1}=t||{},o=!!(t!=null&&t.debug),s=(f=t==null?void 0:t.features)!=null?f:!0,i=(y=e.ownerDocument)!=null?y:Le?window.document:void 0,l=(g=(k=e.ownerDocument)==null?void 0:k.defaultView)!=null?g:Le?window:void 0,c=new Map,d={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:qo((b=t==null?void 0:t.fetch)==null?void 0:b.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:r,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:_o(o),node:e,ownerDocument:i,ownerWindow:l,dpi:n===1?null:96*n,svgStyleElement:Ra(i),svgDefsElement:i==null?void 0:i.createElementNS(Rt,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:lo&&a&&r?r:0})].map(()=>{try{const $=new Worker(a);return $.onmessage=async m=>{var h,x,I,T;const{url:v,result:S}=m.data;S?(x=(h=c.get(v))==null?void 0:h.resolve)==null||x.call(h,S):(T=(I=c.get(v))==null?void 0:I.reject)==null||T.call(I,new Error(`Error receiving message from worker: ${v}`))},$.onmessageerror=m=>{var S,h;const{url:v}=m.data;(h=(S=c.get(v))==null?void 0:S.reject)==null||h.call(S,new Error(`Error receiving message from worker: ${v}`))},$}catch($){return d.log.warn("Failed to new Worker",$),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[Mo(i)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:c,drawImageCount:0,tasks:[],features:s,isEnable:$=>{var m,v;return $==="restoreScrollPosition"?typeof s=="boolean"?!1:(m=s[$])!=null?m:!1:typeof s=="boolean"?s:(v=s[$])!=null?v:!0},shadowRoots:[]};d.log.time("wait until load"),await Do(e,{timeout:d.timeout,onWarn:d.log.warn}),d.log.timeEnd("wait until load");const{width:u,height:p}=Oo(e,d);return d.width=u,d.height=p,d}function Ra(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function Oo(e,t){let{width:n,height:a}=t;if(ce(e)&&(!n||!a)){const r=e.getBoundingClientRect();n=n||r.width||Number(e.getAttribute("width"))||0,a=a||r.height||Number(e.getAttribute("height"))||0}return{width:n,height:a}}async function Po(e,t){const{log:n,timeout:a,drawImageCount:r,drawImageInterval:o}=t;n.time("image to canvas");const s=await tt(e,{timeout:a,onWarn:t.log.warn}),{canvas:i,context2d:l}=Ho(e.ownerDocument,t),c=()=>{try{l==null||l.drawImage(s,0,0,i.width,i.height)}catch(d){t.log.warn("Failed to drawImage",d)}};if(c(),t.isEnable("fixSvgXmlDecode"))for(let d=0;d<r;d++)await new Promise(u=>{setTimeout(()=>{l==null||l.clearRect(0,0,i.width,i.height),c(),u()},d+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),i}function Ho(e,t){const{width:n,height:a,scale:r,backgroundColor:o,maximumCanvasSize:s}=t,i=e.createElement("canvas");i.width=Math.floor(n*r),i.height=Math.floor(a*r),i.style.width=`${n}px`,i.style.height=`${a}px`,s&&(i.width>s||i.height>s)&&(i.width>s&&i.height>s?i.width>i.height?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s):i.width>s?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s));const l=i.getContext("2d");return l&&o&&(l.fillStyle=o,l.fillRect(0,0,i.width,i.height)),{canvas:i,context2d:l}}function Da(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return Pe(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),a=e.getContext("2d"),r=n.getContext("2d");try{return a&&r&&r.putImageData(a.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function jo(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return un(e.contentDocument.documentElement,t)}catch(a){t.log.warn("Failed to clone iframe",a)}return e.cloneNode(!1)}function Uo(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function Fo(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return Pe(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const a=n.ownerDocument;if(a){let r=!0;if(await tt(n,{onError:()=>r=!1,onWarn:t.log.warn}),!r)return e.poster?Pe(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(s=>{n.addEventListener("seeked",s,{once:!0})});const o=a.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const s=o.getContext("2d");s&&s.drawImage(n,0,0,o.width,o.height)}catch(s){return t.log.warn("Failed to clone video",s),e.poster?Pe(e.poster,e.ownerDocument):n}return Da(o,t)}return n}function zo(e,t){return bo(e)?Da(e,t):xo(e)?jo(e,t):Ue(e)?Uo(e):It(e)?Fo(e,t):e.cloneNode(!1)}function Vo(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${Ia()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(a){e.log.warn("Failed to getSandBox",a)}}return t}const Yo=["width","height","-webkit-text-fill-color"],Wo=["stroke","fill"];function _a(e,t,n){const{defaultComputedStyles:a}=n,r=e.nodeName.toLowerCase(),o=st(e)&&r!=="svg",s=o?Wo.map(k=>[k,e.getAttribute(k)]).filter(([,k])=>k!==null):[],i=[o&&"svg",r,s.map((k,g)=>`${k}=${g}`).join(","),t].filter(Boolean).join(":");if(a.has(i))return a.get(i);const l=Vo(n),c=l==null?void 0:l.contentWindow;if(!c)return new Map;const d=c==null?void 0:c.document;let u,p;o?(u=d.createElementNS(Rt,"svg"),p=u.ownerDocument.createElementNS(u.namespaceURI,r),s.forEach(([k,g])=>{p.setAttributeNS(null,k,g)}),u.appendChild(p)):u=p=d.createElement(r),p.textContent=" ",d.body.appendChild(u);const f=c.getComputedStyle(p,t),y=new Map;for(let k=f.length,g=0;g<k;g++){const b=f.item(g);Yo.includes(b)||y.set(b,f.getPropertyValue(b))}return d.body.removeChild(u),a.set(i,y),y}function qa(e,t,n){var i;const a=new Map,r=[],o=new Map;if(n)for(const l of n)s(l);else for(let l=e.length,c=0;c<l;c++){const d=e.item(c);s(d)}for(let l=r.length,c=0;c<l;c++)(i=o.get(r[c]))==null||i.forEach((d,u)=>a.set(u,d));function s(l){const c=e.getPropertyValue(l),d=e.getPropertyPriority(l),u=l.lastIndexOf("-"),p=u>-1?l.substring(0,u):void 0;if(p){let f=o.get(p);f||(f=new Map,o.set(p,f)),f.set(l,[c,d])}t.get(l)===c&&!d||(p?r.push(p):a.set(l,[c,d]))}return a}function Go(e,t,n,a){var u,p,f,y;const{ownerWindow:r,includeStyleProperties:o,currentParentNodeStyle:s}=a,i=t.style,l=r.getComputedStyle(e),c=_a(e,null,a);s==null||s.forEach((k,g)=>{c.delete(g)});const d=qa(l,c,o);d.delete("transition-property"),d.delete("all"),d.delete("d"),d.delete("content"),n&&(d.delete("position"),d.delete("margin-top"),d.delete("margin-right"),d.delete("margin-bottom"),d.delete("margin-left"),d.delete("margin-block-start"),d.delete("margin-block-end"),d.delete("margin-inline-start"),d.delete("margin-inline-end"),d.set("box-sizing",["border-box",""])),((u=d.get("background-clip"))==null?void 0:u[0])==="text"&&t.classList.add("______background-clip--text"),Ma&&(d.has("font-kerning")||d.set("font-kerning",["normal",""]),(((p=d.get("overflow-x"))==null?void 0:p[0])==="hidden"||((f=d.get("overflow-y"))==null?void 0:f[0])==="hidden")&&((y=d.get("text-overflow"))==null?void 0:y[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&d.set("text-overflow",["clip",""]));for(let k=i.length,g=0;g<k;g++)i.removeProperty(i.item(g));return d.forEach(([k,g],b)=>{i.setProperty(b,k,g)}),d}function Ko(e,t){(vo(e)||wo(e)||$o(e))&&t.setAttribute("value",e.value)}const Xo=["::before","::after"],Qo=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function Zo(e,t,n,a,r){const{ownerWindow:o,svgStyleElement:s,svgStyles:i,currentNodeStyle:l}=a;if(!s||!o)return;function c(d){var m;const u=o.getComputedStyle(e,d);let p=u.getPropertyValue("content");if(!p||p==="none")return;r==null||r(p),p=p.replace(/(')|(")|(counter\(.+\))/g,"");const f=[Ia()],y=_a(e,d,a);l==null||l.forEach((v,S)=>{y.delete(S)});const k=qa(u,y,a.includeStyleProperties);k.delete("content"),k.delete("-webkit-locale"),((m=k.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text");const g=[`content: '${p}';`];if(k.forEach(([v,S],h)=>{g.push(`${h}: ${v}${S?" !important":""};`)}),g.length===1)return;try{t.className=[t.className,...f].join(" ")}catch(v){a.log.warn("Failed to copyPseudoClass",v);return}const b=g.join(`
  `);let $=i.get(b);$||($=[],i.set(b,$)),$.push(`.${f[0]}${d}`)}Xo.forEach(c),n&&Qo.forEach(c)}const _n=new Set(["symbol"]);async function qn(e,t,n,a,r){if(ce(n)&&(ko(n)||So(n))||a.filter&&!a.filter(n))return;_n.has(t.nodeName)||_n.has(n.nodeName)?a.currentParentNodeStyle=void 0:a.currentParentNodeStyle=a.currentNodeStyle;const o=await un(n,a,!1,r);a.isEnable("restoreScrollPosition")&&Jo(e,o),t.appendChild(o)}async function Bn(e,t,n,a){var o;let r=e.firstChild;ce(e)&&e.shadowRoot&&(r=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let s=r;s;s=s.nextSibling)if(!go(s))if(ce(s)&&Eo(s)&&typeof s.assignedNodes=="function"){const i=s.assignedNodes();for(let l=0;l<i.length;l++)await qn(e,t,i[l],n,a)}else await qn(e,t,s,n,a)}function Jo(e,t){if(!et(e)||!et(t))return;const{scrollTop:n,scrollLeft:a}=e;if(!n&&!a)return;const{transform:r}=t.style,o=new DOMMatrix(r),{a:s,b:i,c:l,d:c}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-a,-n),o.a=s,o.b=i,o.c=l,o.d=c,t.style.transform=o.toString()}function es(e,t){const{backgroundColor:n,width:a,height:r,style:o}=t,s=e.style;if(n&&s.setProperty("background-color",n,"important"),a&&s.setProperty("width",`${a}px`,"important"),r&&s.setProperty("height",`${r}px`,"important"),o)for(const i in o)s[i]=o[i]}const ts=/^[\w-:]+$/;async function un(e,t,n=!1,a){var c,d,u,p;const{ownerDocument:r,ownerWindow:o,fontFamilies:s,onCloneEachNode:i}=t;if(r&&yo(e))return a&&/\S/.test(e.data)&&a(e.data),r.createTextNode(e.data);if(r&&o&&ce(e)&&(et(e)||st(e))){const f=await zo(e,t);if(t.isEnable("removeAbnormalAttributes")){const m=f.getAttributeNames();for(let v=m.length,S=0;S<v;S++){const h=m[S];ts.test(h)||f.removeAttribute(h)}}const y=t.currentNodeStyle=Go(e,f,n,t);n&&es(f,t);let k=!1;if(t.isEnable("copyScrollbar")){const m=[(c=y.get("overflow-x"))==null?void 0:c[0],(d=y.get("overflow-y"))==null?void 0:d[0]];k=m.includes("scroll")||(m.includes("auto")||m.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const g=(u=y.get("text-transform"))==null?void 0:u[0],b=Na((p=y.get("font-family"))==null?void 0:p[0]),$=b?m=>{g==="uppercase"?m=m.toUpperCase():g==="lowercase"?m=m.toLowerCase():g==="capitalize"&&(m=m[0].toUpperCase()+m.substring(1)),b.forEach(v=>{let S=s.get(v);S||s.set(v,S=new Set),m.split("").forEach(h=>S.add(h))})}:void 0;return Zo(e,f,k,t,$),Ko(e,f),It(e)||await Bn(e,f,t,$),await(i==null?void 0:i(f)),f}const l=e.cloneNode(!1);return await Bn(e,l,t),await(i==null?void 0:i(l)),l}function ns(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function as(e){const{url:t,timeout:n,responseType:a,...r}=e,o=new AbortController,s=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...r}).then(i=>{if(!i.ok)throw new Error("Failed fetch, not 2xx response",{cause:i});switch(a){case"arrayBuffer":return i.arrayBuffer();case"dataUrl":return i.blob().then(No);default:return i.text()}}).finally(()=>clearTimeout(s))}function nt(e,t){const{url:n,requestType:a="text",responseType:r="text",imageDom:o}=t;let s=n;const{timeout:i,acceptOfImage:l,requests:c,fetchFn:d,fetch:{requestInit:u,bypassingCache:p,placeholderImage:f},font:y,workers:k,fontFamilies:g}=e;a==="image"&&(Et||cn)&&e.drawImageCount++;let b=c.get(n);if(!b){p&&p instanceof RegExp&&p.test(s)&&(s+=(/\?/.test(s)?"&":"?")+new Date().getTime());const $=a.startsWith("font")&&y&&y.minify,m=new Set;$&&a.split(";")[1].split(",").forEach(x=>{g.has(x)&&g.get(x).forEach(I=>m.add(I))});const v=$&&m.size,S={url:s,timeout:i,responseType:v?"arrayBuffer":r,headers:a==="image"?{accept:l}:void 0,...u};b={type:a,resolve:void 0,reject:void 0,response:null},b.response=(async()=>{if(d&&a==="image"){const h=await d(n);if(h)return h}return!Et&&n.startsWith("http")&&k.length?new Promise((h,x)=>{k[c.size&k.length-1].postMessage({rawUrl:n,...S}),b.resolve=h,b.reject=x}):as(S)})().catch(h=>{if(c.delete(n),a==="image"&&f)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",s),typeof f=="string"?f:f(o);throw h}),c.set(n,b)}return b.response}async function Ba(e,t,n,a){if(!Oa(e))return e;for(const[r,o]of rs(e,t))try{const s=await nt(n,{url:o,requestType:a?"image":"text",responseType:"dataUrl"});e=e.replace(os(r),`$1${s}$3`)}catch(s){n.log.warn("Failed to fetch css data url",r,s)}return e}function Oa(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const Pa=/url\((['"]?)([^'"]+?)\1\)/g;function rs(e,t){const n=[];return e.replace(Pa,(a,r,o)=>(n.push([o,Aa(o,t)]),a)),n.filter(([a])=>!Vt(a))}function os(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const ss=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function is(e,t){return ss.map(n=>{const a=e.getPropertyValue(n);return!a||a==="none"?null:((Et||cn)&&t.drawImageCount++,Ba(a,null,t,!0).then(r=>{!r||a===r||e.setProperty(n,r,e.getPropertyPriority(n))}))}).filter(Boolean)}function ls(e,t){if(Ue(e)){const n=e.currentSrc||e.src;if(!Vt(n))return[nt(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(a=>{a&&(e.srcset="",e.dataset.originalSrc=n,e.src=a||"")})];(Et||cn)&&t.drawImageCount++}else if(st(e)&&!Vt(e.href.baseVal)){const n=e.href.baseVal;return[nt(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(a=>{a&&(e.dataset.originalSrc=n,e.href.baseVal=a||"")})]}return[]}function cs(e,t){var i;const{ownerDocument:n,svgDefsElement:a}=t,r=(i=e.getAttribute("href"))!=null?i:e.getAttribute("xlink:href");if(!r)return[];const[o,s]=r.split("#");if(s){const l=`#${s}`,c=t.shadowRoots.reduce((d,u)=>d!=null?d:u.querySelector(`svg ${l}`),n==null?void 0:n.querySelector(`svg ${l}`));if(o&&e.setAttribute("href",l),a!=null&&a.querySelector(l))return[];if(c)return a==null||a.appendChild(c.cloneNode(!0)),[];if(o)return[nt(t,{url:o,responseType:"text"}).then(d=>{a==null||a.insertAdjacentHTML("beforeend",d)})]}return[]}function Ha(e,t){const{tasks:n}=t;ce(e)&&((Ue(e)||La(e))&&n.push(...ls(e,t)),mo(e)&&n.push(...cs(e,t))),et(e)&&n.push(...is(e.style,t)),e.childNodes.forEach(a=>{Ha(a,t)})}async function ds(e,t){const{ownerDocument:n,svgStyleElement:a,fontFamilies:r,fontCssTexts:o,tasks:s,font:i}=t;if(!(!n||!a||!r.size))if(i&&i.cssText){const l=Pn(i.cssText,t);a.appendChild(n.createTextNode(`${l}
`))}else{const l=Array.from(n.styleSheets).filter(f=>{try{return"cssRules"in f&&!!f.cssRules.length}catch(y){return t.log.warn(`Error while reading CSS rules from ${f.href}`,y),!1}}),c=n.implementation.createHTMLDocument(""),d=c.createElement("style");c.head.appendChild(d);const u=d.sheet;await Promise.all(l.flatMap(f=>Array.from(f.cssRules).map(async y=>{if(po(y)){const k=y.href;let g="";try{g=await nt(t,{url:k,requestType:"text",responseType:"text"})}catch($){t.log.warn(`Error fetch remote css import from ${k}`,$)}const b=g.replace(Pa,($,m,v)=>$.replace(v,Aa(v,k)));for(const $ of fs(b))try{u.insertRule($,u.cssRules.length)}catch(m){t.log.warn("Error inserting rule from remote css import",{rule:$,error:m})}}}))),u.cssRules.length&&l.push(u);const p=[];l.forEach(f=>{Yt(f.cssRules,p)}),p.filter(f=>{var y;return fo(f)&&Oa(f.style.getPropertyValue("src"))&&((y=Na(f.style.getPropertyValue("font-family")))==null?void 0:y.some(k=>r.has(k)))}).forEach(f=>{const y=f,k=o.get(y.cssText);k?a.appendChild(n.createTextNode(`${k}
`)):s.push(Ba(y.cssText,y.parentStyleSheet?y.parentStyleSheet.href:null,t).then(g=>{g=Pn(g,t),o.set(y.cssText,g),a.appendChild(n.createTextNode(`${g}
`))}))})}}const us=/(\/\*[\s\S]*?\*\/)/g,On=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function fs(e){if(e==null)return[];const t=[];let n=e.replace(us,"");for(;;){const o=On.exec(n);if(!o)break;t.push(o[0])}n=n.replace(On,"");const a=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,r=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=a.exec(n);if(o)r.lastIndex=a.lastIndex;else if(o=r.exec(n),o)a.lastIndex=r.lastIndex;else break;t.push(o[0])}return t}const ps=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,hs=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Pn(e,t){const{font:n}=t,a=n?n==null?void 0:n.preferredFormat:void 0;return a?e.replace(hs,r=>{for(;;){const[o,,s]=ps.exec(r)||[];if(!s)return"";if(s===a)return`src: ${o};`}}):e}function Yt(e,t=[]){for(const n of Array.from(e))ho(n)?t.push(...Yt(n.cssRules)):"cssRules"in n?Yt(n.cssRules,t):t.push(n);return t}const ms=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function gs(e){return ms.test(e.innerHTML)}async function ys(e,t){const n=await dn(e,t);if(ce(n.node)&&st(n.node)&&!gs(n.node))return n.node;const{ownerDocument:a,log:r,tasks:o,svgStyleElement:s,svgDefsElement:i,svgStyles:l,font:c,progress:d,autoDestruct:u,onCloneNode:p,onEmbedNode:f,onCreateForeignObjectSvg:y}=n;r.time("clone node");const k=await un(n.node,n,!0);if(s&&a){let v="";l.forEach((S,h)=>{v+=`${S.join(`,
`)} {
  ${h}
}
`}),s.appendChild(a.createTextNode(v))}r.timeEnd("clone node"),await(p==null?void 0:p(k)),c!==!1&&ce(k)&&(r.time("embed web font"),await ds(k,n),r.timeEnd("embed web font")),r.time("embed node"),Ha(k,n);const g=o.length;let b=0;const $=async()=>{for(;;){const v=o.pop();if(!v)break;try{await v}catch(S){n.log.warn("Failed to run task",S)}d==null||d(++b,g)}};d==null||d(b,g),await Promise.all([...Array.from({length:4})].map($)),r.timeEnd("embed node"),await(f==null?void 0:f(k));const m=bs(k,n);return i&&m.insertBefore(i,m.children[0]),s&&m.insertBefore(s,m.children[0]),u&&ns(n),await(y==null?void 0:y(m)),m}function bs(e,t){const{width:n,height:a}=t,r=Lo(n,a,e.ownerDocument),o=r.ownerDocument.createElementNS(r.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),r.appendChild(o),r}async function vs(e,t){var s;const n=await dn(e,t),a=await ys(n),r=Ao(a,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=Ra(n.ownerDocument),n.svgDefsElement=(s=n.ownerDocument)==null?void 0:s.createElementNS(Rt,"defs"),n.svgStyles.clear());const o=Pe(r,a.ownerDocument);return await Po(o,n)}async function ws(e,t){const n=await dn(e,t),{log:a,type:r,quality:o,dpi:s}=n,i=await vs(n);a.time("canvas to blob");const l=await Co(i,r,o);if(["image/png","image/jpeg"].includes(r)&&s){const c=await Ro(l.slice(0,33));let d=new Uint8Array(c);return r==="image/png"?d=io(d,s):r==="image/jpeg"&&(d=ao(d,s)),a.timeEnd("canvas to blob"),new Blob([d,l.slice(33)],{type:r})}return a.timeEnd("canvas to blob"),l}let ne=null,Hn=null;function te(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!ne||!document.body.contains(ne))&&(ne=document.createElement("div"),ne.id="app-toast",ne.className="app-toast",ne.setAttribute("role","status"),ne.setAttribute("aria-live","polite"),document.body.appendChild(ne)),ne.textContent=n,ne.offsetWidth,ne.classList.add("visible"),clearTimeout(Hn),Hn=setTimeout(()=>{ne&&ne.classList.remove("visible")},t))}function Wt(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function ks(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function Ss(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const a=e.getBoundingClientRect(),r=Math.max(1,Math.round(a.width||e.offsetWidth||0)),o=Math.max(1,Math.round(a.height||e.offsetHeight||0)),i=await ws(e,{width:r,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),l=new File([i],t,{type:"image/png"});return{blob:i,file:l}}function ja(e,t){const n=URL.createObjectURL(e),a=document.createElement("a");a.href=n,a.download=t,a.rel="noopener",a.style.display="none",document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Gt(e,{title:t="",text:n="",downloadName:a}={}){const r=a||e.name||"file";if(ks())try{const s=await e.text(),l=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(s);return window.location.href=l,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(ja(e,r),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function $s(e,t,{title:n="",text:a="",downloadName:r}={}){const o=r||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:a}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return ja(t,o),"downloaded"}catch{return"failed"}}function Kt(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const a=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];a&&te(a)}function Es(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&te(n)}let pt=null;function Xt(e={}){return pt&&pt(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const a=e.title||"Добавить в календарь?",r=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",s=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${a}</div>
                <p class="ics-confirm-text">${r}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${s}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let i=!1;const l=u=>{i||(i=!0,pt=null,n.classList.remove("visible"),document.removeEventListener("keydown",c),setTimeout(()=>n.remove(),200),t(u))},c=u=>{u.key==="Escape"?l(!1):u.key==="Enter"&&(u.preventDefault(),l(!0))};pt=l,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>l(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>l(!1)),n.addEventListener("click",u=>{u.target===n&&l(!1)}),document.addEventListener("keydown",c);const d=n.querySelector(".ics-confirm-ok");d&&d.focus()})}const xs=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],ht=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Ts=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Ms=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],fe=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),fn=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,Ls=fn("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),As=fn("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),Cs=fn("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),De=()=>new Date(Date.now()+108e5),jn=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},Is=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function Un(e){return!Array.isArray(e)||!e.length?[]:Is.filter(t=>e.some(n=>!we(n)&&t.re.test(At(n))))}const Ns='<svg aria-hidden="true" viewBox="0 0 42 50">'+sn+"</svg>";async function Rs(e,t,n,a=St){var Ie,Ne,ye;const r=document.getElementById(e);if(!r)return;const o={year:De().getUTCFullYear(),month:De().getUTCMonth()};let s,i,l=0,c=!1,d=!0,u=jn()?"month":"days",p=!1;try{localStorage.getItem("parish.view")==="month"&&(u="month")}catch{}r.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${As}По дням</button>
            <button data-act="month">${Cs}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${In}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const f=r.querySelector("#calendar-content"),y=r.querySelector("[data-act=export]"),k=r.querySelector(".pc-memo"),g=()=>new Date(o.year,o.month+1,0).getDate(),b=w=>new Date(o.year,o.month,w).getDay(),$=()=>{const w=De();return o.year===w.getUTCFullYear()&&o.month===w.getUTCMonth()?w.getUTCDate():0},m=()=>Object.keys((s==null?void 0:s.days)||{}).map(Number).filter(w=>{var L,C;return w>=1&&w<=g()&&((C=(L=s.days[w])==null?void 0:L.services)==null?void 0:C.length)}).sort((w,L)=>w-L),v=()=>m().find(w=>x(w,s.days[w].services)),S=w=>w+" "+Ts[o.month];function h(w){return String(w).padStart(2,"0")}function x(w,L){if(!Array.isArray(L)||!L.length)return!1;const C=Date.now();return L.some(_=>{if(we(_))return!1;const{time:F}=Ke(_);return Ct(o.year,o.month,w,F).getTime()>C})}function I(){return!s||!s.days?!1:Object.keys(s.days).some(w=>{const L=s.days[w];return L&&x(Number(w),L.services)})}function T(){return m().flatMap(w=>Rn(o.year,o.month,w,(s.days[w].services||[]).filter(L=>!we(L))))}async function N(w,L){const C=s&&s.days?s.days[w]:null;if(!C||!Array.isArray(C.services)||!C.services.length)return;const _=Rn(o.year,o.month,w,C.services);if(!(!_.length||!await Xt())){L&&(L.disabled=!0);try{const H=zt(_),V=`sluzhba-${o.year}-${h(o.month+1)}-${h(w)}.ics`,j=Wt(H,V),K=await Gt(j,{title:"Богослужение",text:"Богослужение",downloadName:V});Kt(K,{calendar:!0})}catch(H){console.error("[Calendar] Не удалось собрать .ics дня:",H),te("Не удалось сохранить файл")}finally{L&&(L.disabled=!1)}}}async function D(){const w=T();if(!(!w.length||!await Xt())){y&&(y.disabled=!0);try{const C=zt(w),_=`raspisanie-${o.year}-${h(o.month+1)}.ics`,F=Wt(C,_),H=await Gt(F,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:_});Kt(H,{calendar:!0})}catch(C){console.error("[Calendar] Не удалось собрать .ics месяца:",C),te("Не удалось сохранить файл")}finally{y&&(y.disabled=!I())}}}async function M(w=0,L=0){const C=new Date(o.year,o.month+w,1);o.month=C.getMonth(),o.year=C.getFullYear();const _=++l;s=null,p=!1,c=!1,r.querySelector("h2").textContent=Ms[o.month]+" "+o.year,k.innerHTML="",me(!0);try{const H=await a(o.year,o.month,!0);if(_!==l)return;s=H}catch{if(_!==l)return;p=!0}i=L||$()&&v()||$()||m()[0]||1;const F=(s==null?void 0:s.month_notes)||[];F.length&&(k.innerHTML="<h3>Прихожанам на заметку</h3><div>"+F.map(H=>`<p>${/пост\b|пост\s/i.test(H)?Ns:ka}<span>${fe(H).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),me()}function z(w){var C;const L=w+(7-b(w))%7;return((C=s.weeks)==null?void 0:C[L])||""}function W(w){return w.length?w.map(L=>{const{time:C,name:_}=Ke(L),F=we(L),H=pa(L);return`<div class="pc-line${F?" pc-cancelled":""}"><b class="pc-line-time">${fe(C)}</b><span class="pc-line-entry"><span class="pc-line-name">${fe(_)}</span>${F?'<span class="svc-cancel-tag">отмена</span>':""}${H?`<span class="pc-line-note">${fe(H)}</span>`:""}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function de(w,L){return`<div class="pc-actions">
            ${x(w,L)?`<button data-act="save" data-d="${w}">${In}В календарь</button>`:""}
            <button data-act="share" data-d="${w}">${Ls}Поделиться</button>
          </div>`}function ue(w){var V;const L=s.days[w]||{},C=L.services||[],_=$()&&v()===w,F=[(V=s.weeks)==null?void 0:V[w],L.saint,...L.notes||[]].filter(Boolean),H=_&&C.find(j=>x(w,[j]));return`<article class="pc-card ${i===w&&!_?"pc-chosen":""} ${_?"pc-near":""}" data-date="${w}">
          ${H?`<div class="pc-next-label">Ближайшая служба${C.filter(j=>!we(j)).length>1?" в "+fe(Ke(H).time):""}</div>`:""}
          <header>
            <h3>${S(w)}</h3>
            <span class="${b(w)===0?"pc-red":""}">${ht[b(w)]}</span>
          </header>
          ${F.map(j=>'<p class="pc-caption">'+fe(j)+"</p>").join("")}
          ${W(C)}
          ${C.length?de(w,C):""}
        </article>`}function ct(w){const L=s.days[w]||{},C=L.services||[],_=z(w),F=[L.saint,...L.notes||[]].filter(Boolean),H=m().filter(j=>j<w).pop(),V=m().find(j=>j>w);return`<article class="pc-card pc-detail" data-date="${w}">
          <header class="pc-head">
            <button data-act="day" data-d="${H||0}" ${H?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${S(w)}</h3>
              <span class="${b(w)===0?"pc-red":""}">${ht[b(w)]}</span>
            </div>
            <button data-act="day" data-d="${V||0}" ${V?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${_?`<p class="pc-week">${fe(_)}</p>`:""}
          ${W(C)}
          ${F.length?`<div class="pc-note">${F.map(j=>'<p class="pc-caption">'+fe(j)+"</p>").join("")}</div>`:""}
          ${C.length?de(w,C):""}
        </article>`}function Fe(){const w=m(),L=w.filter(_=>x(_,s.days[_].services)),C=$()?L.slice(0,5):w;return w.length?`<div class="pc-list">
            ${C.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(c?w:C).map(_=>ue(_)).join("")}
            ${C.length<w.length?`<button class="pc-more" data-act="all" aria-expanded="${c}">${c?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function dt(){var V;const w=(b(1)+6)%7,L=d&&jn(),C=L?Math.floor((i+w-1)/7)*7:0,_=L?C+7:Math.ceil((g()+w)/7)*7;let F=xs.map(j=>"<span>"+j+"</span>").join("");for(let j=C;j<_;j++){const K=j+1-w;if(K<1||K>g()){F+="<span></span>";continue}const ae=s.days[K],Re=(ae==null?void 0:ae.services)||[],Dt=Un(Re);F+=`<button data-act="day" data-d="${K}" aria-pressed="${i===K}"
                ${$()===K?'aria-current="date"':""}
                aria-label="${S(K)}, ${ht[b(K)]}. ${fe(Re.map(Ee=>nn(Ee)).join(", ")||"Нет служб")}"
                class="${Re.length?"pc-busy":""} ${(ae==null?void 0:ae.type)==="feast"||(V=ae==null?void 0:ae.notes)!=null&&V.some(Ee=>/праздник/i.test(Ee))?"pc-feast":""}">
                ${K}<span>${Dt.map(Ee=>'<i class="pc-'+Ee.id+'"></i>').join("")}</span></button>`}const H=Un(Object.values(s.days).flatMap(j=>(j==null?void 0:j.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${F}</div>
          ${L?`<div class="week-move"><button data-act="back7" ${C===0?"disabled":""}>‹ Пред. неделя</button><button data-act="next7" ${_>=g()+w?"disabled":""}>След. неделя ›</button></div>`:""}
          ${H.length?`<div class="pc-key">${H.map(j=>`<span><i class="pc-${j.id}"></i>${j.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!d}">${d?"Раскрыть месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${ct(i)}</aside></div>`}function me(w=!1){y.disabled=!I(),r.querySelectorAll(".pc-tabs button").forEach(L=>L.setAttribute("aria-pressed",L.dataset.act===u)),f.innerHTML=w?'<p class="pc-center">Загрузка…</p>':p?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':s!=null&&s.days?u==="days"?Fe():dt():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function se(w){const L=s.days[w],C=["Храм Георгия Победоносца, Монино",S(w)+" "+o.year+" · "+ht[b(w)],z(w),L.saint,...(L.services||[]).map(_=>{const{time:F,name:H}=Ke(_),V=`${F} ${H}`.trim();return we(_)?`${V} — отмена`:V}),...L.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:C});await navigator.clipboard.writeText(C),te("Расписание скопировано")}catch(_){_.name!=="AbortError"&&window.prompt("Скопируйте расписание",C)}}function ee(w,L=!1){if(w<1||w>g())return;i=w,me();const C=L?f.querySelector(`.pc-head button[data-d="${w}"]:not([disabled])`)||f.querySelector(".pc-head button:not([disabled])"):f.querySelector(`.pc-grid [data-d="${w}"]`);C==null||C.focus({preventScroll:!0})}r.addEventListener("click",w=>{var F,H,V,j;const L=w.target.closest("button[data-act]");if(!L||L.disabled)return;const{act:C,d:_}=L.dataset;switch(C){case"today":return o.year=De().getUTCFullYear(),o.month=De().getUTCMonth(),u==="days"&&(u="month"),M(0,De().getUTCDate());case"next":return M(1);case"prev":return M(-1);case"retry":return M();case"export":return D();case"save":return N(+_,L);case"share":return se(+_);case"day":return ee(+_,!!L.closest(".pc-head"));case"back7":return ee(Math.max(1,i-7));case"next7":return ee(Math.min(g(),i+7));case"week":d=!d;break;case"all":c=!c;break;case"days":case"month":u=C;try{localStorage.setItem("parish.view",u)}catch{}u==="days"&&$()&&!((F=s==null?void 0:s.days)!=null&&F[i])&&(i=v()||$()),u==="days"&&$()&&((H=s==null?void 0:s.days)!=null&&H[i])&&(c=!m().filter(K=>x(K,s.days[K].services)).slice(0,5).includes(i))}me(),C==="days"&&((V=f.querySelector(`[data-date="${i}"]`))==null||V.scrollIntoView({block:"nearest"})),C==="all"&&r.scrollIntoView({block:"start"}),C==="week"&&((j=f.querySelector(".pc-collapse"))==null||j.focus({preventScroll:!0}))});let ge;f.addEventListener("touchstart",w=>{ge=w.touches.length===1&&w.target.closest("aside")&&!w.target.closest("button")?w.touches[0]:null},{passive:!0}),f.addEventListener("touchend",w=>{if(!ge)return;const L=w.changedTouches[0],C=L.clientX-ge.clientX,_=L.clientY-ge.clientY;ge=null,Math.abs(C)>Math.max(55,Math.abs(_)*1.5)&&ee(i-Math.sign(C))}),(ye=(Ie=window.matchMedia)==null?void 0:(Ne=Ie.call(window,"(max-width: 767px)")).addEventListener)==null||ye.call(Ne,"change",()=>{u==="month"&&s&&me()}),await M()}const Ds={candle:`<path d="M40 9v-5M27 14l-4-4M53 14l4-4M25 25h-6M55 25h6"/>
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
 <path fill="var(--gold)" d="m40 23 3.8 7.7 8.5 1.2-6.2 6 1.5 8.4-7.6-4-7.6 4 1.5-8.4-6.2-6 8.5-1.2Z"/>`},_s=Object.fromEntries(Object.entries(Ds).map(([e,t])=>[e,`<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`])),X=e=>Array.isArray(e)?e:[],it=e=>typeof e=="string"?e.trim():"",re=(e,t,n)=>{const a=document.createElement(e);return t&&(a.textContent=t),n&&(a.className=n),a},P=(e,t,n)=>{it(t)&&e.append(re("p",t,n))},He=(e,t)=>{it(t)&&e.append(re("h3",t))};function Qt(e,t,n){const a=re("details");return a.append(re("summary",t)),a.addEventListener("toggle",()=>{a.open&&!a.dataset.loaded&&(a.dataset.loaded="1",n(a))}),e.append(a),a}function Ua(e,t,n){try{const a=new URL(t);if(!["https:","http:"].includes(a.protocol))return;const r=re("a",n||"Источник","lit-ref");r.href=a.href,r.target="_blank",r.rel="noopener noreferrer",e.append(r)}catch{}}function xt(e){return/^\d{4}-\d{2}-\d{2}$/.test(e||"")?new Date(e+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"}):""}function qs(e,t,n){var o,s,i,l;He(e,(o=t.day)==null?void 0:o.name),P(e,xt(t.churchDate)?xt(t.churchDate)+" по старому стилю":"","lit-note"),n!=null&&n.tone&&P(e,"Глас "+n.tone,"lit-note");const a=[(s=t.memories)==null?void 0:s.primary,...X((i=t.memories)==null?void 0:i.secondary)].filter(Boolean);if(a.length){He(e,"Память святых");for(const c of a)P(e,c.name)}const r=X((l=t.day)==null?void 0:l.readings);if(r.length){He(e,"Чтения дня");for(const c of r)Qt(e,c.title||"Чтение",d=>{var u;for(const p of X(c.items)){const f=p.pericope;if(P(d,[f==null?void 0:f.textName,p.description||(f==null?void 0:f.label)].filter(Boolean).join(" · "),"lit-note"),X(f==null?void 0:f.verses).length)for(const y of f.verses)P(d,y.content);else P(d,((u=p.text)==null?void 0:u.name)||p.cite),P(d,"Полный текст в ответе календаря отсутствует.","lit-note")}})}}function Bs(e,t){const n=X(t.variants);for(const[r,o]of n.entries()){const s=re("details");s.open=r===0,s.append(re("summary",o.label||"Вариант устава")),P(s,o.markLabel,"lit-note"),P(s,o.fastingLabel),P(s,o.why,"lit-note");for(const i of X(o.stoyaniya)){He(s,[xt(i.civil),i.partLabel].filter(Boolean).join(" · "));const l=X(i.services);for(const c of l){const d=typeof c=="string"?X(o.services).find(u=>u.key===c):c;P(s,d==null?void 0:d.label)}}if(!X(o.stoyaniya).length)for(const i of X(o.services))P(s,i.label);e.append(s)}const a=t.kafizmy||{};for(const[r,o]of[["matins","На утрене"],["vespers","На вечерне"],["hours","На часах"],["midnight","На полунощнице"]])X(a[r]).length&&P(e,o+": кафизмы "+a[r].join(", "),"lit-note")}function Os(e,t){for(const n of X(t)){const a=re("p");for(const r of X(n.runs))r.s==="cite"&&r.href?Ua(a,r.href,r.t):r.s==="rule"?r.label&&a.append(re("span"," ["+r.label+"]","lit-note")):it(r.t)&&a.append(re(r.s==="b"?"strong":"span",r.t));a.childNodes.length&&e.append(a)}}function Ps(e,t){if(!t||typeof t!="object")return;const n=[t.performer,t.verse_label,t.tone?"глас "+t.tone:""].filter(Boolean).join(" · ");P(e,n,"lit-note"),P(e,t.text),t.repeat_count>1&&P(e,"Повторить: "+t.repeat_count,"lit-note"),(t.missing||!it(t.text))&&P(e,t.missing?"Текст требует уточнения.":"Текст не предоставлен.","lit-note"),t.source_url&&Ua(e,t.source_url,t.book_label||"Источник")}function Hs(e,t){for(const n of X(t)){const a=re("div",null,"lit-step");n.kind==="include"?He(a,n.label):P(a,n.label,"lit-step-label"),P(a,n.speaker,"lit-note"),P(a,n.condition_text,"lit-note"),P(a,n.count_hint,"lit-note"),n.optional&&P(a,"Необязательный элемент","lit-note"),P(a,n.text,n.kind==="action"?"lit-note":""),n.kind==="psalmody"&&(n.psalm_ref&&P(a,"Псалом "+n.psalm_ref),n.kafisma&&P(a,"Кафизма "+n.kafisma),P(a,"Текст псалмопения может отсутствовать в пакете.","lit-note"),P(a,n.psalmody_end));for(const r of X(n.items))Ps(a,r);n.repeat_count>1&&P(a,"Повторить: "+n.repeat_count,"lit-note"),n.kind==="text"&&!it(n.text)&&P(a,"Текст не предоставлен.","lit-note"),a.childNodes.length&&e.append(a)}}function js(e,t){var n;P(e,"Уставный вариант, не расписание прихода. Тексты могут содержать пропуски и требуют сверки.","lit-note"),P(e,(n=t.ustav)==null?void 0:n.label,"lit-note");for(const a of X(t.services))Qt(e,[a.label,xt(a.civil),a.partLabel].filter(Boolean).join(" · "),r=>{if(a.error&&P(r,"Последование недоступно.","lit-note"),X(a.ukazaniya).length){const o=re("section");He(o,"Богослужебные указания"),Os(o,a.ukazaniya),r.append(o)}X(a.steps).length?Qt(r,"Читать последование",o=>Hs(o,a.steps)):P(r,"Текст последования отсутствует.","lit-note")})}const Us="./data/liturgical/",A=(e,t,n)=>{const a=document.createElement(e);return t!=null&&(a.textContent=String(t)),n&&(a.className=n),a},Bt=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Moscow"}).format(new Date);async function kt(e){try{const t=await fetch(Us+e);return t.ok?await t.json():null}catch{return null}}function Zt(e,t){const n=A("a",e);return n.href=t,n.target="_blank",n.rel="noopener noreferrer",n}function Fa(e){const t=A("p",null,"lit-source");t.append(Zt("Корпус «Уставные чтения» (typikon.info), CC BY 4.0","https://www.typikon.info/license")),e.append(t)}function Fs(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=A("div",null,"lit-card"),a=A("div",null,"lit-card");t.append(n,a);const r=A("input");r.type="date",r.value=Bt();const o=A("div",null,"lit-controls");for(const[l,c]of[["‹",-1],["Сегодня",0],["›",1]]){const d=A("button",l);d.onclick=()=>{const u=new Date(r.value||Bt());u.setUTCDate(u.getUTCDate()+c),r.value=c?u.toISOString().slice(0,10):Bt(),i()},o.append(d)}n.append(A("h2","Выбор дня"),r,o,A("p","Церковный календарь не заменяет расписание прихода.","lit-source"));let s=0;async function i(){var m,v;if(!r.value)return;const l=++s,c=r.value;a.replaceChildren(A("p","Загрузка…"));const[d,u,p]=c.split("-").map(Number),[f,y,k,g]=await Promise.all([kt("calendar/"+c+".json"),kt("ordo/"+c+".json"),kt("services/"+c+".json"),St(d,u-1,!0).catch(()=>null)]);if(l!==s)return;a.replaceChildren(A("h2",new Date(c+"T12:00:00").toLocaleDateString("ru-RU",{dateStyle:"full"})));const b=A("section",null,"lit-field");b.append(A("h3","В нашем храме"));const $=(m=g==null?void 0:g.days)==null?void 0:m[p];for(const S of($==null?void 0:$.services)||[])b.append(A("p",S));(v=$==null?void 0:$.services)!=null&&v.length||b.append(A("p","Нет опубликованных сведений на эту дату.")),a.append(b);for(const[S,h]of[["Церковный день",f],["Уставные сведения (предварительно)",y],["Последования (предварительно)",k]]){const x=A("details");x.open=S==="Церковный день",x.append(A("summary",S)),h?h===f?qs(x,f,y):h===y?Bs(x,y):js(x,k):x.append(A("p","Данные ещё не загружены.")),a.append(x)}a.append(Zt("Официальные богослужебные указания","https://patriarchia.ru/bu/"+c),A("p"),Zt("Святые дня на Азбуке","https://azbyka.ru/days/"+c)),Fa(a)}r.onchange=i,i()}const mt=[{id:"daily",title:"Ежедневные молитвы",icon:"candle",unit:["молитва","молитвы","молитв"],split:!0,files:[["utrennie","Утренние молитвы"],["na-son","Вечерние молитвы"]]},{id:"communion",title:"Святое Причащение",icon:"chalice",unit:["молитва","молитвы","молитв"],split:!0,files:[["ko-prichashcheniyu","Последование ко Причащению"],["blagodarstvennye","Благодарственные молитвы"]]},{id:"psaltir",title:"Псалтирь",icon:"book",unit:["кафизма","кафизмы","кафизм"],split:!1,files:Array.from({length:20},(e,t)=>["psaltir-kafizma-"+(t+1),"Кафизма "+(t+1)])}],_e="favorites",Fn="xpam-prayer-item-favorites",qe=e=>String(e!=null?e:"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ё/g,"е"),zn=(e,t,n,a)=>{const r=e%10,o=e%100;return r===1&&o!==11?t:r>=2&&r<=4&&(o<10||o>=20)?n:a};function zs(e){const t=[],n=[];let a=null;for(const r of e){const o=r.label||null;o?a&&a.label===o?a.rows.push(r):(a={label:o,rows:[r]},t.push(a)):a?a.rows.push(r):n.push(r)}return n.length&&(t.length?t[0].rows.unshift(...n):t.push({label:"Начало",rows:n})),t}function Vs(e){const t=document.getElementById(e);if(!t)return;t.className="prayer-book",t.replaceChildren();let n=[];try{const E=JSON.parse(localStorage.getItem(Fn)||"[]");Array.isArray(E)&&(n=E.filter(R=>typeof R=="string"))}catch{}const a=new Map,r=E=>(a.has(E)||a.set(E,kt("prayers/"+E+".json")),a.get(E));let o=null;const s=()=>(o||(o=(async()=>{const E=[],R=mt.flatMap(q=>q.files.map(([O])=>O));await Promise.all(Array.from({length:4},async()=>{for(;R.length;)await r(R.shift())}));for(const q of mt)for(const[O,Y]of q.files){const B=await r(O),U=Array.isArray(B==null?void 0:B.rows)?B.rows:[];q.split?zs(U).forEach((Q,be)=>{E.push({key:O+"#"+be,file:O,groupId:q.id,title:Q.label,source:Y,rows:Q.rows})}):E.push({key:O,file:O,groupId:q.id,title:Y,source:q.title,rows:U})}return E})()),o);let i="catalog",l="",c=[],d=0,u="",p=null,f="",y="group",k=[],g=null,b=0,$=0;const m=()=>t.scrollIntoView({block:"start"}),v=A("section",null,"lit-card prayer-view prayer-catalog"),S=A("input");S.type="search",S.placeholder="Название или слова молитвы",S.setAttribute("aria-label","Поиск молитв");const h=A("div",null,"prayer-search-row");h.append(S);const x=A("div",null,"prayer-tiles"),I=A("p",null,"lit-source prayer-status"),T=A("div",null,"prayer-results");v.append(A("h2","Молитвослов"),h,x,I,T);const N=A("section",null,"lit-card prayer-view prayer-group");N.hidden=!0;const D=A("button","‹ Все группы","prayer-btn-back");D.type="button";const M=A("h2",null,"prayer-group-title"),z=A("div",null,"prayer-list"),W=A("div",null,"prayer-periods");W.setAttribute("role","group"),W.setAttribute("aria-label","Время молитвы");let de="utrennie";N.append(D,M,W,z);const ue=A("section",null,"lit-card prayer-view prayer-reader");ue.hidden=!0;const ct=A("div",null,"prayer-reader-bar"),Fe=A("button","‹ Назад","prayer-btn-back");Fe.type="button";const dt=A("span",null,"prayer-reader-counter"),me=A("div",null,"lit-controls");let se=20;try{se=Math.min(32,Math.max(16,Number(localStorage.getItem("lit-font"))||20))}catch{}const ee=A("div",null,"lit-prayer-text");ee.style.fontSize=se+"px";const ge=()=>{ee.style.fontSize=se+"px";try{localStorage.setItem("lit-font",se)}catch{}},Ie=A("button","А−");Ie.type="button",Ie.onclick=()=>{se=Math.max(16,se-2),ge()};const Ne=A("button","А+");Ne.type="button",Ne.onclick=()=>{se=Math.min(32,se+2),ge()};const ye=A("input");ye.type="checkbox",ye.checked=!0,ye.onchange=()=>ee.classList.toggle("hide-notes",!ye.checked);const w=A("label");w.append(ye," Пояснения");const L=A("button","☆ В избранное","prayer-reader-favorite");L.type="button",L.onclick=()=>{u&&Re(u)};const C=A("div",null,"prayer-reader-meta");C.append(L,dt),ct.append(Fe,C),me.append(Ie,Ne,w);const _=A("div",null,"prayer-reader-nav"),F=A("button","‹ Предыдущая");F.type="button",F.onclick=()=>ze(-1);const H=A("button","Следующая ›");H.type="button",H.onclick=()=>ze(1),_.append(F,H),ue.append(ct,me,ee,_),t.append(v,N,ue);function V(E){i=E,v.hidden=E!=="catalog",N.hidden=E!=="group",ue.hidden=E!=="reader"}function j({id:E,title:R,icon:q,countText:O,extraClass:Y}){const B=A("button",null,"prayer-tile"+(Y?" "+Y:""));B.type="button",B.dataset.group=E;const U=A("span",null,"prayer-tile-icon");U.innerHTML=_s[q]||"";const Q=A("span",null,"prayer-tile-body");return Q.append(A("span",R,"prayer-tile-title"),A("span",O||"","prayer-tile-count")),B.append(U,Q),B.onclick=()=>Ee(E),B}function K(){x.replaceChildren();for(const R of mt){const q=g?g[R.id]:null,O=q==null?"":q+" "+zn(q,R.unit[0],R.unit[1],R.unit[2]);x.append(j({id:R.id,title:R.title,icon:R.icon,countText:O}))}const E=n.length;x.append(j({id:_e,title:"Избранное",icon:"star",countText:E?E+" "+zn(E,"молитва","молитвы","молитв"):"пока пусто",extraClass:"prayer-tile--favorites"}))}function ae(E,R){const q=n.includes(E),O=A("button",q?"★":"☆","prayer-favorite");return O.type="button",O.setAttribute("aria-label",(q?"Убрать из избранного: ":"В избранное: ")+R),O.setAttribute("aria-pressed",String(q)),O.onclick=()=>Re(E),O}function Re(E){n=n.includes(E)?n.filter(R=>R!==E):[...n,E];try{localStorage.setItem(Fn,JSON.stringify(n))}catch{I.textContent="Не удалось сохранить избранное на устройстве."}Dt()}function Dt(){i==="catalog"?S.value.trim()?$n(S.value):K():i==="group"?(l===_e&&(c=c.filter(E=>n.includes(E.key))),ut()):i==="reader"&&kn()}async function Ee(E){var O;l=E,W.hidden=E!=="daily",W.replaceChildren(),M.textContent=E===_e?"Избранное":((O=mt.find(Y=>Y.id===E))==null?void 0:O.title)||"",V("group"),m(),z.replaceChildren(A("p","Загрузка…","prayer-empty"));const R=++$,q=await s();if(R===$){if(E==="daily"){const Y=B=>{de=B;for(const U of W.children)U.setAttribute("aria-pressed",String(U.dataset.file===B));c=q.filter(U=>U.file===B),ut()};for(const[B,U]of[["utrennie","Утренние"],["na-son","Вечерние"]]){const Q=A("button",U);Q.type="button",Q.dataset.file=B,Q.onclick=()=>Y(B),W.append(Q)}Y(de);return}E===_e?c=q.filter(Y=>n.includes(Y.key)).sort((Y,B)=>Y.title.localeCompare(B.title,"ru")):c=q.filter(Y=>Y.groupId===E),ut()}}function ut(){if(z.replaceChildren(),!c.length){z.append(A("p",l===_e?"Добавьте молитвы звёздочкой — они появятся здесь.":"Пока нет молитв.","prayer-empty"));return}c.forEach((E,R)=>{const q=A("div",null,"prayer-row"),O=A("button",null,"prayer-entry");O.type="button",O.append(A("span",E.title,"prayer-entry-title")),l!=="daily"&&O.append(A("small",E.source)),O.onclick=()=>wn(R,"group"),q.append(O,ae(E.key,E.title)),z.append(q)})}function wn(E,R="group",q=""){c.length&&(d=(E%c.length+c.length)%c.length,p=c[d],u=p.key,y=R,f=q,V("reader"),m(),Sn(p))}function ze(E){c.length<=1||(d=(d+E+c.length)%c.length,p=c[d],u=p.key,m(),Sn(p))}function kn(){const E=c.length;dt.textContent=E?d+1+" / "+E:"",_.hidden=E<=1;const R=n.includes(u);L.hidden=!u,L.textContent=R?"★ В избранном":"☆ В избранное",L.setAttribute("aria-pressed",String(R))}function Sn(E){kn();const R=f;ee.replaceChildren(A("h2",E.title));let q=E.title,O=null;const Y=E.rows||[];Y.length||ee.append(A("p","Текст пока не загружен."));for(const B of Y){const U=B.label||null;U&&U!==q&&ee.append(A("h3",U)),U&&(q=U);const Q=[[B.lead,""],[B.note,"lit-note"],[B.text,""],[B.repeatCount>1?"Повторить: "+B.repeatCount:null,"lit-note"],[B.poklon,"lit-note"]];for(const[be,xe]of Q){if(!be)continue;const ve=A("p",be,xe);R&&qe(be).includes(R)&&(ve.classList.add("prayer-match"),O||(O=ve)),ee.append(ve)}}Fa(ee),O&&O.scrollIntoView({block:"center"})}D.onclick=()=>{b++,S.value="",k=[],T.replaceChildren(),I.textContent="",x.hidden=!1,K(),V("catalog"),m()},Fe.onclick=()=>{y==="search"?V("catalog"):(l===_e&&(c=c.filter(E=>n.includes(E.key))),ut(),V("group")),m()};function rr(E,R){c=k.slice();const q=c.findIndex(O=>O.key===E.key);l="",wn(q>=0?q:0,"search",R)}async function $n(E){const R=qe(String(E||"").trim()),q=++b;if(T.replaceChildren(),I.textContent="",!R){k=[],x.hidden=!1,K();return}x.hidden=!0,I.textContent="Поиск по текстам…";const O=await s();if(q!==b)return;const Y=O.filter(B=>qe(B.title).includes(R)||qe(B.source).includes(R)||(B.rows||[]).some(U=>[U.label,U.lead,U.text,U.note].some(Q=>qe(Q).includes(R))));k=Y,I.textContent=Y.length?"Найдено: "+Y.length:"Ничего не найдено";for(const B of Y){const U=(B.rows||[]).find(ve=>[ve.label,ve.lead,ve.text,ve.note].some(or=>qe(or).includes(R))),Q=U?String(U.text||U.label||U.note||U.lead||"").slice(0,150):"",be=A("div",null,"prayer-row"),xe=A("button",null,"prayer-entry");xe.type="button",xe.append(A("span",B.title,"prayer-entry-title"),A("small",B.source)),Q&&xe.append(A("small",Q)),xe.onclick=()=>rr(B,R),be.append(xe,ae(B.key,B.title)),T.append(be)}}let En;S.oninput=()=>{clearTimeout(En),b++,En=setTimeout(()=>$n(S.value),180)};let Ve=null,ft=null;ue.addEventListener("touchstart",E=>{E.touches.length===1&&(Ve=E.touches[0].clientX,ft=E.touches[0].clientY)},{passive:!0}),ue.addEventListener("touchcancel",()=>{Ve=ft=null}),ue.addEventListener("touchend",E=>{if(Ve===null)return;const R=E.changedTouches[0],q=R.clientX-Ve,O=R.clientY-ft;Ve=ft=null,!(Math.abs(q)<50||Math.abs(q)<=Math.abs(O))&&ze(q<0?1:-1)},{passive:!0}),document.addEventListener("keydown",E=>{if(i!=="reader"||!t.closest(".page-view.active"))return;const R=E.target&&E.target.tagName;R==="INPUT"||R==="TEXTAREA"||R==="SELECT"||(E.key==="ArrowLeft"?(E.preventDefault(),ze(-1)):E.key==="ArrowRight"&&(E.preventDefault(),ze(1)))}),K(),V("catalog"),s().then(E=>{const R={};for(const q of E)R[q.groupId]=(R[q.groupId]||0)+1;g=R,i==="catalog"&&K()}).catch(()=>{})}const Ys=[{key:"prayers",label:"Молитвослов",ready:!0}],Ge=(e,t,n)=>{const a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a};function Ws(e){const t=document.getElementById(e);if(!t)return;t.className="readings",t.replaceChildren();const n=Ys.filter(l=>l.ready),a=Ge("div","readings-panels"),r={},o={},s=Ge("div","readings-tabs");s.setAttribute("role","group"),s.setAttribute("aria-label","Разделы чтений");for(const l of n){const c=Ge("div","readings-panel");if(c.dataset.key=l.key,l.key==="prayers"){const d=Ge("div");d.id="prayer-root",c.append(d)}if(a.append(c),o[l.key]=c,n.length>1){const d=Ge("button","readings-tab",l.label);d.type="button",d.addEventListener("click",()=>i(l.key)),s.append(d),r[l.key]=d}}function i(l){for(const c of Object.keys(o)){o[c].hidden=c!==l;const d=r[c];if(d){const u=c===l;d.classList.toggle("selected",u),d.setAttribute("aria-pressed",String(u))}}}n.length>1?(t.append(s),i(n[0].key)):n.length===1&&(o[n[0].key].hidden=!1),t.append(a),Vs("prayer-root")}async function Gs(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const i=await fetch("./sw.js");if(i.ok){const c=(await i.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);c&&c[1]&&(n=c[1])}}catch(i){console.warn("Не удалось получить версию из sw.js",i)}const a="toprotor@protonmail.com",r=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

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
    `,t.querySelectorAll("[data-footer-vk]").forEach(i=>{i.appendChild(ba("./assets/icons/contacts-icons.svg","icon-vk"))})}const Ks={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Vn=50;async function Xs(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await ur(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((a,r)=>{const o=Ks[a.id]||"";return`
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
                        ${Zs(a)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Qs(e),e.querySelectorAll(".history-period-media img").forEach(a=>{a.addEventListener("error",()=>{const r=a.closest(".history-period"),o=a.closest(".history-period-media");o&&o.remove(),r&&r.classList.add("history-period--no-media")})})}}function Qs(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const a=e.querySelector('[data-stage-nav="prev"]'),r=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(i=>i.classList.contains("active")));const s=i=>{if(i<0||i>=n.length)return;o=i,t.forEach((c,d)=>{const u=d===i;c.classList.toggle("active",u),c.setAttribute("aria-pressed",u?"true":"false")}),n.forEach((c,d)=>{c.hidden=d!==i}),a&&(a.disabled=i===0),r&&(r.disabled=i===n.length-1);const l=t[i];l&&l.scrollIntoView&&l.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((i,l)=>{i.addEventListener("click",()=>s(l))}),a&&a.addEventListener("click",()=>s(o-1)),r&&r.addEventListener("click",()=>s(o+1)),a&&(a.disabled=o===0),r&&(r.disabled=o===n.length-1),n.forEach(i=>{let l=null,c=null;i.addEventListener("touchstart",d=>{if(d.touches.length!==1){l=null,c=null;return}l=d.touches[0].clientX,c=d.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",d=>{if(l===null)return;const u=d.changedTouches&&d.changedTouches[0],p=u?u.clientX-l:0,f=u?u.clientY-c:0;l=null,c=null,!(Math.abs(f)>Math.abs(p))&&(p<=-Vn?s(o+1):p>=Vn&&s(o-1))},{passive:!0}),i.addEventListener("touchcancel",()=>{l=null,c=null},{passive:!0})})}function Zs(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function Js(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await mr(),n=e.dataset.tab;if(n&&n!=="rector")return;const a=Array.isArray(t)?t.find(o=>/настоятел/i.test(o.role||""))||t[0]:null;if(!a){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${ei(a)}
            <div class="rector-body">
                ${a.role?`<div class="rector-role">${a.role}</div>`:""}
                <h3 class="rector-name">${a.name||""}</h3>
                ${a.description?`<p class="rector-desc">${a.description}</p>`:""}
                ${ti(a)}
            </div>
        </article>
    `;const r=e.querySelector(".rector-photo img");r&&r.addEventListener("error",()=>{const o=document.createElement("div");o.className="rector-photo rector-photo--placeholder",o.textContent="✥";const s=r.closest(".rector-photo");s&&s.replaceWith(o)})}function ei(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function ti(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function ni(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await fr(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const a=[...t].sort((r,o)=>(r.level||0)-(o.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${a.map(ri).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".hierarchy-step-photo");o&&o.remove()})})}function ai(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function ri(e){const t=ai(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function oi(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await pr(),n=e.dataset.tab;if(n&&n!=="patron")return;const a=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],r=t&&Array.isArray(t.links)?t.links.filter(s=>s&&s.url):[];if(!t||!t.title&&!a.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const o=si(t.image);e.innerHTML=`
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
    `,e.querySelectorAll(".patron-media img").forEach(s=>{const i=()=>{const l=s.closest(".patron-media");l&&l.remove()};if(s.complete&&s.naturalWidth===0){i();return}s.addEventListener("error",i)})}function si(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const ii=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],li={history:Xs,rector:Js,hierarchy:ni,patron:oi};function ci(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${ii.map(l=>`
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
    `;const n=t.querySelector(".church-hub"),a=t.querySelector(".church-screen"),r=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(l=>{const c=()=>{const d=l.closest(".church-hub-media");d&&d.remove()};if(l.complete&&l.naturalWidth===0){c();return}l.addEventListener("error",c)});const s=()=>{a.hidden=!0,n.hidden=!1,delete r.dataset.tab,r.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=l=>{const c=li[l];c&&(n.hidden=!0,a.hidden=!1,r.dataset.tab=l,r.innerHTML="",c(r),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(l=>{l.addEventListener("click",()=>i(l.dataset.section))}),o.addEventListener("click",s)}async function di(e){const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([an(),ha()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const r=a&&a.schedule_info,o=r&&r.title?String(r.title):"",s=r&&Array.isArray(r.items)?r.items.filter(l=>l&&(l.name||l.time)):[];o&&s.length&&`${o}${s.map(l=>{const c=l.name?`<strong>${l.name}</strong>`:"",d=l.time?String(l.time):"";return`<li class="church-schedule-item">${c}${c&&d?" — ":""}${d}</li>`}).join("")}`;const i=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function ui(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const a=n.filter(r=>r&&typeof r.url=="string"&&r.url.trim()).map(r=>({label:typeof r.label=="string"&&r.label.trim()?r.label.trim():"Открыть 3D-тур",url:r.url.trim()}));return a.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:a}:null}async function fi(e){var D;const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([an(),ha()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const r=n.working_hours.map(M=>`<li>${M}</li>`).join(""),o=a&&a.schedule_info,s=o&&o.title?String(o.title):"",i=o&&Array.isArray(o.items)?o.items.filter(M=>M&&(M.name||M.time)):[],l=s&&i.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${s}</h3>
                <ul class="contacts-schedule-list">
                    ${i.map(M=>{const z=M.name?`<strong>${M.name}</strong>`:"",W=M.time?String(M.time):"";return`<li class="contacts-schedule-item">${z}${z&&W?" — ":""}${W}</li>`}).join("")}
                </ul>
            </div>`:"",c="55.828678, 38.201837",[d,u]=c.split(",").map(M=>M.trim()),p=`https://yandex.ru/map-widget/v1/?ll=${u}%2C${d}&z=16&pt=${u},${d}&l=map`,f=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${c}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${c}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${u},${d}`}],y=ui(n),k=`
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
                <a href="https://yandex.ru/maps/?pt=${u},${d}&z=16&l=map"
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
        </div>`,g=`
        <div class="route-sheet" id="routeSheet" role="dialog" aria-modal="true" aria-label="Открыть маршрут" hidden>
            <div class="route-sheet-backdrop" data-close-route></div>
            <div class="route-sheet-panel" role="document">
                <div class="route-sheet-handle" aria-hidden="true"></div>
                <h3 class="route-sheet-title">Открыть маршрут</h3>
                <div class="route-sheet-options">
                    ${f.map(M=>`
                        <a href="${M.url}" target="_blank" rel="noopener" class="route-option">
                            ${M.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,b=y?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${y.title}</p>
            <p class="action-menu-text">${y.description}</p>
            <div class="action-options">
                ${y.links.map(M=>`<a href="${M.url}" target="_blank" rel="noopener" class="action-option">${M.label}</a>`).join("")}
            </div>
        </div>`:"";t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${n.title}</h2>

                <!-- Адрес и карта — в начале страницы -->
                <div class="contacts-location">
                    <h3 class="contacts-section-title">Адрес храма</h3>
                    <p class="contacts-address">${n.address}</p>
                    ${k}
                    ${y?`
                    <div class="contacts-actions">
                        <div class="contacts-actions-btns">
                            <button type="button" class="action-btn" id="tourToggle" aria-expanded="false" aria-controls="tourMenu">
                                <span>Виртуальный 3D-тур</span>
                                <span class="action-btn-caret" aria-hidden="true"></span>
                            </button>
                        </div>
                        ${b}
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
                            ${(D=n.social)!=null&&D.vk?`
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
        ${g}
    `;const $="./assets/icons/contacts-icons.svg",m=document.getElementById("social-vk");m&&m.appendChild(ba($,"icon-vk","icon-social-small"));const v=t.querySelector(".contacts-actions"),S=Array.from(t.querySelectorAll(".action-btn")),h=(M=null)=>{S.forEach(z=>{if(z===M)return;const W=document.getElementById(z.getAttribute("aria-controls"));W&&W.classList.remove("open"),z.classList.remove("is-open"),z.setAttribute("aria-expanded","false")})};S.forEach(M=>{const z=document.getElementById(M.getAttribute("aria-controls"));z&&M.addEventListener("click",W=>{W.stopPropagation();const de=!z.classList.contains("open");h(M),z.classList.toggle("open",de),M.classList.toggle("is-open",de),M.setAttribute("aria-expanded",String(de))})}),v&&document.addEventListener("click",M=>{v.contains(M.target)||h()}),document.addEventListener("keydown",M=>{M.key==="Escape"&&h()});const x=t.querySelector("#routeBtn"),I=t.querySelector("#routeSheet"),T=()=>{I&&(I.hidden=!1,requestAnimationFrame(()=>I.classList.add("open")),x&&x.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},N=()=>{I&&(I.classList.remove("open"),x&&x.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{I&&!I.classList.contains("open")&&(I.hidden=!0)},250))};x==null||x.addEventListener("click",M=>{M.stopPropagation(),T()}),t.querySelectorAll("[data-close-route]").forEach(M=>{M.addEventListener("click",N)}),document.addEventListener("keydown",M=>{M.key==="Escape"&&I&&!I.hidden&&N()})}const Tt="install_prompt_shown",pi="Храм Георгия Победоносца",hi="Храм",Ot="храм-монино.рф",za="./assets/icons/icon-192.png",mi="./images/common/hero.jpg",gi="Расписание богослужений, история храма, контакты и реквизиты храма великомученика Георгия Победоносца в пгт Монино. Работает без интернета.",yi=[{title:"Расписание всегда под рукой",text:"Богослужения, молебны и события прихода — на день и на месяц вперёд."},{title:"Работает без интернета",text:"После первого открытия сайт сохраняется в памяти устройства."},{title:"Как настоящее приложение",text:"Отдельное окно и иконка на экране «Домой» или рабочем столе."},{title:"Обновления сами",text:"Расписание и объявления прихода всегда актуальные."}],bi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',vi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.6l4.2 4.2L19 7.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',wi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11M12 3l-4 4M12 3l4 4M7 11H5.5A1.5 1.5 0 0 0 4 12.5v6A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 18.5 11H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Yn=!1,pn=!1,hn=!1,Ae=!1,he=!1,$e=null,J=null,G=null,Xe=null;const Qe=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Va(e){try{return localStorage.getItem(e)}catch{return null}}function Ya(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Mt(){Ya(Tt,"true")}function mn(){return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0}function gn(){const e=String(window.navigator.userAgent||"").toLowerCase();return/iphone|ipad|ipod/.test(e)||window.navigator.platform==="MacIntel"&&window.navigator.maxTouchPoints>1?"ios":/android/.test(e)?"android":"desktop"}function ki(){const e=String(window.location.host||"");return!e||/xn--/i.test(e)||/localhost|127\.0\.0\.1|^\d+\.\d+\.\d+\.\d+/.test(e)?Ot:e}function Si(){let e;try{e=new URLSearchParams(window.location.search)}catch{return null}if(!e.has("install"))return null;const t=String(e.get("install")||"").toLowerCase();let n=null;["1","true","on","yes"].includes(t)?n="1":["0","false","off","no"].includes(t)&&(n="0"),e.delete("install");const a=e.toString(),r=window.location.pathname+(a?`?${a}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}return n}function lt(e=!1){if(!J)return;const t=J;J=null,t.classList.remove("visible"),e?t.remove():setTimeout(()=>t.remove(),350)}function Ze(e=!1){!e&&(!pn||he||Ae||G)||J&&document.body.contains(J)||(hn=!0,Mt(),J=document.createElement("div"),J.className="install-banner",J.setAttribute("role","region"),J.setAttribute("aria-label","Установка приложения"),J.innerHTML=`
        <div class="install-banner-inner">
            <img class="install-banner-icon" src="${za}" alt="">
            <div class="install-banner-text">
                <strong>Установите приложение «${hi}»</strong>
                <span>Расписание всегда под рукой</span>
            </div>
            <div class="install-banner-actions">
                <button type="button" class="install-banner-install">Установить</button>
                <button type="button" class="install-banner-close" aria-label="Закрыть баннер">${bi}</button>
            </div>
        </div>
    `,document.body.appendChild(J),J.querySelector(".install-banner-install").addEventListener("click",()=>yn()),J.querySelector(".install-banner-close").addEventListener("click",()=>{Ae=!0,Mt(),lt()}),requestAnimationFrame(()=>{J&&J.classList.add("visible")}))}function $i(){const e=Qe(ki());return`
        <div class="install-app-card">
            <div class="install-app-head">
                <img class="install-app-icon" src="${za}" alt="">
                <div class="install-app-meta">
                    <span class="install-app-name">Приложение «${Qe(pi)}»</span>
                    <span class="install-app-url">${e}</span>
                </div>
            </div>
            <p class="install-app-desc">${Qe(gi)}</p>
            <div class="install-preview" aria-hidden="true">
                <div class="install-preview-bar">
                    <span class="install-preview-dots"><i></i><i></i><i></i></span>
                    <span class="install-preview-url">${e}</span>
                </div>
                <img class="install-preview-img" src="${mi}" alt="" loading="lazy" decoding="async">
            </div>
        </div>
    `}function Ei(){return`
        <ul class="install-features">
            ${yi.map(e=>`
                <li class="install-feature">
                    <span class="install-feature-icon" aria-hidden="true">${vi}</span>
                    <span class="install-feature-text">
                        <strong>${Qe(e.title)}</strong>
                        <span>${Qe(e.text)}</span>
                    </span>
                </li>
            `).join("")}
        </ul>
        <p class="install-note">Установка бесплатна и занимает несколько секунд. Приложение открывает тот же сайт — данные всегда совпадают.</p>
    `}function xi(){const e=gn();return e==="ios"?{sub:"Несколько секунд в Safari",lead:"В Safari приложение добавляется на экран «Домой» вручную:",items:[`Нажмите кнопку «Поделиться» <span class="install-inline-icon">${wi}</span> в нижней панели Safari.`,"Пролистайте меню и выберите «На экран „Домой“».","Нажмите «Добавить» — иконка храма появится на экране «Домой»."]}:e==="android"?{sub:"Несколько секунд в меню браузера",lead:"Браузер не показывает окно установки — добавьте сайт на главный экран вручную:",items:["Откройте меню браузера (⋮ в правом верхнем углу).","Выберите «Установить приложение» или «Добавить на главный экран» — в некоторых браузерах пункт лежит в «Поделиться».","Подтвердите установку — иконка «Храм» появится на экране «Домой»."]}:{sub:"Через меню браузера",lead:"Браузер не показывает окно установки — установите сайт через его меню:",items:["Нажмите значок установки в адресной строке (справа от адреса) или откройте меню браузера (⋮).","Выберите «Установить приложение…»: в Chrome и Edge — «Установить сайт как приложение», в Яндекс Браузере — «Установить приложение».","Нажмите «Установить» — сайт откроется в отдельном окне, а иконка появится на рабочем столе."]}}function Ti(e){return`
        <p class="install-steps-lead">${e.lead}</p>
        <ol class="install-steps">
            ${e.items.map(t=>`<li>${t}</li>`).join("")}
        </ol>
    `}function Mi(e){if(e==="details"){at("details");return}if(e==="back"){at("intro");return}if(e==="cancel"||e==="done"){Ce();return}if(e==="guide"){Ce(),window.location.hash="#install";return}e==="install"&&Ai()}const Jt=new Set;function Lt(){const e=en();Jt.forEach(t=>{try{t(e)}catch{}})}function en(){return{standalone:mn(),platform:gn(),canPrompt:!!$e&&!he,installed:he}}function Li(e){return typeof e!="function"?()=>{}:(Jt.add(e),()=>Jt.delete(e))}async function Wa(){if(!$e)return"unavailable";const e=$e;$e=null;let t="dismissed";try{await e.prompt();const n=await e.userChoice;t=n&&n.outcome==="accepted"?"accepted":"dismissed"}catch{return Lt(),"unavailable"}return t==="accepted"&&(he=!0,Mt(),Ce({restoreBanner:!1}),lt(!0),te("Устанавливаем приложение…")),Lt(),t}async function Ai(){if(!$e){at("instructions");return}const e=await Wa();if(e==="unavailable"){at("instructions");return}e!=="accepted"&&(Ae=!0,Ce({restoreBanner:!1}),lt(!0))}function at(e){if(!G)return;const t=G.querySelector(".install-dialog-title"),n=G.querySelector(".install-dialog-sub"),a=G.querySelector(".install-dialog-body"),r=G.querySelector(".install-dialog-actions");if(e==="details")t.textContent="Что даёт приложение",n.textContent="Тот же сайт, но удобнее и всегда с собой",a.innerHTML=Ei(),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="back">Назад</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;else if(e==="instructions"){const o=xi();t.textContent="Как установить",n.textContent=o.sub,a.innerHTML=Ti(o),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="guide">Инструкция с картинками</button>
            <button type="button" class="install-btn install-btn--primary" data-action="done">Понятно</button>
        `}else t.textContent="Установить приложение",n.textContent="Откройте сайт в отдельном окне — как настоящее приложение",a.innerHTML=$i(),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="details">Подробнее</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;r.querySelectorAll("[data-action]").forEach(o=>{o.addEventListener("click",()=>Mi(o.dataset.action))})}function yn(){if(G)return;lt(!0),G=document.createElement("div"),G.className="modal-overlay install-modal",G.setAttribute("role","dialog"),G.setAttribute("aria-modal","true"),G.setAttribute("aria-labelledby","installDialogTitle"),G.innerHTML=`
        <div class="modal-content install-dialog">
            <div class="install-dialog-head">
                <h3 class="install-dialog-title" id="installDialogTitle">Установить приложение</h3>
                <p class="install-dialog-sub"></p>
            </div>
            <div class="install-dialog-body"></div>
            <div class="install-dialog-actions"></div>
        </div>
    `,document.body.appendChild(G),at("intro"),G.addEventListener("click",t=>{t.target===G&&Ce()}),Xe=t=>{t.key==="Escape"&&Ce()},document.addEventListener("keydown",Xe),requestAnimationFrame(()=>{G&&G.classList.add("active")});const e=G.querySelector(".install-btn--primary");if(e)try{e.focus({preventScroll:!0})}catch{}}function Ce({restoreBanner:e=!0}={}){if(!G)return;const t=G;G=null,Xe&&(document.removeEventListener("keydown",Xe),Xe=null),t.classList.remove("active"),setTimeout(()=>t.remove(),320),e&&!he&&!Ae&&Ze()}function Wn(e,t=12e3){const n=Date.now(),a=()=>{if(!document.getElementById("infoModal")||Date.now()-n>t){e();return}setTimeout(a,400)};setTimeout(a,700)}function Ci(){if(Yn)return;Yn=!0;const e=Si();if(window.addEventListener("beforeinstallprompt",t=>{he||(t.preventDefault(),$e=t,Lt(),!hn&&!Ae&&Wn(()=>Ze()))}),window.addEventListener("appinstalled",()=>{he=!0,$e=null,Mt(),Ce({restoreBanner:!1}),lt(!0),te("Приложение установлено"),Lt()}),e!=="0"&&!mn()&&!(!e&&Va(Tt))){if(pn=!0,e==="1"){setTimeout(()=>{Ze(),yn()},800);return}Wn(()=>Ze())}}typeof window!="undefined"&&(window.xpamInstall={open:()=>yn(),banner:()=>{Ae=!1,he=!1,pn=!0,Ze(!0)},reset:()=>{Ya(Tt,null),window.location.reload()},state:()=>({standalone:mn(),platform:gn(),nativePrompt:!!$e,bannerShown:hn,bannerDismissed:Ae,installed:he,stored:Va(Tt)})});const Ii=""+new URL("ios-1-BJ2oeYGB.jpg",import.meta.url).href,Ni=""+new URL("ios-2-BYsNFn5i.jpg",import.meta.url).href,Ri=""+new URL("ios-3-CJpq42W4.jpg",import.meta.url).href,Di=""+new URL("android-1-B_HlFPeG.jpg",import.meta.url).href,_i=""+new URL("android-2-DJ90yZy9.jpg",import.meta.url).href,qi=""+new URL("android-3-PkZ3Vb6T.jpg",import.meta.url).href,Bi=""+new URL("desktop-1-TkrOeH2k.jpg",import.meta.url).href,Oi=""+new URL("desktop-2-BLVWL3Lu.jpg",import.meta.url).href,Pi=""+new URL("desktop-3-CLpRFF98.jpg",import.meta.url).href,Te=["ios","android","desktop"],rt={ios:{tab:"iOS",title:"Установка на iPhone и iPad",steps:[{text:"Откройте сайт храма в <b>Safari</b> и нажмите кнопку «Поделиться» в нижней панели",image:Ii,alt:"Safari на iPhone: кнопка «Поделиться» в нижней панели"},{text:"Пролистайте меню и выберите пункт «На экран „Домой“»",image:Ni,alt:"Меню «Поделиться»: пункт «На экран „Домой“»"},{text:"Нажмите «Добавить» — иконка храма появится на экране «Домой»",image:Ri,alt:"Окно «На экран „Домой“»: кнопка «Добавить»"}]},android:{tab:"Android",title:"Установка на Android",steps:[{text:"Откройте сайт в <b>Chrome</b> и нажмите значок «⋮» в правом верхнем углу",image:Di,alt:"Chrome на Android: значок меню «⋮» в правом верхнем углу"},{text:"Выберите «Установить приложение» — в некоторых браузерах пункт называется «Добавить на главный экран»",image:_i,alt:"Меню Chrome: пункт «Установить приложение»"},{text:"Подтвердите установку, нажав «Установить»",image:qi,alt:"Окно установки: кнопка «Установить»"}]},desktop:{tab:"Компьютер",title:"Установка на компьютер",steps:[{text:"Откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке",image:Bi,alt:"Адресная строка браузера: значок установки приложения"},{text:"Или откройте меню браузера «⋮» и выберите «Установить приложение…»",image:Oi,alt:"Меню браузера: пункт «Установить приложение…»"},{text:"Нажмите «Установить» — сайт откроется в отдельном окне",image:Pi,alt:"Окно установки: кнопка «Установить»"}]}};function Hi(e){return Te.map(t=>{const n=t===e;return`
            <button type="button"
                    class="install-guide-tab${n?" is-active":""}"
                    role="tab"
                    id="install-tab-${t}"
                    data-platform="${t}"
                    aria-controls="install-panel"
                    aria-selected="${n}"
                    tabindex="${n?0:-1}">${rt[t].tab}</button>
        `}).join("")}function Gn(e){const t=rt[e]||rt.desktop;return`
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
    `}function ji(e){const t=document.getElementById(e);if(!t||t.dataset.ready==="true")return;t.dataset.ready="true";let n=en().platform;rt[n]||(n="desktop"),t.innerHTML=`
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
                ${Hi(n)}
            </div>
            <section class="install-guide-panel"
                     id="install-panel"
                     role="tabpanel"
                     aria-labelledby="install-tab-${n}">
                ${Gn(n)}
            </section>
        </div>
    `;const a=t.querySelector(".install-guide-tabs"),r=t.querySelector(".install-guide-panel"),o=t.querySelector(".install-guide-install"),s=t.querySelector(".install-guide-hint"),i=(c,{focus:d=!1}={})=>{rt[c]&&(n=c,a.querySelectorAll(".install-guide-tab").forEach(u=>{const p=u.dataset.platform===c;u.classList.toggle("is-active",p),u.setAttribute("aria-selected",String(p)),u.tabIndex=p?0:-1,p&&d&&u.focus()}),r.setAttribute("aria-labelledby",`install-tab-${c}`),r.innerHTML=Gn(c))};a.addEventListener("click",c=>{const d=c.target.closest(".install-guide-tab");d&&i(d.dataset.platform)}),a.addEventListener("keydown",c=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(c.key))return;c.preventDefault();const d=Te.indexOf(n);let u=d;c.key==="ArrowLeft"?u=(d-1+Te.length)%Te.length:c.key==="ArrowRight"?u=(d+1)%Te.length:c.key==="Home"?u=0:c.key==="End"&&(u=Te.length-1),i(Te[u],{focus:!0})});const l=(c=en())=>{if(c.standalone){o.disabled=!0,o.textContent="Приложение установлено",s.textContent="Вы уже открываете сайт как приложение — всё работает.";return}if(c.installed){o.disabled=!0,o.textContent="Приложение установлено",s.textContent="Иконка «Храм» появится на экране «Домой» или рабочем столе.";return}o.disabled=!1,o.textContent="Установить приложение",c.canPrompt?s.textContent="Нажмите кнопку — браузер установит приложение за несколько секунд.":c.platform==="ios"?s.textContent="В Safari приложение добавляется на экран «Домой» вручную — шаги ниже.":c.platform==="android"?s.textContent="Браузер не показывает окно установки — добавьте сайт на главный экран, шаги ниже.":s.textContent="Браузер пока не предлагает установку — откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке."};l(),o.addEventListener("click",async()=>{if(o.disabled)return;const c=await Wa();if(l(),c==="unavailable"){te("Установите вручную — шаги ниже");const d=r.querySelector(".install-guide-steps");d&&d.scrollIntoView({behavior:"smooth",block:"start"})}}),Li(l)}function Ui(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function Fi(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return Ui(t)}async function Ga(e,t){const n=String(e==null?"":e),a=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const r=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([a],{type:"text/plain"})});return await navigator.clipboard.write([r]),!0}catch{}return Fi(a)}const Me={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},zi="Скопировано",Kn=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${wa}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Поделиться фото" aria-label="Поделиться цитатой как фото">
            ${va}
        </button>
    </div>`;async function Vi(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const a=i=>{var l,c;(l=i.querySelector(".quote-copy-btn"))==null||l.addEventListener("click",()=>Yi(i,n)),(c=i.querySelector(".quote-share-btn"))==null||c.addEventListener("click",()=>Gi(i,n))},r=i=>{const l=document.getElementById("az_quote_wrap");l&&(l.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Kn}
            </div>
            <div class="quote-text-wrapper">
                ${i.html}
            </div>
        `,n={isFallback:!1,data:i},a(l))},o=()=>{const i=document.getElementById("az_quote_wrap");i&&(i.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Kn}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${Me.text}</blockquote>
                <cite class="quote-fallback-source">${Me.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:Me.text,link:Me.link,title:Me.source}},a(i))};let s=null;try{s=await br()}catch(i){console.warn("[Quote] Цитата дня Азбуки недоступна:",i)}s&&s.html?r(s):o()}function Yi(e,t){const n=Wi(e,t),a=`<blockquote>${Xn(n.text)}</blockquote><p><em>${Xn(n.source)}</em></p>`,r=`> ${n.text}

_${n.source}_`;Ga(a,r).then(o=>{te(o?zi:"Не удалось скопировать")})}function Wi(e,t){if(t&&t.isFallback)return{text:Me.text,source:Me.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let a="",r="";if(n){const o=Array.from(n.children).filter(s=>(s.innerText||"").trim());o.length>=2?(a=o[0].innerText.trim(),r=o.slice(1).map(s=>s.innerText.trim()).join(" ")):a=(n.innerText||"").trim()}if(!r){const o=t&&t.data&&t.data.title;r=o&&o.trim()||"Азбука веры"}return a&&!/^[«"„]/.test(a)&&(a=`«${a}»`),{text:a,source:r}}function Xn(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function Gi(e,t){const n=e.querySelector(".quote-share-btn");n&&(n.disabled=!0);try{const a=Ki(e,t),r={files:[a]};if(typeof navigator.share=="function"&&(!navigator.canShare||navigator.canShare(r))){await navigator.share(r);return}const o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=a.name,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),te("Пересылка недоступна. Скачиваем фото")}catch(a){if(a.name==="AbortError")return;console.error("[Quote] Ошибка отправки фото:",a),te("Не удалось поделиться фото")}finally{n&&(n.disabled=!1)}}function Qn(e,t,n){const a=[];for(const r of t.trim().split(/\n+/)){let o="";for(const s of r.trim().split(/\s+/)){const i=o?o+" "+s:s;if(e.measureText(i).width<=n){o=i;continue}o&&a.push(o),o="";for(const l of s)o&&e.measureText(o+l).width>n&&(a.push(o),o=""),o+=l}o&&a.push(o)}return a}function Ki(e,t){const n=e.querySelector(".quote-text-wrapper"),a=n.cloneNode(!0),r=a.lastElementChild;let o="";r&&(r.matches("cite, a, small, footer")||r.querySelector("a, cite")||a.children.length>1&&r.textContent.trim().length<90)&&(o=r.textContent.trim(),r.remove()),a.querySelectorAll("br").forEach(T=>T.replaceWith(`
`)),a.querySelectorAll("p, div, blockquote").forEach(T=>T.append(`
`));let s=a.textContent.trim();s||(s=n.innerText.trim(),o=""),!o&&(t!=null&&t.data.title)&&!s.includes(t.data.title)&&(o=t.data.title.trim());const i=getComputedStyle(e),l=T=>i.getPropertyValue("--"+T).trim(),c=l("font-main")||"Georgia, serif",d="italic 54px "+c,u="bold 33px "+c,p=document.createElement("canvas"),f=p.getContext("2d"),y=1080,k=84;f.font=d;const g=Qn(f,s,y-k*2);f.font=u;const b=Qn(f,o,y-k*2),$=164+g.length*72,m=$+(b.length?50+b.length*46:0)+k,v=Math.min(1,8192/m);p.width=Math.ceil(y*v),p.height=Math.ceil(m*v),f.scale(v,v);const S=f.createLinearGradient(0,0,y,m);S.addColorStop(0,l("paper-2")),S.addColorStop(1,l("surface")),f.fillStyle=S,f.fillRect(0,0,y,m),f.strokeStyle=l("gold"),f.lineWidth=2,f.globalAlpha=.55,f.strokeRect(29,29,y-58,m-58),f.globalAlpha=1,f.textAlign="center",f.fillStyle=l("primary"),f.font="bold 28px "+c,f.fillText("ЦИТАТА ДНЯ",y/2,112),f.fillStyle=l("gold");for(const T of[k,y-k-300])f.fillRect(T,101,300,2);f.fillStyle=l("primary"),f.font=d,g.forEach((T,N)=>f.fillText(T,y/2,215+N*72)),b.length&&(f.fillStyle=l("gold"),f.fillRect(y/2-45,$+24,90,3),f.fillStyle=l("text"),f.font=u,b.forEach((T,N)=>f.fillText(T,y/2,$+83+N*46)));const h=p.toDataURL("image/png").split(",")[1];if(!h)throw new Error("Ошибка экспорта PNG");const x=atob(h),I=new Uint8Array(x.length);for(let T=0;T<I.length;T++)I[T]=x.charCodeAt(T);return new File([I],"цитата-дня.png",{type:"image/png"})}function Xi(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function Ka(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:a,modifier:r="",showButton:o=!0,buttonText:s="Читать на Азбуке.ру →"}=n,i=t.link||Xi(t.html,null),l=o&&!!i;return e.innerHTML=`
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
    `,!0}function Xa(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Qa(e,t={}){if(!e)return;const{label:n,modifier:a="",heading:r="",text:o="",message:s="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:i="https://azbyka.ru/",linkText:l="Перейти на Азбуку.ру →"}=t,c=!!(r||o),d=c?`
            <div class="azbyka-text azbyka-fallback">
                ${r?`<h3 class="azbyka-fallback-title">${r}</h3>`:""}
                ${o?`<p class="azbyka-fallback-text">${o}</p>`:""}
            </div>`:`<p class="azbyka-empty">${s}</p>`,u=["azbyka-widget",c?"":"azbyka-widget--empty",a].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${u}">
            <div class="azbyka-label">${n}</div>
            ${d}
            ${i?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${l}
                    </a>
                </div>`:""}
        </div>
    `}const Pt="Вопрос дня",Zn={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function Qi(e){const t=document.getElementById(e);if(!t)return;Xa(t,Pt);let n=null;try{n=await vr()}catch(a){console.warn("[Question] Вопрос дня Азбуки недоступен:",a)}if(!n){Qa(t,{label:Pt,modifier:"azbyka-question",heading:Zn.heading,text:Zn.text});return}Ka(t,n,{label:Pt,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const Ht="Термин дня",Jn={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Zi(e){const t=document.getElementById(e);if(!t)return;Xa(t,Ht);let n=null;try{n=await wr()}catch(a){console.warn("[Term] Термин дня Азбуки недоступен:",a)}if(!n){Qa(t,{label:Ht,modifier:"azbyka-term",heading:Jn.heading,text:Jn.text});return}Ka(t,n,{label:Ht,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Ji="https://azbyka.ru/days/widgets/presentations.json",bn="Святые дня",el=12e3;async function tl(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${bn}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await nl(el),a=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!a)throw new Error("Пустой ответ");al(t,n.imgs,a)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),rl(t)}}}async function nl(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const a=new URLSearchParams({image:"1",prevNextLinks:"0"}),r=await fetch(`${Ji}?${a.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.json()}finally{clearTimeout(n)}}function al(e,t,n){const a=Array.isArray(t)?t.filter(Boolean):[],r=a.length?a[Math.floor(Math.random()*a.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${bn}</div>
        <div class="azbyka-saints-body">
            ${r?`<div class="days-image">${r}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const s=o.closest("a");o.alt=s&&s.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function rl(e){e.innerHTML=`
        <div class="azbyka-label">${bn}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function ol(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function sl(e,t,n){let l=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),l+=36;return Math.floor(l+36*e/(e+38))}function il(e){const s=[],i=e.length;let l=0,c=128,d=72,u=e.lastIndexOf("-");u<0&&(u=0);for(let p=0;p<u;p++){const f=e.charCodeAt(p);if(f>=128)throw new Error("bad punycode");s.push(f)}for(let p=u>0?u+1:0;p<i;){const f=l;let y=1;for(let g=36;;g+=36){if(p>=i)throw new Error("bad punycode");const b=ol(e.charCodeAt(p++));if(b<0)throw new Error("bad punycode digit");l+=b*y;const $=g<=d?1:g>=d+26?26:g-d;if(b<$)break;y*=36-$}const k=s.length+1;d=sl(l-f,k,f===0),c+=Math.floor(l/k),l%=k,s.splice(l,0,c),l++}return s.map(p=>String.fromCodePoint(p)).join("")}function ll(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return il(t.slice(4))}catch{return t}}).join(".")}function cl(){try{const e=location.origin,t=location.hostname,n=ll(t),a=e.replace(`://${t}`,`://${n}`),r=`${location.pathname}#services`;return{href:`${e}${r}`,display:`${a}${r}`}}catch{return{href:"#services",display:"#services"}}}const dl=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],ul=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],fl=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function pl(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function hl(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const a=Math.round((n-t)/864e5);return a<=0?"сегодня":a===1?"завтра":a===2?"послезавтра":`через ${a} ${pl(a)}`}const ml="Скопировано";function pe(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function gl(e,t){const{href:n,display:a}=cl(),r=e.map(c=>{const d=pe(c.time||"—:—"),u=pe(c.name||"Богослужение");return`<li>${d} — ${u}</li>`}).join(""),o=e.map(c=>{const d=c.time||"—:—",u=c.name||"Богослужение";return`• ${d} — ${u}`}).join(`
`),i=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${pe(t)}</strong></p><ul>${r}</ul></blockquote><p>Открыть календарь: <a href="${n}">${pe(a)}</a></p>`,l=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${a}`;return{html:i,plain:l}}let ke=null;function yl(e,t,n){ke&&(clearTimeout(ke),ke=null);let a=null;if(t.forEach(c=>{const d=String(c.time||"").match(/(\d{1,2}):(\d{2})/);if(!d)return;const u=parseInt(d[1],10)*60+parseInt(d[2],10);(a===null||u>a)&&(a=u)}),a===null)return;const r=Math.floor(a/60),o=a%60,i=new Date(n.date.getFullYear(),n.monthIndex,n.day,r,o,0,0).getTime()+3600*1e3-Date.now();if(i<=0)return;const l=Math.min(i+1e3,1440*60*1e3);ke=setTimeout(()=>{ke=null,Za(e)},l)}async function Za(e){var m,v,S;const t=document.getElementById(e);if(!t)return;const n=await ma(3);if(!n.length){ke&&(clearTimeout(ke),ke=null),t.innerHTML=`
            <div class="mob-nearest">
                <div class="mob-nearest-top">
                    <div class="kicker">Ближайшая служба</div>
                </div>
                <div class="mob-nearest-head">
                    <span class="mob-nearest-date">Расписание формируется</span>
                </div>
                <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
            </div>`;return}const a=Date.now(),r=h=>{const x=String(h.time||"").match(/(\d{1,2}):(\d{2})/),I=new Date(h.date);return I.setHours(x?+x[1]:0,x?+x[2]:0,0,0),I.getTime()};let o=n.filter(h=>!h.cancelled&&r(h)>a);o.length||(o=n.filter(h=>!h.cancelled));const s=o[0]||n[0],i=new Date(s.date).getTime(),c=(o.length?o:n).filter(h=>new Date(h.date).getTime()===i),d=n.filter(h=>h.cancelled&&r(h)>a&&(new Date(h.date).getTime()===i||r(h)<=r(s))).slice(0,3),u=s,p=`${fl[u.date.getDay()]}, ${u.day} ${ul[u.monthIndex]||""}`,f=hl(u.date),y=["вс","пн","вт","ср","чт","пт","сб"],k=h=>`${y[h.date.getDay()]} ${h.day} ${dl[h.monthIndex]||""}`.replace(/\s+/g," ").trim(),g=c.map(h=>`
        <li class="mob-svc${h.cancelled?" is-cancelled":""}">
            <span class="mob-svc-time">${h.time||"—:—"}</span>
            <span class="mob-svc-name">${pe(h.name)}${h.note?`<small class="mob-svc-note">${pe(h.note)}</small>`:""}</span>
            ${h.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
        </li>`).join(""),b=d.length?`
        <div class="mob-nearest-cancel">
            ${d.map(h=>`
                <div class="mob-cancel-item"><s>${pe(k(h))} · ${pe(h.time||"")} ${pe(h.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}
        </div>`:"";t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${wa}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${va}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${qr}
                    </button>
                </div>
            </div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${p}</span>
                <span class="mob-nearest-until">${f}</span>
            </div>
            <ul class="mob-nearest-list">${g}</ul>
            ${b}
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `;const $=t.querySelector(".mob-nearest");(m=$.querySelector(".mob-copy-btn"))==null||m.addEventListener("click",()=>{const{html:h,plain:x}=gl(c,p);Ga(h,x).then(I=>{te(I?ml:"Не удалось скопировать")})}),(v=$.querySelector(".mob-photo-btn"))==null||v.addEventListener("click",async h=>{const x=h.currentTarget;x.disabled=!0;try{const{blob:I,file:T}=await Ss($,{filename:"ближайшая-служба.png"}),N=await $s(T,I,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});Es(N)}catch(I){console.error("[Nearest] Не удалось сделать скриншот:",I),te("Не удалось создать картинку")}finally{x.disabled=!1}}),(S=$.querySelector(".mob-alarm-btn"))==null||S.addEventListener("click",async h=>{const x=h.currentTarget,I=u.date.getFullYear(),T=c.map((D,M)=>({year:I,monthIndex:D.monthIndex,day:D.day,time:D.time,name:D.name||"Богослужение",index:M}));if(!(!T.length||!await Xt())){x.disabled=!0;try{const D=zt(T),M=`sluzhba-${I}-${String(u.monthIndex+1).padStart(2,"0")}-${String(u.day).padStart(2,"0")}.ics`,z=Wt(D,M),W=await Gt(z,{title:"Богослужение",text:"Богослужение",downloadName:M});Kt(W,{calendar:!0})}catch(D){console.error("[Nearest] Не удалось собрать .ics:",D),te("Не удалось сохранить файл")}finally{x.disabled=!1}}}),yl(e,c,u)}const bl={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Se=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),gt=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function Ja(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await dr()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,Ja(e)};return}const a=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!a.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const r=new Map;a.forEach((m,v)=>{const S=m.category||"";r.has(S)||r.set(S,{label:m.categoryLabel||bl[S]||(S?S.replace(/_/g," "):"Другие фотографии"),indices:[]}),r.get(S).indices.push(v)});const o=4,s=m=>{const v=m.filter(S=>Number.isFinite(Number(a[S].cover))).sort((S,h)=>Number(a[S].cover)-Number(a[h].cover)).slice(0,o);return v.length?v:[m[0]]},i=[...r.values()].map(m=>({...m,coverIndices:s(m.indices)})),l=[];for(const m of i){const v=m.coverIndices[0];if(Number.isInteger(v)&&!l.includes(v)&&l.push(v),l.length===o)break}for(let m=0;m<a.length&&l.length<o;m++)l.includes(m)||l.push(m);const c=[{label:"Все фотографии",indices:a.map((m,v)=>v),coverIndices:l},...i];let d=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${c.map((m,v)=>{const S=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${v}">
                        <div class="gallery-album-cover${S.length>1?" gallery-album-cover--collage":""}" data-count="${S.length}">
                            ${S.map(h=>`<img src="${Se(a[h].src)}" alt="" loading="lazy" decoding="async">`).join("")}
                        </div>
                        <span class="gallery-album-info">${Se(m.label)}<small>${m.indices.length} фото</small></span>
                    </button>`}).join("")}
            </div>
            <section class="gallery-detail" hidden>
                <button type="button" class="gallery-back">← Назад к альбомам</button>
                <h2 class="gallery-album-title" tabindex="-1"></h2>
                <p class="gallery-album-count"></p>
                <div class="gallery-grid gallery-photos"></div>
            </section>
        </div>`;const u=t.querySelector(".gallery-albums"),p=t.querySelector(".gallery-detail"),f=t.querySelector(".gallery-photos"),y=t.querySelector(".gallery-album-title");let k=null,g=0;const b=t.querySelector(".gallery-page-head"),$=()=>d?d.indices.map(m=>a[m]):[];u.addEventListener("click",m=>{const v=m.target.closest("[data-album]");v&&(d=c[Number(v.dataset.album)],d&&(k=v,g=window.scrollY,y.textContent=d.label,p.querySelector(".gallery-album-count").textContent=`${d.indices.length} фото`,f.innerHTML=d.indices.map(S=>vl(a[S],S)).join(""),wl(f),u.hidden=!0,b.hidden=!0,p.hidden=!1,y.focus({preventScroll:!0}),p.scrollIntoView({block:"start",behavior:"instant"})))}),p.querySelector(".gallery-back").addEventListener("click",()=>{p.hidden=!0,f.replaceChildren(),d=null,u.hidden=!1,b.hidden=!1,k==null||k.focus({preventScroll:!0}),window.scrollTo({top:g,behavior:"instant"})}),u.querySelectorAll("img").forEach(m=>{const v=()=>{m.style.visibility="hidden"};m.addEventListener("error",v),m.complete&&!m.naturalWidth&&v()}),kl({grid:f,photos:a,getVisiblePhotos:$})}function vl(e,t){const n=e.alt||"",a=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${Se(a)}" data-index="${t}"
                aria-label="${Se(n||"Открыть фотографию")}">
            <img src="${Se(e.src)}" alt="${Se(n)}" loading="lazy" decoding="async">
        </button>`}function wl(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const a=t.closest(".gallery-item"),r=document.createElement("span");r.className="gallery-item-placeholder",r.textContent="✥",t.replaceWith(r),a&&(a.dataset.broken="1",a.disabled=!0,a.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function kl({grid:e,photos:t,getVisiblePhotos:n}){const a=document.createElement("div");a.className="gallery-lightbox",a.hidden=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Просмотр фотографий"),a.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(a);const r=a.querySelector(".gallery-lightbox-stage"),o=a.querySelector(".gallery-lightbox-img"),s=a.querySelector(".gallery-lightbox-counter"),i=a.querySelector(".gallery-lightbox-caption"),l=a.querySelector(".gallery-lightbox-thumbs"),c=a.querySelector(".gallery-lightbox-close"),d=a.querySelector('[data-dir="prev"]'),u=a.querySelector('[data-dir="next"]');let p=[],f=0,y=!1,k=null;o.addEventListener("error",()=>{y&&(o.hidden=!0,i.textContent="Не удалось загрузить фотографию",i.hidden=!1)});let g=0;const b=()=>{l.innerHTML=p.map((T,N)=>{const M=T.alt||""||`Фото ${N+1} из ${p.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${N}"
                        aria-label="${Se(M)}">
                    <img src="${Se(T.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},$=(T=gt())=>{const N=l.querySelectorAll(".gallery-lightbox-thumb");N.forEach((M,z)=>{const W=z===f;M.classList.toggle("active",W),W?M.setAttribute("aria-current","true"):M.removeAttribute("aria-current")});const D=N[f];D&&typeof D.scrollIntoView=="function"&&D.scrollIntoView({behavior:T,inline:"center",block:"nearest"})},m=({scroll:T=gt()}={})=>{const N=p[f];if(!N)return;o.hidden=!1,s.textContent=`${f+1} / ${p.length}`,o.src=N.src;const D=N.alt||"";o.alt=D,i.textContent=D,i.hidden=!D;const M=p.length>1;d.hidden=!M,u.hidden=!M,l.hidden=!M,$(T)},v=T=>{p.length<=1||(f=(f+T+p.length)%p.length,m({scroll:gt()}))},S=(T,N)=>{const D=new Set([...e.querySelectorAll(".gallery-item:disabled")].map(M=>t[Number(M.dataset.index)]));p=n().filter(M=>!D.has(M)),p.length&&(f=p.indexOf(t[T]),f<0&&(f=0),k=N||null,a.hidden=!1,y=!0,document.body.classList.add("gallery-lightbox-open"),b(),m({scroll:"auto"}),c.focus({preventScroll:!0}))},h=()=>{y&&(a.hidden=!0,y=!1,o.removeAttribute("src"),l.replaceChildren(),p=[],document.body.classList.remove("gallery-lightbox-open"),k&&document.contains(k)&&k.focus({preventScroll:!0}),k=null)};e.addEventListener("click",T=>{const N=T.target.closest(".gallery-item");if(!N||N.dataset.broken==="1")return;const D=Number(N.dataset.index);Number.isInteger(D)&&S(D,N)}),l.addEventListener("click",T=>{const N=T.target.closest(".gallery-lightbox-thumb");if(!N)return;const D=Number(N.dataset.thumbIndex);!Number.isInteger(D)||D===f||(f=D,m({scroll:gt()}))}),c.addEventListener("click",h),d.addEventListener("click",()=>v(-1)),u.addEventListener("click",()=>v(1)),a.addEventListener("click",T=>{Date.now()-g<350||(T.target===a||T.target===r)&&h()});let x=null,I=null;r.addEventListener("touchstart",T=>{T.touches.length===1&&(x=T.touches[0].clientX,I=T.touches[0].clientY)},{passive:!0}),r.addEventListener("touchcancel",()=>{x=I=null}),r.addEventListener("touchend",T=>{if(x===null)return;const N=T.changedTouches[0],D=N.clientX-x,M=N.clientY-I;x=null,I=null,!(Math.abs(D)<40||Math.abs(D)<=Math.abs(M))&&(g=Date.now(),v(D<0?1:-1))},{passive:!0}),document.addEventListener("keydown",T=>{if(y)if(T.key==="Tab"){const N=[...a.querySelectorAll("button:not([disabled])")].filter(z=>z.getClientRects().length),D=N[0],M=N[N.length-1];T.shiftKey&&(document.activeElement===D||!a.contains(document.activeElement))?(T.preventDefault(),M==null||M.focus()):!T.shiftKey&&(document.activeElement===M||!a.contains(document.activeElement))&&(T.preventDefault(),D==null||D.focus())}else T.key==="Escape"?h():T.key==="ArrowLeft"?(T.preventDefault(),v(-1)):T.key==="ArrowRight"&&(T.preventDefault(),v(1))})}const er="weather_snow_cache",Sl=1800*1e3,$l=5e3,El=55.835,xl=38.185,Tl=new Set([71,73,75,77,85,86]),Ml=`https://api.open-meteo.com/v1/forecast?latitude=${El}&longitude=${xl}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let yt=null;function Ll(){try{const e=localStorage.getItem(er);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function Al(e){try{localStorage.setItem(er,JSON.stringify(e))}catch{}}async function Cl(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},$l);try{const n=await fetch(Ml,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const a=await n.json(),r=a&&a.current;if(!r)throw new Error("в ответе нет блока current");const o=Number(r.weather_code),s=Number(r.snowfall||0);return Tl.has(o)||s>0}finally{clearTimeout(t)}}async function Il(){const e=Ll();return e&&Date.now()-e.ts<Sl?e.snowing:(yt||(yt=Cl().then(t=>(Al({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{yt=null})),yt)}const ea="snow-layer",Nl="snowflake",Rl=26,Dl=14,tr="(max-width: 767px)",tn="snow_override";let le=null,ta=!1,na=0,jt=null;function _l(e){try{return localStorage.getItem(e)}catch{return null}}function aa(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function ql(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function vn(){return!!(window.matchMedia&&window.matchMedia(tr).matches)}function nr(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function Bl(){return vn()?Dl:Rl}function ar(){const e=_l(tn);return e==="on"||e==="off"?e:null}function je(e){e==="on"||e==="off"?aa(tn,e):aa(tn,null)}function Ol(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?je("on"):["0","false","off","no"].includes(t)?je("off"):je(null),e.delete("snow");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function Pl(){return jt||(jt=Il()),jt}function Hl(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function jl(e){const t=document.createElement("span");t.className=Nl;const n=(e+1)*7919,a=u=>Hl(n+u),r=3+Math.round(a(1)*4),o=a(2)*100,s=9+a(3)*10,i=-(a(4)*19),l=Math.round(a(5)*60-30),c=.35+a(6)*.5,d=.6+a(7)*.9;return t.style.width=`${r}px`,t.style.height=`${r}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${s.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${i.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${l}px`),t.style.setProperty("--snow-opacity",c.toFixed(2)),t.style.setProperty("--snow-scale",d.toFixed(2)),t}function Ul(){if(le||document.querySelector(`.${ea}`))return;le=document.createElement("div"),le.className=ea,le.setAttribute("aria-hidden","true");const e=Bl();for(let t=0;t<e;t+=1)le.appendChild(jl(t));document.body.appendChild(le)}function Fl(){le&&(le.remove(),le=null)}async function zl(){if(ql())return!1;const e=ar();if(e==="on")return!0;if(e==="off"||!ot()||!vn()||!nr())return!1;const t=await Pl();return t===null?!0:t}async function ra(){const e=na+=1,t=await zl();e===na&&(t?Ul():Fl())}function bt(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>ra()):setTimeout(()=>ra(),0)}function Vl(){if(!ta){if(ta=!0,Ol(),window.addEventListener("hashchange",bt),window.matchMedia){const e=window.matchMedia(tr);e.addEventListener?e.addEventListener("change",bt):e.addListener&&e.addListener(bt)}bt()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{je("on"),window.location.reload()},off:()=>{je("off"),window.location.reload()},auto:()=>{je(null),window.location.reload()},state:()=>({override:ar(),winter:ot(),mobile:vn(),home:nr(),layer:!!le})});const Yl=["home","services","calendar","readings","church","gallery","install","contacts"];function Wl(){const e=(location.hash||"#home").slice(1);let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":Yl.includes(t)?t:"home"}let oa=!1,sa=!1,ia=!1,la=!1;function ca(){const e=Wl();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="calendar"&&!oa&&(oa=!0,Fs("orthodox-calendar-root")),e==="readings"&&!sa&&(sa=!0,Ws("readings-root")),e==="gallery"&&!ia&&(ia=!0,Ja("gallery-root")),e==="install"&&!la&&(la=!0,ji("install-guide-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{cr(),Vl(),_r("header-root"),Lr(),Hr("hero-root"),xr(),Kr("mobile-nav-root"),Vi("azbyka-quote-root"),Za("home-nearest-root"),Qi("azbyka-question-root"),Zi("azbyka-term-root"),tl("azbyka-saints-root"),di("church-intro"),ci("church-root"),fi("contacts-root"),Xr("services-welcome-root",!0),Rs("calendar-root"),Gs("footer-root"),window.addEventListener("hashchange",ca),ca(),Ci(),await Gl()});async function Gl(){if(!localStorage.getItem("welcome_shown")){$t({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const a=await Ln();a&&localStorage.setItem("app_version",a.version);return}const t=await Ln();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&($t({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Kl()}async function Kl(){const e=await rn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const a=Date.now(),r=t.find(o=>Je(o,a)&&o.popup!==!1&&!n.includes(o.id));r&&$t({type:r.type||"announcement",title:r.title,message:r.message,items:r.items,image:r.image,imageAlt:r.title||"Объявление",buttonText:r.buttonText,thanksText:r.thanksText,actionText:r.actionText,actionHref:r.actionHref,onClose:()=>window.dispatchEvent(new CustomEvent("feed-read",{detail:r}))})}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
