(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const jt="season_override",rr=[11,0,1];function or(e){try{return localStorage.getItem(e)}catch{return null}}function $n(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function ca(e=new Date){return rr.includes(e.getMonth())?"winter":"summer"}function da(){const e=or(jt);return e==="winter"||e==="summer"?e:null}function Be(e){e==="winter"||e==="summer"?$n(jt,e):$n(jt,null)}function sr(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?Be("winter"):["0","false","off","no"].includes(t)?Be("summer"):Be(null),e.delete("winter");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function ot(){return(da()||ca())==="winter"}function ir(){sr();const e=ot();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{Be("winter"),window.location.reload()},off:()=>{Be("summer"),window.location.reload()},auto:()=>{Be(null),window.location.reload()},state:()=>({winter:ot(),dateSeason:ca(),override:da()})});function At(e){if(typeof e=="string")return e;if(e&&typeof e=="object"){if(typeof e.text=="string")return e.text;if(typeof e.service=="string")return e.service}return""}function we(e){if(e&&typeof e=="object"&&(e.cancelled===!0||e.cancel===!0))return!0;const t=At(e);return/^\s*[×✕!]\s*/.test(t)||/отмен/i.test(t)}function ua(e){return e&&typeof e=="object"&&typeof e.note=="string"?e.note.trim():""}function en(e){return At(e).replace(/^\s*[×✕!]\s*/,"").replace(/\s*[—–-]?\s*\(?отмен[а-яё]*\)?\s*$/i,"").trim()}const Rt=new Map;async function oe(e){if(Rt.has(e))return Rt.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return Rt.set(e,n),n}async function lr(){try{const e=await oe("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function cr(){try{const e=await oe("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function dr(){try{const e=await oe("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function ur(){try{return await oe("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function fr(e){return String(e).padStart(2,"0")}const En=new Set;async function kt(e,t,n=!1){const a=new Date,r=Number.isInteger(e)?e:a.getFullYear(),o=Number.isInteger(t)?t:a.getMonth(),s=[`./data/schedule/${r}/${fr(o+1)}.json`,`./data/schedule/${r}/${o+1}.json`];for(const i of new Set(s))if(!En.has(i))try{const c=await oe(i);return c&&c.year===void 0&&(c.year=r),c&&c.monthIndex===void 0&&(c.monthIndex=o),c}catch(c){if(c.status===404)En.add(i);else if(n)throw c}return null}async function xn(e){const t=Number.isInteger(e)?e:new Date().getFullYear();try{const n=await oe(`./data/news/${t}/index.json`);return Array.isArray(n)?n:n.news||[]}catch{return[]}}async function fa(){try{return await oe("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function tn(){try{return await oe("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function Tn(){try{return await oe("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function nn(){try{const e=await oe("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function pr(){try{const e=await oe("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function pa(e=3,t=new Date){const n=p=>{const u=At(p).match(/(\d{1,2}):(\d{2})/);return u?parseInt(u[1],10)*60+parseInt(u[2],10):null},a=(p,u,g)=>{const{year:w,monthIndex:y}=p,b=new Date(w,y,u);return(g.services||[]).map($=>{const m=en($),v=m.match(/(\d{1,2}:\d{2})/);return{date:b,day:u,monthIndex:y,time:v?v[1]:"",name:(v?m.replace(v[0],""):m).trim(),cancelled:we($),note:ua($),saint:g.saint||""}})},r=(p,u,g)=>{const{year:w,monthIndex:y}=p;let b=null;if((g.services||[]).forEach(S=>{const h=n(S);h!=null&&(b===null||h>b)&&(b=h)}),b===null)return new Date(w,y,u+1,0,0,0,0).getTime();const $=Math.floor(b/60),m=b%60;return new Date(w,y,u,$,m,0,0).getTime()+36e5},o=p=>Object.keys(p.days).map(Number).sort((u,g)=>u-g).filter(u=>{const g=p.days[u];return!g||!Array.isArray(g.services)||!g.services.length?!1:t.getTime()<r(p,u,g)}),s=(p,u,g)=>{const w=[];let y=0;for(const b of u){const $=p.days[b];if(!(!$||!Array.isArray($.services)||!$.services.length)&&(w.push(...a(p,b,$)),y+=1,y>=g))break}return w},i=await kt();if(i&&i.days){const p=o(i);if(p.length){const u=s(i,p,e);if(u.length)return u}}const c=i&&Number.isInteger(i.year)&&Number.isInteger(i.monthIndex)?i:{year:t.getFullYear(),monthIndex:t.getMonth()};let l=c.year,d=c.monthIndex+1;d>11&&(d=0,l+=1);const f=await kt(l,d);if(f&&f.days){const p=o(f);if(p.length){const u=s(f,p,e);if(u.length)return u}}if(i&&i.days){const p=Object.keys(i.days).map(Number).sort((u,g)=>u-g);return s(i,p,e)}return[]}const hr="https://azbyka.ru/wp-json/az/v1",mr=12e3;async function an(e){const t=new AbortController,n=setTimeout(()=>t.abort(),mr);try{const a=await fetch(`${hr}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);const r=await a.json();return!r||!r.html?null:{html:String(r.html),link:typeof r.link=="string"?r.link:null,title:typeof r.title=="string"?r.title:""}}catch(a){return console.warn(`[dataService] Азбука (${e}) недоступна:`,a),null}finally{clearTimeout(n)}}function gr(){return an("bquote-of-day")}function yr(){return an("question-of-day")}function br(){return an("term-of-day")}const vr="./images/common/hero.jpg",wr="./images/common/hero_winter.jpg";function ha(e=ot()){return e?wr:vr}const ie=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function kr(e){const t=typeof e=="string"?e.trim():"";return/^(#|\/|\.\/|https?:\/\/|mailto:|tel:)/i.test(t)?t:""}function Sr(e){const t=typeof e=="string"?e.trim():"";return/^\.?\/?images\/[^?#]+$/i.test(t)&&!t.includes("..")?t:""}function St(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const a=e.message?`<p class="info-message">${ie(e.message)}</p>`:"",r=Array.isArray(e.items)&&e.items.length?`<ul class="info-list">${e.items.map(b=>`<li>${ie(b)}</li>`).join("")}</ul>`:"",o=kr(e.actionHref),s=e.actionText||"Подробнее",i=/^https?:\/\//i.test(o),c=o?`<a class="info-btn info-btn--action" href="${ie(o)}"${i?' target="_blank" rel="noopener noreferrer"':""}>${ie(s)}</a>`:"",l=Sr(e.image),d=l?`<a class="poster-link" href="${ie(l)}" target="_blank" rel="noopener" aria-label="Открыть афишу в полном размере"><img class="info-image" src="${ie(l)}" alt="${ie(e.imageAlt||e.title||"Объявление")}" loading="lazy" decoding="async"></a>`:"";n.innerHTML=`
        <div class="modal-content info-modal${l?" with-poster":""}" role="dialog" aria-modal="true" aria-labelledby="info-heading">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 id="info-heading" class="info-title">${ie(e.title||"Информация")}</h3>
                ${d}
                ${a}
                ${r}
                <div class="info-actions">
                    ${c}
                    <button type="button" class="info-btn info-ok${o?" info-btn--ghost":""}">${ie(e.buttonText||"Понятно")}</button>
                </div>
                ${e.thanksText?`<p class="info-thanks">${ie(e.thanksText)}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const f=n.querySelector(".modal-close"),p=n.querySelector(".info-ok"),u=n.querySelector(".info-btn--action"),g=n.querySelector(".info-image");g&&g.addEventListener("error",()=>{g.parentElement.remove(),n.querySelector(".info-modal").classList.remove("with-poster")},{once:!0});const w=document.activeElement;n.addEventListener("keydown",b=>{if(b.key==="Escape"&&y(),b.key!=="Tab")return;const $=n.querySelectorAll("button,a[href]"),m=$[$.length-1];b.shiftKey&&b.target===f&&(b.preventDefault(),m.focus()),!b.shiftKey&&b.target===m&&(b.preventDefault(),f.focus())}),setTimeout(()=>{n.classList.contains("active")&&f.focus({preventScroll:!0})},50);const y=()=>{var b;(b=e.onClose)==null||b.call(e),w!=null&&w.isConnected&&w.focus({preventScroll:!0}),n.classList.remove("active"),setTimeout(()=>n.remove(),300)};f.addEventListener("click",y),p.addEventListener("click",y),u&&u.addEventListener("click",y),n.addEventListener("click",b=>{b.target===n&&y()})}function Mn(e,t){return Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(e)?e+(t?"T23:59:59.999+03:00":"T00:00:00+03:00"):e)}function Je(e,t=Date.now()){return!!e&&e.enabled!==!1&&(!e.date||Mn(e.date,!1)<=t)&&(!e.until||Mn(e.until,!0)>=t)}const Z=(e,t)=>{const n=document.createElement(e);return t&&(n.textContent=t),n};function ma(e){St({type:e.type||"announcement",title:e.title||"Объявление",message:e.message||e.text||e.short||"",items:e.items,image:e.image,imageAlt:e.title||"Объявление",buttonText:e.buttonText||"Понятно",thanksText:e.thanksText,actionText:e.actionText,actionHref:e.actionHref})}async function $r(){const e=document.getElementById("parish-feed");if(!e)return;const t=e.parentNode,n=e.nextSibling,a=window.matchMedia("(min-width: 768px)");let r=[],o=[],s=!1;const i=()=>document.querySelector("#hero-root .hero-inner");function c(y,b,$){if($==="announcement"){const v=Z("section");v.className="notice-stack",v.setAttribute("aria-label",y);for(const S of b){const h=Z("button");h.type="button",h.className="notice-pill",h.setAttribute("aria-haspopup","dialog");const x=S.title||S.date;x&&x!=="Объявление"&&h.append(Z("strong",x));const I=Z("span","→");I.setAttribute("aria-hidden","true"),h.append(Z("span","Объявление"),I),h.onclick=()=>{window.dispatchEvent(new CustomEvent("feed-read",{detail:S})),ma(S)},v.append(h)}return v}const m=Z("section");m.className="lit-card parish-feed-card parish-feed-card--"+$,m.append(Z("h2",y));for(const v of b){const S=Z("article");S.append(Z("h3",v.title||"Объявление")),v.date&&S.append(Z("small",v.date));const h=typeof v.image=="string"&&/^\.?\/?images\/[^?#]+$/i.test(v.image)&&!v.image.includes("..")?v.image:"",x=typeof v.short=="string"?v.short.trim():"",I=v.message||v.text||"",T=Array.isArray(v.items)&&v.items.length?v.items:null;if(h){const N=Z("img");N.src=h,N.alt=v.title||"Объявление",N.loading="lazy",S.append(N)}if(I?S.append(Z("p",I)):x&&S.append(Z("p",x)),T){const N=Z("ul");for(const R of T)N.append(Z("li",String(R)));S.append(N)}m.append(S)}return m}function l(){s&&(e.replaceChildren(),r.length&&e.append(c("Объявления",r,"announcement")),o.length&&e.append(c("Новости прихода",o,"news")))}function d(){if(a.matches){const y=i();if(!y)return;const b=y.querySelector(".hero-service"),$=b?e.previousElementSibling===b:y.lastElementChild===e;(e.parentNode!==y||!$)&&(b?y.insertBefore(e,b.nextSibling):y.append(e)),e.className="parish-feed parish-feed--hero"}else e.parentNode!==t&&t.insertBefore(e,n),e.className="container parish-feed";l()}document.addEventListener("hero:rendered",d),a.addEventListener?a.addEventListener("change",d):a.addListener&&a.addListener(d);const f=new Date().getFullYear(),[p,u,g]=await Promise.all([nn(),xn(f),xn(f-1)]),w=Date.now();r=p.filter(y=>Je(y,w)),setInterval(()=>{const y=p.filter(b=>Je(b));(y.length!==r.length||y.some((b,$)=>b!==r[$]))&&(r=y,l())},1e3),o=[...u,...g].filter(y=>y&&y.enabled!==!1&&(!y.date||Date.parse(y.date)<=w)).sort((y,b)=>String(b.date||"").localeCompare(String(y.date||""))).slice(0,10),s=!0,d()}const Er=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`,xr=Er("M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4zM10 21h4");function Tr(){const e=document.createElement("button");e.className="notice-trigger",e.innerHTML=xr+"<b></b>",document.querySelector(".header-actions").prepend(e);const t=document.createElement("dialog");t.className="inbox",t.setAttribute("aria-label","Уведомления"),t.innerHTML='<header><h2>Уведомления</h2><button aria-label="Закрыть">×</button></header><div></div><button class="mark">Отметить все прочитанными</button>',document.body.append(t),t.querySelector("header button").onclick=()=>t.close(),t.onclick=l=>{if(l.target===t){const d=t.getBoundingClientRect();(l.clientX<d.left||l.clientX>d.right||l.clientY<d.top||l.clientY>d.bottom)&&t.close()}};const n=l=>l.id||l.title+l.message,a=t.querySelector(".mark");let r=[];window.addEventListener("feed-read",({detail:l})=>s([l]));function o(){try{const l=JSON.parse(localStorage.getItem("seen_announcements"));if(Array.isArray(l))return l}catch{}return[]}function s(l){localStorage.setItem("seen_announcements",JSON.stringify([...new Set([...o(),...l.map(n)])])),i()}function i(){const l=r.filter(u=>Je(u)),d=o(),f=l.filter(u=>!d.includes(n(u)));e.querySelector("b").textContent=f.length||"",e.title="Уведомления · "+f.length,e.setAttribute("aria-label",e.title);const p=t.querySelector("div");p.textContent=l.length?"":"Новых объявлений пока нет";for(const u of l){const g=document.createElement("button");g.className=f.includes(u)?"fresh":"";const w=document.createElement("strong");w.textContent=u.title||"Объявление",g.append(w,u.short||u.message||u.text||"Подробнее"),g.onclick=()=>{t.close(),s([u]),ma(u)},p.append(g)}a.hidden=!f.length,a.onclick=()=>s(f)}e.onclick=()=>{i(),t.showModal()},window.addEventListener("storage",i),document.addEventListener("visibilitychange",i);let c="";setInterval(()=>{const l=r.filter(d=>Je(d)).map(n).join("|");l!==c&&(c=l,i())},1e3),nn().then(l=>{r=l,i()})}function Mr(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Ar(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function An(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let a=e==="dark"||!e&&t?"dark":"light";return n&&(a="light"),document.body.classList.toggle("dark-theme",a==="dark"),a}const Lr=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,Cr=`<img class="brand-symbol" src="${Lr}" alt="" aria-hidden="true">`,Ir=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#readings",page:"readings",label:"Чтения"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],Nr=Ir.filter(e=>e.page!=="calendar");function Dr(e){const t=document.getElementById(e);if(!t)return;Mr(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Cr}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${Nr.map(r=>`<a href="${r.href}" data-page="${r.page}" class="${r.page==="home"?"active":""}">${r.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),a=r=>{const o=r==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};a(An()),n.addEventListener("click",()=>{a(Ar())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{a(An())})}function ga(e,t,n=""){const a="http://www.w3.org/2000/svg",r=document.createElementNS(a,"svg");n&&r.setAttribute("class",n),r.setAttribute("aria-hidden","true"),r.setAttribute("focusable","false");const o=document.createElementNS(a,"use");return o.setAttribute("href",`${e}#${t}`),r.appendChild(o),r}const rn=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,ya=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,ba=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Rr=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,Ln=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,va=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,_r=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${rn}</svg>`,qr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Br=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Or(e){const t=document.getElementById(e);if(!t)return;const n=ha();let a=[];try{a=await pa(3)}catch{a=[]}const r=h=>{const x=String(h.time||"").match(/(\d{1,2}):(\d{2})/),I=new Date(h.date);return I.setHours(x?+x[1]:0,x?+x[2]:0,0,0),I.getTime()},o=Date.now();let s=a.filter(h=>!h.cancelled&&r(h)>o);s.length||(s=a.filter(h=>!h.cancelled));const i=s[0]||a[0]||null,c=i?new Date(i.date).getTime():0,l=i?(s.length?s:a).filter(h=>new Date(h.date).getTime()===c):[],d=i?a.filter(h=>h.cancelled&&r(h)>o&&(new Date(h.date).getTime()===c||r(h)<=r(i))).slice(0,3):[],f=i,p=f?`${qr[f.date.getDay()]}, ${f.day} ${Br[f.monthIndex]}`:"",u=h=>String(h!=null?h:"").replace(/[&<>"]/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[x]),g=["вс","пн","вт","ср","чт","пт","сб"],w=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],y=h=>`<div class="note-time${h.cancelled?" is-cancelled":""}">${h.time||"—:—"}</div>
           <div class="note-type${h.cancelled?" is-cancelled":""}">${u(h.name)}${h.note?` <small class="note-note">${u(h.note)}</small>`:""}${h.cancelled?' <span class="svc-cancel-tag">отмена</span>':""}</div>`,b=h=>`<li class="note-service${h.cancelled?" is-cancelled":""}">
                       <span class="note-service-time">${h.time||"—:—"}</span>
                       <span class="note-service-name">${u(h.name)}</span>
                       ${h.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
                   </li>`,$=l.length===1?y(l[0]):`<ul class="note-services">${l.map(b).join("")}</ul>`,m=d.length?`<div class="hero-cancel">${d.map(h=>`<div class="hero-cancel-item"><s>${g[h.date.getDay()]} ${h.day} ${w[h.monthIndex]||""} · ${u(h.time||"")} ${u(h.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}</div>`:"";t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${_r}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <div class="hero-actions"><a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a><a class="pill-button pill-button--ghost" href="#readings">Помолиться <span>›</span></a></div>

                ${f?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${va}</span> Ближайшее богослужение</div>
                    <div class="note-date">${p}</div>
                    ${$}
                    ${m}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const v=t.querySelector(".hero");v&&Pr(v,n);const S=t.querySelector(".hero h1");S&&Hr(S),document.dispatchEvent(new Event("hero:rendered"))}function Pr(e,t){const n=o=>{const s=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${s}")`)},a=ha(!1);if(n(t),t===a)return;const r=new Image;r.onerror=()=>n(a),r.src=new URL(t,document.baseURI).href}function Hr(e){function t(){e.style.fontSize="";const r=e.parentElement,o=r?r.clientWidth:e.clientWidth;if(!o)return;let s=parseFloat(getComputedStyle(e).fontSize)||38,i=0;for(;e.scrollWidth>o+1&&s>12&&i<60;)s-=1,e.style.fontSize=s+"px",i++}t();let n=null;const a=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",a),window.addEventListener("orientationchange",a),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(a).observe(e.parentElement||e)}const jr=new URL("./assets/icons/chram.png",document.baseURI).href,qe={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${rn}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${jr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},Ur=[{href:"#home",page:"home",label:"Главная",icon:qe.home},{href:"#services",page:"services",label:"Службы",icon:qe.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:qe.calendar},{href:"#readings",page:"readings",label:"Чтения",icon:qe.readings},{href:"#church",page:"church",label:"О храме",icon:qe.about}],Fr=Ur.filter(e=>e.page!=="calendar"),zr=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"},{href:"#install",label:"Установить приложение"}],Vr=["gallery","install","contacts"];function Yr(){const e=(location.hash||"#home").slice(1)||"home";let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":t}function Wr(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${zr.map(i=>`<a href="${i.href}">${i.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${Fr.map(i=>`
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
    `;const n=document.getElementById("mobileMore"),a=document.getElementById("mobileMoreBtn"),r=document.getElementById("mobileMoreBackdrop"),o=()=>{const i=n.classList.contains("open"),c=Vr.includes(Yr());a.classList.toggle("active",i||c),a.setAttribute("aria-expanded",String(i)),r&&r.classList.toggle("open",i)},s=()=>{n.classList.remove("open"),o()};a.addEventListener("click",()=>{n.classList.toggle("open"),o()}),r&&r.addEventListener("click",s),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(i=>{i.addEventListener("click",s)}),tn().then(i=>{const c=i&&i.social&&i.social.vk;if(!c)return;const l=document.createElement("a");l.href=c,l.textContent="Группа ВКонтакте",l.target="_blank",l.rel="noopener noreferrer",l.addEventListener("click",s),n.appendChild(l)}).catch(()=>{}),window.addEventListener("hashchange",s),o()}function Gr(e,t={}){const n=document.getElementById(e);if(!n)return;const a=typeof t=="boolean"?t:!!t.compact,r=new Date().getHours();let o="Добро пожаловать";r>=5&&r<12?o="Доброе утро":r>=12&&r<18?o="Добрый день":o="Добрый вечер";const s=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],c=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],l=`${s.getDate()} ${c[s.getMonth()]}, ${i[s.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${a?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${l}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}const Kr=180,Xr=60,Qr="Храм Георгия Победоносца, Монино",Zr="-//Храм Георгия Победоносца в Монино//Расписание//RU";function Ve(e){return String(e).padStart(2,"0")}function Ye(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function Cn(e){let t=0;for(const n of e){const a=n.codePointAt(0);a<=127?t+=1:a<=2047?t+=2:a<=65535?t+=3:t+=4}return t}function Jr(e){if(Cn(e)<=75)return e;const t=[];let n="",a=0;for(const r of e){const o=Cn(r);a+o>75&&n?(t.push(n),n=" "+r,a=1+o):(n+=r,a+=o)}return n&&t.push(n),t.join(`\r
`)}function vt(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+Ve(t.getUTCMonth()+1)+Ve(t.getUTCDate())+"T"+Ve(t.getUTCHours())+Ve(t.getUTCMinutes())+Ve(t.getUTCSeconds())+"Z"}function Lt(e,t,n,a){const r=String(a||"").match(/(\d{1,2}):(\d{2})/),o=r?parseInt(r[1],10):0,s=r?parseInt(r[2],10):0,i=Date.UTC(e,t,n,o,s,0,0)-Kr*60*1e3;return new Date(i)}function Ke(e){const t=en(e),n=t.match(/(\d{1,2}:\d{2})/),a=n?n[1]:"",r=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:a,name:r}}function In(e,t,n,a,r={}){const o=Date.now(),s=r.onlyFuture!==!1;return(Array.isArray(a)?a:[]).filter(i=>!we(i)).map((i,c)=>{const{time:l,name:d}=Ke(i),f=Lt(e,t,n,l);return{year:e,monthIndex:t,day:n,time:l,name:d,index:c,location:r.location,description:r.description,_startMs:f.getTime()}}).filter(i=>!s||i._startMs>o).map(({_startMs:i,...c})=>c)}function eo(e,t,n){const a=e.time||"",r=e.name||"Богослужение",o=e.location||Qr,s=Lt(e.year,e.monthIndex,e.day,a),i=new Date(s.getTime()+Xr*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${vt(s).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${vt(s)}`,`DTEND:${vt(i)}`,`SUMMARY:${Ye(r)}`,`DESCRIPTION:${Ye(e.description||r)}`,`LOCATION:${Ye(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${Ye(r)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${Ye(r)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Ut(e,t={}){const n=t.now instanceof Date?t.now:new Date,a=vt(n),r=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${Zr}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((s,i)=>{Lt(s.year,s.monthIndex,s.day,s.time||"").getTime()<=r||o.push(...eo(s,a,i))}),o.push("END:VCALENDAR"),o.map(Jr).join(`\r
`)+`\r
`}function to(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const wa=112,ka=72,Sa=89,$a=115;let _t;function no(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let a=0;a<8;a++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function ao(e){let t=-1;_t||(_t=no());for(let n=0;n<e.length;n++)t=_t[(t^e[n])&255]^t>>>8;return t^-1}function ro(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===wa&&e[n-2]===ka&&e[n-1]===Sa&&e[n]===$a)return n-3;return 0}function oo(e,t,n=!1){const a=new Uint8Array(13);t*=39.3701,a[0]=wa,a[1]=ka,a[2]=Sa,a[3]=$a,a[4]=t>>>24,a[5]=t>>>16,a[6]=t>>>8,a[7]=t&255,a[8]=a[4],a[9]=a[5],a[10]=a[6],a[11]=a[7],a[12]=1;const r=ao(a),o=new Uint8Array(4);if(o[0]=r>>>24,o[1]=r>>>16,o[2]=r>>>8,o[3]=r&255,n){const s=ro(e);return e.set(a,s),e.set(o,s+13),e}else{const s=new Uint8Array(4);s[0]=0,s[1]=0,s[2]=0,s[3]=9;const i=new Uint8Array(54);return i.set(e,0),i.set(s,33),i.set(a,37),i.set(o,50),i}}const Ea="[modern-screenshot]",Me=typeof window!="undefined",so=Me&&"Worker"in window,io=Me&&"atob"in window;var la;const on=Me?(la=window.navigator)==null?void 0:la.userAgent:"",xa=on.includes("Chrome"),$t=on.includes("AppleWebKit")&&!xa,sn=on.includes("Firefox"),lo=e=>e&&"__CONTEXT__"in e,co=e=>e.constructor.name==="CSSFontFaceRule",uo=e=>e.constructor.name==="CSSImportRule",fo=e=>e.constructor.name==="CSSLayerBlockRule",ce=e=>e.nodeType===1,st=e=>typeof e.className=="object",Ta=e=>e.tagName==="image",po=e=>e.tagName==="use",et=e=>ce(e)&&typeof e.style!="undefined"&&!st(e),ho=e=>e.nodeType===8,mo=e=>e.nodeType===3,je=e=>e.tagName==="IMG",Ct=e=>e.tagName==="VIDEO",go=e=>e.tagName==="CANVAS",yo=e=>e.tagName==="TEXTAREA",bo=e=>e.tagName==="INPUT",vo=e=>e.tagName==="STYLE",wo=e=>e.tagName==="SCRIPT",ko=e=>e.tagName==="SELECT",So=e=>e.tagName==="SLOT",$o=e=>e.tagName==="IFRAME",Eo=(...e)=>console.warn(Ea,...e);function xo(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const Ft=e=>e.startsWith("data:");function Ma(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(Me&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!Me)return e;const n=It().implementation.createHTMLDocument(),a=n.createElement("base"),r=n.createElement("a");return n.head.appendChild(a),n.body.appendChild(r),t&&(a.href=t),r.href=e,r.href}function It(e){var t;return(t=e&&ce(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Nt="http://www.w3.org/2000/svg";function To(e,t,n){const a=It(n).createElementNS(Nt,"svg");return a.setAttributeNS(null,"width",e.toString()),a.setAttributeNS(null,"height",t.toString()),a.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),a}function Mo(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function Ao(e,t="image/png",n=1){try{return await new Promise((a,r)=>{e.toBlob(o=>{o?a(o):r(new Error("Blob is null"))},t,n)})}catch(a){if(io)return Lo(e.toDataURL(t,n));throw a}}function Lo(e){var i,c;const[t,n]=e.split(","),a=(c=(i=t.match(/data:(.+);/))==null?void 0:i[1])!=null?c:void 0,r=window.atob(n),o=r.length,s=new Uint8Array(o);for(let l=0;l<o;l+=1)s[l]=r.charCodeAt(l);return new Blob([s],{type:a})}function Aa(e,t){return new Promise((n,a)=>{const r=new FileReader;r.onload=()=>n(r.result),r.onerror=()=>a(r.error),r.onabort=()=>a(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?r.readAsDataURL(e):t==="arrayBuffer"&&r.readAsArrayBuffer(e)})}const Co=e=>Aa(e,"dataUrl"),Io=e=>Aa(e,"arrayBuffer");function Oe(e,t){const n=It(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function tt(e,t){return new Promise(n=>{const{timeout:a,ownerDocument:r,onError:o,onWarn:s}=t!=null?t:{},i=typeof e=="string"?Oe(e,It(r)):e;let c=null,l=null;function d(){n(i),c&&clearTimeout(c),l==null||l()}if(a&&(c=setTimeout(d,a)),Ct(i)){const f=i.currentSrc||i.src;if(!f)return i.poster?tt(i.poster,t).then(n):d();if(i.readyState>=2)return d();const p=d,u=g=>{s==null||s("Failed video load",f,g),o==null||o(g),d()};l=()=>{i.removeEventListener("loadeddata",p),i.removeEventListener("error",u)},i.addEventListener("loadeddata",p,{once:!0}),i.addEventListener("error",u,{once:!0})}else{const f=Ta(i)?i.href.baseVal:i.currentSrc||i.src;if(!f)return d();const p=async()=>{if(je(i)&&"decode"in i)try{await i.decode()}catch(g){s==null||s("Failed to decode image, trying to render anyway",i.dataset.originalSrc||f,g)}d()},u=g=>{s==null||s("Failed image load",i.dataset.originalSrc||f,g),d()};if(je(i)&&i.complete)return p();l=()=>{i.removeEventListener("load",p),i.removeEventListener("error",u)},i.addEventListener("load",p,{once:!0}),i.addEventListener("error",u,{once:!0})}})}async function No(e,t){et(e)&&(je(e)||Ct(e)?await tt(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(a=>tt(a,t)))))}const La=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function Ca(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let Nn=0;function Do(e){const t=`${Ea}[#${Nn}]`;return Nn++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&Eo(...n)}}function Ro(e){return{cache:e?"no-cache":"force-cache"}}async function ln(e,t){return lo(e)?e:_o(e,{...t,autoDestruct:!0})}async function _o(e,t){var u,g,w,y,b;const{scale:n=1,workerUrl:a,workerNumber:r=1}=t||{},o=!!(t!=null&&t.debug),s=(u=t==null?void 0:t.features)!=null?u:!0,i=(g=e.ownerDocument)!=null?g:Me?window.document:void 0,c=(y=(w=e.ownerDocument)==null?void 0:w.defaultView)!=null?y:Me?window:void 0,l=new Map,d={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:Ro((b=t==null?void 0:t.fetch)==null?void 0:b.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:r,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:Do(o),node:e,ownerDocument:i,ownerWindow:c,dpi:n===1?null:96*n,svgStyleElement:Ia(i),svgDefsElement:i==null?void 0:i.createElementNS(Nt,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:so&&a&&r?r:0})].map(()=>{try{const $=new Worker(a);return $.onmessage=async m=>{var h,x,I,T;const{url:v,result:S}=m.data;S?(x=(h=l.get(v))==null?void 0:h.resolve)==null||x.call(h,S):(T=(I=l.get(v))==null?void 0:I.reject)==null||T.call(I,new Error(`Error receiving message from worker: ${v}`))},$.onmessageerror=m=>{var S,h;const{url:v}=m.data;(h=(S=l.get(v))==null?void 0:S.reject)==null||h.call(S,new Error(`Error receiving message from worker: ${v}`))},$}catch($){return d.log.warn("Failed to new Worker",$),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[xo(i)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:l,drawImageCount:0,tasks:[],features:s,isEnable:$=>{var m,v;return $==="restoreScrollPosition"?typeof s=="boolean"?!1:(m=s[$])!=null?m:!1:typeof s=="boolean"?s:(v=s[$])!=null?v:!0},shadowRoots:[]};d.log.time("wait until load"),await No(e,{timeout:d.timeout,onWarn:d.log.warn}),d.log.timeEnd("wait until load");const{width:f,height:p}=qo(e,d);return d.width=f,d.height=p,d}function Ia(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function qo(e,t){let{width:n,height:a}=t;if(ce(e)&&(!n||!a)){const r=e.getBoundingClientRect();n=n||r.width||Number(e.getAttribute("width"))||0,a=a||r.height||Number(e.getAttribute("height"))||0}return{width:n,height:a}}async function Bo(e,t){const{log:n,timeout:a,drawImageCount:r,drawImageInterval:o}=t;n.time("image to canvas");const s=await tt(e,{timeout:a,onWarn:t.log.warn}),{canvas:i,context2d:c}=Oo(e.ownerDocument,t),l=()=>{try{c==null||c.drawImage(s,0,0,i.width,i.height)}catch(d){t.log.warn("Failed to drawImage",d)}};if(l(),t.isEnable("fixSvgXmlDecode"))for(let d=0;d<r;d++)await new Promise(f=>{setTimeout(()=>{c==null||c.clearRect(0,0,i.width,i.height),l(),f()},d+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),i}function Oo(e,t){const{width:n,height:a,scale:r,backgroundColor:o,maximumCanvasSize:s}=t,i=e.createElement("canvas");i.width=Math.floor(n*r),i.height=Math.floor(a*r),i.style.width=`${n}px`,i.style.height=`${a}px`,s&&(i.width>s||i.height>s)&&(i.width>s&&i.height>s?i.width>i.height?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s):i.width>s?(i.height*=s/i.width,i.width=s):(i.width*=s/i.height,i.height=s));const c=i.getContext("2d");return c&&o&&(c.fillStyle=o,c.fillRect(0,0,i.width,i.height)),{canvas:i,context2d:c}}function Na(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return Oe(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),a=e.getContext("2d"),r=n.getContext("2d");try{return a&&r&&r.putImageData(a.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function Po(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return cn(e.contentDocument.documentElement,t)}catch(a){t.log.warn("Failed to clone iframe",a)}return e.cloneNode(!1)}function Ho(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function jo(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return Oe(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const a=n.ownerDocument;if(a){let r=!0;if(await tt(n,{onError:()=>r=!1,onWarn:t.log.warn}),!r)return e.poster?Oe(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(s=>{n.addEventListener("seeked",s,{once:!0})});const o=a.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const s=o.getContext("2d");s&&s.drawImage(n,0,0,o.width,o.height)}catch(s){return t.log.warn("Failed to clone video",s),e.poster?Oe(e.poster,e.ownerDocument):n}return Na(o,t)}return n}function Uo(e,t){return go(e)?Na(e,t):$o(e)?Po(e,t):je(e)?Ho(e):Ct(e)?jo(e,t):e.cloneNode(!1)}function Fo(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${La()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(a){e.log.warn("Failed to getSandBox",a)}}return t}const zo=["width","height","-webkit-text-fill-color"],Vo=["stroke","fill"];function Da(e,t,n){const{defaultComputedStyles:a}=n,r=e.nodeName.toLowerCase(),o=st(e)&&r!=="svg",s=o?Vo.map(w=>[w,e.getAttribute(w)]).filter(([,w])=>w!==null):[],i=[o&&"svg",r,s.map((w,y)=>`${w}=${y}`).join(","),t].filter(Boolean).join(":");if(a.has(i))return a.get(i);const c=Fo(n),l=c==null?void 0:c.contentWindow;if(!l)return new Map;const d=l==null?void 0:l.document;let f,p;o?(f=d.createElementNS(Nt,"svg"),p=f.ownerDocument.createElementNS(f.namespaceURI,r),s.forEach(([w,y])=>{p.setAttributeNS(null,w,y)}),f.appendChild(p)):f=p=d.createElement(r),p.textContent=" ",d.body.appendChild(f);const u=l.getComputedStyle(p,t),g=new Map;for(let w=u.length,y=0;y<w;y++){const b=u.item(y);zo.includes(b)||g.set(b,u.getPropertyValue(b))}return d.body.removeChild(f),a.set(i,g),g}function Ra(e,t,n){var i;const a=new Map,r=[],o=new Map;if(n)for(const c of n)s(c);else for(let c=e.length,l=0;l<c;l++){const d=e.item(l);s(d)}for(let c=r.length,l=0;l<c;l++)(i=o.get(r[l]))==null||i.forEach((d,f)=>a.set(f,d));function s(c){const l=e.getPropertyValue(c),d=e.getPropertyPriority(c),f=c.lastIndexOf("-"),p=f>-1?c.substring(0,f):void 0;if(p){let u=o.get(p);u||(u=new Map,o.set(p,u)),u.set(c,[l,d])}t.get(c)===l&&!d||(p?r.push(p):a.set(c,[l,d]))}return a}function Yo(e,t,n,a){var f,p,u,g;const{ownerWindow:r,includeStyleProperties:o,currentParentNodeStyle:s}=a,i=t.style,c=r.getComputedStyle(e),l=Da(e,null,a);s==null||s.forEach((w,y)=>{l.delete(y)});const d=Ra(c,l,o);d.delete("transition-property"),d.delete("all"),d.delete("d"),d.delete("content"),n&&(d.delete("position"),d.delete("margin-top"),d.delete("margin-right"),d.delete("margin-bottom"),d.delete("margin-left"),d.delete("margin-block-start"),d.delete("margin-block-end"),d.delete("margin-inline-start"),d.delete("margin-inline-end"),d.set("box-sizing",["border-box",""])),((f=d.get("background-clip"))==null?void 0:f[0])==="text"&&t.classList.add("______background-clip--text"),xa&&(d.has("font-kerning")||d.set("font-kerning",["normal",""]),(((p=d.get("overflow-x"))==null?void 0:p[0])==="hidden"||((u=d.get("overflow-y"))==null?void 0:u[0])==="hidden")&&((g=d.get("text-overflow"))==null?void 0:g[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&d.set("text-overflow",["clip",""]));for(let w=i.length,y=0;y<w;y++)i.removeProperty(i.item(y));return d.forEach(([w,y],b)=>{i.setProperty(b,w,y)}),d}function Wo(e,t){(yo(e)||bo(e)||ko(e))&&t.setAttribute("value",e.value)}const Go=["::before","::after"],Ko=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function Xo(e,t,n,a,r){const{ownerWindow:o,svgStyleElement:s,svgStyles:i,currentNodeStyle:c}=a;if(!s||!o)return;function l(d){var m;const f=o.getComputedStyle(e,d);let p=f.getPropertyValue("content");if(!p||p==="none")return;r==null||r(p),p=p.replace(/(')|(")|(counter\(.+\))/g,"");const u=[La()],g=Da(e,d,a);c==null||c.forEach((v,S)=>{g.delete(S)});const w=Ra(f,g,a.includeStyleProperties);w.delete("content"),w.delete("-webkit-locale"),((m=w.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text");const y=[`content: '${p}';`];if(w.forEach(([v,S],h)=>{y.push(`${h}: ${v}${S?" !important":""};`)}),y.length===1)return;try{t.className=[t.className,...u].join(" ")}catch(v){a.log.warn("Failed to copyPseudoClass",v);return}const b=y.join(`
  `);let $=i.get(b);$||($=[],i.set(b,$)),$.push(`.${u[0]}${d}`)}Go.forEach(l),n&&Ko.forEach(l)}const Dn=new Set(["symbol"]);async function Rn(e,t,n,a,r){if(ce(n)&&(vo(n)||wo(n))||a.filter&&!a.filter(n))return;Dn.has(t.nodeName)||Dn.has(n.nodeName)?a.currentParentNodeStyle=void 0:a.currentParentNodeStyle=a.currentNodeStyle;const o=await cn(n,a,!1,r);a.isEnable("restoreScrollPosition")&&Qo(e,o),t.appendChild(o)}async function _n(e,t,n,a){var o;let r=e.firstChild;ce(e)&&e.shadowRoot&&(r=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let s=r;s;s=s.nextSibling)if(!ho(s))if(ce(s)&&So(s)&&typeof s.assignedNodes=="function"){const i=s.assignedNodes();for(let c=0;c<i.length;c++)await Rn(e,t,i[c],n,a)}else await Rn(e,t,s,n,a)}function Qo(e,t){if(!et(e)||!et(t))return;const{scrollTop:n,scrollLeft:a}=e;if(!n&&!a)return;const{transform:r}=t.style,o=new DOMMatrix(r),{a:s,b:i,c,d:l}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-a,-n),o.a=s,o.b=i,o.c=c,o.d=l,t.style.transform=o.toString()}function Zo(e,t){const{backgroundColor:n,width:a,height:r,style:o}=t,s=e.style;if(n&&s.setProperty("background-color",n,"important"),a&&s.setProperty("width",`${a}px`,"important"),r&&s.setProperty("height",`${r}px`,"important"),o)for(const i in o)s[i]=o[i]}const Jo=/^[\w-:]+$/;async function cn(e,t,n=!1,a){var l,d,f,p;const{ownerDocument:r,ownerWindow:o,fontFamilies:s,onCloneEachNode:i}=t;if(r&&mo(e))return a&&/\S/.test(e.data)&&a(e.data),r.createTextNode(e.data);if(r&&o&&ce(e)&&(et(e)||st(e))){const u=await Uo(e,t);if(t.isEnable("removeAbnormalAttributes")){const m=u.getAttributeNames();for(let v=m.length,S=0;S<v;S++){const h=m[S];Jo.test(h)||u.removeAttribute(h)}}const g=t.currentNodeStyle=Yo(e,u,n,t);n&&Zo(u,t);let w=!1;if(t.isEnable("copyScrollbar")){const m=[(l=g.get("overflow-x"))==null?void 0:l[0],(d=g.get("overflow-y"))==null?void 0:d[0]];w=m.includes("scroll")||(m.includes("auto")||m.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const y=(f=g.get("text-transform"))==null?void 0:f[0],b=Ca((p=g.get("font-family"))==null?void 0:p[0]),$=b?m=>{y==="uppercase"?m=m.toUpperCase():y==="lowercase"?m=m.toLowerCase():y==="capitalize"&&(m=m[0].toUpperCase()+m.substring(1)),b.forEach(v=>{let S=s.get(v);S||s.set(v,S=new Set),m.split("").forEach(h=>S.add(h))})}:void 0;return Xo(e,u,w,t,$),Wo(e,u),Ct(e)||await _n(e,u,t,$),await(i==null?void 0:i(u)),u}const c=e.cloneNode(!1);return await _n(e,c,t),await(i==null?void 0:i(c)),c}function es(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function ts(e){const{url:t,timeout:n,responseType:a,...r}=e,o=new AbortController,s=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...r}).then(i=>{if(!i.ok)throw new Error("Failed fetch, not 2xx response",{cause:i});switch(a){case"arrayBuffer":return i.arrayBuffer();case"dataUrl":return i.blob().then(Co);default:return i.text()}}).finally(()=>clearTimeout(s))}function nt(e,t){const{url:n,requestType:a="text",responseType:r="text",imageDom:o}=t;let s=n;const{timeout:i,acceptOfImage:c,requests:l,fetchFn:d,fetch:{requestInit:f,bypassingCache:p,placeholderImage:u},font:g,workers:w,fontFamilies:y}=e;a==="image"&&($t||sn)&&e.drawImageCount++;let b=l.get(n);if(!b){p&&p instanceof RegExp&&p.test(s)&&(s+=(/\?/.test(s)?"&":"?")+new Date().getTime());const $=a.startsWith("font")&&g&&g.minify,m=new Set;$&&a.split(";")[1].split(",").forEach(x=>{y.has(x)&&y.get(x).forEach(I=>m.add(I))});const v=$&&m.size,S={url:s,timeout:i,responseType:v?"arrayBuffer":r,headers:a==="image"?{accept:c}:void 0,...f};b={type:a,resolve:void 0,reject:void 0,response:null},b.response=(async()=>{if(d&&a==="image"){const h=await d(n);if(h)return h}return!$t&&n.startsWith("http")&&w.length?new Promise((h,x)=>{w[l.size&w.length-1].postMessage({rawUrl:n,...S}),b.resolve=h,b.reject=x}):ts(S)})().catch(h=>{if(l.delete(n),a==="image"&&u)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",s),typeof u=="string"?u:u(o);throw h}),l.set(n,b)}return b.response}async function _a(e,t,n,a){if(!qa(e))return e;for(const[r,o]of ns(e,t))try{const s=await nt(n,{url:o,requestType:a?"image":"text",responseType:"dataUrl"});e=e.replace(as(r),`$1${s}$3`)}catch(s){n.log.warn("Failed to fetch css data url",r,s)}return e}function qa(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const Ba=/url\((['"]?)([^'"]+?)\1\)/g;function ns(e,t){const n=[];return e.replace(Ba,(a,r,o)=>(n.push([o,Ma(o,t)]),a)),n.filter(([a])=>!Ft(a))}function as(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const rs=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function os(e,t){return rs.map(n=>{const a=e.getPropertyValue(n);return!a||a==="none"?null:(($t||sn)&&t.drawImageCount++,_a(a,null,t,!0).then(r=>{!r||a===r||e.setProperty(n,r,e.getPropertyPriority(n))}))}).filter(Boolean)}function ss(e,t){if(je(e)){const n=e.currentSrc||e.src;if(!Ft(n))return[nt(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(a=>{a&&(e.srcset="",e.dataset.originalSrc=n,e.src=a||"")})];($t||sn)&&t.drawImageCount++}else if(st(e)&&!Ft(e.href.baseVal)){const n=e.href.baseVal;return[nt(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(a=>{a&&(e.dataset.originalSrc=n,e.href.baseVal=a||"")})]}return[]}function is(e,t){var i;const{ownerDocument:n,svgDefsElement:a}=t,r=(i=e.getAttribute("href"))!=null?i:e.getAttribute("xlink:href");if(!r)return[];const[o,s]=r.split("#");if(s){const c=`#${s}`,l=t.shadowRoots.reduce((d,f)=>d!=null?d:f.querySelector(`svg ${c}`),n==null?void 0:n.querySelector(`svg ${c}`));if(o&&e.setAttribute("href",c),a!=null&&a.querySelector(c))return[];if(l)return a==null||a.appendChild(l.cloneNode(!0)),[];if(o)return[nt(t,{url:o,responseType:"text"}).then(d=>{a==null||a.insertAdjacentHTML("beforeend",d)})]}return[]}function Oa(e,t){const{tasks:n}=t;ce(e)&&((je(e)||Ta(e))&&n.push(...ss(e,t)),po(e)&&n.push(...is(e,t))),et(e)&&n.push(...os(e.style,t)),e.childNodes.forEach(a=>{Oa(a,t)})}async function ls(e,t){const{ownerDocument:n,svgStyleElement:a,fontFamilies:r,fontCssTexts:o,tasks:s,font:i}=t;if(!(!n||!a||!r.size))if(i&&i.cssText){const c=Bn(i.cssText,t);a.appendChild(n.createTextNode(`${c}
`))}else{const c=Array.from(n.styleSheets).filter(u=>{try{return"cssRules"in u&&!!u.cssRules.length}catch(g){return t.log.warn(`Error while reading CSS rules from ${u.href}`,g),!1}}),l=n.implementation.createHTMLDocument(""),d=l.createElement("style");l.head.appendChild(d);const f=d.sheet;await Promise.all(c.flatMap(u=>Array.from(u.cssRules).map(async g=>{if(uo(g)){const w=g.href;let y="";try{y=await nt(t,{url:w,requestType:"text",responseType:"text"})}catch($){t.log.warn(`Error fetch remote css import from ${w}`,$)}const b=y.replace(Ba,($,m,v)=>$.replace(v,Ma(v,w)));for(const $ of ds(b))try{f.insertRule($,f.cssRules.length)}catch(m){t.log.warn("Error inserting rule from remote css import",{rule:$,error:m})}}}))),f.cssRules.length&&c.push(f);const p=[];c.forEach(u=>{zt(u.cssRules,p)}),p.filter(u=>{var g;return co(u)&&qa(u.style.getPropertyValue("src"))&&((g=Ca(u.style.getPropertyValue("font-family")))==null?void 0:g.some(w=>r.has(w)))}).forEach(u=>{const g=u,w=o.get(g.cssText);w?a.appendChild(n.createTextNode(`${w}
`)):s.push(_a(g.cssText,g.parentStyleSheet?g.parentStyleSheet.href:null,t).then(y=>{y=Bn(y,t),o.set(g.cssText,y),a.appendChild(n.createTextNode(`${y}
`))}))})}}const cs=/(\/\*[\s\S]*?\*\/)/g,qn=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function ds(e){if(e==null)return[];const t=[];let n=e.replace(cs,"");for(;;){const o=qn.exec(n);if(!o)break;t.push(o[0])}n=n.replace(qn,"");const a=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,r=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=a.exec(n);if(o)r.lastIndex=a.lastIndex;else if(o=r.exec(n),o)a.lastIndex=r.lastIndex;else break;t.push(o[0])}return t}const us=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,fs=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Bn(e,t){const{font:n}=t,a=n?n==null?void 0:n.preferredFormat:void 0;return a?e.replace(fs,r=>{for(;;){const[o,,s]=us.exec(r)||[];if(!s)return"";if(s===a)return`src: ${o};`}}):e}function zt(e,t=[]){for(const n of Array.from(e))fo(n)?t.push(...zt(n.cssRules)):"cssRules"in n?zt(n.cssRules,t):t.push(n);return t}const ps=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function hs(e){return ps.test(e.innerHTML)}async function ms(e,t){const n=await ln(e,t);if(ce(n.node)&&st(n.node)&&!hs(n.node))return n.node;const{ownerDocument:a,log:r,tasks:o,svgStyleElement:s,svgDefsElement:i,svgStyles:c,font:l,progress:d,autoDestruct:f,onCloneNode:p,onEmbedNode:u,onCreateForeignObjectSvg:g}=n;r.time("clone node");const w=await cn(n.node,n,!0);if(s&&a){let v="";c.forEach((S,h)=>{v+=`${S.join(`,
`)} {
  ${h}
}
`}),s.appendChild(a.createTextNode(v))}r.timeEnd("clone node"),await(p==null?void 0:p(w)),l!==!1&&ce(w)&&(r.time("embed web font"),await ls(w,n),r.timeEnd("embed web font")),r.time("embed node"),Oa(w,n);const y=o.length;let b=0;const $=async()=>{for(;;){const v=o.pop();if(!v)break;try{await v}catch(S){n.log.warn("Failed to run task",S)}d==null||d(++b,y)}};d==null||d(b,y),await Promise.all([...Array.from({length:4})].map($)),r.timeEnd("embed node"),await(u==null?void 0:u(w));const m=gs(w,n);return i&&m.insertBefore(i,m.children[0]),s&&m.insertBefore(s,m.children[0]),f&&es(n),await(g==null?void 0:g(m)),m}function gs(e,t){const{width:n,height:a}=t,r=To(n,a,e.ownerDocument),o=r.ownerDocument.createElementNS(r.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),r.appendChild(o),r}async function ys(e,t){var s;const n=await ln(e,t),a=await ms(n),r=Mo(a,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=Ia(n.ownerDocument),n.svgDefsElement=(s=n.ownerDocument)==null?void 0:s.createElementNS(Nt,"defs"),n.svgStyles.clear());const o=Oe(r,a.ownerDocument);return await Bo(o,n)}async function bs(e,t){const n=await ln(e,t),{log:a,type:r,quality:o,dpi:s}=n,i=await ys(n);a.time("canvas to blob");const c=await Ao(i,r,o);if(["image/png","image/jpeg"].includes(r)&&s){const l=await Io(c.slice(0,33));let d=new Uint8Array(l);return r==="image/png"?d=oo(d,s):r==="image/jpeg"&&(d=to(d,s)),a.timeEnd("canvas to blob"),new Blob([d,c.slice(33)],{type:r})}return a.timeEnd("canvas to blob"),c}let ne=null,On=null;function te(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!ne||!document.body.contains(ne))&&(ne=document.createElement("div"),ne.id="app-toast",ne.className="app-toast",ne.setAttribute("role","status"),ne.setAttribute("aria-live","polite"),document.body.appendChild(ne)),ne.textContent=n,ne.offsetWidth,ne.classList.add("visible"),clearTimeout(On),On=setTimeout(()=>{ne&&ne.classList.remove("visible")},t))}function Vt(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function vs(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function ws(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const a=e.getBoundingClientRect(),r=Math.max(1,Math.round(a.width||e.offsetWidth||0)),o=Math.max(1,Math.round(a.height||e.offsetHeight||0)),i=await bs(e,{width:r,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),c=new File([i],t,{type:"image/png"});return{blob:i,file:c}}function Pa(e,t){const n=URL.createObjectURL(e),a=document.createElement("a");a.href=n,a.download=t,a.rel="noopener",a.style.display="none",document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Yt(e,{title:t="",text:n="",downloadName:a}={}){const r=a||e.name||"file";if(vs())try{const s=await e.text(),c=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(s);return window.location.href=c,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(Pa(e,r),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function ks(e,t,{title:n="",text:a="",downloadName:r}={}){const o=r||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:a}),"shared"}catch(s){if(s&&s.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return Pa(t,o),"downloaded"}catch{return"failed"}}function Wt(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const a=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];a&&te(a)}function Ss(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&te(n)}let pt=null;function Gt(e={}){return pt&&pt(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const a=e.title||"Добавить в календарь?",r=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",s=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${a}</div>
                <p class="ics-confirm-text">${r}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${s}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let i=!1;const c=f=>{i||(i=!0,pt=null,n.classList.remove("visible"),document.removeEventListener("keydown",l),setTimeout(()=>n.remove(),200),t(f))},l=f=>{f.key==="Escape"?c(!1):f.key==="Enter"&&(f.preventDefault(),c(!0))};pt=c,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>c(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>c(!1)),n.addEventListener("click",f=>{f.target===n&&c(!1)}),document.addEventListener("keydown",l);const d=n.querySelector(".ics-confirm-ok");d&&d.focus()})}const $s=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],ht=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Es=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],xs=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],fe=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),dn=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,Ts=dn("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),Ms=dn("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),As=dn("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),De=()=>new Date(Date.now()+108e5),Pn=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},Ls=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function Hn(e){return!Array.isArray(e)||!e.length?[]:Ls.filter(t=>e.some(n=>!we(n)&&t.re.test(At(n))))}const Cs='<svg aria-hidden="true" viewBox="0 0 42 50">'+rn+"</svg>";async function Is(e,t,n,a=kt){var Ce,Ie,ye;const r=document.getElementById(e);if(!r)return;const o={year:De().getUTCFullYear(),month:De().getUTCMonth()};let s,i,c=0,l=!1,d=!0,f=Pn()?"month":"days",p=!1;try{localStorage.getItem("parish.view")==="month"&&(f="month")}catch{}r.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${Ms}По дням</button>
            <button data-act="month">${As}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${Ln}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const u=r.querySelector("#calendar-content"),g=r.querySelector("[data-act=export]"),w=r.querySelector(".pc-memo"),y=()=>new Date(o.year,o.month+1,0).getDate(),b=k=>new Date(o.year,o.month,k).getDay(),$=()=>{const k=De();return o.year===k.getUTCFullYear()&&o.month===k.getUTCMonth()?k.getUTCDate():0},m=()=>Object.keys((s==null?void 0:s.days)||{}).map(Number).filter(k=>{var A,C;return k>=1&&k<=y()&&((C=(A=s.days[k])==null?void 0:A.services)==null?void 0:C.length)}).sort((k,A)=>k-A),v=()=>m().find(k=>x(k,s.days[k].services)),S=k=>k+" "+Es[o.month];function h(k){return String(k).padStart(2,"0")}function x(k,A){if(!Array.isArray(A)||!A.length)return!1;const C=Date.now();return A.some(_=>{if(we(_))return!1;const{time:F}=Ke(_);return Lt(o.year,o.month,k,F).getTime()>C})}function I(){return!s||!s.days?!1:Object.keys(s.days).some(k=>{const A=s.days[k];return A&&x(Number(k),A.services)})}function T(){return m().flatMap(k=>In(o.year,o.month,k,(s.days[k].services||[]).filter(A=>!we(A))))}async function N(k,A){const C=s&&s.days?s.days[k]:null;if(!C||!Array.isArray(C.services)||!C.services.length)return;const _=In(o.year,o.month,k,C.services);if(!(!_.length||!await Gt())){A&&(A.disabled=!0);try{const H=Ut(_),V=`sluzhba-${o.year}-${h(o.month+1)}-${h(k)}.ics`,j=Vt(H,V),K=await Yt(j,{title:"Богослужение",text:"Богослужение",downloadName:V});Wt(K,{calendar:!0})}catch(H){console.error("[Calendar] Не удалось собрать .ics дня:",H),te("Не удалось сохранить файл")}finally{A&&(A.disabled=!1)}}}async function R(){const k=T();if(!(!k.length||!await Gt())){g&&(g.disabled=!0);try{const C=Ut(k),_=`raspisanie-${o.year}-${h(o.month+1)}.ics`,F=Vt(C,_),H=await Yt(F,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:_});Wt(H,{calendar:!0})}catch(C){console.error("[Calendar] Не удалось собрать .ics месяца:",C),te("Не удалось сохранить файл")}finally{g&&(g.disabled=!I())}}}async function M(k=0,A=0){const C=new Date(o.year,o.month+k,1);o.month=C.getMonth(),o.year=C.getFullYear();const _=++c;s=null,p=!1,l=!1,r.querySelector("h2").textContent=xs[o.month]+" "+o.year,w.innerHTML="",me(!0);try{const H=await a(o.year,o.month,!0);if(_!==c)return;s=H}catch{if(_!==c)return;p=!0}i=A||$()&&v()||$()||m()[0]||1;const F=(s==null?void 0:s.month_notes)||[];F.length&&(w.innerHTML="<h3>Прихожанам на заметку</h3><div>"+F.map(H=>`<p>${/пост\b|пост\s/i.test(H)?Cs:va}<span>${fe(H).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),me()}function z(k){var C;const A=k+(7-b(k))%7;return((C=s.weeks)==null?void 0:C[A])||""}function W(k){return k.length?k.map(A=>{const{time:C,name:_}=Ke(A),F=we(A),H=ua(A);return`<div class="pc-line${F?" pc-cancelled":""}"><b class="pc-line-time">${fe(C)}</b><span class="pc-line-entry"><span class="pc-line-name">${fe(_)}</span>${F?'<span class="svc-cancel-tag">отмена</span>':""}${H?`<span class="pc-line-note">${fe(H)}</span>`:""}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function de(k,A){return`<div class="pc-actions">
            ${x(k,A)?`<button data-act="save" data-d="${k}">${Ln}В календарь</button>`:""}
            <button data-act="share" data-d="${k}">${Ts}Поделиться</button>
          </div>`}function ue(k){var V;const A=s.days[k]||{},C=A.services||[],_=$()&&v()===k,F=[(V=s.weeks)==null?void 0:V[k],A.saint,...A.notes||[]].filter(Boolean),H=_&&C.find(j=>x(k,[j]));return`<article class="pc-card ${i===k&&!_?"pc-chosen":""} ${_?"pc-near":""}" data-date="${k}">
          ${H?`<div class="pc-next-label">Ближайшая служба${C.filter(j=>!we(j)).length>1?" в "+fe(Ke(H).time):""}</div>`:""}
          <header>
            <h3>${S(k)}</h3>
            <span class="${b(k)===0?"pc-red":""}">${ht[b(k)]}</span>
          </header>
          ${F.map(j=>'<p class="pc-caption">'+fe(j)+"</p>").join("")}
          ${W(C)}
          ${C.length?de(k,C):""}
        </article>`}function ct(k){const A=s.days[k]||{},C=A.services||[],_=z(k),F=[A.saint,...A.notes||[]].filter(Boolean),H=m().filter(j=>j<k).pop(),V=m().find(j=>j>k);return`<article class="pc-card pc-detail" data-date="${k}">
          <header class="pc-head">
            <button data-act="day" data-d="${H||0}" ${H?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${S(k)}</h3>
              <span class="${b(k)===0?"pc-red":""}">${ht[b(k)]}</span>
            </div>
            <button data-act="day" data-d="${V||0}" ${V?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${_?`<p class="pc-week">${fe(_)}</p>`:""}
          ${W(C)}
          ${F.length?`<div class="pc-note">${F.map(j=>'<p class="pc-caption">'+fe(j)+"</p>").join("")}</div>`:""}
          ${C.length?de(k,C):""}
        </article>`}function Ue(){const k=m(),A=k.filter(_=>x(_,s.days[_].services)),C=$()?A.slice(0,5):k;return k.length?`<div class="pc-list">
            ${C.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(l?k:C).map(_=>ue(_)).join("")}
            ${C.length<k.length?`<button class="pc-more" data-act="all" aria-expanded="${l}">${l?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function dt(){var V;const k=(b(1)+6)%7,A=d&&Pn(),C=A?Math.floor((i+k-1)/7)*7:0,_=A?C+7:Math.ceil((y()+k)/7)*7;let F=$s.map(j=>"<span>"+j+"</span>").join("");for(let j=C;j<_;j++){const K=j+1-k;if(K<1||K>y()){F+="<span></span>";continue}const ae=s.days[K],Ne=(ae==null?void 0:ae.services)||[],Dt=Hn(Ne);F+=`<button data-act="day" data-d="${K}" aria-pressed="${i===K}"
                ${$()===K?'aria-current="date"':""}
                aria-label="${S(K)}, ${ht[b(K)]}. ${fe(Ne.map($e=>en($e)).join(", ")||"Нет служб")}"
                class="${Ne.length?"pc-busy":""} ${(ae==null?void 0:ae.type)==="feast"||(V=ae==null?void 0:ae.notes)!=null&&V.some($e=>/праздник/i.test($e))?"pc-feast":""}">
                ${K}<span>${Dt.map($e=>'<i class="pc-'+$e.id+'"></i>').join("")}</span></button>`}const H=Hn(Object.values(s.days).flatMap(j=>(j==null?void 0:j.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${F}</div>
          ${A?`<div class="week-move"><button data-act="back7" ${C===0?"disabled":""}>‹ Пред. неделя</button><button data-act="next7" ${_>=y()+k?"disabled":""}>След. неделя ›</button></div>`:""}
          ${H.length?`<div class="pc-key">${H.map(j=>`<span><i class="pc-${j.id}"></i>${j.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!d}">${d?"Раскрыть месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${ct(i)}</aside></div>`}function me(k=!1){g.disabled=!I(),r.querySelectorAll(".pc-tabs button").forEach(A=>A.setAttribute("aria-pressed",A.dataset.act===f)),u.innerHTML=k?'<p class="pc-center">Загрузка…</p>':p?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':s!=null&&s.days?f==="days"?Ue():dt():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function se(k){const A=s.days[k],C=["Храм Георгия Победоносца, Монино",S(k)+" "+o.year+" · "+ht[b(k)],z(k),A.saint,...(A.services||[]).map(_=>{const{time:F,name:H}=Ke(_),V=`${F} ${H}`.trim();return we(_)?`${V} — отмена`:V}),...A.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:C});await navigator.clipboard.writeText(C),te("Расписание скопировано")}catch(_){_.name!=="AbortError"&&window.prompt("Скопируйте расписание",C)}}function ee(k,A=!1){if(k<1||k>y())return;i=k,me();const C=A?u.querySelector(`.pc-head button[data-d="${k}"]:not([disabled])`)||u.querySelector(".pc-head button:not([disabled])"):u.querySelector(`.pc-grid [data-d="${k}"]`);C==null||C.focus({preventScroll:!0})}r.addEventListener("click",k=>{var F,H,V,j;const A=k.target.closest("button[data-act]");if(!A||A.disabled)return;const{act:C,d:_}=A.dataset;switch(C){case"today":return o.year=De().getUTCFullYear(),o.month=De().getUTCMonth(),f==="days"&&(f="month"),M(0,De().getUTCDate());case"next":return M(1);case"prev":return M(-1);case"retry":return M();case"export":return R();case"save":return N(+_,A);case"share":return se(+_);case"day":return ee(+_,!!A.closest(".pc-head"));case"back7":return ee(Math.max(1,i-7));case"next7":return ee(Math.min(y(),i+7));case"week":d=!d;break;case"all":l=!l;break;case"days":case"month":f=C;try{localStorage.setItem("parish.view",f)}catch{}f==="days"&&$()&&!((F=s==null?void 0:s.days)!=null&&F[i])&&(i=v()||$()),f==="days"&&$()&&((H=s==null?void 0:s.days)!=null&&H[i])&&(l=!m().filter(K=>x(K,s.days[K].services)).slice(0,5).includes(i))}me(),C==="days"&&((V=u.querySelector(`[data-date="${i}"]`))==null||V.scrollIntoView({block:"nearest"})),C==="all"&&r.scrollIntoView({block:"start"}),C==="week"&&((j=u.querySelector(".pc-collapse"))==null||j.focus({preventScroll:!0}))});let ge;u.addEventListener("touchstart",k=>{ge=k.touches.length===1&&k.target.closest("aside")&&!k.target.closest("button")?k.touches[0]:null},{passive:!0}),u.addEventListener("touchend",k=>{if(!ge)return;const A=k.changedTouches[0],C=A.clientX-ge.clientX,_=A.clientY-ge.clientY;ge=null,Math.abs(C)>Math.max(55,Math.abs(_)*1.5)&&ee(i-Math.sign(C))}),(ye=(Ce=window.matchMedia)==null?void 0:(Ie=Ce.call(window,"(max-width: 767px)")).addEventListener)==null||ye.call(Ie,"change",()=>{f==="month"&&s&&me()}),await M()}const Ns={candle:`<path d="M40 9v-5M27 14l-4-4M53 14l4-4M25 25h-6M55 25h6"/>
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
 <path fill="var(--gold)" d="m40 23 3.8 7.7 8.5 1.2-6.2 6 1.5 8.4-7.6-4-7.6 4 1.5-8.4-6.2-6 8.5-1.2Z"/>`},Ds=Object.fromEntries(Object.entries(Ns).map(([e,t])=>[e,`<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`])),X=e=>Array.isArray(e)?e:[],it=e=>typeof e=="string"?e.trim():"",re=(e,t,n)=>{const a=document.createElement(e);return t&&(a.textContent=t),n&&(a.className=n),a},P=(e,t,n)=>{it(t)&&e.append(re("p",t,n))},Pe=(e,t)=>{it(t)&&e.append(re("h3",t))};function Kt(e,t,n){const a=re("details");return a.append(re("summary",t)),a.addEventListener("toggle",()=>{a.open&&!a.dataset.loaded&&(a.dataset.loaded="1",n(a))}),e.append(a),a}function Ha(e,t,n){try{const a=new URL(t);if(!["https:","http:"].includes(a.protocol))return;const r=re("a",n||"Источник","lit-ref");r.href=a.href,r.target="_blank",r.rel="noopener noreferrer",e.append(r)}catch{}}function Et(e){return/^\d{4}-\d{2}-\d{2}$/.test(e||"")?new Date(e+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"}):""}function Rs(e,t,n){var o,s,i,c;Pe(e,(o=t.day)==null?void 0:o.name),P(e,Et(t.churchDate)?Et(t.churchDate)+" по старому стилю":"","lit-note"),n!=null&&n.tone&&P(e,"Глас "+n.tone,"lit-note");const a=[(s=t.memories)==null?void 0:s.primary,...X((i=t.memories)==null?void 0:i.secondary)].filter(Boolean);if(a.length){Pe(e,"Память святых");for(const l of a)P(e,l.name)}const r=X((c=t.day)==null?void 0:c.readings);if(r.length){Pe(e,"Чтения дня");for(const l of r)Kt(e,l.title||"Чтение",d=>{var f;for(const p of X(l.items)){const u=p.pericope;if(P(d,[u==null?void 0:u.textName,p.description||(u==null?void 0:u.label)].filter(Boolean).join(" · "),"lit-note"),X(u==null?void 0:u.verses).length)for(const g of u.verses)P(d,g.content);else P(d,((f=p.text)==null?void 0:f.name)||p.cite),P(d,"Полный текст в ответе календаря отсутствует.","lit-note")}})}}function _s(e,t){const n=X(t.variants);for(const[r,o]of n.entries()){const s=re("details");s.open=r===0,s.append(re("summary",o.label||"Вариант устава")),P(s,o.markLabel,"lit-note"),P(s,o.fastingLabel),P(s,o.why,"lit-note");for(const i of X(o.stoyaniya)){Pe(s,[Et(i.civil),i.partLabel].filter(Boolean).join(" · "));const c=X(i.services);for(const l of c){const d=typeof l=="string"?X(o.services).find(f=>f.key===l):l;P(s,d==null?void 0:d.label)}}if(!X(o.stoyaniya).length)for(const i of X(o.services))P(s,i.label);e.append(s)}const a=t.kafizmy||{};for(const[r,o]of[["matins","На утрене"],["vespers","На вечерне"],["hours","На часах"],["midnight","На полунощнице"]])X(a[r]).length&&P(e,o+": кафизмы "+a[r].join(", "),"lit-note")}function qs(e,t){for(const n of X(t)){const a=re("p");for(const r of X(n.runs))r.s==="cite"&&r.href?Ha(a,r.href,r.t):r.s==="rule"?r.label&&a.append(re("span"," ["+r.label+"]","lit-note")):it(r.t)&&a.append(re(r.s==="b"?"strong":"span",r.t));a.childNodes.length&&e.append(a)}}function Bs(e,t){if(!t||typeof t!="object")return;const n=[t.performer,t.verse_label,t.tone?"глас "+t.tone:""].filter(Boolean).join(" · ");P(e,n,"lit-note"),P(e,t.text),t.repeat_count>1&&P(e,"Повторить: "+t.repeat_count,"lit-note"),(t.missing||!it(t.text))&&P(e,t.missing?"Текст требует уточнения.":"Текст не предоставлен.","lit-note"),t.source_url&&Ha(e,t.source_url,t.book_label||"Источник")}function Os(e,t){for(const n of X(t)){const a=re("div",null,"lit-step");n.kind==="include"?Pe(a,n.label):P(a,n.label,"lit-step-label"),P(a,n.speaker,"lit-note"),P(a,n.condition_text,"lit-note"),P(a,n.count_hint,"lit-note"),n.optional&&P(a,"Необязательный элемент","lit-note"),P(a,n.text,n.kind==="action"?"lit-note":""),n.kind==="psalmody"&&(n.psalm_ref&&P(a,"Псалом "+n.psalm_ref),n.kafisma&&P(a,"Кафизма "+n.kafisma),P(a,"Текст псалмопения может отсутствовать в пакете.","lit-note"),P(a,n.psalmody_end));for(const r of X(n.items))Bs(a,r);n.repeat_count>1&&P(a,"Повторить: "+n.repeat_count,"lit-note"),n.kind==="text"&&!it(n.text)&&P(a,"Текст не предоставлен.","lit-note"),a.childNodes.length&&e.append(a)}}function Ps(e,t){var n;P(e,"Уставный вариант, не расписание прихода. Тексты могут содержать пропуски и требуют сверки.","lit-note"),P(e,(n=t.ustav)==null?void 0:n.label,"lit-note");for(const a of X(t.services))Kt(e,[a.label,Et(a.civil),a.partLabel].filter(Boolean).join(" · "),r=>{if(a.error&&P(r,"Последование недоступно.","lit-note"),X(a.ukazaniya).length){const o=re("section");Pe(o,"Богослужебные указания"),qs(o,a.ukazaniya),r.append(o)}X(a.steps).length?Kt(r,"Читать последование",o=>Os(o,a.steps)):P(r,"Текст последования отсутствует.","lit-note")})}const Hs="./data/liturgical/",L=(e,t,n)=>{const a=document.createElement(e);return t!=null&&(a.textContent=String(t)),n&&(a.className=n),a},qt=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Moscow"}).format(new Date);async function wt(e){try{const t=await fetch(Hs+e);return t.ok?await t.json():null}catch{return null}}function Xt(e,t){const n=L("a",e);return n.href=t,n.target="_blank",n.rel="noopener noreferrer",n}function ja(e){const t=L("p",null,"lit-source");t.append(Xt("Корпус «Уставные чтения» (typikon.info), CC BY 4.0","https://www.typikon.info/license")),e.append(t)}function js(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=L("div",null,"lit-card"),a=L("div",null,"lit-card");t.append(n,a);const r=L("input");r.type="date",r.value=qt();const o=L("div",null,"lit-controls");for(const[c,l]of[["‹",-1],["Сегодня",0],["›",1]]){const d=L("button",c);d.onclick=()=>{const f=new Date(r.value||qt());f.setUTCDate(f.getUTCDate()+l),r.value=l?f.toISOString().slice(0,10):qt(),i()},o.append(d)}n.append(L("h2","Выбор дня"),r,o,L("p","Церковный календарь не заменяет расписание прихода.","lit-source"));let s=0;async function i(){var m,v;if(!r.value)return;const c=++s,l=r.value;a.replaceChildren(L("p","Загрузка…"));const[d,f,p]=l.split("-").map(Number),[u,g,w,y]=await Promise.all([wt("calendar/"+l+".json"),wt("ordo/"+l+".json"),wt("services/"+l+".json"),kt(d,f-1,!0).catch(()=>null)]);if(c!==s)return;a.replaceChildren(L("h2",new Date(l+"T12:00:00").toLocaleDateString("ru-RU",{dateStyle:"full"})));const b=L("section",null,"lit-field");b.append(L("h3","В нашем храме"));const $=(m=y==null?void 0:y.days)==null?void 0:m[p];for(const S of($==null?void 0:$.services)||[])b.append(L("p",S));(v=$==null?void 0:$.services)!=null&&v.length||b.append(L("p","Нет опубликованных сведений на эту дату.")),a.append(b);for(const[S,h]of[["Церковный день",u],["Уставные сведения (предварительно)",g],["Последования (предварительно)",w]]){const x=L("details");x.open=S==="Церковный день",x.append(L("summary",S)),h?h===u?Rs(x,u,g):h===g?_s(x,g):Ps(x,w):x.append(L("p","Данные ещё не загружены.")),a.append(x)}a.append(Xt("Официальные богослужебные указания","https://patriarchia.ru/bu/"+l),L("p"),Xt("Святые дня на Азбуке","https://azbyka.ru/days/"+l)),ja(a)}r.onchange=i,i()}const mt=[{id:"daily",title:"Ежедневные молитвы",icon:"candle",unit:["молитва","молитвы","молитв"],split:!0,files:[["utrennie","Утренние молитвы"],["na-son","Вечерние молитвы"]]},{id:"communion",title:"Святое Причащение",icon:"chalice",unit:["молитва","молитвы","молитв"],split:!0,files:[["ko-prichashcheniyu","Последование ко Причащению"],["blagodarstvennye","Благодарственные молитвы"]]},{id:"psaltir",title:"Псалтирь",icon:"book",unit:["кафизма","кафизмы","кафизм"],split:!1,files:Array.from({length:20},(e,t)=>["psaltir-kafizma-"+(t+1),"Кафизма "+(t+1)])}],Re="favorites",jn="xpam-prayer-item-favorites",_e=e=>String(e!=null?e:"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ё/g,"е"),Un=(e,t,n,a)=>{const r=e%10,o=e%100;return r===1&&o!==11?t:r>=2&&r<=4&&(o<10||o>=20)?n:a};function Us(e){const t=[],n=[];let a=null;for(const r of e){const o=r.label||null;o?a&&a.label===o?a.rows.push(r):(a={label:o,rows:[r]},t.push(a)):a?a.rows.push(r):n.push(r)}return n.length&&(t.length?t[0].rows.unshift(...n):t.push({label:"Начало",rows:n})),t}function Fs(e){const t=document.getElementById(e);if(!t)return;t.className="prayer-book",t.replaceChildren();let n=[];try{const E=JSON.parse(localStorage.getItem(jn)||"[]");Array.isArray(E)&&(n=E.filter(D=>typeof D=="string"))}catch{}const a=new Map,r=E=>(a.has(E)||a.set(E,wt("prayers/"+E+".json")),a.get(E));let o=null;const s=()=>(o||(o=(async()=>{const E=[],D=mt.flatMap(q=>q.files.map(([O])=>O));await Promise.all(Array.from({length:4},async()=>{for(;D.length;)await r(D.shift())}));for(const q of mt)for(const[O,Y]of q.files){const B=await r(O),U=Array.isArray(B==null?void 0:B.rows)?B.rows:[];q.split?Us(U).forEach((Q,be)=>{E.push({key:O+"#"+be,file:O,groupId:q.id,title:Q.label,source:Y,rows:Q.rows})}):E.push({key:O,file:O,groupId:q.id,title:Y,source:q.title,rows:U})}return E})()),o);let i="catalog",c="",l=[],d=0,f="",p=null,u="",g="group",w=[],y=null,b=0,$=0;const m=()=>t.scrollIntoView({block:"start"}),v=L("section",null,"lit-card prayer-view prayer-catalog"),S=L("input");S.type="search",S.placeholder="Название или слова молитвы",S.setAttribute("aria-label","Поиск молитв");const h=L("div",null,"prayer-search-row");h.append(S);const x=L("div",null,"prayer-tiles"),I=L("p",null,"lit-source prayer-status"),T=L("div",null,"prayer-results");v.append(L("h2","Молитвослов"),h,x,I,T);const N=L("section",null,"lit-card prayer-view prayer-group");N.hidden=!0;const R=L("button","‹ Все группы","prayer-btn-back");R.type="button";const M=L("h2",null,"prayer-group-title"),z=L("div",null,"prayer-list"),W=L("div",null,"prayer-periods");W.setAttribute("role","group"),W.setAttribute("aria-label","Время молитвы");let de="utrennie";N.append(R,M,W,z);const ue=L("section",null,"lit-card prayer-view prayer-reader");ue.hidden=!0;const ct=L("div",null,"prayer-reader-bar"),Ue=L("button","‹ Назад","prayer-btn-back");Ue.type="button";const dt=L("span",null,"prayer-reader-counter"),me=L("div",null,"lit-controls");let se=20;try{se=Math.min(32,Math.max(16,Number(localStorage.getItem("lit-font"))||20))}catch{}const ee=L("div",null,"lit-prayer-text");ee.style.fontSize=se+"px";const ge=()=>{ee.style.fontSize=se+"px";try{localStorage.setItem("lit-font",se)}catch{}},Ce=L("button","А−");Ce.type="button",Ce.onclick=()=>{se=Math.max(16,se-2),ge()};const Ie=L("button","А+");Ie.type="button",Ie.onclick=()=>{se=Math.min(32,se+2),ge()};const ye=L("input");ye.type="checkbox",ye.checked=!0,ye.onchange=()=>ee.classList.toggle("hide-notes",!ye.checked);const k=L("label");k.append(ye," Пояснения");const A=L("button","☆ В избранное","prayer-reader-favorite");A.type="button",A.onclick=()=>{f&&Ne(f)};const C=L("div",null,"prayer-reader-meta");C.append(A,dt),ct.append(Ue,C),me.append(Ce,Ie,k);const _=L("div",null,"prayer-reader-nav"),F=L("button","‹ Предыдущая");F.type="button",F.onclick=()=>Fe(-1);const H=L("button","Следующая ›");H.type="button",H.onclick=()=>Fe(1),_.append(F,H),ue.append(ct,me,ee,_),t.append(v,N,ue);function V(E){i=E,v.hidden=E!=="catalog",N.hidden=E!=="group",ue.hidden=E!=="reader"}function j({id:E,title:D,icon:q,countText:O,extraClass:Y}){const B=L("button",null,"prayer-tile"+(Y?" "+Y:""));B.type="button",B.dataset.group=E;const U=L("span",null,"prayer-tile-icon");U.innerHTML=Ds[q]||"";const Q=L("span",null,"prayer-tile-body");return Q.append(L("span",D,"prayer-tile-title"),L("span",O||"","prayer-tile-count")),B.append(U,Q),B.onclick=()=>$e(E),B}function K(){x.replaceChildren();for(const D of mt){const q=y?y[D.id]:null,O=q==null?"":q+" "+Un(q,D.unit[0],D.unit[1],D.unit[2]);x.append(j({id:D.id,title:D.title,icon:D.icon,countText:O}))}const E=n.length;x.append(j({id:Re,title:"Избранное",icon:"star",countText:E?E+" "+Un(E,"молитва","молитвы","молитв"):"пока пусто",extraClass:"prayer-tile--favorites"}))}function ae(E,D){const q=n.includes(E),O=L("button",q?"★":"☆","prayer-favorite");return O.type="button",O.setAttribute("aria-label",(q?"Убрать из избранного: ":"В избранное: ")+D),O.setAttribute("aria-pressed",String(q)),O.onclick=()=>Ne(E),O}function Ne(E){n=n.includes(E)?n.filter(D=>D!==E):[...n,E];try{localStorage.setItem(jn,JSON.stringify(n))}catch{I.textContent="Не удалось сохранить избранное на устройстве."}Dt()}function Dt(){i==="catalog"?S.value.trim()?kn(S.value):K():i==="group"?(c===Re&&(l=l.filter(E=>n.includes(E.key))),ut()):i==="reader"&&vn()}async function $e(E){var O;c=E,W.hidden=E!=="daily",W.replaceChildren(),M.textContent=E===Re?"Избранное":((O=mt.find(Y=>Y.id===E))==null?void 0:O.title)||"",V("group"),m(),z.replaceChildren(L("p","Загрузка…","prayer-empty"));const D=++$,q=await s();if(D===$){if(E==="daily"){const Y=B=>{de=B;for(const U of W.children)U.setAttribute("aria-pressed",String(U.dataset.file===B));l=q.filter(U=>U.file===B),ut()};for(const[B,U]of[["utrennie","Утренние"],["na-son","Вечерние"]]){const Q=L("button",U);Q.type="button",Q.dataset.file=B,Q.onclick=()=>Y(B),W.append(Q)}Y(de);return}E===Re?l=q.filter(Y=>n.includes(Y.key)).sort((Y,B)=>Y.title.localeCompare(B.title,"ru")):l=q.filter(Y=>Y.groupId===E),ut()}}function ut(){if(z.replaceChildren(),!l.length){z.append(L("p",c===Re?"Добавьте молитвы звёздочкой — они появятся здесь.":"Пока нет молитв.","prayer-empty"));return}l.forEach((E,D)=>{const q=L("div",null,"prayer-row"),O=L("button",null,"prayer-entry");O.type="button",O.append(L("span",E.title,"prayer-entry-title")),c!=="daily"&&O.append(L("small",E.source)),O.onclick=()=>bn(D,"group"),q.append(O,ae(E.key,E.title)),z.append(q)})}function bn(E,D="group",q=""){l.length&&(d=(E%l.length+l.length)%l.length,p=l[d],f=p.key,g=D,u=q,V("reader"),m(),wn(p))}function Fe(E){l.length<=1||(d=(d+E+l.length)%l.length,p=l[d],f=p.key,m(),wn(p))}function vn(){const E=l.length;dt.textContent=E?d+1+" / "+E:"",_.hidden=E<=1;const D=n.includes(f);A.hidden=!f,A.textContent=D?"★ В избранном":"☆ В избранное",A.setAttribute("aria-pressed",String(D))}function wn(E){vn();const D=u;ee.replaceChildren(L("h2",E.title));let q=E.title,O=null;const Y=E.rows||[];Y.length||ee.append(L("p","Текст пока не загружен."));for(const B of Y){const U=B.label||null;U&&U!==q&&ee.append(L("h3",U)),U&&(q=U);const Q=[[B.lead,""],[B.note,"lit-note"],[B.text,""],[B.repeatCount>1?"Повторить: "+B.repeatCount:null,"lit-note"],[B.poklon,"lit-note"]];for(const[be,Ee]of Q){if(!be)continue;const ve=L("p",be,Ee);D&&_e(be).includes(D)&&(ve.classList.add("prayer-match"),O||(O=ve)),ee.append(ve)}}ja(ee),O&&O.scrollIntoView({block:"center"})}R.onclick=()=>{b++,S.value="",w=[],T.replaceChildren(),I.textContent="",x.hidden=!1,K(),V("catalog"),m()},Ue.onclick=()=>{g==="search"?V("catalog"):(c===Re&&(l=l.filter(E=>n.includes(E.key))),ut(),V("group")),m()};function nr(E,D){l=w.slice();const q=l.findIndex(O=>O.key===E.key);c="",bn(q>=0?q:0,"search",D)}async function kn(E){const D=_e(String(E||"").trim()),q=++b;if(T.replaceChildren(),I.textContent="",!D){w=[],x.hidden=!1,K();return}x.hidden=!0,I.textContent="Поиск по текстам…";const O=await s();if(q!==b)return;const Y=O.filter(B=>_e(B.title).includes(D)||_e(B.source).includes(D)||(B.rows||[]).some(U=>[U.label,U.lead,U.text,U.note].some(Q=>_e(Q).includes(D))));w=Y,I.textContent=Y.length?"Найдено: "+Y.length:"Ничего не найдено";for(const B of Y){const U=(B.rows||[]).find(ve=>[ve.label,ve.lead,ve.text,ve.note].some(ar=>_e(ar).includes(D))),Q=U?String(U.text||U.label||U.note||U.lead||"").slice(0,150):"",be=L("div",null,"prayer-row"),Ee=L("button",null,"prayer-entry");Ee.type="button",Ee.append(L("span",B.title,"prayer-entry-title"),L("small",B.source)),Q&&Ee.append(L("small",Q)),Ee.onclick=()=>nr(B,D),be.append(Ee,ae(B.key,B.title)),T.append(be)}}let Sn;S.oninput=()=>{clearTimeout(Sn),b++,Sn=setTimeout(()=>kn(S.value),180)};let ze=null,ft=null;ue.addEventListener("touchstart",E=>{E.touches.length===1&&(ze=E.touches[0].clientX,ft=E.touches[0].clientY)},{passive:!0}),ue.addEventListener("touchcancel",()=>{ze=ft=null}),ue.addEventListener("touchend",E=>{if(ze===null)return;const D=E.changedTouches[0],q=D.clientX-ze,O=D.clientY-ft;ze=ft=null,!(Math.abs(q)<50||Math.abs(q)<=Math.abs(O))&&Fe(q<0?1:-1)},{passive:!0}),document.addEventListener("keydown",E=>{if(i!=="reader"||!t.closest(".page-view.active"))return;const D=E.target&&E.target.tagName;D==="INPUT"||D==="TEXTAREA"||D==="SELECT"||(E.key==="ArrowLeft"?(E.preventDefault(),Fe(-1)):E.key==="ArrowRight"&&(E.preventDefault(),Fe(1)))}),K(),V("catalog"),s().then(E=>{const D={};for(const q of E)D[q.groupId]=(D[q.groupId]||0)+1;y=D,i==="catalog"&&K()}).catch(()=>{})}const zs=[{key:"prayers",label:"Молитвослов",ready:!0}],We=(e,t,n)=>{const a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a};function Vs(e){const t=document.getElementById(e);if(!t)return;t.className="readings",t.replaceChildren();const n=zs.filter(c=>c.ready),a=We("div","readings-panels"),r={},o={},s=We("div","readings-tabs");s.setAttribute("role","group"),s.setAttribute("aria-label","Разделы чтений");for(const c of n){const l=We("div","readings-panel");if(l.dataset.key=c.key,c.key==="prayers"){const d=We("div");d.id="prayer-root",l.append(d)}if(a.append(l),o[c.key]=l,n.length>1){const d=We("button","readings-tab",c.label);d.type="button",d.addEventListener("click",()=>i(c.key)),s.append(d),r[c.key]=d}}function i(c){for(const l of Object.keys(o)){o[l].hidden=l!==c;const d=r[l];if(d){const f=l===c;d.classList.toggle("selected",f),d.setAttribute("aria-pressed",String(f))}}}n.length>1?(t.append(s),i(n[0].key)):n.length===1&&(o[n[0].key].hidden=!1),t.append(a),Fs("prayer-root")}async function Ys(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const i=await fetch("./sw.js");if(i.ok){const l=(await i.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);l&&l[1]&&(n=l[1])}}catch(i){console.warn("Не удалось получить версию из sw.js",i)}const a="toprotor@protonmail.com",r=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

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
    `,t.querySelectorAll("[data-footer-vk]").forEach(i=>{i.appendChild(ga("./assets/icons/contacts-icons.svg","icon-vk"))})}const Ws={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Fn=50;async function Gs(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await cr(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((a,r)=>{const o=Ws[a.id]||"";return`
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
                        ${Xs(a)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,Ks(e),e.querySelectorAll(".history-period-media img").forEach(a=>{a.addEventListener("error",()=>{const r=a.closest(".history-period"),o=a.closest(".history-period-media");o&&o.remove(),r&&r.classList.add("history-period--no-media")})})}}function Ks(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const a=e.querySelector('[data-stage-nav="prev"]'),r=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(i=>i.classList.contains("active")));const s=i=>{if(i<0||i>=n.length)return;o=i,t.forEach((l,d)=>{const f=d===i;l.classList.toggle("active",f),l.setAttribute("aria-pressed",f?"true":"false")}),n.forEach((l,d)=>{l.hidden=d!==i}),a&&(a.disabled=i===0),r&&(r.disabled=i===n.length-1);const c=t[i];c&&c.scrollIntoView&&c.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((i,c)=>{i.addEventListener("click",()=>s(c))}),a&&a.addEventListener("click",()=>s(o-1)),r&&r.addEventListener("click",()=>s(o+1)),a&&(a.disabled=o===0),r&&(r.disabled=o===n.length-1),n.forEach(i=>{let c=null,l=null;i.addEventListener("touchstart",d=>{if(d.touches.length!==1){c=null,l=null;return}c=d.touches[0].clientX,l=d.touches[0].clientY},{passive:!0}),i.addEventListener("touchend",d=>{if(c===null)return;const f=d.changedTouches&&d.changedTouches[0],p=f?f.clientX-c:0,u=f?f.clientY-l:0;c=null,l=null,!(Math.abs(u)>Math.abs(p))&&(p<=-Fn?s(o+1):p>=Fn&&s(o-1))},{passive:!0}),i.addEventListener("touchcancel",()=>{c=null,l=null},{passive:!0})})}function Xs(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function Qs(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await pr(),n=e.dataset.tab;if(n&&n!=="rector")return;const a=Array.isArray(t)?t.find(o=>/настоятел/i.test(o.role||""))||t[0]:null;if(!a){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${Zs(a)}
            <div class="rector-body">
                ${a.role?`<div class="rector-role">${a.role}</div>`:""}
                <h3 class="rector-name">${a.name||""}</h3>
                ${a.description?`<p class="rector-desc">${a.description}</p>`:""}
                ${Js(a)}
            </div>
        </article>
    `;const r=e.querySelector(".rector-photo img");r&&r.addEventListener("error",()=>{const o=document.createElement("div");o.className="rector-photo rector-photo--placeholder",o.textContent="✥";const s=r.closest(".rector-photo");s&&s.replaceWith(o)})}function Zs(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function Js(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function ei(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await dr(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const a=[...t].sort((r,o)=>(r.level||0)-(o.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${a.map(ni).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".hierarchy-step-photo");o&&o.remove()})})}function ti(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function ni(e){const t=ti(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function ai(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await ur(),n=e.dataset.tab;if(n&&n!=="patron")return;const a=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],r=t&&Array.isArray(t.links)?t.links.filter(s=>s&&s.url):[];if(!t||!t.title&&!a.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const o=ri(t.image);e.innerHTML=`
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
    `,e.querySelectorAll(".patron-media img").forEach(s=>{const i=()=>{const c=s.closest(".patron-media");c&&c.remove()};if(s.complete&&s.naturalWidth===0){i();return}s.addEventListener("error",i)})}function ri(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const oi=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],si={history:Gs,rector:Qs,hierarchy:ei,patron:ai};function ii(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${oi.map(c=>`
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
    `;const n=t.querySelector(".church-hub"),a=t.querySelector(".church-screen"),r=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(c=>{const l=()=>{const d=c.closest(".church-hub-media");d&&d.remove()};if(c.complete&&c.naturalWidth===0){l();return}c.addEventListener("error",l)});const s=()=>{a.hidden=!0,n.hidden=!1,delete r.dataset.tab,r.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},i=c=>{const l=si[c];l&&(n.hidden=!0,a.hidden=!1,r.dataset.tab=c,r.innerHTML="",l(r),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(c=>{c.addEventListener("click",()=>i(c.dataset.section))}),o.addEventListener("click",s)}async function li(e){const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([tn(),fa()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const r=a&&a.schedule_info,o=r&&r.title?String(r.title):"",s=r&&Array.isArray(r.items)?r.items.filter(c=>c&&(c.name||c.time)):[];o&&s.length&&`${o}${s.map(c=>{const l=c.name?`<strong>${c.name}</strong>`:"",d=c.time?String(c.time):"";return`<li class="church-schedule-item">${l}${l&&d?" — ":""}${d}</li>`}).join("")}`;const i=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function ci(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const a=n.filter(r=>r&&typeof r.url=="string"&&r.url.trim()).map(r=>({label:typeof r.label=="string"&&r.label.trim()?r.label.trim():"Открыть 3D-тур",url:r.url.trim()}));return a.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:a}:null}async function di(e){var R;const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([tn(),fa()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const r=n.working_hours.map(M=>`<li>${M}</li>`).join(""),o=a&&a.schedule_info,s=o&&o.title?String(o.title):"",i=o&&Array.isArray(o.items)?o.items.filter(M=>M&&(M.name||M.time)):[],c=s&&i.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${s}</h3>
                <ul class="contacts-schedule-list">
                    ${i.map(M=>{const z=M.name?`<strong>${M.name}</strong>`:"",W=M.time?String(M.time):"";return`<li class="contacts-schedule-item">${z}${z&&W?" — ":""}${W}</li>`}).join("")}
                </ul>
            </div>`:"",l="55.828678, 38.201837",[d,f]=l.split(",").map(M=>M.trim()),p=`https://yandex.ru/map-widget/v1/?ll=${f}%2C${d}&z=16&pt=${f},${d}&l=map`,u=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${l}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${l}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${f},${d}`}],g=ci(n),w=`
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
                    ${u.map(M=>`
                        <a href="${M.url}" target="_blank" rel="noopener" class="route-option">
                            ${M.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,b=g?`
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
                    ${w}
                    ${g?`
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
        ${y}
    `;const $="./assets/icons/contacts-icons.svg",m=document.getElementById("social-vk");m&&m.appendChild(ga($,"icon-vk","icon-social-small"));const v=t.querySelector(".contacts-actions"),S=Array.from(t.querySelectorAll(".action-btn")),h=(M=null)=>{S.forEach(z=>{if(z===M)return;const W=document.getElementById(z.getAttribute("aria-controls"));W&&W.classList.remove("open"),z.classList.remove("is-open"),z.setAttribute("aria-expanded","false")})};S.forEach(M=>{const z=document.getElementById(M.getAttribute("aria-controls"));z&&M.addEventListener("click",W=>{W.stopPropagation();const de=!z.classList.contains("open");h(M),z.classList.toggle("open",de),M.classList.toggle("is-open",de),M.setAttribute("aria-expanded",String(de))})}),v&&document.addEventListener("click",M=>{v.contains(M.target)||h()}),document.addEventListener("keydown",M=>{M.key==="Escape"&&h()});const x=t.querySelector("#routeBtn"),I=t.querySelector("#routeSheet"),T=()=>{I&&(I.hidden=!1,requestAnimationFrame(()=>I.classList.add("open")),x&&x.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},N=()=>{I&&(I.classList.remove("open"),x&&x.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{I&&!I.classList.contains("open")&&(I.hidden=!0)},250))};x==null||x.addEventListener("click",M=>{M.stopPropagation(),T()}),t.querySelectorAll("[data-close-route]").forEach(M=>{M.addEventListener("click",N)}),document.addEventListener("keydown",M=>{M.key==="Escape"&&I&&!I.hidden&&N()})}const xt="install_prompt_shown",ui="Храм Георгия Победоносца",fi="Храм",Bt="храм-монино.рф",Ua="./assets/icons/icon-192.png",pi="./images/common/hero.jpg",hi="Расписание богослужений, история храма, контакты и реквизиты храма великомученика Георгия Победоносца в пгт Монино. Работает без интернета.",mi=[{title:"Расписание всегда под рукой",text:"Богослужения, молебны и события прихода — на день и на месяц вперёд."},{title:"Работает без интернета",text:"После первого открытия сайт сохраняется в памяти устройства."},{title:"Как настоящее приложение",text:"Отдельное окно и иконка на экране «Домой» или рабочем столе."},{title:"Обновления сами",text:"Расписание и объявления прихода всегда актуальные."}],gi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',yi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.6l4.2 4.2L19 7.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',bi='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11M12 3l-4 4M12 3l4 4M7 11H5.5A1.5 1.5 0 0 0 4 12.5v6A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 18.5 11H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let zn=!1,un=!1,fn=!1,Ae=!1,he=!1,Se=null,J=null,G=null,Xe=null;const Qe=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Fa(e){try{return localStorage.getItem(e)}catch{return null}}function za(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Tt(){za(xt,"true")}function pn(){return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0}function hn(){const e=String(window.navigator.userAgent||"").toLowerCase();return/iphone|ipad|ipod/.test(e)||window.navigator.platform==="MacIntel"&&window.navigator.maxTouchPoints>1?"ios":/android/.test(e)?"android":"desktop"}function vi(){const e=String(window.location.host||"");return!e||/xn--/i.test(e)||/localhost|127\.0\.0\.1|^\d+\.\d+\.\d+\.\d+/.test(e)?Bt:e}function wi(){let e;try{e=new URLSearchParams(window.location.search)}catch{return null}if(!e.has("install"))return null;const t=String(e.get("install")||"").toLowerCase();let n=null;["1","true","on","yes"].includes(t)?n="1":["0","false","off","no"].includes(t)&&(n="0"),e.delete("install");const a=e.toString(),r=window.location.pathname+(a?`?${a}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}return n}function lt(e=!1){if(!J)return;const t=J;J=null,t.classList.remove("visible"),e?t.remove():setTimeout(()=>t.remove(),350)}function Ze(e=!1){!e&&(!un||he||Ae||G)||J&&document.body.contains(J)||(fn=!0,Tt(),J=document.createElement("div"),J.className="install-banner",J.setAttribute("role","region"),J.setAttribute("aria-label","Установка приложения"),J.innerHTML=`
        <div class="install-banner-inner">
            <img class="install-banner-icon" src="${Ua}" alt="">
            <div class="install-banner-text">
                <strong>Установите приложение «${fi}»</strong>
                <span>Расписание всегда под рукой</span>
            </div>
            <div class="install-banner-actions">
                <button type="button" class="install-banner-install">Установить</button>
                <button type="button" class="install-banner-close" aria-label="Закрыть баннер">${gi}</button>
            </div>
        </div>
    `,document.body.appendChild(J),J.querySelector(".install-banner-install").addEventListener("click",()=>mn()),J.querySelector(".install-banner-close").addEventListener("click",()=>{Ae=!0,Tt(),lt()}),requestAnimationFrame(()=>{J&&J.classList.add("visible")}))}function ki(){const e=Qe(vi());return`
        <div class="install-app-card">
            <div class="install-app-head">
                <img class="install-app-icon" src="${Ua}" alt="">
                <div class="install-app-meta">
                    <span class="install-app-name">Приложение «${Qe(ui)}»</span>
                    <span class="install-app-url">${e}</span>
                </div>
            </div>
            <p class="install-app-desc">${Qe(hi)}</p>
            <div class="install-preview" aria-hidden="true">
                <div class="install-preview-bar">
                    <span class="install-preview-dots"><i></i><i></i><i></i></span>
                    <span class="install-preview-url">${e}</span>
                </div>
                <img class="install-preview-img" src="${pi}" alt="" loading="lazy" decoding="async">
            </div>
        </div>
    `}function Si(){return`
        <ul class="install-features">
            ${mi.map(e=>`
                <li class="install-feature">
                    <span class="install-feature-icon" aria-hidden="true">${yi}</span>
                    <span class="install-feature-text">
                        <strong>${Qe(e.title)}</strong>
                        <span>${Qe(e.text)}</span>
                    </span>
                </li>
            `).join("")}
        </ul>
        <p class="install-note">Установка бесплатна и занимает несколько секунд. Приложение открывает тот же сайт — данные всегда совпадают.</p>
    `}function $i(){const e=hn();return e==="ios"?{sub:"Несколько секунд в Safari",lead:"В Safari приложение добавляется на экран «Домой» вручную:",items:[`Нажмите кнопку «Поделиться» <span class="install-inline-icon">${bi}</span> в нижней панели Safari.`,"Пролистайте меню и выберите «На экран „Домой“».","Нажмите «Добавить» — иконка храма появится на экране «Домой»."]}:e==="android"?{sub:"Несколько секунд в меню браузера",lead:"Браузер не показывает окно установки — добавьте сайт на главный экран вручную:",items:["Откройте меню браузера (⋮ в правом верхнем углу).","Выберите «Установить приложение» или «Добавить на главный экран» — в некоторых браузерах пункт лежит в «Поделиться».","Подтвердите установку — иконка «Храм» появится на экране «Домой»."]}:{sub:"Через меню браузера",lead:"Браузер не показывает окно установки — установите сайт через его меню:",items:["Нажмите значок установки в адресной строке (справа от адреса) или откройте меню браузера (⋮).","Выберите «Установить приложение…»: в Chrome и Edge — «Установить сайт как приложение», в Яндекс Браузере — «Установить приложение».","Нажмите «Установить» — сайт откроется в отдельном окне, а иконка появится на рабочем столе."]}}function Ei(e){return`
        <p class="install-steps-lead">${e.lead}</p>
        <ol class="install-steps">
            ${e.items.map(t=>`<li>${t}</li>`).join("")}
        </ol>
    `}function xi(e){if(e==="details"){at("details");return}if(e==="back"){at("intro");return}if(e==="cancel"||e==="done"){Le();return}if(e==="guide"){Le(),window.location.hash="#install";return}e==="install"&&Mi()}const Qt=new Set;function Mt(){const e=Zt();Qt.forEach(t=>{try{t(e)}catch{}})}function Zt(){return{standalone:pn(),platform:hn(),canPrompt:!!Se&&!he,installed:he}}function Ti(e){return typeof e!="function"?()=>{}:(Qt.add(e),()=>Qt.delete(e))}async function Va(){if(!Se)return"unavailable";const e=Se;Se=null;let t="dismissed";try{await e.prompt();const n=await e.userChoice;t=n&&n.outcome==="accepted"?"accepted":"dismissed"}catch{return Mt(),"unavailable"}return t==="accepted"&&(he=!0,Tt(),Le({restoreBanner:!1}),lt(!0),te("Устанавливаем приложение…")),Mt(),t}async function Mi(){if(!Se){at("instructions");return}const e=await Va();if(e==="unavailable"){at("instructions");return}e!=="accepted"&&(Ae=!0,Le({restoreBanner:!1}),lt(!0))}function at(e){if(!G)return;const t=G.querySelector(".install-dialog-title"),n=G.querySelector(".install-dialog-sub"),a=G.querySelector(".install-dialog-body"),r=G.querySelector(".install-dialog-actions");if(e==="details")t.textContent="Что даёт приложение",n.textContent="Тот же сайт, но удобнее и всегда с собой",a.innerHTML=Si(),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="back">Назад</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;else if(e==="instructions"){const o=$i();t.textContent="Как установить",n.textContent=o.sub,a.innerHTML=Ei(o),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="guide">Инструкция с картинками</button>
            <button type="button" class="install-btn install-btn--primary" data-action="done">Понятно</button>
        `}else t.textContent="Установить приложение",n.textContent="Откройте сайт в отдельном окне — как настоящее приложение",a.innerHTML=ki(),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="details">Подробнее</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;r.querySelectorAll("[data-action]").forEach(o=>{o.addEventListener("click",()=>xi(o.dataset.action))})}function mn(){if(G)return;lt(!0),G=document.createElement("div"),G.className="modal-overlay install-modal",G.setAttribute("role","dialog"),G.setAttribute("aria-modal","true"),G.setAttribute("aria-labelledby","installDialogTitle"),G.innerHTML=`
        <div class="modal-content install-dialog">
            <div class="install-dialog-head">
                <h3 class="install-dialog-title" id="installDialogTitle">Установить приложение</h3>
                <p class="install-dialog-sub"></p>
            </div>
            <div class="install-dialog-body"></div>
            <div class="install-dialog-actions"></div>
        </div>
    `,document.body.appendChild(G),at("intro"),G.addEventListener("click",t=>{t.target===G&&Le()}),Xe=t=>{t.key==="Escape"&&Le()},document.addEventListener("keydown",Xe),requestAnimationFrame(()=>{G&&G.classList.add("active")});const e=G.querySelector(".install-btn--primary");if(e)try{e.focus({preventScroll:!0})}catch{}}function Le({restoreBanner:e=!0}={}){if(!G)return;const t=G;G=null,Xe&&(document.removeEventListener("keydown",Xe),Xe=null),t.classList.remove("active"),setTimeout(()=>t.remove(),320),e&&!he&&!Ae&&Ze()}function Vn(e,t=12e3){const n=Date.now(),a=()=>{if(!document.getElementById("infoModal")||Date.now()-n>t){e();return}setTimeout(a,400)};setTimeout(a,700)}function Ai(){if(zn)return;zn=!0;const e=wi();if(window.addEventListener("beforeinstallprompt",t=>{he||(t.preventDefault(),Se=t,Mt(),!fn&&!Ae&&Vn(()=>Ze()))}),window.addEventListener("appinstalled",()=>{he=!0,Se=null,Tt(),Le({restoreBanner:!1}),lt(!0),te("Приложение установлено"),Mt()}),e!=="0"&&!pn()&&!(!e&&Fa(xt))){if(un=!0,e==="1"){setTimeout(()=>{Ze(),mn()},800);return}Vn(()=>Ze())}}typeof window!="undefined"&&(window.xpamInstall={open:()=>mn(),banner:()=>{Ae=!1,he=!1,un=!0,Ze(!0)},reset:()=>{za(xt,null),window.location.reload()},state:()=>({standalone:pn(),platform:hn(),nativePrompt:!!Se,bannerShown:fn,bannerDismissed:Ae,installed:he,stored:Fa(xt)})});const Li=""+new URL("ios-1-BJ2oeYGB.jpg",import.meta.url).href,Ci=""+new URL("ios-2-BYsNFn5i.jpg",import.meta.url).href,Ii=""+new URL("ios-3-CJpq42W4.jpg",import.meta.url).href,Ni=""+new URL("android-1-B_HlFPeG.jpg",import.meta.url).href,Di=""+new URL("android-2-DJ90yZy9.jpg",import.meta.url).href,Ri=""+new URL("android-3-PkZ3Vb6T.jpg",import.meta.url).href,_i=""+new URL("desktop-1-TkrOeH2k.jpg",import.meta.url).href,qi=""+new URL("desktop-2-BLVWL3Lu.jpg",import.meta.url).href,Bi=""+new URL("desktop-3-CLpRFF98.jpg",import.meta.url).href,xe=["ios","android","desktop"],rt={ios:{tab:"iOS",title:"Установка на iPhone и iPad",steps:[{text:"Откройте сайт храма в <b>Safari</b> и нажмите кнопку «Поделиться» в нижней панели",image:Li,alt:"Safari на iPhone: кнопка «Поделиться» в нижней панели"},{text:"Пролистайте меню и выберите пункт «На экран „Домой“»",image:Ci,alt:"Меню «Поделиться»: пункт «На экран „Домой“»"},{text:"Нажмите «Добавить» — иконка храма появится на экране «Домой»",image:Ii,alt:"Окно «На экран „Домой“»: кнопка «Добавить»"}]},android:{tab:"Android",title:"Установка на Android",steps:[{text:"Откройте сайт в <b>Chrome</b> и нажмите значок «⋮» в правом верхнем углу",image:Ni,alt:"Chrome на Android: значок меню «⋮» в правом верхнем углу"},{text:"Выберите «Установить приложение» — в некоторых браузерах пункт называется «Добавить на главный экран»",image:Di,alt:"Меню Chrome: пункт «Установить приложение»"},{text:"Подтвердите установку, нажав «Установить»",image:Ri,alt:"Окно установки: кнопка «Установить»"}]},desktop:{tab:"Компьютер",title:"Установка на компьютер",steps:[{text:"Откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке",image:_i,alt:"Адресная строка браузера: значок установки приложения"},{text:"Или откройте меню браузера «⋮» и выберите «Установить приложение…»",image:qi,alt:"Меню браузера: пункт «Установить приложение…»"},{text:"Нажмите «Установить» — сайт откроется в отдельном окне",image:Bi,alt:"Окно установки: кнопка «Установить»"}]}};function Oi(e){return xe.map(t=>{const n=t===e;return`
            <button type="button"
                    class="install-guide-tab${n?" is-active":""}"
                    role="tab"
                    id="install-tab-${t}"
                    data-platform="${t}"
                    aria-controls="install-panel"
                    aria-selected="${n}"
                    tabindex="${n?0:-1}">${rt[t].tab}</button>
        `}).join("")}function Yn(e){const t=rt[e]||rt.desktop;return`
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
    `}function Pi(e){const t=document.getElementById(e);if(!t||t.dataset.ready==="true")return;t.dataset.ready="true";let n=Zt().platform;rt[n]||(n="desktop"),t.innerHTML=`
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
                ${Oi(n)}
            </div>
            <section class="install-guide-panel"
                     id="install-panel"
                     role="tabpanel"
                     aria-labelledby="install-tab-${n}">
                ${Yn(n)}
            </section>
        </div>
    `;const a=t.querySelector(".install-guide-tabs"),r=t.querySelector(".install-guide-panel"),o=t.querySelector(".install-guide-install"),s=t.querySelector(".install-guide-hint"),i=(l,{focus:d=!1}={})=>{rt[l]&&(n=l,a.querySelectorAll(".install-guide-tab").forEach(f=>{const p=f.dataset.platform===l;f.classList.toggle("is-active",p),f.setAttribute("aria-selected",String(p)),f.tabIndex=p?0:-1,p&&d&&f.focus()}),r.setAttribute("aria-labelledby",`install-tab-${l}`),r.innerHTML=Yn(l))};a.addEventListener("click",l=>{const d=l.target.closest(".install-guide-tab");d&&i(d.dataset.platform)}),a.addEventListener("keydown",l=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(l.key))return;l.preventDefault();const d=xe.indexOf(n);let f=d;l.key==="ArrowLeft"?f=(d-1+xe.length)%xe.length:l.key==="ArrowRight"?f=(d+1)%xe.length:l.key==="Home"?f=0:l.key==="End"&&(f=xe.length-1),i(xe[f],{focus:!0})});const c=(l=Zt())=>{if(l.standalone){o.disabled=!0,o.textContent="Приложение установлено",s.textContent="Вы уже открываете сайт как приложение — всё работает.";return}if(l.installed){o.disabled=!0,o.textContent="Приложение установлено",s.textContent="Иконка «Храм» появится на экране «Домой» или рабочем столе.";return}o.disabled=!1,o.textContent="Установить приложение",l.canPrompt?s.textContent="Нажмите кнопку — браузер установит приложение за несколько секунд.":l.platform==="ios"?s.textContent="В Safari приложение добавляется на экран «Домой» вручную — шаги ниже.":l.platform==="android"?s.textContent="Браузер не показывает окно установки — добавьте сайт на главный экран, шаги ниже.":s.textContent="Браузер пока не предлагает установку — откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке."};c(),o.addEventListener("click",async()=>{if(o.disabled)return;const l=await Va();if(c(),l==="unavailable"){te("Установите вручную — шаги ниже");const d=r.querySelector(".install-guide-steps");d&&d.scrollIntoView({behavior:"smooth",block:"start"})}}),Ti(c)}function Hi(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function ji(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return Hi(t)}async function Ya(e,t){const n=String(e==null?"":e),a=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const r=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([a],{type:"text/plain"})});return await navigator.clipboard.write([r]),!0}catch{}return ji(a)}const Te={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},Ui="Скопировано",Wn=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${ba}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Поделиться фото" aria-label="Поделиться цитатой как фото">
            ${ya}
        </button>
    </div>`;async function Fi(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const a=i=>{var c,l;(c=i.querySelector(".quote-copy-btn"))==null||c.addEventListener("click",()=>zi(i,n)),(l=i.querySelector(".quote-share-btn"))==null||l.addEventListener("click",()=>Yi(i,n))},r=i=>{const c=document.getElementById("az_quote_wrap");c&&(c.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Wn}
            </div>
            <div class="quote-text-wrapper">
                ${i.html}
            </div>
        `,n={isFallback:!1,data:i},a(c))},o=()=>{const i=document.getElementById("az_quote_wrap");i&&(i.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Wn}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${Te.text}</blockquote>
                <cite class="quote-fallback-source">${Te.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:Te.text,link:Te.link,title:Te.source}},a(i))};let s=null;try{s=await gr()}catch(i){console.warn("[Quote] Цитата дня Азбуки недоступна:",i)}s&&s.html?r(s):o()}function zi(e,t){const n=Vi(e,t),a=`<blockquote>${Gn(n.text)}</blockquote><p><em>${Gn(n.source)}</em></p>`,r=`> ${n.text}

_${n.source}_`;Ya(a,r).then(o=>{te(o?Ui:"Не удалось скопировать")})}function Vi(e,t){if(t&&t.isFallback)return{text:Te.text,source:Te.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let a="",r="";if(n){const o=Array.from(n.children).filter(s=>(s.innerText||"").trim());o.length>=2?(a=o[0].innerText.trim(),r=o.slice(1).map(s=>s.innerText.trim()).join(" ")):a=(n.innerText||"").trim()}if(!r){const o=t&&t.data&&t.data.title;r=o&&o.trim()||"Азбука веры"}return a&&!/^[«"„]/.test(a)&&(a=`«${a}»`),{text:a,source:r}}function Gn(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function Yi(e,t){const n=e.querySelector(".quote-share-btn");n&&(n.disabled=!0);try{const a=Wi(e,t),r={files:[a]};if(typeof navigator.share=="function"&&(!navigator.canShare||navigator.canShare(r))){await navigator.share(r);return}const o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=a.name,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),te("Пересылка недоступна. Скачиваем фото")}catch(a){if(a.name==="AbortError")return;console.error("[Quote] Ошибка отправки фото:",a),te("Не удалось поделиться фото")}finally{n&&(n.disabled=!1)}}function Kn(e,t,n){const a=[];for(const r of t.trim().split(/\n+/)){let o="";for(const s of r.trim().split(/\s+/)){const i=o?o+" "+s:s;if(e.measureText(i).width<=n){o=i;continue}o&&a.push(o),o="";for(const c of s)o&&e.measureText(o+c).width>n&&(a.push(o),o=""),o+=c}o&&a.push(o)}return a}function Wi(e,t){const n=e.querySelector(".quote-text-wrapper"),a=n.cloneNode(!0),r=a.lastElementChild;let o="";r&&(r.matches("cite, a, small, footer")||r.querySelector("a, cite")||a.children.length>1&&r.textContent.trim().length<90)&&(o=r.textContent.trim(),r.remove()),a.querySelectorAll("br").forEach(T=>T.replaceWith(`
`)),a.querySelectorAll("p, div, blockquote").forEach(T=>T.append(`
`));let s=a.textContent.trim();s||(s=n.innerText.trim(),o=""),!o&&(t!=null&&t.data.title)&&!s.includes(t.data.title)&&(o=t.data.title.trim());const i=getComputedStyle(e),c=T=>i.getPropertyValue("--"+T).trim(),l=c("font-main")||"Georgia, serif",d="italic 54px "+l,f="bold 33px "+l,p=document.createElement("canvas"),u=p.getContext("2d"),g=1080,w=84;u.font=d;const y=Kn(u,s,g-w*2);u.font=f;const b=Kn(u,o,g-w*2),$=164+y.length*72,m=$+(b.length?50+b.length*46:0)+w,v=Math.min(1,8192/m);p.width=Math.ceil(g*v),p.height=Math.ceil(m*v),u.scale(v,v);const S=u.createLinearGradient(0,0,g,m);S.addColorStop(0,c("paper-2")),S.addColorStop(1,c("surface")),u.fillStyle=S,u.fillRect(0,0,g,m),u.strokeStyle=c("gold"),u.lineWidth=2,u.globalAlpha=.55,u.strokeRect(29,29,g-58,m-58),u.globalAlpha=1,u.textAlign="center",u.fillStyle=c("primary"),u.font="bold 28px "+l,u.fillText("ЦИТАТА ДНЯ",g/2,112),u.fillStyle=c("gold");for(const T of[w,g-w-300])u.fillRect(T,101,300,2);u.fillStyle=c("primary"),u.font=d,y.forEach((T,N)=>u.fillText(T,g/2,215+N*72)),b.length&&(u.fillStyle=c("gold"),u.fillRect(g/2-45,$+24,90,3),u.fillStyle=c("text"),u.font=f,b.forEach((T,N)=>u.fillText(T,g/2,$+83+N*46)));const h=p.toDataURL("image/png").split(",")[1];if(!h)throw new Error("Ошибка экспорта PNG");const x=atob(h),I=new Uint8Array(x.length);for(let T=0;T<I.length;T++)I[T]=x.charCodeAt(T);return new File([I],"цитата-дня.png",{type:"image/png"})}function Gi(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function Wa(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:a,modifier:r="",showButton:o=!0,buttonText:s="Читать на Азбуке.ру →"}=n,i=t.link||Gi(t.html,null),c=o&&!!i;return e.innerHTML=`
        <div class="azbyka-widget ${r}">
            <div class="azbyka-label">${a}</div>
            <div class="azbyka-text">${t.html}</div>
            ${c?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${s}
                    </a>
                </div>`:""}
        </div>
    `,!0}function Ga(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function Ka(e,t={}){if(!e)return;const{label:n,modifier:a="",heading:r="",text:o="",message:s="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:i="https://azbyka.ru/",linkText:c="Перейти на Азбуку.ру →"}=t,l=!!(r||o),d=l?`
            <div class="azbyka-text azbyka-fallback">
                ${r?`<h3 class="azbyka-fallback-title">${r}</h3>`:""}
                ${o?`<p class="azbyka-fallback-text">${o}</p>`:""}
            </div>`:`<p class="azbyka-empty">${s}</p>`,f=["azbyka-widget",l?"":"azbyka-widget--empty",a].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${f}">
            <div class="azbyka-label">${n}</div>
            ${d}
            ${i?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${c}
                    </a>
                </div>`:""}
        </div>
    `}const Ot="Вопрос дня",Xn={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function Ki(e){const t=document.getElementById(e);if(!t)return;Ga(t,Ot);let n=null;try{n=await yr()}catch(a){console.warn("[Question] Вопрос дня Азбуки недоступен:",a)}if(!n){Ka(t,{label:Ot,modifier:"azbyka-question",heading:Xn.heading,text:Xn.text});return}Wa(t,n,{label:Ot,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const Pt="Термин дня",Qn={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function Xi(e){const t=document.getElementById(e);if(!t)return;Ga(t,Pt);let n=null;try{n=await br()}catch(a){console.warn("[Term] Термин дня Азбуки недоступен:",a)}if(!n){Ka(t,{label:Pt,modifier:"azbyka-term",heading:Qn.heading,text:Qn.text});return}Wa(t,n,{label:Pt,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const Qi="https://azbyka.ru/days/widgets/presentations.json",gn="Святые дня",Zi=12e3;async function Ji(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${gn}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await el(Zi),a=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!a)throw new Error("Пустой ответ");tl(t,n.imgs,a)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),nl(t)}}}async function el(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const a=new URLSearchParams({image:"1",prevNextLinks:"0"}),r=await fetch(`${Qi}?${a.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.json()}finally{clearTimeout(n)}}function tl(e,t,n){const a=Array.isArray(t)?t.filter(Boolean):[],r=a.length?a[Math.floor(Math.random()*a.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${gn}</div>
        <div class="azbyka-saints-body">
            ${r?`<div class="days-image">${r}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const s=o.closest("a");o.alt=s&&s.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function nl(e){e.innerHTML=`
        <div class="azbyka-label">${gn}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function al(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function rl(e,t,n){let c=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),c+=36;return Math.floor(c+36*e/(e+38))}function ol(e){const s=[],i=e.length;let c=0,l=128,d=72,f=e.lastIndexOf("-");f<0&&(f=0);for(let p=0;p<f;p++){const u=e.charCodeAt(p);if(u>=128)throw new Error("bad punycode");s.push(u)}for(let p=f>0?f+1:0;p<i;){const u=c;let g=1;for(let y=36;;y+=36){if(p>=i)throw new Error("bad punycode");const b=al(e.charCodeAt(p++));if(b<0)throw new Error("bad punycode digit");c+=b*g;const $=y<=d?1:y>=d+26?26:y-d;if(b<$)break;g*=36-$}const w=s.length+1;d=rl(c-u,w,u===0),l+=Math.floor(c/w),c%=w,s.splice(c,0,l),c++}return s.map(p=>String.fromCodePoint(p)).join("")}function sl(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return ol(t.slice(4))}catch{return t}}).join(".")}function il(){try{const e=location.origin,t=location.hostname,n=sl(t),a=e.replace(`://${t}`,`://${n}`),r=`${location.pathname}#services`;return{href:`${e}${r}`,display:`${a}${r}`}}catch{return{href:"#services",display:"#services"}}}const ll=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],cl=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],dl=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function ul(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function fl(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const a=Math.round((n-t)/864e5);return a<=0?"сегодня":a===1?"завтра":a===2?"послезавтра":`через ${a} ${ul(a)}`}const pl="Скопировано";function pe(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function hl(e,t){const{href:n,display:a}=il(),r=e.map(l=>{const d=pe(l.time||"—:—"),f=pe(l.name||"Богослужение");return`<li>${d} — ${f}</li>`}).join(""),o=e.map(l=>{const d=l.time||"—:—",f=l.name||"Богослужение";return`• ${d} — ${f}`}).join(`
`),i=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${pe(t)}</strong></p><ul>${r}</ul></blockquote><p>Открыть календарь: <a href="${n}">${pe(a)}</a></p>`,c=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${a}`;return{html:i,plain:c}}let Ge=null;function ml(e,t,n){Ge&&(clearTimeout(Ge),Ge=null);let a=null;if(t.forEach(l=>{const d=String(l.time||"").match(/(\d{1,2}):(\d{2})/);if(!d)return;const f=parseInt(d[1],10)*60+parseInt(d[2],10);(a===null||f>a)&&(a=f)}),a===null)return;const r=Math.floor(a/60),o=a%60,i=new Date(n.date.getFullYear(),n.monthIndex,n.day,r,o,0,0).getTime()+3600*1e3-Date.now();if(i<=0)return;const c=Math.min(i+1e3,1440*60*1e3);Ge=setTimeout(()=>{Ge=null,Xa(e)},c)}async function Xa(e){var m,v,S;const t=document.getElementById(e);if(!t)return;const n=await pa(3);if(!n.length){t.innerHTML="";return}const a=Date.now(),r=h=>{const x=String(h.time||"").match(/(\d{1,2}):(\d{2})/),I=new Date(h.date);return I.setHours(x?+x[1]:0,x?+x[2]:0,0,0),I.getTime()};let o=n.filter(h=>!h.cancelled&&r(h)>a);o.length||(o=n.filter(h=>!h.cancelled));const s=o[0]||n[0],i=new Date(s.date).getTime(),l=(o.length?o:n).filter(h=>new Date(h.date).getTime()===i),d=n.filter(h=>h.cancelled&&r(h)>a&&(new Date(h.date).getTime()===i||r(h)<=r(s))).slice(0,3),f=s,p=`${dl[f.date.getDay()]}, ${f.day} ${cl[f.monthIndex]||""}`,u=fl(f.date),g=["вс","пн","вт","ср","чт","пт","сб"],w=h=>`${g[h.date.getDay()]} ${h.day} ${ll[h.monthIndex]||""}`.replace(/\s+/g," ").trim(),y=l.map(h=>`
        <li class="mob-svc${h.cancelled?" is-cancelled":""}">
            <span class="mob-svc-time">${h.time||"—:—"}</span>
            <span class="mob-svc-name">${pe(h.name)}${h.note?`<small class="mob-svc-note">${pe(h.note)}</small>`:""}</span>
            ${h.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
        </li>`).join(""),b=d.length?`
        <div class="mob-nearest-cancel">
            ${d.map(h=>`
                <div class="mob-cancel-item"><s>${pe(w(h))} · ${pe(h.time||"")} ${pe(h.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}
        </div>`:"";t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${ba}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${ya}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Rr}
                    </button>
                </div>
            </div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${p}</span>
                <span class="mob-nearest-until">${u}</span>
            </div>
            <ul class="mob-nearest-list">${y}</ul>
            ${b}
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `;const $=t.querySelector(".mob-nearest");(m=$.querySelector(".mob-copy-btn"))==null||m.addEventListener("click",()=>{const{html:h,plain:x}=hl(l,p);Ya(h,x).then(I=>{te(I?pl:"Не удалось скопировать")})}),(v=$.querySelector(".mob-photo-btn"))==null||v.addEventListener("click",async h=>{const x=h.currentTarget;x.disabled=!0;try{const{blob:I,file:T}=await ws($,{filename:"ближайшая-служба.png"}),N=await ks(T,I,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});Ss(N)}catch(I){console.error("[Nearest] Не удалось сделать скриншот:",I),te("Не удалось создать картинку")}finally{x.disabled=!1}}),(S=$.querySelector(".mob-alarm-btn"))==null||S.addEventListener("click",async h=>{const x=h.currentTarget,I=f.date.getFullYear(),T=l.map((R,M)=>({year:I,monthIndex:R.monthIndex,day:R.day,time:R.time,name:R.name||"Богослужение",index:M}));if(!(!T.length||!await Gt())){x.disabled=!0;try{const R=Ut(T),M=`sluzhba-${I}-${String(f.monthIndex+1).padStart(2,"0")}-${String(f.day).padStart(2,"0")}.ics`,z=Vt(R,M),W=await Yt(z,{title:"Богослужение",text:"Богослужение",downloadName:M});Wt(W,{calendar:!0})}catch(R){console.error("[Nearest] Не удалось собрать .ics:",R),te("Не удалось сохранить файл")}finally{x.disabled=!1}}}),ml(e,l,f)}const gl={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},ke=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),gt=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function Qa(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await lr()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,Qa(e)};return}const a=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!a.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const r=new Map;a.forEach((m,v)=>{const S=m.category||"";r.has(S)||r.set(S,{label:m.categoryLabel||gl[S]||(S?S.replace(/_/g," "):"Другие фотографии"),indices:[]}),r.get(S).indices.push(v)});const o=4,s=m=>{const v=m.filter(S=>Number.isFinite(Number(a[S].cover))).sort((S,h)=>Number(a[S].cover)-Number(a[h].cover)).slice(0,o);return v.length?v:[m[0]]},i=[...r.values()].map(m=>({...m,coverIndices:s(m.indices)})),c=[];for(const m of i){const v=m.coverIndices[0];if(Number.isInteger(v)&&!c.includes(v)&&c.push(v),c.length===o)break}for(let m=0;m<a.length&&c.length<o;m++)c.includes(m)||c.push(m);const l=[{label:"Все фотографии",indices:a.map((m,v)=>v),coverIndices:c},...i];let d=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${l.map((m,v)=>{const S=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${v}">
                        <div class="gallery-album-cover${S.length>1?" gallery-album-cover--collage":""}" data-count="${S.length}">
                            ${S.map(h=>`<img src="${ke(a[h].src)}" alt="" loading="lazy" decoding="async">`).join("")}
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
        </div>`;const f=t.querySelector(".gallery-albums"),p=t.querySelector(".gallery-detail"),u=t.querySelector(".gallery-photos"),g=t.querySelector(".gallery-album-title");let w=null,y=0;const b=t.querySelector(".gallery-page-head"),$=()=>d?d.indices.map(m=>a[m]):[];f.addEventListener("click",m=>{const v=m.target.closest("[data-album]");v&&(d=l[Number(v.dataset.album)],d&&(w=v,y=window.scrollY,g.textContent=d.label,p.querySelector(".gallery-album-count").textContent=`${d.indices.length} фото`,u.innerHTML=d.indices.map(S=>yl(a[S],S)).join(""),bl(u),f.hidden=!0,b.hidden=!0,p.hidden=!1,g.focus({preventScroll:!0}),p.scrollIntoView({block:"start",behavior:"instant"})))}),p.querySelector(".gallery-back").addEventListener("click",()=>{p.hidden=!0,u.replaceChildren(),d=null,f.hidden=!1,b.hidden=!1,w==null||w.focus({preventScroll:!0}),window.scrollTo({top:y,behavior:"instant"})}),f.querySelectorAll("img").forEach(m=>{const v=()=>{m.style.visibility="hidden"};m.addEventListener("error",v),m.complete&&!m.naturalWidth&&v()}),vl({grid:u,photos:a,getVisiblePhotos:$})}function yl(e,t){const n=e.alt||"",a=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${ke(a)}" data-index="${t}"
                aria-label="${ke(n||"Открыть фотографию")}">
            <img src="${ke(e.src)}" alt="${ke(n)}" loading="lazy" decoding="async">
        </button>`}function bl(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const a=t.closest(".gallery-item"),r=document.createElement("span");r.className="gallery-item-placeholder",r.textContent="✥",t.replaceWith(r),a&&(a.dataset.broken="1",a.disabled=!0,a.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function vl({grid:e,photos:t,getVisiblePhotos:n}){const a=document.createElement("div");a.className="gallery-lightbox",a.hidden=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Просмотр фотографий"),a.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(a);const r=a.querySelector(".gallery-lightbox-stage"),o=a.querySelector(".gallery-lightbox-img"),s=a.querySelector(".gallery-lightbox-counter"),i=a.querySelector(".gallery-lightbox-caption"),c=a.querySelector(".gallery-lightbox-thumbs"),l=a.querySelector(".gallery-lightbox-close"),d=a.querySelector('[data-dir="prev"]'),f=a.querySelector('[data-dir="next"]');let p=[],u=0,g=!1,w=null;o.addEventListener("error",()=>{g&&(o.hidden=!0,i.textContent="Не удалось загрузить фотографию",i.hidden=!1)});let y=0;const b=()=>{c.innerHTML=p.map((T,N)=>{const M=T.alt||""||`Фото ${N+1} из ${p.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${N}"
                        aria-label="${ke(M)}">
                    <img src="${ke(T.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},$=(T=gt())=>{const N=c.querySelectorAll(".gallery-lightbox-thumb");N.forEach((M,z)=>{const W=z===u;M.classList.toggle("active",W),W?M.setAttribute("aria-current","true"):M.removeAttribute("aria-current")});const R=N[u];R&&typeof R.scrollIntoView=="function"&&R.scrollIntoView({behavior:T,inline:"center",block:"nearest"})},m=({scroll:T=gt()}={})=>{const N=p[u];if(!N)return;o.hidden=!1,s.textContent=`${u+1} / ${p.length}`,o.src=N.src;const R=N.alt||"";o.alt=R,i.textContent=R,i.hidden=!R;const M=p.length>1;d.hidden=!M,f.hidden=!M,c.hidden=!M,$(T)},v=T=>{p.length<=1||(u=(u+T+p.length)%p.length,m({scroll:gt()}))},S=(T,N)=>{const R=new Set([...e.querySelectorAll(".gallery-item:disabled")].map(M=>t[Number(M.dataset.index)]));p=n().filter(M=>!R.has(M)),p.length&&(u=p.indexOf(t[T]),u<0&&(u=0),w=N||null,a.hidden=!1,g=!0,document.body.classList.add("gallery-lightbox-open"),b(),m({scroll:"auto"}),l.focus({preventScroll:!0}))},h=()=>{g&&(a.hidden=!0,g=!1,o.removeAttribute("src"),c.replaceChildren(),p=[],document.body.classList.remove("gallery-lightbox-open"),w&&document.contains(w)&&w.focus({preventScroll:!0}),w=null)};e.addEventListener("click",T=>{const N=T.target.closest(".gallery-item");if(!N||N.dataset.broken==="1")return;const R=Number(N.dataset.index);Number.isInteger(R)&&S(R,N)}),c.addEventListener("click",T=>{const N=T.target.closest(".gallery-lightbox-thumb");if(!N)return;const R=Number(N.dataset.thumbIndex);!Number.isInteger(R)||R===u||(u=R,m({scroll:gt()}))}),l.addEventListener("click",h),d.addEventListener("click",()=>v(-1)),f.addEventListener("click",()=>v(1)),a.addEventListener("click",T=>{Date.now()-y<350||(T.target===a||T.target===r)&&h()});let x=null,I=null;r.addEventListener("touchstart",T=>{T.touches.length===1&&(x=T.touches[0].clientX,I=T.touches[0].clientY)},{passive:!0}),r.addEventListener("touchcancel",()=>{x=I=null}),r.addEventListener("touchend",T=>{if(x===null)return;const N=T.changedTouches[0],R=N.clientX-x,M=N.clientY-I;x=null,I=null,!(Math.abs(R)<40||Math.abs(R)<=Math.abs(M))&&(y=Date.now(),v(R<0?1:-1))},{passive:!0}),document.addEventListener("keydown",T=>{if(g)if(T.key==="Tab"){const N=[...a.querySelectorAll("button:not([disabled])")].filter(z=>z.getClientRects().length),R=N[0],M=N[N.length-1];T.shiftKey&&(document.activeElement===R||!a.contains(document.activeElement))?(T.preventDefault(),M==null||M.focus()):!T.shiftKey&&(document.activeElement===M||!a.contains(document.activeElement))&&(T.preventDefault(),R==null||R.focus())}else T.key==="Escape"?h():T.key==="ArrowLeft"?(T.preventDefault(),v(-1)):T.key==="ArrowRight"&&(T.preventDefault(),v(1))})}const Za="weather_snow_cache",wl=1800*1e3,kl=5e3,Sl=55.835,$l=38.185,El=new Set([71,73,75,77,85,86]),xl=`https://api.open-meteo.com/v1/forecast?latitude=${Sl}&longitude=${$l}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let yt=null;function Tl(){try{const e=localStorage.getItem(Za);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function Ml(e){try{localStorage.setItem(Za,JSON.stringify(e))}catch{}}async function Al(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},kl);try{const n=await fetch(xl,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const a=await n.json(),r=a&&a.current;if(!r)throw new Error("в ответе нет блока current");const o=Number(r.weather_code),s=Number(r.snowfall||0);return El.has(o)||s>0}finally{clearTimeout(t)}}async function Ll(){const e=Tl();return e&&Date.now()-e.ts<wl?e.snowing:(yt||(yt=Al().then(t=>(Ml({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{yt=null})),yt)}const Zn="snow-layer",Cl="snowflake",Il=26,Nl=14,Ja="(max-width: 767px)",Jt="snow_override";let le=null,Jn=!1,ea=0,Ht=null;function Dl(e){try{return localStorage.getItem(e)}catch{return null}}function ta(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Rl(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function yn(){return!!(window.matchMedia&&window.matchMedia(Ja).matches)}function er(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function _l(){return yn()?Nl:Il}function tr(){const e=Dl(Jt);return e==="on"||e==="off"?e:null}function He(e){e==="on"||e==="off"?ta(Jt,e):ta(Jt,null)}function ql(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?He("on"):["0","false","off","no"].includes(t)?He("off"):He(null),e.delete("snow");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function Bl(){return Ht||(Ht=Ll()),Ht}function Ol(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function Pl(e){const t=document.createElement("span");t.className=Cl;const n=(e+1)*7919,a=f=>Ol(n+f),r=3+Math.round(a(1)*4),o=a(2)*100,s=9+a(3)*10,i=-(a(4)*19),c=Math.round(a(5)*60-30),l=.35+a(6)*.5,d=.6+a(7)*.9;return t.style.width=`${r}px`,t.style.height=`${r}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${s.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${i.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${c}px`),t.style.setProperty("--snow-opacity",l.toFixed(2)),t.style.setProperty("--snow-scale",d.toFixed(2)),t}function Hl(){if(le||document.querySelector(`.${Zn}`))return;le=document.createElement("div"),le.className=Zn,le.setAttribute("aria-hidden","true");const e=_l();for(let t=0;t<e;t+=1)le.appendChild(Pl(t));document.body.appendChild(le)}function jl(){le&&(le.remove(),le=null)}async function Ul(){if(Rl())return!1;const e=tr();if(e==="on")return!0;if(e==="off"||!ot()||!yn()||!er())return!1;const t=await Bl();return t===null?!0:t}async function na(){const e=ea+=1,t=await Ul();e===ea&&(t?Hl():jl())}function bt(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>na()):setTimeout(()=>na(),0)}function Fl(){if(!Jn){if(Jn=!0,ql(),window.addEventListener("hashchange",bt),window.matchMedia){const e=window.matchMedia(Ja);e.addEventListener?e.addEventListener("change",bt):e.addListener&&e.addListener(bt)}bt()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{He("on"),window.location.reload()},off:()=>{He("off"),window.location.reload()},auto:()=>{He(null),window.location.reload()},state:()=>({override:tr(),winter:ot(),mobile:yn(),home:er(),layer:!!le})});const zl=["home","services","calendar","readings","church","gallery","install","contacts"];function Vl(){const e=(location.hash||"#home").slice(1);let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":zl.includes(t)?t:"home"}let aa=!1,ra=!1,oa=!1,sa=!1;function ia(){const e=Vl();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="calendar"&&!aa&&(aa=!0,js("orthodox-calendar-root")),e==="readings"&&!ra&&(ra=!0,Vs("readings-root")),e==="gallery"&&!oa&&(oa=!0,Qa("gallery-root")),e==="install"&&!sa&&(sa=!0,Pi("install-guide-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{ir(),Fl(),Dr("header-root"),Tr(),Or("hero-root"),$r(),Wr("mobile-nav-root"),Fi("azbyka-quote-root"),Xa("home-nearest-root"),Ki("azbyka-question-root"),Xi("azbyka-term-root"),Ji("azbyka-saints-root"),li("church-intro"),ii("church-root"),di("contacts-root"),Gr("services-welcome-root",!0),Is("calendar-root"),Ys("footer-root"),window.addEventListener("hashchange",ia),ia(),Ai(),await Yl()});async function Yl(){if(!localStorage.getItem("welcome_shown")){St({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const a=await Tn();a&&localStorage.setItem("app_version",a.version);return}const t=await Tn();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(St({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Wl()}async function Wl(){const e=await nn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const a=Date.now(),r=t.find(o=>Je(o,a)&&o.popup!==!1&&!n.includes(o.id));r&&St({type:r.type||"announcement",title:r.title,message:r.message,items:r.items,image:r.image,imageAlt:r.title||"Объявление",buttonText:r.buttonText,thanksText:r.thanksText,actionText:r.actionText,actionHref:r.actionHref,onClose:()=>window.dispatchEvent(new CustomEvent("feed-read",{detail:r}))})}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
