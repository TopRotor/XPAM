(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const Yt="season_override",dr=[11,0,1];function ur(e){try{return localStorage.getItem(e)}catch{return null}}function Tn(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function ha(e=new Date){return dr.includes(e.getMonth())?"winter":"summer"}function ma(){const e=ur(Yt);return e==="winter"||e==="summer"?e:null}function Pe(e){e==="winter"||e==="summer"?Tn(Yt,e):Tn(Yt,null)}function fr(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("winter"))return;const t=String(e.get("winter")||"").toLowerCase();["1","true","on","yes"].includes(t)?Pe("winter"):["0","false","off","no"].includes(t)?Pe("summer"):Pe(null),e.delete("winter");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function dt(){return(ma()||ha())==="winter"}function pr(){fr();const e=dt();return document.body.classList.toggle("winter",e),e}typeof window!="undefined"&&(window.xpamSeason={on:()=>{Pe("winter"),window.location.reload()},off:()=>{Pe("summer"),window.location.reload()},auto:()=>{Pe(null),window.location.reload()},state:()=>({winter:dt(),dateSeason:ha(),override:ma()})});function sn(e){if(typeof e=="string")return e;if(e&&typeof e=="object"){if(typeof e.text=="string")return e.text;if(typeof e.service=="string")return e.service}return""}function ye(e){if(e&&typeof e=="object"&&(e.cancelled===!0||e.cancel===!0))return!0;const t=sn(e);return/^\s*[×✕!]\s*/.test(t)||/отмен/i.test(t)}function ga(e){return e&&typeof e=="object"&&typeof e.note=="string"?e.note.trim():""}function ya(e){return sn(e).replace(/^\s*[×✕!]\s*/,"").replace(/\s*[—–-]?\s*\(?отмен[а-яё]*\)?\s*$/i,"").trim()}const hr=180,mr=60,gr="Храм Георгия Победоносца, Монино",yr="-//Храм Георгия Победоносца в Монино//Расписание//RU";function Qe(e){return String(e).padStart(2,"0")}function Ze(e){return String(e==null?"":e).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r\n|\r|\n/g,"\\n")}function Mn(e){let t=0;for(const n of e){const a=n.codePointAt(0);a<=127?t+=1:a<=2047?t+=2:a<=65535?t+=3:t+=4}return t}function br(e){if(Mn(e)<=75)return e;const t=[];let n="",a=0;for(const r of e){const o=Mn(r);a+o>75&&n?(t.push(n),n=" "+r,a=1+o):(n+=r,a+=o)}return n&&t.push(n),t.join(`\r
`)}function Et(e){const t=e instanceof Date?e:new Date(e);return t.getUTCFullYear()+Qe(t.getUTCMonth()+1)+Qe(t.getUTCDate())+"T"+Qe(t.getUTCHours())+Qe(t.getUTCMinutes())+Qe(t.getUTCSeconds())+"Z"}function at(e,t,n,a){const r=String(a||"").match(/(\d{1,2}):(\d{2})/),o=r?parseInt(r[1],10):0,i=r?parseInt(r[2],10):0,s=Date.UTC(e,t,n,o,i,0,0)-hr*60*1e3;return new Date(s)}function Mt(e){const t=String(e||"").match(/(\d{1,2}):(\d{2})/);return t?parseInt(t[1],10)*60+parseInt(t[2],10):null}function An(e,t){const n=Mt(e),a=Mt(t);if(n==null||a==null)return null;const r=a-n;return r>0?r:r+1440}function xe(e){const t=ya(e),n=t.match(/(\d{1,2}:\d{2})(?:\s*[–—\-−]\s*(\d{1,2}:\d{2}))?/),a=n?n[1]:"",r=n&&n[2]?n[2]:"",o=n?r?`${a}–${r}`:a:"",i=(n?t.replace(n[0],""):t).trim()||"Богослужение";return{time:o,name:i,start:a,end:r}}function Ln(e,t,n,a,r={}){const o=Date.now(),i=r.onlyFuture!==!1;return(Array.isArray(a)?a:[]).filter(s=>!ye(s)).map((s,l)=>{const{time:c,name:d,start:u,end:p}=xe(s),f=at(e,t,n,u||c);return{year:e,monthIndex:t,day:n,time:c,name:d,start:u,end:p,index:l,location:r.location,description:r.description,_startMs:f.getTime()}}).filter(s=>!i||s._startMs>o).map(({_startMs:s,...l})=>l)}function vr(e,t,n){const a=e.start||e.time||"",r=e.name||"Богослужение",o=e.location||gr,i=at(e.year,e.monthIndex,e.day,a);let s=An(e.start,e.end);if(s==null){const u=String(e.time||"").match(/(\d{1,2}:\d{2})\s*[–—\-−]\s*(\d{1,2}:\d{2})/);u&&(s=An(u[1],u[2]))}s==null&&(s=mr);const l=new Date(i.getTime()+s*60*1e3),c=Number.isFinite(e.index)?e.index:n;return["BEGIN:VEVENT",`UID:${`monino-${Et(i).replace(/Z$/,"")}-${c}@xpam-monino.ru`}`,`DTSTAMP:${t}`,`DTSTART:${Et(i)}`,`DTEND:${Et(l)}`,`SUMMARY:${Ze(r)}`,`DESCRIPTION:${Ze(e.description||r)}`,`LOCATION:${Ze(o)}`,"BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${Ze(r)}`,"TRIGGER:-P1D","END:VALARM","BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${Ze(r)}`,"TRIGGER:-PT60M","END:VALARM","END:VEVENT"]}function Wt(e,t={}){const n=t.now instanceof Date?t.now:new Date,a=Et(n),r=n.getTime(),o=["BEGIN:VCALENDAR","VERSION:2.0",`PRODID:${yr}`,"CALSCALE:GREGORIAN","METHOD:PUBLISH"];return(Array.isArray(e)?e:[]).forEach((i,s)=>{at(i.year,i.monthIndex,i.day,i.time||"").getTime()<=r||o.push(...vr(i,a,s))}),o.push("END:VCALENDAR"),o.map(br).join(`\r
`)+`\r
`}const Ot=new Map;async function se(e){if(Ot.has(e))return Ot.get(e);const t=await fetch(e);if(!t.ok)throw Object.assign(new Error(`Не удалось загрузить ${e}: HTTP ${t.status}`),{status:t.status});const n=await t.json();return Ot.set(e,n),n}async function wr(){try{const e=await se("./data/gallery.json");return Array.isArray(e)?e:e.images||[]}catch(e){return console.error("dataService.getGalleryImages:",e),[]}}async function kr(){try{const e=await se("./data/history.json");return Array.isArray(e)?e:e.periods||[]}catch(e){return console.error("dataService.getHistoryPeriods:",e),[]}}async function Sr(){try{const e=await se("./data/hierarchy.json");return Array.isArray(e)?e:e.hierarchy||[]}catch(e){return console.error("dataService.getHierarchy:",e),[]}}async function $r(){try{return await se("./data/patron.json")}catch(e){return console.error("dataService.getPatron:",e),null}}function Er(e){return String(e).padStart(2,"0")}const Cn=new Set;async function At(e,t,n=!1){const a=new Date,r=Number.isInteger(e)?e:a.getFullYear(),o=Number.isInteger(t)?t:a.getMonth(),i=[`./data/schedule/${r}/${Er(o+1)}.json`,`./data/schedule/${r}/${o+1}.json`];for(const s of new Set(i))if(!Cn.has(s))try{const l=await se(s);return l&&l.year===void 0&&(l.year=r),l&&l.monthIndex===void 0&&(l.monthIndex=o),l}catch(l){if(l.status===404)Cn.add(s);else if(n)throw l}return null}async function In(e){const t=Number.isInteger(e)?e:new Date().getFullYear();try{const n=await se(`./data/news/${t}/index.json`);return Array.isArray(n)?n:n.news||[]}catch{return[]}}async function ba(){try{return await se("./data/about.json")}catch(e){return console.error("dataService.getAbout:",e),null}}async function ln(){try{return await se("./data/contacts.json")}catch(e){return console.error("dataService.getContacts:",e),null}}async function Nn(){try{return await se("./data/updates.json")}catch(e){return console.error("dataService.getUpdates:",e),null}}async function cn(){try{const e=await se("./data/announcements.json");return Array.isArray(e)?e:e.announcements||[]}catch(e){return console.error("dataService.getAnnouncements:",e),[]}}async function xr(){try{const e=await se("./data/clergy.json");return Array.isArray(e)?e:e.clergy||[]}catch(e){return console.error("dataService.getClergy:",e),[]}}async function va(e=3,t=new Date){const n=(p,f,y)=>{const{year:k,monthIndex:g}=p,v=new Date(k,g,f);return(y.services||[]).map($=>{const{time:m,name:w,start:S,end:h}=xe($);return{date:v,day:f,monthIndex:g,time:m,name:w,start:S,end:h,cancelled:ye($),note:ga($),saint:y.saint||""}})},a=(p,f,y,k)=>new Date(p,f,y,Math.floor(k/60),k%60,0,0),r=(p,f,y)=>{const{year:k,monthIndex:g}=p;let v=null;return(y.services||[]).forEach($=>{const{start:m,end:w}=xe($),S=Mt(m);if(S==null)return;const h=Mt(w),M=(h!=null&&h<=S?a(k,g,f+1,h):a(k,g,f,h!=null?h:S)).getTime();(v===null||M>v)&&(v=M)}),v===null?new Date(k,g,f+1,0,0,0,0).getTime():v+36e5},o=p=>Object.keys(p.days).map(Number).sort((f,y)=>f-y).filter(f=>{const y=p.days[f];return!y||!Array.isArray(y.services)||!y.services.length?!1:t.getTime()<r(p,f,y)}),i=(p,f,y)=>{const k=[];let g=0;for(const v of f){const $=p.days[v];if(!(!$||!Array.isArray($.services)||!$.services.length)&&(k.push(...n(p,v,$)),g+=1,g>=y))break}return k},s=await At();if(s&&s.days){const p=o(s);if(p.length){const f=i(s,p,e);if(f.length)return f}}const l=s&&Number.isInteger(s.year)&&Number.isInteger(s.monthIndex)?s:{year:t.getFullYear(),monthIndex:t.getMonth()};let c=l.year,d=l.monthIndex+1;d>11&&(d=0,c+=1);const u=await At(c,d);if(u&&u.days){const p=o(u);if(p.length){const f=i(u,p,e);if(f.length)return f}}return[]}const Tr="https://azbyka.ru/wp-json/az/v1",Mr=12e3;async function dn(e){const t=new AbortController,n=setTimeout(()=>t.abort(),Mr);try{const a=await fetch(`${Tr}/${e}`,{headers:{Accept:"application/json"},signal:t.signal});if(!a.ok)throw new Error(`HTTP ${a.status}`);const r=await a.json();return!r||!r.html?null:{html:String(r.html),link:typeof r.link=="string"?r.link:null,title:typeof r.title=="string"?r.title:""}}catch(a){return console.warn(`[dataService] Азбука (${e}) недоступна:`,a),null}finally{clearTimeout(n)}}function Ar(){return dn("bquote-of-day")}function Lr(){return dn("question-of-day")}function Cr(){return dn("term-of-day")}const Ir="./images/common/hero.jpg",Nr="./images/common/hero_winter.jpg";function wa(e=dt()){return e?Nr:Ir}const de=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Dr(e){const t=typeof e=="string"?e.trim():"";return/^(#|\/|\.\/|https?:\/\/|mailto:|tel:)/i.test(t)?t:""}function Rr(e){const t=typeof e=="string"?e.trim():"";return/^\.?\/?images\/[^?#]+$/i.test(t)&&!t.includes("..")?t:""}function Lt(e){const t=document.getElementById("infoModal");t&&t.remove();const n=document.createElement("div");n.id="infoModal",n.className="modal-overlay",e.type&&n.classList.add(`info-modal--${e.type}`);const a=e.message?`<p class="info-message">${de(e.message)}</p>`:"",r=Array.isArray(e.items)&&e.items.length?`<ul class="info-list">${e.items.map(v=>`<li>${de(v)}</li>`).join("")}</ul>`:"",o=Dr(e.actionHref),i=e.actionText||"Подробнее",s=/^https?:\/\//i.test(o),l=o?`<a class="info-btn info-btn--action" href="${de(o)}"${s?' target="_blank" rel="noopener noreferrer"':""}>${de(i)}</a>`:"",c=Rr(e.image),d=c?`<a class="poster-link" href="${de(c)}" target="_blank" rel="noopener" aria-label="Открыть афишу в полном размере"><img class="info-image" src="${de(c)}" alt="${de(e.imageAlt||e.title||"Объявление")}" loading="lazy" decoding="async"></a>`:"";n.innerHTML=`
        <div class="modal-content info-modal${c?" with-poster":""}" role="dialog" aria-modal="true" aria-labelledby="info-heading">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 id="info-heading" class="info-title">${de(e.title||"Информация")}</h3>
                ${d}
                ${a}
                ${r}
                <div class="info-actions">
                    ${l}
                    <button type="button" class="info-btn info-ok${o?" info-btn--ghost":""}">${de(e.buttonText||"Понятно")}</button>
                </div>
                ${e.thanksText?`<p class="info-thanks">${de(e.thanksText)}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(n),setTimeout(()=>n.classList.add("active"),10);const u=n.querySelector(".modal-close"),p=n.querySelector(".info-ok"),f=n.querySelector(".info-btn--action"),y=n.querySelector(".info-image");y&&y.addEventListener("error",()=>{y.parentElement.remove(),n.querySelector(".info-modal").classList.remove("with-poster")},{once:!0});const k=document.activeElement;n.addEventListener("keydown",v=>{if(v.key==="Escape"&&g(),v.key!=="Tab")return;const $=n.querySelectorAll("button,a[href]"),m=$[$.length-1];v.shiftKey&&v.target===u&&(v.preventDefault(),m.focus()),!v.shiftKey&&v.target===m&&(v.preventDefault(),u.focus())}),setTimeout(()=>{n.classList.contains("active")&&u.focus({preventScroll:!0})},50);const g=()=>{var v;(v=e.onClose)==null||v.call(e),k!=null&&k.isConnected&&k.focus({preventScroll:!0}),n.classList.remove("active"),setTimeout(()=>n.remove(),300)};u.addEventListener("click",g),p.addEventListener("click",g),f&&f.addEventListener("click",g),n.addEventListener("click",v=>{v.target===n&&g()})}function Dn(e,t){return Date.parse(/^\d{4}-\d{2}-\d{2}$/.test(e)?e+(t?"T23:59:59.999+03:00":"T00:00:00+03:00"):e)}function rt(e,t=Date.now()){return!!e&&e.enabled!==!1&&(!e.date||Dn(e.date,!1)<=t)&&(!e.until||Dn(e.until,!0)>=t)}const J=(e,t)=>{const n=document.createElement(e);return t&&(n.textContent=t),n};function ka(e){Lt({type:e.type||"announcement",title:e.title||"Объявление",message:e.message||e.text||e.short||"",items:e.items,image:e.image,imageAlt:e.title||"Объявление",buttonText:e.buttonText||"Понятно",thanksText:e.thanksText,actionText:e.actionText,actionHref:e.actionHref})}const xt=e=>e.id||e.title+e.message;function Gt(){try{const e=JSON.parse(localStorage.getItem("seen_announcements"));if(Array.isArray(e))return e}catch{}return[]}async function _r(){const e=document.getElementById("parish-feed");if(!e)return;const t=e.parentNode,n=e.nextSibling,a=window.matchMedia("(min-width: 768px)");let r=[],o=[],i=!1;const s=()=>document.querySelector("#hero-root .hero-inner");function l(g,v,$){if($==="announcement"){const w=J("section");w.className="notice-stack",w.setAttribute("aria-label",g);for(const S of v){const h=J("button");h.type="button",h.className="notice-pill",h.setAttribute("aria-haspopup","dialog");const M=S.title||S.date;M&&M!=="Объявление"&&h.append(J("strong",M));const I=J("span","→");I.setAttribute("aria-hidden","true"),h.append(J("span","Объявление"),I),h.onclick=()=>{window.dispatchEvent(new CustomEvent("feed-read",{detail:S})),ka(S)},w.append(h)}return w}const m=J("section");m.className="lit-card parish-feed-card parish-feed-card--"+$,m.append(J("h2",g));for(const w of v){const S=J("article");S.append(J("h3",w.title||"Объявление")),w.date&&S.append(J("small",w.date));const h=typeof w.image=="string"&&/^\.?\/?images\/[^?#]+$/i.test(w.image)&&!w.image.includes("..")?w.image:"",M=typeof w.short=="string"?w.short.trim():"",I=w.message||w.text||"",T=Array.isArray(w.items)&&w.items.length?w.items:null;if(h){const D=J("img");D.src=h,D.alt=w.title||"Объявление",D.loading="lazy",S.append(D)}if(I?S.append(J("p",I)):M&&S.append(J("p",M)),T){const D=J("ul");for(const _ of T)D.append(J("li",String(_)));S.append(D)}m.append(S)}return m}function c(){if(!i)return;e.replaceChildren();const g=new Set(Gt()),v=r.filter($=>!g.has(xt($)));v.length&&e.append(l("Объявления",v,"announcement")),o.length&&e.append(l("Новости прихода",o,"news"))}function d(){if(a.matches){const g=s();if(!g)return;const v=g.querySelector(".hero-service"),$=v?e.previousElementSibling===v:g.lastElementChild===e;(e.parentNode!==g||!$)&&(v?g.insertBefore(e,v.nextSibling):g.append(e)),e.className="parish-feed parish-feed--hero"}else e.parentNode!==t&&t.insertBefore(e,n),e.className="container parish-feed";c()}window.addEventListener("notices-changed",c),window.addEventListener("storage",g=>{(!g.key||g.key==="seen_announcements")&&c()}),document.addEventListener("hero:rendered",d),a.addEventListener?a.addEventListener("change",d):a.addListener&&a.addListener(d);const u=new Date().getFullYear(),[p,f,y]=await Promise.all([cn(),In(u),In(u-1)]),k=Date.now();r=p.filter(g=>rt(g,k)),setInterval(()=>{const g=p.filter(v=>rt(v));(g.length!==r.length||g.some((v,$)=>v!==r[$]))&&(r=g,c())},1e3),o=[...f,...y].filter(g=>g&&g.enabled!==!1&&(!g.date||Date.parse(g.date)<=k)).sort((g,v)=>String(v.date||"").localeCompare(String(g.date||""))).slice(0,10),i=!0,d()}const qr=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${e}"/></svg>`,Br=qr("M5 10a7 7 0 0 1 14 0v4l2 4H3l2-4zM10 21h4");function Or(){const e=document.createElement("button");e.className="notice-trigger",e.innerHTML=Br+"<b></b>",document.querySelector(".header-actions").prepend(e);const t=document.createElement("dialog");t.className="inbox",t.setAttribute("aria-label","Уведомления"),t.innerHTML='<header><h2>Уведомления</h2><button aria-label="Закрыть">×</button></header><div></div><button class="mark">Отметить все прочитанными</button>',document.body.append(t),t.querySelector("header button").onclick=()=>t.close(),t.onclick=s=>{if(s.target===t){const l=t.getBoundingClientRect();(s.clientX<l.left||s.clientX>l.right||s.clientY<l.top||s.clientY>l.bottom)&&t.close()}};const n=t.querySelector(".mark");let a=[];window.addEventListener("feed-read",({detail:s})=>r([s]));function r(s){localStorage.setItem("seen_announcements",JSON.stringify([...new Set([...Gt(),...s.map(xt)])])),window.dispatchEvent(new Event("notices-changed")),o()}function o(){const s=a.filter(u=>rt(u)),l=Gt(),c=s.filter(u=>!l.includes(xt(u)));e.querySelector("b").textContent=c.length||"",e.title="Уведомления · "+c.length,e.setAttribute("aria-label",e.title);const d=t.querySelector("div");d.textContent=s.length?"":"Новых объявлений пока нет";for(const u of s){const p=document.createElement("button");p.className=c.includes(u)?"fresh":"";const f=document.createElement("strong");f.textContent=u.title||"Объявление",p.append(f,u.short||u.message||u.text||"Подробнее"),p.onclick=()=>{t.close(),r([u]),ka(u)},d.append(p)}n.hidden=!c.length,n.onclick=()=>r(c)}e.onclick=()=>{o(),t.showModal()},window.addEventListener("storage",o),document.addEventListener("visibilitychange",o);let i="";setInterval(()=>{const s=a.filter(l=>rt(l)).map(xt).join("|");s!==i&&(i=s,o())},1e3),cn().then(s=>{a=s,o()})}function Hr(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return e==="dark"||!e&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function Pr(){const e=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",e?"dark":"light"),e?"dark":"light"}function Rn(){const e=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,n=window.matchMedia("(min-width: 1024px)").matches;let a=e==="dark"||!e&&t?"dark":"light";return n&&(a="light"),document.body.classList.toggle("dark-theme",a==="dark"),a}const jr=""+new URL("church-header-BadBRJ-W.png",import.meta.url).href,Ur=`<img class="brand-symbol" src="${jr}" alt="" aria-hidden="true">`,Fr=[{href:"#home",page:"home",label:"Главная"},{href:"#services",page:"services",label:"Расписание"},{href:"#calendar",page:"calendar",label:"Календарь"},{href:"#church",page:"church",label:"Храм"},{href:"#readings",page:"readings",label:"Чтения"},{href:"#gallery",page:"gallery",label:"Галерея"},{href:"#contacts",page:"contacts",label:"Контакты"}],zr=Fr.filter(e=>e.page!=="calendar");function Vr(e){const t=document.getElementById(e);if(!t)return;Hr(),t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <a class="brand" href="#home" aria-label="На главную">
                    ${Ur}
                    <span class="brand-text">
                        <span class="brand-title">Храм Георгия Победоносца<small>Монино</small></span>
                    </span>
                </a>

                <nav class="desktop-nav" aria-label="Основная навигация">
                    ${zr.map(r=>`<a href="${r.href}" data-page="${r.page}" class="${r.page==="home"?"active":""}">${r.label}</a>`).join("")}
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
    `;const n=document.getElementById("themeToggle"),a=r=>{const o=r==="dark";n.setAttribute("aria-pressed",String(o)),n.setAttribute("aria-label",o?"Включить светлую тему":"Включить тёмную тему")};a(Rn()),n.addEventListener("click",()=>{a(Pr())}),window.matchMedia("(min-width: 1024px)").addEventListener("change",()=>{a(Rn())})}function Sa(e,t,n=""){const a="http://www.w3.org/2000/svg",r=document.createElementNS(a,"svg");n&&r.setAttribute("class",n),r.setAttribute("aria-hidden","true"),r.setAttribute("focusable","false");const o=document.createElementNS(a,"use");return o.setAttribute("href",`${e}#${t}`),r.appendChild(o),r}const un=`
    <path d="M17.216 39.702v1.494a2.757 2.757 0 001.027 5.315 2.757 2.757 0 105.514 0 2.757 2.757 0 001.026-5.315v-3.264l.14.063a3.784 3.784 0 003.127-6.89l-3.267-1.483V27.1" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M11.36 12.727H9.435a2.757 2.757 0 00-5.315 1.027 2.757 2.757 0 100 5.514 2.757 2.757 0 005.315 1.026h7.782v5.894l-.139-.063a3.784 3.784 0 00-5.009 1.881v0a3.783 3.783 0 001.882 5.01l3.266 1.482v1.733" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24.785 23.68v-3.386h7.782a2.757 2.757 0 005.315-1.026 2.757 2.757 0 000-5.514 2.757 2.757 0 00-5.315-1.027h-7.782V8.804a2.757 2.757 0 00-1.027-5.315 2.757 2.757 0 10-5.514 0 2.757 2.757 0 00-1.026 5.315v3.923h-2.386" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M21 9.253v31.549" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M10.281 16.51H31.72" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.38 30.498l7.242 3.286" stroke="currentColor" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
`,$a=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M4 8.5A2 2 0 0 1 6 6.5h1.6l1.1-1.6A1 1 0 0 1 9.5 4.5h5a1 1 0 0 1 .8.4l1.1 1.6H18a2 2 0 0 1 2 2v8A2 2 0 0 1 18 18.5H6a2 2 0 0 1-2-2z"/>
        <circle cx="12" cy="12.5" r="3.2"/>
    </svg>`,Ea=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="9" y="9" width="11" height="11" rx="2"/>
        <path d="M5 15V6a2 2 0 0 1 2-2h9"/>
    </svg>`,Yr=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12.5" r="7.5"/>
        <path d="M12 8v4.5l3 1.8"/>
        <path d="M4.2 4.6 2.6 6.4M19.8 4.6l1.6 1.8"/>
        <path d="M6.6 19.4 5.2 21M17.4 19.4 18.8 21"/>
    </svg>`,_n=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <rect x="3" y="5" width="18" height="16" rx="2"/>
        <path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5"/>
    </svg>`,xa=`
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"
         stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
        <path d="M12 7Q7 3 2 5v15q5-2 10 2 5-4 10-2V5q-5-2-10 2v15"/>
    </svg>`,Wr=`<svg class="eyebrow-cross" viewBox="0 0 42 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${un}</svg>`,Gr=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Kr=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];async function Xr(e){const t=document.getElementById(e);if(!t)return;const n=wa();let a=[];try{a=await va(3)}catch{a=[]}const r=h=>{const M=String(h.time||"").match(/(\d{1,2}):(\d{2})/),I=new Date(h.date);return I.setHours(M?+M[1]:0,M?+M[2]:0,0,0),I.getTime()},o=Date.now();let i=a.filter(h=>!h.cancelled&&r(h)>o);i.length||(i=a.filter(h=>!h.cancelled));const s=i[0]||a[0]||null,l=s?new Date(s.date).getTime():0,c=s?(i.length?i:a).filter(h=>new Date(h.date).getTime()===l):[],d=s?a.filter(h=>h.cancelled&&r(h)>o&&(new Date(h.date).getTime()===l||r(h)<=r(s))).slice(0,3):[],u=s,p=u?`${Gr[u.date.getDay()]}, ${u.day} ${Kr[u.monthIndex]}`:"",f=h=>String(h!=null?h:"").replace(/[&<>"]/g,M=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[M]),y=["вс","пн","вт","ср","чт","пт","сб"],k=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],g=h=>`<div class="note-time${h.cancelled?" is-cancelled":""}">${h.time||"—:—"}</div>
           <div class="note-type${h.cancelled?" is-cancelled":""}">${f(h.name)}${h.note?` <small class="note-note">${f(h.note)}</small>`:""}${h.cancelled?' <span class="svc-cancel-tag">отмена</span>':""}</div>`,v=h=>`<li class="note-service${h.cancelled?" is-cancelled":""}">
                       <span class="note-service-time">${h.time||"—:—"}</span>
                       <span class="note-service-name">${f(h.name)}</span>
                       ${h.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
                   </li>`,$=c.length===1?g(c[0]):`<ul class="note-services">${c.map(v).join("")}</ul>`,m=d.length?`<div class="hero-cancel">${d.map(h=>`<div class="hero-cancel-item"><s>${y[h.date.getDay()]} ${h.day} ${k[h.monthIndex]||""} · ${f(h.time||"")} ${f(h.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}</div>`:"";t.innerHTML=`
        <section class="hero">
            <div class="hero-inner">
                <div class="eyebrow">${Wr}<span>Русская православная церковь</span></div>
                <h1 data-fit-title>Храм Георгия<br>Победоносца</h1>
                <p class="hero-lead">Место молитвы, духовной поддержки и встречи с Богом</p>
                <div class="hero-location">⌖ Московская область · пгт Монино</div>
                <div class="hero-actions"><a class="pill-button" href="#about">Познакомиться с храмом <span>→</span></a><a class="pill-button pill-button--ghost" href="#readings">Молитвы <span>›</span></a></div>

                ${u?`
                <aside class="hero-service" aria-live="polite">
                    <div class="note-label"><span>${xa}</span> Ближайшее богослужение</div>
                    <div class="note-date">${p}</div>
                    ${$}
                    ${m}
                    <a class="note-all-link" href="#services">Все богослужения →</a>
                </aside>`:""}
            </div>
        </section>
    `;const w=t.querySelector(".hero");w&&Qr(w,n);const S=t.querySelector(".hero h1");S&&Zr(S),document.dispatchEvent(new Event("hero:rendered"))}function Qr(e,t){const n=o=>{const i=new URL(o,document.baseURI).href;e.style.setProperty("--hero-image",`url("${i}")`)},a=wa(!1);if(n(t),t===a)return;const r=new Image;r.onerror=()=>n(a),r.src=new URL(t,document.baseURI).href}function Zr(e){function t(){e.style.fontSize="";const r=e.parentElement,o=r?r.clientWidth:e.clientWidth;if(!o)return;let i=parseFloat(getComputedStyle(e).fontSize)||38,s=0;for(;e.scrollWidth>o+1&&i>12&&s<60;)i-=1,e.style.fontSize=i+"px",s++}t();let n=null;const a=()=>{n&&cancelAnimationFrame(n),n=requestAnimationFrame(t)};window.addEventListener("resize",a),window.addEventListener("orientationchange",a),document.fonts&&document.fonts.ready&&document.fonts.ready.then(t),"ResizeObserver"in window&&new ResizeObserver(a).observe(e.parentElement||e)}const Jr=new URL("./assets/icons/chram.png",document.baseURI).href,He={home:`
        <svg viewBox="0 0 42 50" class="mobile-nav-svg mobile-nav-svg--home" aria-hidden="true" focusable="false" fill="none">${un}</svg>`,services:`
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
        <span class="mobile-nav-mask mobile-nav-mask--about" style="--mobile-nav-mask: url('${Jr}')" aria-hidden="true"></span>`,more:`
        <svg viewBox="0 0 24 24" class="mobile-nav-svg mobile-nav-svg--more" aria-hidden="true" focusable="false" fill="none">
            <circle cx="12" cy="12" r="1" stroke="currentColor"/>
            <circle cx="19" cy="12" r="1" stroke="currentColor"/>
            <circle cx="5" cy="12" r="1" stroke="currentColor"/>
        </svg>`},eo=[{href:"#home",page:"home",label:"Главная",icon:He.home},{href:"#services",page:"services",label:"Службы",icon:He.services},{href:"#calendar",page:"calendar",label:"Календарь",icon:He.calendar},{href:"#readings",page:"readings",label:"Чтения",icon:He.readings},{href:"#church",page:"church",label:"О храме",icon:He.about}],to=eo.filter(e=>e.page!=="calendar"),no=[{href:"#contacts",label:"Контакты"},{href:"#gallery",label:"Галерея"},{href:"#install",label:"Установить приложение"}],ao=["gallery","install","contacts"];function ro(){const e=(location.hash||"#home").slice(1)||"home";let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":t}function oo(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="mobile-more-backdrop" id="mobileMoreBackdrop"></div>
        <div class="mobile-more" id="mobileMore">
            ${no.map(s=>`<a href="${s.href}">${s.label}</a>`).join("")}
        </div>
        <nav class="mobile-nav" aria-label="Мобильная навигация">
            ${to.map(s=>`
                <a href="${s.href}" data-page="${s.page}" class="${s.page==="home"?"active":""}">
                    <span class="mobile-nav-icon">${s.icon}</span>
                    <span class="mobile-nav-label">${s.label}</span>
                </a>
            `).join("")}
            <button type="button" id="mobileMoreBtn" aria-expanded="false">
                <span class="mobile-nav-icon mobile-more-icon">${He.more}</span>
                <span class="mobile-nav-label">Ещё</span>
            </button>
        </nav>
    `;const n=document.getElementById("mobileMore"),a=document.getElementById("mobileMoreBtn"),r=document.getElementById("mobileMoreBackdrop"),o=()=>{const s=n.classList.contains("open"),l=ao.includes(ro());a.classList.toggle("active",s||l),a.setAttribute("aria-expanded",String(s)),r&&r.classList.toggle("open",s)},i=()=>{n.classList.remove("open"),o()};a.addEventListener("click",()=>{n.classList.toggle("open"),o()}),r&&r.addEventListener("click",i),t.querySelectorAll(".mobile-nav a, .mobile-more a").forEach(s=>{s.addEventListener("click",i)}),ln().then(s=>{const l=s&&s.social&&s.social.vk;if(!l)return;const c=document.createElement("a");c.href=l,c.textContent="Группа ВКонтакте",c.target="_blank",c.rel="noopener noreferrer",c.addEventListener("click",i),n.appendChild(c)}).catch(()=>{}),window.addEventListener("hashchange",i),o()}function so(e,t={}){const n=document.getElementById(e);if(!n)return;const a=typeof t=="boolean"?t:!!t.compact,r=new Date().getHours();let o="Добро пожаловать";r>=5&&r<12?o="Доброе утро":r>=12&&r<18?o="Добрый день":o="Добрый вечер";const i=new Date,s=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],l=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],c=`${i.getDate()} ${l[i.getMonth()]}, ${s[i.getDay()]}`;n.innerHTML=`
        <div class="welcome-block${a?" welcome-block--compact":""}">
            <p class="welcome-date">Сегодня, ${c}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}function io(e,t){return e[13]=1,e[14]=t>>8,e[15]=t&255,e[16]=t>>8,e[17]=t&255,e}const Ta=112,Ma=72,Aa=89,La=115;let Ht;function lo(){const e=new Int32Array(256);for(let t=0;t<256;t++){let n=t;for(let a=0;a<8;a++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n}return e}function co(e){let t=-1;Ht||(Ht=lo());for(let n=0;n<e.length;n++)t=Ht[(t^e[n])&255]^t>>>8;return t^-1}function uo(e){const t=e.length-1;for(let n=t;n>=4;n--)if(e[n-4]===9&&e[n-3]===Ta&&e[n-2]===Ma&&e[n-1]===Aa&&e[n]===La)return n-3;return 0}function fo(e,t,n=!1){const a=new Uint8Array(13);t*=39.3701,a[0]=Ta,a[1]=Ma,a[2]=Aa,a[3]=La,a[4]=t>>>24,a[5]=t>>>16,a[6]=t>>>8,a[7]=t&255,a[8]=a[4],a[9]=a[5],a[10]=a[6],a[11]=a[7],a[12]=1;const r=co(a),o=new Uint8Array(4);if(o[0]=r>>>24,o[1]=r>>>16,o[2]=r>>>8,o[3]=r&255,n){const i=uo(e);return e.set(a,i),e.set(o,i+13),e}else{const i=new Uint8Array(4);i[0]=0,i[1]=0,i[2]=0,i[3]=9;const s=new Uint8Array(54);return s.set(e,0),s.set(i,33),s.set(a,37),s.set(o,50),s}}const Ca="[modern-screenshot]",Ne=typeof window!="undefined",po=Ne&&"Worker"in window,ho=Ne&&"atob"in window;var pa;const fn=Ne?(pa=window.navigator)==null?void 0:pa.userAgent:"",Ia=fn.includes("Chrome"),Ct=fn.includes("AppleWebKit")&&!Ia,pn=fn.includes("Firefox"),mo=e=>e&&"__CONTEXT__"in e,go=e=>e.constructor.name==="CSSFontFaceRule",yo=e=>e.constructor.name==="CSSImportRule",bo=e=>e.constructor.name==="CSSLayerBlockRule",pe=e=>e.nodeType===1,ut=e=>typeof e.className=="object",Na=e=>e.tagName==="image",vo=e=>e.tagName==="use",ot=e=>pe(e)&&typeof e.style!="undefined"&&!ut(e),wo=e=>e.nodeType===8,ko=e=>e.nodeType===3,ze=e=>e.tagName==="IMG",_t=e=>e.tagName==="VIDEO",So=e=>e.tagName==="CANVAS",$o=e=>e.tagName==="TEXTAREA",Eo=e=>e.tagName==="INPUT",xo=e=>e.tagName==="STYLE",To=e=>e.tagName==="SCRIPT",Mo=e=>e.tagName==="SELECT",Ao=e=>e.tagName==="SLOT",Lo=e=>e.tagName==="IFRAME",Co=(...e)=>console.warn(Ca,...e);function Io(e){var n;const t=(n=e==null?void 0:e.createElement)==null?void 0:n.call(e,"canvas");return t&&(t.height=t.width=1),!!t&&"toDataURL"in t&&!!t.toDataURL("image/webp").includes("image/webp")}const Kt=e=>e.startsWith("data:");function Da(e,t){if(e.match(/^[a-z]+:\/\//i))return e;if(Ne&&e.match(/^\/\//))return window.location.protocol+e;if(e.match(/^[a-z]+:/i)||!Ne)return e;const n=qt().implementation.createHTMLDocument(),a=n.createElement("base"),r=n.createElement("a");return n.head.appendChild(a),n.body.appendChild(r),t&&(a.href=t),r.href=e,r.href}function qt(e){var t;return(t=e&&pe(e)?e==null?void 0:e.ownerDocument:e)!=null?t:window.document}const Bt="http://www.w3.org/2000/svg";function No(e,t,n){const a=qt(n).createElementNS(Bt,"svg");return a.setAttributeNS(null,"width",e.toString()),a.setAttributeNS(null,"height",t.toString()),a.setAttributeNS(null,"viewBox",`0 0 ${e} ${t}`),a}function Do(e,t){let n=new XMLSerializer().serializeToString(e);return t&&(n=n.replace(/[\u0000-\u0008\v\f\u000E-\u001F\uD800-\uDFFF\uFFFE\uFFFF]/gu,"")),`data:image/svg+xml;charset=utf-8,${encodeURIComponent(n)}`}async function Ro(e,t="image/png",n=1){try{return await new Promise((a,r)=>{e.toBlob(o=>{o?a(o):r(new Error("Blob is null"))},t,n)})}catch(a){if(ho)return _o(e.toDataURL(t,n));throw a}}function _o(e){var s,l;const[t,n]=e.split(","),a=(l=(s=t.match(/data:(.+);/))==null?void 0:s[1])!=null?l:void 0,r=window.atob(n),o=r.length,i=new Uint8Array(o);for(let c=0;c<o;c+=1)i[c]=r.charCodeAt(c);return new Blob([i],{type:a})}function Ra(e,t){return new Promise((n,a)=>{const r=new FileReader;r.onload=()=>n(r.result),r.onerror=()=>a(r.error),r.onabort=()=>a(new Error(`Failed read blob to ${t}`)),t==="dataUrl"?r.readAsDataURL(e):t==="arrayBuffer"&&r.readAsArrayBuffer(e)})}const qo=e=>Ra(e,"dataUrl"),Bo=e=>Ra(e,"arrayBuffer");function je(e,t){const n=qt(t).createElement("img");return n.decoding="sync",n.loading="eager",n.src=e,n}function st(e,t){return new Promise(n=>{const{timeout:a,ownerDocument:r,onError:o,onWarn:i}=t!=null?t:{},s=typeof e=="string"?je(e,qt(r)):e;let l=null,c=null;function d(){n(s),l&&clearTimeout(l),c==null||c()}if(a&&(l=setTimeout(d,a)),_t(s)){const u=s.currentSrc||s.src;if(!u)return s.poster?st(s.poster,t).then(n):d();if(s.readyState>=2)return d();const p=d,f=y=>{i==null||i("Failed video load",u,y),o==null||o(y),d()};c=()=>{s.removeEventListener("loadeddata",p),s.removeEventListener("error",f)},s.addEventListener("loadeddata",p,{once:!0}),s.addEventListener("error",f,{once:!0})}else{const u=Na(s)?s.href.baseVal:s.currentSrc||s.src;if(!u)return d();const p=async()=>{if(ze(s)&&"decode"in s)try{await s.decode()}catch(y){i==null||i("Failed to decode image, trying to render anyway",s.dataset.originalSrc||u,y)}d()},f=y=>{i==null||i("Failed image load",s.dataset.originalSrc||u,y),d()};if(ze(s)&&s.complete)return p();c=()=>{s.removeEventListener("load",p),s.removeEventListener("error",f)},s.addEventListener("load",p,{once:!0}),s.addEventListener("error",f,{once:!0})}})}async function Oo(e,t){ot(e)&&(ze(e)||_t(e)?await st(e,t):await Promise.all(["img","video"].flatMap(n=>Array.from(e.querySelectorAll(n)).map(a=>st(a,t)))))}const _a=(function(){let t=0;const n=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${n()}${t}`)})();function qa(e){return e==null?void 0:e.split(",").map(t=>t.trim().replace(/"|'/g,"").toLowerCase()).filter(Boolean)}let qn=0;function Ho(e){const t=`${Ca}[#${qn}]`;return qn++,{time:n=>e&&console.time(`${t} ${n}`),timeEnd:n=>e&&console.timeEnd(`${t} ${n}`),warn:(...n)=>e&&Co(...n)}}function Po(e){return{cache:e?"no-cache":"force-cache"}}async function hn(e,t){return mo(e)?e:jo(e,{...t,autoDestruct:!0})}async function jo(e,t){var f,y,k,g,v;const{scale:n=1,workerUrl:a,workerNumber:r=1}=t||{},o=!!(t!=null&&t.debug),i=(f=t==null?void 0:t.features)!=null?f:!0,s=(y=e.ownerDocument)!=null?y:Ne?window.document:void 0,l=(g=(k=e.ownerDocument)==null?void 0:k.defaultView)!=null?g:Ne?window:void 0,c=new Map,d={width:0,height:0,quality:1,type:"image/png",scale:n,backgroundColor:null,style:null,filter:null,maximumCanvasSize:0,timeout:3e4,progress:null,debug:o,fetch:{requestInit:Po((v=t==null?void 0:t.fetch)==null?void 0:v.bypassingCache),placeholderImage:"data:image/png;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",bypassingCache:!1,...t==null?void 0:t.fetch},fetchFn:null,font:{},drawImageInterval:100,workerUrl:null,workerNumber:r,onCloneEachNode:null,onCloneNode:null,onEmbedNode:null,onCreateForeignObjectSvg:null,includeStyleProperties:null,autoDestruct:!1,...t,__CONTEXT__:!0,log:Ho(o),node:e,ownerDocument:s,ownerWindow:l,dpi:n===1?null:96*n,svgStyleElement:Ba(s),svgDefsElement:s==null?void 0:s.createElementNS(Bt,"defs"),svgStyles:new Map,defaultComputedStyles:new Map,workers:[...Array.from({length:po&&a&&r?r:0})].map(()=>{try{const $=new Worker(a);return $.onmessage=async m=>{var h,M,I,T;const{url:w,result:S}=m.data;S?(M=(h=c.get(w))==null?void 0:h.resolve)==null||M.call(h,S):(T=(I=c.get(w))==null?void 0:I.reject)==null||T.call(I,new Error(`Error receiving message from worker: ${w}`))},$.onmessageerror=m=>{var S,h;const{url:w}=m.data;(h=(S=c.get(w))==null?void 0:S.reject)==null||h.call(S,new Error(`Error receiving message from worker: ${w}`))},$}catch($){return d.log.warn("Failed to new Worker",$),null}}).filter(Boolean),fontFamilies:new Map,fontCssTexts:new Map,acceptOfImage:`${[Io(s)&&"image/webp","image/svg+xml","image/*","*/*"].filter(Boolean).join(",")};q=0.8`,requests:c,drawImageCount:0,tasks:[],features:i,isEnable:$=>{var m,w;return $==="restoreScrollPosition"?typeof i=="boolean"?!1:(m=i[$])!=null?m:!1:typeof i=="boolean"?i:(w=i[$])!=null?w:!0},shadowRoots:[]};d.log.time("wait until load"),await Oo(e,{timeout:d.timeout,onWarn:d.log.warn}),d.log.timeEnd("wait until load");const{width:u,height:p}=Uo(e,d);return d.width=u,d.height=p,d}function Ba(e){if(!e)return;const t=e.createElement("style"),n=t.ownerDocument.createTextNode(`
.______background-clip--text {
  background-clip: text;
  -webkit-background-clip: text;
}
`);return t.appendChild(n),t}function Uo(e,t){let{width:n,height:a}=t;if(pe(e)&&(!n||!a)){const r=e.getBoundingClientRect();n=n||r.width||Number(e.getAttribute("width"))||0,a=a||r.height||Number(e.getAttribute("height"))||0}return{width:n,height:a}}async function Fo(e,t){const{log:n,timeout:a,drawImageCount:r,drawImageInterval:o}=t;n.time("image to canvas");const i=await st(e,{timeout:a,onWarn:t.log.warn}),{canvas:s,context2d:l}=zo(e.ownerDocument,t),c=()=>{try{l==null||l.drawImage(i,0,0,s.width,s.height)}catch(d){t.log.warn("Failed to drawImage",d)}};if(c(),t.isEnable("fixSvgXmlDecode"))for(let d=0;d<r;d++)await new Promise(u=>{setTimeout(()=>{l==null||l.clearRect(0,0,s.width,s.height),c(),u()},d+o)});return t.drawImageCount=0,n.timeEnd("image to canvas"),s}function zo(e,t){const{width:n,height:a,scale:r,backgroundColor:o,maximumCanvasSize:i}=t,s=e.createElement("canvas");s.width=Math.floor(n*r),s.height=Math.floor(a*r),s.style.width=`${n}px`,s.style.height=`${a}px`,i&&(s.width>i||s.height>i)&&(s.width>i&&s.height>i?s.width>s.height?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i):s.width>i?(s.height*=i/s.width,s.width=i):(s.width*=i/s.height,s.height=i));const l=s.getContext("2d");return l&&o&&(l.fillStyle=o,l.fillRect(0,0,s.width,s.height)),{canvas:s,context2d:l}}function Oa(e,t){if(e.ownerDocument)try{const o=e.toDataURL();if(o!=="data:,")return je(o,e.ownerDocument)}catch(o){t.log.warn("Failed to clone canvas",o)}const n=e.cloneNode(!1),a=e.getContext("2d"),r=n.getContext("2d");try{return a&&r&&r.putImageData(a.getImageData(0,0,e.width,e.height),0,0),n}catch(o){t.log.warn("Failed to clone canvas",o)}return n}function Vo(e,t){var n;try{if((n=e==null?void 0:e.contentDocument)!=null&&n.documentElement)return mn(e.contentDocument.documentElement,t)}catch(a){t.log.warn("Failed to clone iframe",a)}return e.cloneNode(!1)}function Yo(e){const t=e.cloneNode(!1);return e.currentSrc&&e.currentSrc!==e.src&&(t.src=e.currentSrc,t.srcset=""),t.loading==="lazy"&&(t.loading="eager"),t}async function Wo(e,t){if(e.ownerDocument&&!e.currentSrc&&e.poster)return je(e.poster,e.ownerDocument);const n=e.cloneNode(!1);n.crossOrigin="anonymous",e.currentSrc&&e.currentSrc!==e.src&&(n.src=e.currentSrc);const a=n.ownerDocument;if(a){let r=!0;if(await st(n,{onError:()=>r=!1,onWarn:t.log.warn}),!r)return e.poster?je(e.poster,e.ownerDocument):n;n.currentTime=e.currentTime,await new Promise(i=>{n.addEventListener("seeked",i,{once:!0})});const o=a.createElement("canvas");o.width=e.offsetWidth,o.height=e.offsetHeight;try{const i=o.getContext("2d");i&&i.drawImage(n,0,0,o.width,o.height)}catch(i){return t.log.warn("Failed to clone video",i),e.poster?je(e.poster,e.ownerDocument):n}return Oa(o,t)}return n}function Go(e,t){return So(e)?Oa(e,t):Lo(e)?Vo(e,t):ze(e)?Yo(e):_t(e)?Wo(e,t):e.cloneNode(!1)}function Ko(e){let t=e.sandbox;if(!t){const{ownerDocument:n}=e;try{n&&(t=n.createElement("iframe"),t.id=`__SANDBOX__${_a()}`,t.width="0",t.height="0",t.style.visibility="hidden",t.style.position="fixed",n.body.appendChild(t),t.srcdoc='<!DOCTYPE html><meta charset="UTF-8"><title></title><body>',e.sandbox=t)}catch(a){e.log.warn("Failed to getSandBox",a)}}return t}const Xo=["width","height","-webkit-text-fill-color"],Qo=["stroke","fill"];function Ha(e,t,n){const{defaultComputedStyles:a}=n,r=e.nodeName.toLowerCase(),o=ut(e)&&r!=="svg",i=o?Qo.map(k=>[k,e.getAttribute(k)]).filter(([,k])=>k!==null):[],s=[o&&"svg",r,i.map((k,g)=>`${k}=${g}`).join(","),t].filter(Boolean).join(":");if(a.has(s))return a.get(s);const l=Ko(n),c=l==null?void 0:l.contentWindow;if(!c)return new Map;const d=c==null?void 0:c.document;let u,p;o?(u=d.createElementNS(Bt,"svg"),p=u.ownerDocument.createElementNS(u.namespaceURI,r),i.forEach(([k,g])=>{p.setAttributeNS(null,k,g)}),u.appendChild(p)):u=p=d.createElement(r),p.textContent=" ",d.body.appendChild(u);const f=c.getComputedStyle(p,t),y=new Map;for(let k=f.length,g=0;g<k;g++){const v=f.item(g);Xo.includes(v)||y.set(v,f.getPropertyValue(v))}return d.body.removeChild(u),a.set(s,y),y}function Pa(e,t,n){var s;const a=new Map,r=[],o=new Map;if(n)for(const l of n)i(l);else for(let l=e.length,c=0;c<l;c++){const d=e.item(c);i(d)}for(let l=r.length,c=0;c<l;c++)(s=o.get(r[c]))==null||s.forEach((d,u)=>a.set(u,d));function i(l){const c=e.getPropertyValue(l),d=e.getPropertyPriority(l),u=l.lastIndexOf("-"),p=u>-1?l.substring(0,u):void 0;if(p){let f=o.get(p);f||(f=new Map,o.set(p,f)),f.set(l,[c,d])}t.get(l)===c&&!d||(p?r.push(p):a.set(l,[c,d]))}return a}function Zo(e,t,n,a){var u,p,f,y;const{ownerWindow:r,includeStyleProperties:o,currentParentNodeStyle:i}=a,s=t.style,l=r.getComputedStyle(e),c=Ha(e,null,a);i==null||i.forEach((k,g)=>{c.delete(g)});const d=Pa(l,c,o);d.delete("transition-property"),d.delete("all"),d.delete("d"),d.delete("content"),n&&(d.delete("position"),d.delete("margin-top"),d.delete("margin-right"),d.delete("margin-bottom"),d.delete("margin-left"),d.delete("margin-block-start"),d.delete("margin-block-end"),d.delete("margin-inline-start"),d.delete("margin-inline-end"),d.set("box-sizing",["border-box",""])),((u=d.get("background-clip"))==null?void 0:u[0])==="text"&&t.classList.add("______background-clip--text"),Ia&&(d.has("font-kerning")||d.set("font-kerning",["normal",""]),(((p=d.get("overflow-x"))==null?void 0:p[0])==="hidden"||((f=d.get("overflow-y"))==null?void 0:f[0])==="hidden")&&((y=d.get("text-overflow"))==null?void 0:y[0])==="ellipsis"&&e.scrollWidth===e.clientWidth&&d.set("text-overflow",["clip",""]));for(let k=s.length,g=0;g<k;g++)s.removeProperty(s.item(g));return d.forEach(([k,g],v)=>{s.setProperty(v,k,g)}),d}function Jo(e,t){($o(e)||Eo(e)||Mo(e))&&t.setAttribute("value",e.value)}const es=["::before","::after"],ts=["::-webkit-scrollbar","::-webkit-scrollbar-button","::-webkit-scrollbar-thumb","::-webkit-scrollbar-track","::-webkit-scrollbar-track-piece","::-webkit-scrollbar-corner","::-webkit-resizer"];function ns(e,t,n,a,r){const{ownerWindow:o,svgStyleElement:i,svgStyles:s,currentNodeStyle:l}=a;if(!i||!o)return;function c(d){var m;const u=o.getComputedStyle(e,d);let p=u.getPropertyValue("content");if(!p||p==="none")return;r==null||r(p),p=p.replace(/(')|(")|(counter\(.+\))/g,"");const f=[_a()],y=Ha(e,d,a);l==null||l.forEach((w,S)=>{y.delete(S)});const k=Pa(u,y,a.includeStyleProperties);k.delete("content"),k.delete("-webkit-locale"),((m=k.get("background-clip"))==null?void 0:m[0])==="text"&&t.classList.add("______background-clip--text");const g=[`content: '${p}';`];if(k.forEach(([w,S],h)=>{g.push(`${h}: ${w}${S?" !important":""};`)}),g.length===1)return;try{t.className=[t.className,...f].join(" ")}catch(w){a.log.warn("Failed to copyPseudoClass",w);return}const v=g.join(`
  `);let $=s.get(v);$||($=[],s.set(v,$)),$.push(`.${f[0]}${d}`)}es.forEach(c),n&&ts.forEach(c)}const Bn=new Set(["symbol"]);async function On(e,t,n,a,r){if(pe(n)&&(xo(n)||To(n))||a.filter&&!a.filter(n))return;Bn.has(t.nodeName)||Bn.has(n.nodeName)?a.currentParentNodeStyle=void 0:a.currentParentNodeStyle=a.currentNodeStyle;const o=await mn(n,a,!1,r);a.isEnable("restoreScrollPosition")&&as(e,o),t.appendChild(o)}async function Hn(e,t,n,a){var o;let r=e.firstChild;pe(e)&&e.shadowRoot&&(r=(o=e.shadowRoot)==null?void 0:o.firstChild,n.shadowRoots.push(e.shadowRoot));for(let i=r;i;i=i.nextSibling)if(!wo(i))if(pe(i)&&Ao(i)&&typeof i.assignedNodes=="function"){const s=i.assignedNodes();for(let l=0;l<s.length;l++)await On(e,t,s[l],n,a)}else await On(e,t,i,n,a)}function as(e,t){if(!ot(e)||!ot(t))return;const{scrollTop:n,scrollLeft:a}=e;if(!n&&!a)return;const{transform:r}=t.style,o=new DOMMatrix(r),{a:i,b:s,c:l,d:c}=o;o.a=1,o.b=0,o.c=0,o.d=1,o.translateSelf(-a,-n),o.a=i,o.b=s,o.c=l,o.d=c,t.style.transform=o.toString()}function rs(e,t){const{backgroundColor:n,width:a,height:r,style:o}=t,i=e.style;if(n&&i.setProperty("background-color",n,"important"),a&&i.setProperty("width",`${a}px`,"important"),r&&i.setProperty("height",`${r}px`,"important"),o)for(const s in o)i[s]=o[s]}const os=/^[\w-:]+$/;async function mn(e,t,n=!1,a){var c,d,u,p;const{ownerDocument:r,ownerWindow:o,fontFamilies:i,onCloneEachNode:s}=t;if(r&&ko(e))return a&&/\S/.test(e.data)&&a(e.data),r.createTextNode(e.data);if(r&&o&&pe(e)&&(ot(e)||ut(e))){const f=await Go(e,t);if(t.isEnable("removeAbnormalAttributes")){const m=f.getAttributeNames();for(let w=m.length,S=0;S<w;S++){const h=m[S];os.test(h)||f.removeAttribute(h)}}const y=t.currentNodeStyle=Zo(e,f,n,t);n&&rs(f,t);let k=!1;if(t.isEnable("copyScrollbar")){const m=[(c=y.get("overflow-x"))==null?void 0:c[0],(d=y.get("overflow-y"))==null?void 0:d[0]];k=m.includes("scroll")||(m.includes("auto")||m.includes("overlay"))&&(e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth)}const g=(u=y.get("text-transform"))==null?void 0:u[0],v=qa((p=y.get("font-family"))==null?void 0:p[0]),$=v?m=>{g==="uppercase"?m=m.toUpperCase():g==="lowercase"?m=m.toLowerCase():g==="capitalize"&&(m=m[0].toUpperCase()+m.substring(1)),v.forEach(w=>{let S=i.get(w);S||i.set(w,S=new Set),m.split("").forEach(h=>S.add(h))})}:void 0;return ns(e,f,k,t,$),Jo(e,f),_t(e)||await Hn(e,f,t,$),await(s==null?void 0:s(f)),f}const l=e.cloneNode(!1);return await Hn(e,l,t),await(s==null?void 0:s(l)),l}function ss(e){if(e.ownerDocument=void 0,e.ownerWindow=void 0,e.svgStyleElement=void 0,e.svgDefsElement=void 0,e.svgStyles.clear(),e.defaultComputedStyles.clear(),e.sandbox){try{e.sandbox.remove()}catch(t){e.log.warn("Failed to destroyContext",t)}e.sandbox=void 0}e.workers=[],e.fontFamilies.clear(),e.fontCssTexts.clear(),e.requests.clear(),e.tasks=[],e.shadowRoots=[]}function is(e){const{url:t,timeout:n,responseType:a,...r}=e,o=new AbortController,i=n?setTimeout(()=>o.abort(),n):void 0;return fetch(t,{signal:o.signal,...r}).then(s=>{if(!s.ok)throw new Error("Failed fetch, not 2xx response",{cause:s});switch(a){case"arrayBuffer":return s.arrayBuffer();case"dataUrl":return s.blob().then(qo);default:return s.text()}}).finally(()=>clearTimeout(i))}function it(e,t){const{url:n,requestType:a="text",responseType:r="text",imageDom:o}=t;let i=n;const{timeout:s,acceptOfImage:l,requests:c,fetchFn:d,fetch:{requestInit:u,bypassingCache:p,placeholderImage:f},font:y,workers:k,fontFamilies:g}=e;a==="image"&&(Ct||pn)&&e.drawImageCount++;let v=c.get(n);if(!v){p&&p instanceof RegExp&&p.test(i)&&(i+=(/\?/.test(i)?"&":"?")+new Date().getTime());const $=a.startsWith("font")&&y&&y.minify,m=new Set;$&&a.split(";")[1].split(",").forEach(M=>{g.has(M)&&g.get(M).forEach(I=>m.add(I))});const w=$&&m.size,S={url:i,timeout:s,responseType:w?"arrayBuffer":r,headers:a==="image"?{accept:l}:void 0,...u};v={type:a,resolve:void 0,reject:void 0,response:null},v.response=(async()=>{if(d&&a==="image"){const h=await d(n);if(h)return h}return!Ct&&n.startsWith("http")&&k.length?new Promise((h,M)=>{k[c.size&k.length-1].postMessage({rawUrl:n,...S}),v.resolve=h,v.reject=M}):is(S)})().catch(h=>{if(c.delete(n),a==="image"&&f)return e.log.warn("Failed to fetch image base64, trying to use placeholder image",i),typeof f=="string"?f:f(o);throw h}),c.set(n,v)}return v.response}async function ja(e,t,n,a){if(!Ua(e))return e;for(const[r,o]of ls(e,t))try{const i=await it(n,{url:o,requestType:a?"image":"text",responseType:"dataUrl"});e=e.replace(cs(r),`$1${i}$3`)}catch(i){n.log.warn("Failed to fetch css data url",r,i)}return e}function Ua(e){return/url\((['"]?)([^'"]+?)\1\)/.test(e)}const Fa=/url\((['"]?)([^'"]+?)\1\)/g;function ls(e,t){const n=[];return e.replace(Fa,(a,r,o)=>(n.push([o,Da(o,t)]),a)),n.filter(([a])=>!Kt(a))}function cs(e){const t=e.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${t})(['"]?\\))`,"g")}const ds=["background-image","border-image-source","-webkit-border-image","-webkit-mask-image","list-style-image"];function us(e,t){return ds.map(n=>{const a=e.getPropertyValue(n);return!a||a==="none"?null:((Ct||pn)&&t.drawImageCount++,ja(a,null,t,!0).then(r=>{!r||a===r||e.setProperty(n,r,e.getPropertyPriority(n))}))}).filter(Boolean)}function fs(e,t){if(ze(e)){const n=e.currentSrc||e.src;if(!Kt(n))return[it(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(a=>{a&&(e.srcset="",e.dataset.originalSrc=n,e.src=a||"")})];(Ct||pn)&&t.drawImageCount++}else if(ut(e)&&!Kt(e.href.baseVal)){const n=e.href.baseVal;return[it(t,{url:n,imageDom:e,requestType:"image",responseType:"dataUrl"}).then(a=>{a&&(e.dataset.originalSrc=n,e.href.baseVal=a||"")})]}return[]}function ps(e,t){var s;const{ownerDocument:n,svgDefsElement:a}=t,r=(s=e.getAttribute("href"))!=null?s:e.getAttribute("xlink:href");if(!r)return[];const[o,i]=r.split("#");if(i){const l=`#${i}`,c=t.shadowRoots.reduce((d,u)=>d!=null?d:u.querySelector(`svg ${l}`),n==null?void 0:n.querySelector(`svg ${l}`));if(o&&e.setAttribute("href",l),a!=null&&a.querySelector(l))return[];if(c)return a==null||a.appendChild(c.cloneNode(!0)),[];if(o)return[it(t,{url:o,responseType:"text"}).then(d=>{a==null||a.insertAdjacentHTML("beforeend",d)})]}return[]}function za(e,t){const{tasks:n}=t;pe(e)&&((ze(e)||Na(e))&&n.push(...fs(e,t)),vo(e)&&n.push(...ps(e,t))),ot(e)&&n.push(...us(e.style,t)),e.childNodes.forEach(a=>{za(a,t)})}async function hs(e,t){const{ownerDocument:n,svgStyleElement:a,fontFamilies:r,fontCssTexts:o,tasks:i,font:s}=t;if(!(!n||!a||!r.size))if(s&&s.cssText){const l=jn(s.cssText,t);a.appendChild(n.createTextNode(`${l}
`))}else{const l=Array.from(n.styleSheets).filter(f=>{try{return"cssRules"in f&&!!f.cssRules.length}catch(y){return t.log.warn(`Error while reading CSS rules from ${f.href}`,y),!1}}),c=n.implementation.createHTMLDocument(""),d=c.createElement("style");c.head.appendChild(d);const u=d.sheet;await Promise.all(l.flatMap(f=>Array.from(f.cssRules).map(async y=>{if(yo(y)){const k=y.href;let g="";try{g=await it(t,{url:k,requestType:"text",responseType:"text"})}catch($){t.log.warn(`Error fetch remote css import from ${k}`,$)}const v=g.replace(Fa,($,m,w)=>$.replace(w,Da(w,k)));for(const $ of gs(v))try{u.insertRule($,u.cssRules.length)}catch(m){t.log.warn("Error inserting rule from remote css import",{rule:$,error:m})}}}))),u.cssRules.length&&l.push(u);const p=[];l.forEach(f=>{Xt(f.cssRules,p)}),p.filter(f=>{var y;return go(f)&&Ua(f.style.getPropertyValue("src"))&&((y=qa(f.style.getPropertyValue("font-family")))==null?void 0:y.some(k=>r.has(k)))}).forEach(f=>{const y=f,k=o.get(y.cssText);k?a.appendChild(n.createTextNode(`${k}
`)):i.push(ja(y.cssText,y.parentStyleSheet?y.parentStyleSheet.href:null,t).then(g=>{g=jn(g,t),o.set(y.cssText,g),a.appendChild(n.createTextNode(`${g}
`))}))})}}const ms=/(\/\*[\s\S]*?\*\/)/g,Pn=/((@.*?keyframes [\s\S]*?){([\s\S]*?}\s*?)})/gi;function gs(e){if(e==null)return[];const t=[];let n=e.replace(ms,"");for(;;){const o=Pn.exec(n);if(!o)break;t.push(o[0])}n=n.replace(Pn,"");const a=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,r=new RegExp("((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})","gi");for(;;){let o=a.exec(n);if(o)r.lastIndex=a.lastIndex;else if(o=r.exec(n),o)a.lastIndex=r.lastIndex;else break;t.push(o[0])}return t}const ys=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,bs=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function jn(e,t){const{font:n}=t,a=n?n==null?void 0:n.preferredFormat:void 0;return a?e.replace(bs,r=>{for(;;){const[o,,i]=ys.exec(r)||[];if(!i)return"";if(i===a)return`src: ${o};`}}):e}function Xt(e,t=[]){for(const n of Array.from(e))bo(n)?t.push(...Xt(n.cssRules)):"cssRules"in n?Xt(n.cssRules,t):t.push(n);return t}const vs=/\bx?link:?href\s*=\s*["'](?!data:)[^"']+["']/i;function ws(e){return vs.test(e.innerHTML)}async function ks(e,t){const n=await hn(e,t);if(pe(n.node)&&ut(n.node)&&!ws(n.node))return n.node;const{ownerDocument:a,log:r,tasks:o,svgStyleElement:i,svgDefsElement:s,svgStyles:l,font:c,progress:d,autoDestruct:u,onCloneNode:p,onEmbedNode:f,onCreateForeignObjectSvg:y}=n;r.time("clone node");const k=await mn(n.node,n,!0);if(i&&a){let w="";l.forEach((S,h)=>{w+=`${S.join(`,
`)} {
  ${h}
}
`}),i.appendChild(a.createTextNode(w))}r.timeEnd("clone node"),await(p==null?void 0:p(k)),c!==!1&&pe(k)&&(r.time("embed web font"),await hs(k,n),r.timeEnd("embed web font")),r.time("embed node"),za(k,n);const g=o.length;let v=0;const $=async()=>{for(;;){const w=o.pop();if(!w)break;try{await w}catch(S){n.log.warn("Failed to run task",S)}d==null||d(++v,g)}};d==null||d(v,g),await Promise.all([...Array.from({length:4})].map($)),r.timeEnd("embed node"),await(f==null?void 0:f(k));const m=Ss(k,n);return s&&m.insertBefore(s,m.children[0]),i&&m.insertBefore(i,m.children[0]),u&&ss(n),await(y==null?void 0:y(m)),m}function Ss(e,t){const{width:n,height:a}=t,r=No(n,a,e.ownerDocument),o=r.ownerDocument.createElementNS(r.namespaceURI,"foreignObject");return o.setAttributeNS(null,"x","0%"),o.setAttributeNS(null,"y","0%"),o.setAttributeNS(null,"width","100%"),o.setAttributeNS(null,"height","100%"),o.append(e),r.appendChild(o),r}async function $s(e,t){var i;const n=await hn(e,t),a=await ks(n),r=Do(a,n.isEnable("removeControlCharacter"));n.autoDestruct||(n.svgStyleElement=Ba(n.ownerDocument),n.svgDefsElement=(i=n.ownerDocument)==null?void 0:i.createElementNS(Bt,"defs"),n.svgStyles.clear());const o=je(r,a.ownerDocument);return await Fo(o,n)}async function Es(e,t){const n=await hn(e,t),{log:a,type:r,quality:o,dpi:i}=n,s=await $s(n);a.time("canvas to blob");const l=await Ro(s,r,o);if(["image/png","image/jpeg"].includes(r)&&i){const c=await Bo(l.slice(0,33));let d=new Uint8Array(c);return r==="image/png"?d=fo(d,i):r==="image/jpeg"&&(d=io(d,i)),a.timeEnd("canvas to blob"),new Blob([d,l.slice(33)],{type:r})}return a.timeEnd("canvas to blob"),l}let ae=null,Un=null;function ne(e,t=2200){if(typeof document=="undefined")return;const n=String(e==null?"":e).trim();n&&((!ae||!document.body.contains(ae))&&(ae=document.createElement("div"),ae.id="app-toast",ae.className="app-toast",ae.setAttribute("role","status"),ae.setAttribute("aria-live","polite"),document.body.appendChild(ae)),ae.textContent=n,ae.offsetWidth,ae.classList.add("visible"),clearTimeout(Un),Un=setTimeout(()=>{ae&&ae.classList.remove("visible")},t))}function Qt(e,t,n="text/calendar;charset=utf-8"){return new File([e],t,{type:n})}function xs(){return typeof navigator=="undefined"?!1:/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}async function Ts(e,{filename:t="screenshot.png",scale:n=2}={}){if(!e)throw new Error("captureNodeAsPng: нет узла для снимка");if(document.fonts&&document.fonts.ready)try{await document.fonts.ready}catch{}const a=e.getBoundingClientRect(),r=Math.max(1,Math.round(a.width||e.offsetWidth||0)),o=Math.max(1,Math.round(a.height||e.offsetHeight||0)),s=await Es(e,{width:r,height:o,scale:n,backgroundColor:null,style:{margin:"0",maxWidth:"none",backdropFilter:"none",webkitBackdropFilter:"none"}}),l=new File([s],t,{type:"image/png"});return{blob:s,file:l}}function Va(e,t){const n=URL.createObjectURL(e),a=document.createElement("a");a.href=n,a.download=t,a.rel="noopener",a.style.display="none",document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>{try{URL.revokeObjectURL(n)}catch{}},1e4)}async function Zt(e,{title:t="",text:n="",downloadName:a}={}){const r=a||e.name||"file";if(xs())try{const i=await e.text(),l=`data:${e.type||"text/calendar"};charset=utf-8,`+encodeURIComponent(i);return window.location.href=l,"opened"}catch{}if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:t,text:n}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}let o="";try{o=URL.createObjectURL(e)}catch{o=""}if(o)try{if(window.open(o,"_blank"))return setTimeout(()=>{try{URL.revokeObjectURL(o)}catch{}},6e4),"opened"}catch{}try{if(Va(e,r),o)try{URL.revokeObjectURL(o)}catch{}return"downloaded"}catch{if(o)try{URL.revokeObjectURL(o)}catch{}return"failed"}}async function Ms(e,t,{title:n="",text:a="",downloadName:r}={}){const o=r||e.name||"image.png";if(typeof navigator!="undefined"&&typeof navigator.share=="function")try{return await navigator.share({files:[e],title:n,text:a}),"shared"}catch(i){if(i&&i.name==="AbortError")return"cancelled"}if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{return await navigator.clipboard.write([new ClipboardItem({"image/png":t})]),"copied"}catch{}try{return Va(t,o),"downloaded"}catch{return"failed"}}function Jt(e,{calendar:t=!1}={}){if(!e||e==="cancelled"||e==="shared")return;const a=(t?{opened:"Открывается календарь…",downloaded:"Напоминание скачано",failed:"Не удалось сохранить файл"}:{opened:"Открывается файл…",downloaded:"Файл скачан",failed:"Не удалось сохранить файл"})[e];a&&ne(a)}function As(e){if(!e||e==="cancelled"||e==="shared")return;const n={copied:"Картинка скопирована в буфер",downloaded:"Картинка сохранена",failed:"Не удалось создать картинку"}[e];n&&ne(n)}let bt=null;function en(e={}){return bt&&bt(!1),new Promise(t=>{const n=document.createElement("div");n.id="ics-confirm",n.className="ics-confirm-overlay",n.setAttribute("role","dialog"),n.setAttribute("aria-modal","true"),n.setAttribute("aria-labelledby","icsConfirmTitle");const a=e.title||"Добавить в календарь?",r=e.message||"Будет создан файл календаря (.ics). Сохраните и откройте его — так службы добавятся в календарь телефона.",o=e.confirmText||"Продолжить",i=e.cancelText||"Отмена";n.innerHTML=`
            <div class="ics-confirm" role="document">
                <div class="ics-confirm-title" id="icsConfirmTitle">${a}</div>
                <p class="ics-confirm-text">${r}</p>
                <div class="ics-confirm-actions">
                    <button type="button" class="ics-confirm-btn ics-confirm-cancel">${i}</button>
                    <button type="button" class="ics-confirm-btn ics-confirm-ok">${o}</button>
                </div>
            </div>
        `,document.body.appendChild(n),requestAnimationFrame(()=>n.classList.add("visible"));let s=!1;const l=u=>{s||(s=!0,bt=null,n.classList.remove("visible"),document.removeEventListener("keydown",c),setTimeout(()=>n.remove(),200),t(u))},c=u=>{u.key==="Escape"?l(!1):u.key==="Enter"&&(u.preventDefault(),l(!0))};bt=l,n.querySelector(".ics-confirm-ok").addEventListener("click",()=>l(!0)),n.querySelector(".ics-confirm-cancel").addEventListener("click",()=>l(!1)),n.addEventListener("click",u=>{u.target===n&&l(!1)}),document.addEventListener("keydown",c);const d=n.querySelector(".ics-confirm-ok");d&&d.focus()})}const Ls=["Пн","Вт","Ср","Чт","Пт","Сб","Вс"],vt=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],Fn=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],Cs=["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],te=e=>String(e!=null?e:"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),gn=e=>`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${e}"/></svg>`,Is=gn("M12 16V3m-5 5 5-5 5 5M5 12H3v9h18v-9h-2"),Ns=gn("M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"),Ds=gn("M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15h1M15 15h1"),ue=()=>new Date(Date.now()+108e5),zn=()=>{var e;return!!((e=window.matchMedia)!=null&&e.call(window,"(max-width: 767px)").matches)},Rs=[{id:"vespers",label:"Вечерня",re:/вечерн/i},{id:"vigil",label:"Всенощная",re:/всенощ/i},{id:"compline",label:"Повечерие",re:/повечер/i},{id:"midnight",label:"Полунощница",re:/полунощ/i},{id:"matins",label:"Утреня",re:/утрен/i},{id:"hours",label:"Часы",re:/час(?:ы|ов|а)/i},{id:"lit",label:"Литургия",re:/литург/i}];function Vn(e){return!Array.isArray(e)||!e.length?[]:Rs.filter(t=>e.some(n=>!ye(n)&&t.re.test(sn(n))))}const _s=/рождеств|богоявлен|крещен|сретени|благовещ|вход\s+господ|вербн|вознесен|троиц|пятидесятниц|преображен|успени|воздвижен|введени|обрезани|двунадесят|престольн|пасх|навечер|праздник/i;function Pt(e){if(!e)return"";const n=[e.saint,...e.notes||[]].filter(Boolean).find(a=>_s.test(a));return n?String(n).replace(/[.\s]+$/,""):e.type==="feast"?"Праздник":""}const qs='<svg aria-hidden="true" viewBox="0 0 42 50">'+un+"</svg>";async function Bs(e,t,n,a=At){var We,ge,Ge;const r=document.getElementById(e);if(!r)return;const o={year:ue().getUTCFullYear(),month:ue().getUTCMonth()};let i,s,l=0,c=!1,d=!0,u=zn()?"month":"days",p=!1;try{localStorage.getItem("parish.view")==="month"&&(u="month")}catch{}r.innerHTML=`<section id="schedule" aria-label="Расписание богослужений">
        <div class="pc-nav">
            <button data-act="prev" aria-label="Предыдущий месяц">‹</button>
            <h2 aria-live="polite"></h2>
            <button data-act="next" aria-label="Следующий месяц">›</button>
        </div>
        <div class="pc-tabs">
            <button data-act="days">${Ns}По дням</button>
            <button data-act="month">${Ds}Календарь</button>
        </div>
        <div class="pc-tools">
            <button data-act="today">Сегодня</button>
            <button class="pc-export" data-act="export" title="Добавить предстоящие службы месяца в календарь" disabled>${_n}Добавить все службы</button>
        </div>
        <div id="calendar-content"></div>
        <footer class="pc-memo"></footer>
    </section>`;const f=r.querySelector("#calendar-content"),y=r.querySelector("[data-act=export]"),k=r.querySelector(".pc-memo"),g=()=>new Date(o.year,o.month+1,0).getDate(),v=b=>new Date(o.year,o.month,b).getDay(),$=()=>{const b=ue();return o.year===b.getUTCFullYear()&&o.month===b.getUTCMonth()?b.getUTCDate():0},m=()=>Object.keys((i==null?void 0:i.days)||{}).map(Number).filter(b=>{var E,C;return b>=1&&b<=g()&&((C=(E=i.days[b])==null?void 0:E.services)==null?void 0:C.length)}).sort((b,E)=>b-E),w=()=>m().find(b=>T(b,i.days[b].services)),S=b=>b+" "+Fn[o.month];function h(b){return String(b).padStart(2,"0")}function M(b){if(!b||!b.days)return!1;const E=Date.now();return Object.keys(b.days).some(C=>{const N=b.days[C];return!N||!Array.isArray(N.services)||!N.services.length?!1:N.services.some(j=>{if(ye(j))return!1;const{start:O}=xe(j);return at(b.year,b.monthIndex,Number(C),O).getTime()>E})})}async function I(){let b=ue().getUTCFullYear(),E=ue().getUTCMonth();for(let C=0;C<14;C++){let N=null;try{N=await a(b,E,!1)}catch{}if(M(N))return{year:b,month:E};E+=1,E>11&&(E=0,b+=1)}return{year:ue().getUTCFullYear(),month:ue().getUTCMonth()}}function T(b,E){if(!Array.isArray(E)||!E.length)return!1;const C=Date.now();return E.some(N=>{if(ye(N))return!1;const{time:j}=xe(N);return at(o.year,o.month,b,j).getTime()>C})}function D(){return!i||!i.days?!1:Object.keys(i.days).some(b=>{const E=i.days[b];return E&&T(Number(b),E.services)})}function _(){return m().flatMap(b=>Ln(o.year,o.month,b,(i.days[b].services||[]).filter(E=>!ye(E))))}async function L(b,E){const C=i&&i.days?i.days[b]:null;if(!C||!Array.isArray(C.services)||!C.services.length)return;const N=Ln(o.year,o.month,b,C.services);if(!(!N.length||!await en())){E&&(E.disabled=!0);try{const O=Wt(N),U=`sluzhba-${o.year}-${h(o.month+1)}-${h(b)}.ics`,V=Qt(O,U),K=await Zt(V,{title:"Богослужение",text:"Богослужение",downloadName:U});Jt(K,{calendar:!0})}catch(O){console.error("[Calendar] Не удалось собрать .ics дня:",O),ne("Не удалось сохранить файл")}finally{E&&(E.disabled=!1)}}}async function Y(){const b=_();if(!(!b.length||!await en())){y&&(y.disabled=!0);try{const C=Wt(b),N=`raspisanie-${o.year}-${h(o.month+1)}.ics`,j=Qt(C,N),O=await Zt(j,{title:"Расписание богослужений",text:"Расписание богослужений",downloadName:N});Jt(O,{calendar:!0})}catch(C){console.error("[Calendar] Не удалось собрать .ics месяца:",C),ne("Не удалось сохранить файл")}finally{y&&(y.disabled=!D())}}}async function z(b=0,E=0){const C=new Date(o.year,o.month+b,1);o.month=C.getMonth(),o.year=C.getFullYear();const N=++l;i=null,p=!1,c=!1,r.querySelector("h2").textContent=Cs[o.month]+" "+o.year,k.innerHTML="",Z(!0);try{const O=await a(o.year,o.month,!0);if(N!==l)return;i=O}catch{if(N!==l)return;p=!0}s=E||$()&&w()||$()||m()[0]||1;const j=(i==null?void 0:i.month_notes)||[];j.length&&(k.innerHTML="<h3>Прихожанам на заметку</h3><div>"+j.map(O=>`<p>${/пост\b|пост\s/i.test(O)?qs:xa}<span>${te(O).replace(/\b(\d{1,2})[.:](\d\d)\b/g,"<strong>$1:$2</strong>")}</span></p>`).join("")+"</div>"),Z()}function he(b){var C;const E=b+(7-v(b))%7;return((C=i.weeks)==null?void 0:C[E])||""}function ie(b){return b.length?b.map(E=>{const{time:C,name:N}=xe(E),j=ye(E),O=ga(E);return`<div class="pc-line${C?"":" pc-line-cont"}${j?" pc-cancelled":""}"><b class="pc-line-time">${te(C)}</b><span class="pc-line-entry"><span class="pc-line-name">${te(N)}</span>${j?'<span class="svc-cancel-tag">отмена</span>':""}${O?`<span class="pc-line-note">${te(O)}</span>`:""}</span></div>`}).join(""):'<p class="pc-caption">На этот день служб в расписании нет.</p>'}function Ve(b,E){return`<div class="pc-actions">
            ${T(b,E)?`<button data-act="save" data-d="${b}">${_n}В календарь</button>`:""}
            <button data-act="share" data-d="${b}">${Is}Поделиться</button>
          </div>`}function Ye(b){var K;const E=i.days[b]||{},C=E.services||[],N=$()&&w()===b,j=(K=i.weeks)==null?void 0:K[b],O=Pt(E),U=E.notes||[],V=N&&C.find(oe=>T(b,[oe]));return`<article class="pc-card${s===b&&!N?" pc-chosen":""}${N?" pc-near":""}${O?" pc-feast":""}" data-date="${b}">
          ${V?`<div class="pc-next-label">Ближайшая служба${C.filter(oe=>!ye(oe)).length>1?" в "+te(xe(V).time):""}</div>`:""}
          ${O?`<div class="pc-feast-badge">${te(O)}</div>`:""}
          <header>
            <h3>${S(b)}</h3>
            <span class="${v(b)===0?"pc-red":""}">${vt[v(b)]}</span>
          </header>
          ${j?`<p class="pc-week">${te(j)}</p>`:""}
          ${E.saint?`<p class="pc-caption">${te(E.saint)}</p>`:""}
          ${ie(C)}
          ${U.length?`<div class="pc-note">${U.map(oe=>'<p class="pc-caption">'+te(oe)+"</p>").join("")}</div>`:""}
          ${C.length?Ve(b,C):""}
        </article>`}function ht(b){const E=i.days[b]||{},C=E.services||[],N=he(b),j=Pt(E),O=E.notes||[],U=m().filter(K=>K<b).pop(),V=m().find(K=>K>b);return`<article class="pc-card pc-detail${j?" pc-feast":""}" data-date="${b}">
          <header class="pc-head">
            <button data-act="day" data-d="${U||0}" ${U?"":"disabled"} aria-label="Предыдущая служба" title="Предыдущая служба">‹</button>
            <div class="pc-date">
              <h3>${S(b)}</h3>
              <span class="${v(b)===0?"pc-red":""}">${vt[v(b)]}</span>
            </div>
            <button data-act="day" data-d="${V||0}" ${V?"":"disabled"} aria-label="Следующая служба" title="Следующая служба">›</button>
          </header>
          ${j?`<div class="pc-feast-badge">${te(j)}</div>`:""}
          ${N?`<p class="pc-week">${te(N)}</p>`:""}
          ${E.saint?`<p class="pc-caption">${te(E.saint)}</p>`:""}
          ${ie(C)}
          ${O.length?`<div class="pc-note">${O.map(K=>'<p class="pc-caption">'+te(K)+"</p>").join("")}</div>`:""}
          ${C.length?Ve(b,C):""}
        </article>`}function mt(){const b=m(),E=b.filter(N=>T(N,i.days[N].services)),C=$()?E.slice(0,5):b;return b.length?`<div class="pc-list">
            ${C.length?"":'<div class="pc-center">Все службы месяца прошли.<br><button data-act="next">Следующий месяц ›</button></div>'}
            ${(c?b:C).map(N=>Ye(N)).join("")}
            ${C.length<b.length?`<button class="pc-more" data-act="all" aria-expanded="${c}">${c?"Свернуть расписание ↑":"Все службы месяца ↓"}</button>`:""}
        </div>`:'<p class="pc-center">В этом месяце службы не указаны.</p>'}function le(){const b=(v(1)+6)%7,E=d&&zn(),C=E?Math.floor((s+b-1)/7)*7:0,N=E?C+7:Math.ceil((g()+b)/7)*7;let j=Ls.map(U=>"<span>"+U+"</span>").join("");for(let U=C;U<N;U++){const V=U+1-b;if(V<1||V>g()){const ce=V<1,Se=ce?o.month===0?o.year-1:o.year:o.month===11?o.year+1:o.year,Ke=ce?o.month===0?11:o.month-1:o.month===11?0:o.month+1,qe=ce?new Date(o.year,o.month,0).getDate()+V:V-g();j+=`<button class="pc-out" data-act="goto" data-y="${Se}" data-m="${Ke}" data-d="${qe}"
                    tabindex="-1" aria-label="${qe} ${Fn[Ke]} ${Se}">${qe}</button>`;continue}const K=i.days[V],oe=(K==null?void 0:K.services)||[],_e=Vn(oe);j+=`<button data-act="day" data-d="${V}" aria-pressed="${s===V}"
                ${$()===V?'aria-current="date"':""}
                aria-label="${S(V)}, ${vt[v(V)]}. ${te(oe.map(ce=>ya(ce)).join(", ")||"Нет служб")}"
                class="${oe.length?"pc-busy":""} ${Pt(K)?"pc-feast":""}">
                ${V}<span>${_e.map(ce=>'<i class="pc-'+ce.id+'"></i>').join("")}</span></button>`}const O=Vn(Object.values(i.days).flatMap(U=>(U==null?void 0:U.services)||[]));return`<div class="pc-layout"><div class="pc-sheet">
          <div class="pc-grid">${j}</div>
          ${E?`<div class="week-move"><button data-act="back7" ${C===0?"disabled":""}>‹ Пред. неделя</button><button data-act="next7" ${N>=g()+b?"disabled":""}>След. неделя ›</button></div>`:""}
          ${O.length?`<div class="pc-key">${O.map(U=>`<span><i class="pc-${U.id}"></i>${U.label}</span>`).join("")}</div>`:""}
          <button class="pc-collapse" data-act="week" aria-expanded="${!d}">${d?"Раскрыть месяц ↓":"Свернуть до недели ↑"}</button>
        </div>
        <aside aria-live="polite">${ht(s)}</aside></div>`}function Z(b=!1){y.disabled=!D(),r.querySelectorAll(".pc-tabs button").forEach(E=>E.setAttribute("aria-pressed",E.dataset.act===u)),f.innerHTML=b?'<p class="pc-center">Загрузка…</p>':p?'<p class="pc-center">Не удалось загрузить расписание. <button data-act="retry">Повторить</button></p>':i!=null&&i.days?u==="days"?mt():le():'<p class="pc-center">Расписание на этот месяц пока не опубликовано.</p>'}async function gt(b){const E=i.days[b],C=["Храм Георгия Победоносца, Монино",S(b)+" "+o.year+" · "+vt[v(b)],he(b),E.saint,...(E.services||[]).map(N=>{const{time:j,name:O}=xe(N),U=`${j} ${O}`.trim();return ye(N)?`${U} — отмена`:U}),...E.notes||[]].filter(Boolean).join(`
`);try{if(navigator.share)return await navigator.share({text:C});await navigator.clipboard.writeText(C),ne("Расписание скопировано")}catch(N){N.name!=="AbortError"&&window.prompt("Скопируйте расписание",C)}}function we(b,E=!1){if(b<1||b>g())return;s=b,Z();const C=E?f.querySelector(`.pc-head button[data-d="${b}"]:not([disabled])`)||f.querySelector(".pc-head button:not([disabled])"):f.querySelector(`.pc-grid [data-d="${b}"]`);C==null||C.focus({preventScroll:!0})}r.addEventListener("click",b=>{var j,O,U,V;const E=b.target.closest("button[data-act]");if(!E||E.disabled)return;const{act:C,d:N}=E.dataset;switch(C){case"today":return o.year=ue().getUTCFullYear(),o.month=ue().getUTCMonth(),u==="days"&&(u="month"),z(0,ue().getUTCDate());case"next":return z(1);case"prev":return z(-1);case"retry":return z();case"export":return Y();case"save":return L(+N,E);case"share":return gt(+N);case"goto":return o.year=Number(E.dataset.y),o.month=Number(E.dataset.m),z(0,Number(E.dataset.d));case"day":return we(+N,!!E.closest(".pc-head"));case"back7":return we(Math.max(1,s-7));case"next7":return we(Math.min(g(),s+7));case"week":d=!d;break;case"all":c=!c;break;case"days":case"month":u=C;try{localStorage.setItem("parish.view",u)}catch{}u==="days"&&$()&&!((j=i==null?void 0:i.days)!=null&&j[s])&&(s=w()||$()),u==="days"&&$()&&((O=i==null?void 0:i.days)!=null&&O[s])&&(c=!m().filter(K=>T(K,i.days[K].services)).slice(0,5).includes(s))}Z(),C==="days"&&((U=f.querySelector(`[data-date="${s}"]`))==null||U.scrollIntoView({block:"nearest"})),C==="all"&&r.scrollIntoView({block:"start"}),C==="week"&&((V=f.querySelector(".pc-collapse"))==null||V.focus({preventScroll:!0}))});let me;f.addEventListener("touchstart",b=>{me=b.touches.length===1&&b.target.closest("aside")&&!b.target.closest("button")?b.touches[0]:null},{passive:!0}),f.addEventListener("touchend",b=>{if(!me)return;const E=b.changedTouches[0],C=E.clientX-me.clientX,N=E.clientY-me.clientY;me=null,Math.abs(C)>Math.max(55,Math.abs(N)*1.5)&&we(s-Math.sign(C))}),(Ge=(We=window.matchMedia)==null?void 0:(ge=We.call(window,"(max-width: 767px)")).addEventListener)==null||Ge.call(ge,"change",()=>{u==="month"&&i&&Z()});const ke=await I();o.year=ke.year,o.month=ke.month,await z()}const Os={candle:`<path d="M40 9v-5M27 14l-4-4M53 14l4-4M25 25h-6M55 25h6"/>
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
 <path fill="var(--gold)" d="m40 23 3.8 7.7 8.5 1.2-6.2 6 1.5 8.4-7.6-4-7.6 4 1.5-8.4-6.2-6 8.5-1.2Z"/>`},Hs=Object.fromEntries(Object.entries(Os).map(([e,t])=>[e,`<svg viewBox="0 0 80 80" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${t}</svg>`])),X=e=>Array.isArray(e)?e:[],ft=e=>typeof e=="string"?e.trim():"",re=(e,t,n)=>{const a=document.createElement(e);return t&&(a.textContent=t),n&&(a.className=n),a},P=(e,t,n)=>{ft(t)&&e.append(re("p",t,n))},Ue=(e,t)=>{ft(t)&&e.append(re("h3",t))};function tn(e,t,n){const a=re("details");return a.append(re("summary",t)),a.addEventListener("toggle",()=>{a.open&&!a.dataset.loaded&&(a.dataset.loaded="1",n(a))}),e.append(a),a}function Ya(e,t,n){try{const a=new URL(t);if(!["https:","http:"].includes(a.protocol))return;const r=re("a",n||"Источник","lit-ref");r.href=a.href,r.target="_blank",r.rel="noopener noreferrer",e.append(r)}catch{}}function It(e){return/^\d{4}-\d{2}-\d{2}$/.test(e||"")?new Date(e+"T12:00:00").toLocaleDateString("ru-RU",{day:"numeric",month:"long"}):""}function Ps(e,t,n){var o,i,s,l;Ue(e,(o=t.day)==null?void 0:o.name),P(e,It(t.churchDate)?It(t.churchDate)+" по старому стилю":"","lit-note"),n!=null&&n.tone&&P(e,"Глас "+n.tone,"lit-note");const a=[(i=t.memories)==null?void 0:i.primary,...X((s=t.memories)==null?void 0:s.secondary)].filter(Boolean);if(a.length){Ue(e,"Память святых");for(const c of a)P(e,c.name)}const r=X((l=t.day)==null?void 0:l.readings);if(r.length){Ue(e,"Чтения дня");for(const c of r)tn(e,c.title||"Чтение",d=>{var u;for(const p of X(c.items)){const f=p.pericope;if(P(d,[f==null?void 0:f.textName,p.description||(f==null?void 0:f.label)].filter(Boolean).join(" · "),"lit-note"),X(f==null?void 0:f.verses).length)for(const y of f.verses)P(d,y.content);else P(d,((u=p.text)==null?void 0:u.name)||p.cite),P(d,"Полный текст в ответе календаря отсутствует.","lit-note")}})}}function js(e,t){const n=X(t.variants);for(const[r,o]of n.entries()){const i=re("details");i.open=r===0,i.append(re("summary",o.label||"Вариант устава")),P(i,o.markLabel,"lit-note"),P(i,o.fastingLabel),P(i,o.why,"lit-note");for(const s of X(o.stoyaniya)){Ue(i,[It(s.civil),s.partLabel].filter(Boolean).join(" · "));const l=X(s.services);for(const c of l){const d=typeof c=="string"?X(o.services).find(u=>u.key===c):c;P(i,d==null?void 0:d.label)}}if(!X(o.stoyaniya).length)for(const s of X(o.services))P(i,s.label);e.append(i)}const a=t.kafizmy||{};for(const[r,o]of[["matins","На утрене"],["vespers","На вечерне"],["hours","На часах"],["midnight","На полунощнице"]])X(a[r]).length&&P(e,o+": кафизмы "+a[r].join(", "),"lit-note")}function Us(e,t){for(const n of X(t)){const a=re("p");for(const r of X(n.runs))r.s==="cite"&&r.href?Ya(a,r.href,r.t):r.s==="rule"?r.label&&a.append(re("span"," ["+r.label+"]","lit-note")):ft(r.t)&&a.append(re(r.s==="b"?"strong":"span",r.t));a.childNodes.length&&e.append(a)}}function Fs(e,t){if(!t||typeof t!="object")return;const n=[t.performer,t.verse_label,t.tone?"глас "+t.tone:""].filter(Boolean).join(" · ");P(e,n,"lit-note"),P(e,t.text),t.repeat_count>1&&P(e,"Повторить: "+t.repeat_count,"lit-note"),(t.missing||!ft(t.text))&&P(e,t.missing?"Текст требует уточнения.":"Текст не предоставлен.","lit-note"),t.source_url&&Ya(e,t.source_url,t.book_label||"Источник")}function zs(e,t){for(const n of X(t)){const a=re("div",null,"lit-step");n.kind==="include"?Ue(a,n.label):P(a,n.label,"lit-step-label"),P(a,n.speaker,"lit-note"),P(a,n.condition_text,"lit-note"),P(a,n.count_hint,"lit-note"),n.optional&&P(a,"Необязательный элемент","lit-note"),P(a,n.text,n.kind==="action"?"lit-note":""),n.kind==="psalmody"&&(n.psalm_ref&&P(a,"Псалом "+n.psalm_ref),n.kafisma&&P(a,"Кафизма "+n.kafisma),P(a,"Текст псалмопения может отсутствовать в пакете.","lit-note"),P(a,n.psalmody_end));for(const r of X(n.items))Fs(a,r);n.repeat_count>1&&P(a,"Повторить: "+n.repeat_count,"lit-note"),n.kind==="text"&&!ft(n.text)&&P(a,"Текст не предоставлен.","lit-note"),a.childNodes.length&&e.append(a)}}function Vs(e,t){var n;P(e,"Уставный вариант, не расписание прихода. Тексты могут содержать пропуски и требуют сверки.","lit-note"),P(e,(n=t.ustav)==null?void 0:n.label,"lit-note");for(const a of X(t.services))tn(e,[a.label,It(a.civil),a.partLabel].filter(Boolean).join(" · "),r=>{if(a.error&&P(r,"Последование недоступно.","lit-note"),X(a.ukazaniya).length){const o=re("section");Ue(o,"Богослужебные указания"),Us(o,a.ukazaniya),r.append(o)}X(a.steps).length?tn(r,"Читать последование",o=>zs(o,a.steps)):P(r,"Текст последования отсутствует.","lit-note")})}const Ys="./data/liturgical/",A=(e,t,n)=>{const a=document.createElement(e);return t!=null&&(a.textContent=String(t)),n&&(a.className=n),a},jt=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Moscow"}).format(new Date);async function Tt(e){try{const t=await fetch(Ys+e);return t.ok?await t.json():null}catch{return null}}function nn(e,t){const n=A("a",e);return n.href=t,n.target="_blank",n.rel="noopener noreferrer",n}function Wa(e){const t=A("p",null,"lit-source");t.append(nn("Корпус «Уставные чтения» (typikon.info), CC BY 4.0","https://www.typikon.info/license")),e.append(t)}function Ws(e){const t=document.getElementById(e);if(!t)return;t.className="lit-layout";const n=A("div",null,"lit-card"),a=A("div",null,"lit-card");t.append(n,a);const r=A("input");r.type="date",r.value=jt();const o=A("div",null,"lit-controls");for(const[l,c]of[["‹",-1],["Сегодня",0],["›",1]]){const d=A("button",l);d.onclick=()=>{const u=new Date(r.value||jt());u.setUTCDate(u.getUTCDate()+c),r.value=c?u.toISOString().slice(0,10):jt(),s()},o.append(d)}n.append(A("h2","Выбор дня"),r,o,A("p","Церковный календарь не заменяет расписание прихода.","lit-source"));let i=0;async function s(){var m,w;if(!r.value)return;const l=++i,c=r.value;a.replaceChildren(A("p","Загрузка…"));const[d,u,p]=c.split("-").map(Number),[f,y,k,g]=await Promise.all([Tt("calendar/"+c+".json"),Tt("ordo/"+c+".json"),Tt("services/"+c+".json"),At(d,u-1,!0).catch(()=>null)]);if(l!==i)return;a.replaceChildren(A("h2",new Date(c+"T12:00:00").toLocaleDateString("ru-RU",{dateStyle:"full"})));const v=A("section",null,"lit-field");v.append(A("h3","В нашем храме"));const $=(m=g==null?void 0:g.days)==null?void 0:m[p];for(const S of($==null?void 0:$.services)||[])v.append(A("p",S));(w=$==null?void 0:$.services)!=null&&w.length||v.append(A("p","Нет опубликованных сведений на эту дату.")),a.append(v);for(const[S,h]of[["Церковный день",f],["Уставные сведения (предварительно)",y],["Последования (предварительно)",k]]){const M=A("details");M.open=S==="Церковный день",M.append(A("summary",S)),h?h===f?Ps(M,f,y):h===y?js(M,y):Vs(M,k):M.append(A("p","Данные ещё не загружены.")),a.append(M)}a.append(nn("Официальные богослужебные указания","https://patriarchia.ru/bu/"+c),A("p"),nn("Святые дня на Азбуке","https://azbyka.ru/days/"+c)),Wa(a)}r.onchange=s,s()}const wt=[{id:"daily",title:"Ежедневные молитвы",icon:"candle",unit:["молитва","молитвы","молитв"],split:!0,files:[["utrennie","Утренние молитвы"],["na-son","Вечерние молитвы"]]},{id:"communion",title:"Святое Причащение",icon:"chalice",unit:["молитва","молитвы","молитв"],split:!0,files:[["ko-prichashcheniyu","Последование ко Причащению"],["blagodarstvennye","Благодарственные молитвы"]]},{id:"psaltir",title:"Псалтирь",icon:"book",unit:["кафизма","кафизмы","кафизм"],split:!1,files:Array.from({length:20},(e,t)=>["psaltir-kafizma-"+(t+1),"Кафизма "+(t+1)])}],Be="favorites",Yn="xpam-prayer-item-favorites",Oe=e=>String(e!=null?e:"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/ё/g,"е"),Wn=(e,t,n,a)=>{const r=e%10,o=e%100;return r===1&&o!==11?t:r>=2&&r<=4&&(o<10||o>=20)?n:a};function Gs(e){const t=[],n=[];let a=null;for(const r of e){const o=r.label||null;o?a&&a.label===o?a.rows.push(r):(a={label:o,rows:[r]},t.push(a)):a?a.rows.push(r):n.push(r)}return n.length&&(t.length?t[0].rows.unshift(...n):t.push({label:"Начало",rows:n})),t}function Ks(e){const t=document.getElementById(e);if(!t)return;t.className="prayer-book",t.replaceChildren();let n=[];try{const x=JSON.parse(localStorage.getItem(Yn)||"[]");Array.isArray(x)&&(n=x.filter(R=>typeof R=="string"))}catch{}const a=new Map,r=x=>(a.has(x)||a.set(x,Tt("prayers/"+x+".json")),a.get(x));let o=null;const i=()=>(o||(o=(async()=>{const x=[],R=wt.flatMap(q=>q.files.map(([H])=>H));await Promise.all(Array.from({length:4},async()=>{for(;R.length;)await r(R.shift())}));for(const q of wt)for(const[H,W]of q.files){const B=await r(H),F=Array.isArray(B==null?void 0:B.rows)?B.rows:[];q.split?Gs(F).forEach((Q,$e)=>{x.push({key:H+"#"+$e,file:H,groupId:q.id,title:Q.label,source:W,rows:Q.rows})}):x.push({key:H,file:H,groupId:q.id,title:W,source:q.title,rows:F})}return x})()),o);let s="catalog",l="",c=[],d=0,u="",p=null,f="",y="group",k=[],g=null,v=0,$=0;const m=()=>t.scrollIntoView({block:"start"}),w=A("section",null,"lit-card prayer-view prayer-catalog"),S=A("input");S.type="search",S.placeholder="Название или слова молитвы",S.setAttribute("aria-label","Поиск молитв");const h=A("div",null,"prayer-search-row");h.append(S);const M=A("div",null,"prayer-tiles"),I=A("p",null,"lit-source prayer-status"),T=A("div",null,"prayer-results");w.append(A("h2","Молитвослов"),h,M,I,T);const D=A("section",null,"lit-card prayer-view prayer-group");D.hidden=!0;const _=A("button","‹ Все группы","prayer-btn-back");_.type="button";const L=A("h2",null,"prayer-group-title"),Y=A("div",null,"prayer-list"),z=A("div",null,"prayer-periods");z.setAttribute("role","group"),z.setAttribute("aria-label","Время молитвы");let he="utrennie";D.append(_,L,z,Y);const ie=A("section",null,"lit-card prayer-view prayer-reader");ie.hidden=!0;const Ve=A("div",null,"prayer-reader-bar"),Ye=A("button","‹ Назад","prayer-btn-back");Ye.type="button";const ht=A("span",null,"prayer-reader-counter"),mt=A("div",null,"lit-controls");let le=20;try{le=Math.min(32,Math.max(16,Number(localStorage.getItem("lit-font"))||20))}catch{}const Z=A("div",null,"lit-prayer-text");Z.style.fontSize=le+"px";const gt=()=>{Z.style.fontSize=le+"px";try{localStorage.setItem("lit-font",le)}catch{}},we=A("button","А−");we.type="button",we.onclick=()=>{le=Math.max(16,le-2),gt()};const me=A("button","А+");me.type="button",me.onclick=()=>{le=Math.min(32,le+2),gt()};const ke=A("input");ke.type="checkbox",ke.checked=!0,ke.onchange=()=>Z.classList.toggle("hide-notes",!ke.checked);const We=A("label");We.append(ke," Пояснения");const ge=A("button","☆ В избранное","prayer-reader-favorite");ge.type="button",ge.onclick=()=>{u&&V(u)};const Ge=A("div",null,"prayer-reader-meta");Ge.append(ge,ht),Ve.append(Ye,Ge),mt.append(we,me,We);const b=A("div",null,"prayer-reader-nav"),E=A("button","‹ Предыдущая");E.type="button",E.onclick=()=>Se(-1);const C=A("button","Следующая ›");C.type="button",C.onclick=()=>Se(1),b.append(E,C),ie.append(Ve,mt,Z,b),t.append(w,D,ie);function N(x){s=x,w.hidden=x!=="catalog",D.hidden=x!=="group",ie.hidden=x!=="reader"}function j({id:x,title:R,icon:q,countText:H,extraClass:W}){const B=A("button",null,"prayer-tile"+(W?" "+W:""));B.type="button",B.dataset.group=x;const F=A("span",null,"prayer-tile-icon");F.innerHTML=Hs[q]||"";const Q=A("span",null,"prayer-tile-body");return Q.append(A("span",R,"prayer-tile-title"),A("span",H||"","prayer-tile-count")),B.append(F,Q),B.onclick=()=>oe(x),B}function O(){M.replaceChildren();for(const R of wt){const q=g?g[R.id]:null,H=q==null?"":q+" "+Wn(q,R.unit[0],R.unit[1],R.unit[2]);M.append(j({id:R.id,title:R.title,icon:R.icon,countText:H}))}const x=n.length;M.append(j({id:Be,title:"Избранное",icon:"star",countText:x?x+" "+Wn(x,"молитва","молитвы","молитв"):"пока пусто",extraClass:"prayer-tile--favorites"}))}function U(x,R){const q=n.includes(x),H=A("button",q?"★":"☆","prayer-favorite");return H.type="button",H.setAttribute("aria-label",(q?"Убрать из избранного: ":"В избранное: ")+R),H.setAttribute("aria-pressed",String(q)),H.onclick=()=>V(x),H}function V(x){n=n.includes(x)?n.filter(R=>R!==x):[...n,x];try{localStorage.setItem(Yn,JSON.stringify(n))}catch{I.textContent="Не удалось сохранить избранное на устройстве."}K()}function K(){s==="catalog"?S.value.trim()?En(S.value):O():s==="group"?(l===Be&&(c=c.filter(x=>n.includes(x.key))),_e()):s==="reader"&&Ke()}async function oe(x){var H;l=x,z.hidden=x!=="daily",z.replaceChildren(),L.textContent=x===Be?"Избранное":((H=wt.find(W=>W.id===x))==null?void 0:H.title)||"",N("group"),m(),Y.replaceChildren(A("p","Загрузка…","prayer-empty"));const R=++$,q=await i();if(R===$){if(x==="daily"){const W=B=>{he=B;for(const F of z.children)F.setAttribute("aria-pressed",String(F.dataset.file===B));c=q.filter(F=>F.file===B),_e()};for(const[B,F]of[["utrennie","Утренние"],["na-son","Вечерние"]]){const Q=A("button",F);Q.type="button",Q.dataset.file=B,Q.onclick=()=>W(B),z.append(Q)}W(he);return}x===Be?c=q.filter(W=>n.includes(W.key)).sort((W,B)=>W.title.localeCompare(B.title,"ru")):c=q.filter(W=>W.groupId===x),_e()}}function _e(){if(Y.replaceChildren(),!c.length){Y.append(A("p",l===Be?"Добавьте молитвы звёздочкой — они появятся здесь.":"Пока нет молитв.","prayer-empty"));return}c.forEach((x,R)=>{const q=A("div",null,"prayer-row"),H=A("button",null,"prayer-entry");H.type="button",H.append(A("span",x.title,"prayer-entry-title")),l!=="daily"&&H.append(A("small",x.source)),H.onclick=()=>ce(R,"group"),q.append(H,U(x.key,x.title)),Y.append(q)})}function ce(x,R="group",q=""){c.length&&(d=(x%c.length+c.length)%c.length,p=c[d],u=p.key,y=R,f=q,N("reader"),m(),qe(p))}function Se(x){c.length<=1||(d=(d+x+c.length)%c.length,p=c[d],u=p.key,m(),qe(p))}function Ke(){const x=c.length;ht.textContent=x?d+1+" / "+x:"",b.hidden=x<=1;const R=n.includes(u);ge.hidden=!u,ge.textContent=R?"★ В избранном":"☆ В избранное",ge.setAttribute("aria-pressed",String(R))}function qe(x){Ke();const R=f;Z.replaceChildren(A("h2",x.title));let q=x.title,H=null;const W=x.rows||[];W.length||Z.append(A("p","Текст пока не загружен."));for(const B of W){const F=B.label||null;F&&F!==q&&Z.append(A("h3",F)),F&&(q=F);const Q=[[B.lead,""],[B.note,"lit-note"],[B.text,""],[B.repeatCount>1?"Повторить: "+B.repeatCount:null,"lit-note"],[B.poklon,"lit-note"]];for(const[$e,Le]of Q){if(!$e)continue;const Ee=A("p",$e,Le);R&&Oe($e).includes(R)&&(Ee.classList.add("prayer-match"),H||(H=Ee)),Z.append(Ee)}}Wa(Z),H&&H.scrollIntoView({block:"center"})}_.onclick=()=>{v++,S.value="",k=[],T.replaceChildren(),I.textContent="",M.hidden=!1,O(),N("catalog"),m()},Ye.onclick=()=>{y==="search"?N("catalog"):(l===Be&&(c=c.filter(x=>n.includes(x.key))),_e(),N("group")),m()};function lr(x,R){c=k.slice();const q=c.findIndex(H=>H.key===x.key);l="",ce(q>=0?q:0,"search",R)}async function En(x){const R=Oe(String(x||"").trim()),q=++v;if(T.replaceChildren(),I.textContent="",!R){k=[],M.hidden=!1,O();return}M.hidden=!0,I.textContent="Поиск по текстам…";const H=await i();if(q!==v)return;const W=H.filter(B=>Oe(B.title).includes(R)||Oe(B.source).includes(R)||(B.rows||[]).some(F=>[F.label,F.lead,F.text,F.note].some(Q=>Oe(Q).includes(R))));k=W,I.textContent=W.length?"Найдено: "+W.length:"Ничего не найдено";for(const B of W){const F=(B.rows||[]).find(Ee=>[Ee.label,Ee.lead,Ee.text,Ee.note].some(cr=>Oe(cr).includes(R))),Q=F?String(F.text||F.label||F.note||F.lead||"").slice(0,150):"",$e=A("div",null,"prayer-row"),Le=A("button",null,"prayer-entry");Le.type="button",Le.append(A("span",B.title,"prayer-entry-title"),A("small",B.source)),Q&&Le.append(A("small",Q)),Le.onclick=()=>lr(B,R),$e.append(Le,U(B.key,B.title)),T.append($e)}}let xn;S.oninput=()=>{clearTimeout(xn),v++,xn=setTimeout(()=>En(S.value),180)};let Xe=null,yt=null;ie.addEventListener("touchstart",x=>{x.touches.length===1&&(Xe=x.touches[0].clientX,yt=x.touches[0].clientY)},{passive:!0}),ie.addEventListener("touchcancel",()=>{Xe=yt=null}),ie.addEventListener("touchend",x=>{if(Xe===null)return;const R=x.changedTouches[0],q=R.clientX-Xe,H=R.clientY-yt;Xe=yt=null,!(Math.abs(q)<50||Math.abs(q)<=Math.abs(H))&&Se(q<0?1:-1)},{passive:!0}),document.addEventListener("keydown",x=>{if(s!=="reader"||!t.closest(".page-view.active"))return;const R=x.target&&x.target.tagName;R==="INPUT"||R==="TEXTAREA"||R==="SELECT"||(x.key==="ArrowLeft"?(x.preventDefault(),Se(-1)):x.key==="ArrowRight"&&(x.preventDefault(),Se(1)))}),O(),N("catalog"),i().then(x=>{const R={};for(const q of x)R[q.groupId]=(R[q.groupId]||0)+1;g=R,s==="catalog"&&O()}).catch(()=>{})}const Xs=[{key:"prayers",label:"Молитвослов",ready:!0}],Je=(e,t,n)=>{const a=document.createElement(e);return t&&(a.className=t),n&&(a.textContent=n),a};function Qs(e){const t=document.getElementById(e);if(!t)return;t.className="readings",t.replaceChildren();const n=Xs.filter(l=>l.ready),a=Je("div","readings-panels"),r={},o={},i=Je("div","readings-tabs");i.setAttribute("role","group"),i.setAttribute("aria-label","Разделы чтений");for(const l of n){const c=Je("div","readings-panel");if(c.dataset.key=l.key,l.key==="prayers"){const d=Je("div");d.id="prayer-root",c.append(d)}if(a.append(c),o[l.key]=c,n.length>1){const d=Je("button","readings-tab",l.label);d.type="button",d.addEventListener("click",()=>s(l.key)),i.append(d),r[l.key]=d}}function s(l){for(const c of Object.keys(o)){o[c].hidden=c!==l;const d=r[c];if(d){const u=c===l;d.classList.toggle("selected",u),d.setAttribute("aria-pressed",String(u))}}}n.length>1?(t.append(i),s(n[0].key)):n.length===1&&(o[n[0].key].hidden=!1),t.append(a),Ks("prayer-root")}async function Zs(e){const t=document.getElementById(e);if(!t)return;let n="v0.0.0";try{const s=await fetch("./sw.js");if(s.ok){const c=(await s.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);c&&c[1]&&(n=c[1])}}catch(s){console.warn("Не удалось получить версию из sw.js",s)}const a="toprotor@protonmail.com",r=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),i=`mailto:${a}?subject=${r}&body=${o}`;t.innerHTML=`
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
    `,t.querySelectorAll("[data-footer-vk]").forEach(s=>{s.appendChild(Sa("./assets/icons/contacts-icons.svg","icon-vk"))})}const Js={"1993-1994":"Освящение места",1999:"Первое здание","2004-2006":"Расширение",2009:"Наши дни"},Gn=50;async function ei(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка истории…</p>';const t=await kr(),n=e.dataset.tab;if(!(n&&n!=="history")){if(!t.length){e.innerHTML='<p class="history-empty">История храма скоро появится.</p>';return}e.innerHTML=`
        <div class="history-stages">
            <div class="history-stage-tabs" role="group" aria-label="Периоды истории храма">
                ${t.map((a,r)=>{const o=Js[a.id]||"";return`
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
                        ${ni(a)}
                    </div>
                </div>
            `).join("")}
            <div class="history-stage-nav" role="group" aria-label="Переключение периодов истории">
                <button type="button" class="history-stage-nav-btn" data-stage-nav="prev">← Предыдущий</button>
                <button type="button" class="history-stage-nav-btn" data-stage-nav="next">Следующий →</button>
            </div>
        </div>
    `,ti(e),e.querySelectorAll(".history-period-media img").forEach(a=>{a.addEventListener("error",()=>{const r=a.closest(".history-period"),o=a.closest(".history-period-media");o&&o.remove(),r&&r.classList.add("history-period--no-media")})})}}function ti(e){const t=[...e.querySelectorAll(".history-stage-chip")],n=[...e.querySelectorAll(".history-stage-panel")];if(!t.length||!n.length)return;const a=e.querySelector('[data-stage-nav="prev"]'),r=e.querySelector('[data-stage-nav="next"]');let o=Math.max(0,t.findIndex(s=>s.classList.contains("active")));const i=s=>{if(s<0||s>=n.length)return;o=s,t.forEach((c,d)=>{const u=d===s;c.classList.toggle("active",u),c.setAttribute("aria-pressed",u?"true":"false")}),n.forEach((c,d)=>{c.hidden=d!==s}),a&&(a.disabled=s===0),r&&(r.disabled=s===n.length-1);const l=t[s];l&&l.scrollIntoView&&l.scrollIntoView({behavior:"smooth",inline:"center",block:"nearest"})};t.forEach((s,l)=>{s.addEventListener("click",()=>i(l))}),a&&a.addEventListener("click",()=>i(o-1)),r&&r.addEventListener("click",()=>i(o+1)),a&&(a.disabled=o===0),r&&(r.disabled=o===n.length-1),n.forEach(s=>{let l=null,c=null;s.addEventListener("touchstart",d=>{if(d.touches.length!==1){l=null,c=null;return}l=d.touches[0].clientX,c=d.touches[0].clientY},{passive:!0}),s.addEventListener("touchend",d=>{if(l===null)return;const u=d.changedTouches&&d.changedTouches[0],p=u?u.clientX-l:0,f=u?u.clientY-c:0;l=null,c=null,!(Math.abs(f)>Math.abs(p))&&(p<=-Gn?i(o+1):p>=Gn&&i(o-1))},{passive:!0}),s.addEventListener("touchcancel",()=>{l=null,c=null},{passive:!0})})}function ni(e){const t=!!(e.image&&!e.placeholder),n=t?`<div class="history-period-media">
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
    `}async function ai(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await xr(),n=e.dataset.tab;if(n&&n!=="rector")return;const a=Array.isArray(t)?t.find(o=>/настоятел/i.test(o.role||""))||t[0]:null;if(!a){e.innerHTML='<p class="history-empty">Информация о настоятеле скоро появится.</p>';return}e.innerHTML=`
        <article class="rector-card">
            ${ri(a)}
            <div class="rector-body">
                ${a.role?`<div class="rector-role">${a.role}</div>`:""}
                <h3 class="rector-name">${a.name||""}</h3>
                ${a.description?`<p class="rector-desc">${a.description}</p>`:""}
                ${oi(a)}
            </div>
        </article>
    `;const r=e.querySelector(".rector-photo img");r&&r.addEventListener("error",()=>{const o=document.createElement("div");o.className="rector-photo rector-photo--placeholder",o.textContent="✥";const i=r.closest(".rector-photo");i&&i.replaceWith(o)})}function ri(e){return e.placeholder||!e.photo?'<div class="rector-photo rector-photo--placeholder">✥</div>':`<div class="rector-photo"><img src="${e.photo}" alt="${e.name||""}" loading="lazy"></div>`}function oi(e){const t=[];e.education&&t.push(["Духовное образование",e.education]),e.ordination&&t.push(["Дата рукоположения",e.ordination]),e.birthday&&t.push(["День рождения",e.birthday]),e.nameDay&&t.push(["День тезоименитства",e.nameDay]);const n=Array.isArray(e.awards)&&e.awards.length?`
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
    `}async function si(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await Sr(),n=e.dataset.tab;if(n&&n!=="hierarchy")return;if(!t||!t.length){e.innerHTML='<p class="church-tab-stub">Информация об иерархии скоро появится.</p>';return}const a=[...t].sort((r,o)=>(r.level||0)-(o.level||0));e.innerHTML=`
        <ol class="hierarchy-chain">
            ${a.map(li).join("")}
        </ol>
    `,e.querySelectorAll(".hierarchy-step-photo img").forEach(r=>{r.addEventListener("error",()=>{const o=r.closest(".hierarchy-step-photo");o&&o.remove()})})}function ii(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}function li(e){const t=ii(e.image),n=t?`<div class="hierarchy-step-photo">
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
    `}async function ci(e){if(!e)return;e.innerHTML='<p class="history-empty">Загрузка…</p>';const t=await $r(),n=e.dataset.tab;if(n&&n!=="patron")return;const a=t&&Array.isArray(t.life)?t.life.filter(Boolean):[],r=t&&Array.isArray(t.links)?t.links.filter(i=>i&&i.url):[];if(!t||!t.title&&!a.length){e.innerHTML='<p class="church-tab-stub">Информация о покровителе храма скоро появится.</p>';return}const o=di(t.image);e.innerHTML=`
        <article class="patron">
            ${o?`
            <div class="patron-media">
                <img src="${o}" alt="${t.title||""}" loading="lazy">
            </div>`:""}
            <div class="patron-body">
                ${t.title?`<h2 class="patron-title">${t.title}</h2>`:""}
                ${t.subtitle?`<p class="patron-subtitle">${t.subtitle}</p>`:""}
                ${a.length?`<div class="patron-life">${a.map(i=>`<p>${i}</p>`).join("")}</div>`:""}
                ${t.prayer?`<blockquote class="patron-prayer">${t.prayer}</blockquote>`:""}
                ${r.length?`
                <div class="patron-links">
                    ${r.map(i=>`<a class="patron-link" href="${i.url}" target="_blank" rel="noopener">${i.label||i.url}</a>`).join("")}
                </div>`:""}
            </div>
        </article>
    `,e.querySelectorAll(".patron-media img").forEach(i=>{const s=()=>{const l=i.closest(".patron-media");l&&l.remove()};if(i.complete&&i.naturalWidth===0){s();return}i.addEventListener("error",s)})}function di(e){return e?/^(https?:)?\/\//i.test(e)?e:`./${e.replace(/^\.?\//,"")}`:""}const ui=[{section:"history",title:"История",desc:"Летопись прихода: от освящения места до современного вида храма.",image:"./images/about/hub/history.jpg",alt:"История храма"},{section:"rector",title:"Настоятель",desc:"Биография и служение",image:"./images/about/hub/rector.jpg",alt:"Настоятель храма"},{section:"hierarchy",title:"Иерархия",desc:"Церковная вертикаль: от Патриарха до благочиния.",image:"./images/about/hub/hierarchy.jpg",alt:"Церковная иерархия"},{section:"patron",title:"вмч. Георгий",desc:"Житие, молитва и почитание небесного покровителя храма.",image:"./images/about/hub/patron.jpg",alt:"Великомученик Георгий Победоносец",modifier:"church-hub-card--patron"}],fi={history:ei,rector:ai,hierarchy:si,patron:ci};function pi(e="church-root"){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="church-hub">
            ${ui.map(l=>`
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
    `;const n=t.querySelector(".church-hub"),a=t.querySelector(".church-screen"),r=t.querySelector(".church-screen-content"),o=t.querySelector(".church-back-btn");t.querySelectorAll(".church-hub-media img").forEach(l=>{const c=()=>{const d=l.closest(".church-hub-media");d&&d.remove()};if(l.complete&&l.naturalWidth===0){c();return}l.addEventListener("error",c)});const i=()=>{a.hidden=!0,n.hidden=!1,delete r.dataset.tab,r.innerHTML="",window.scrollTo({top:0,behavior:"smooth"})},s=l=>{const c=fi[l];c&&(n.hidden=!0,a.hidden=!1,r.dataset.tab=l,r.innerHTML="",c(r),window.scrollTo({top:0,behavior:"smooth"}))};t.querySelectorAll(".church-hub-card").forEach(l=>{l.addEventListener("click",()=>s(l.dataset.section))}),o.addEventListener("click",i)}async function hi(e){const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([ln(),ba()]);n&&n.requisites&&n.requisites.organization&&String(n.requisites.organization);const r=a&&a.schedule_info,o=r&&r.title?String(r.title):"",i=r&&Array.isArray(r.items)?r.items.filter(l=>l&&(l.name||l.time)):[];o&&i.length&&`${o}${i.map(l=>{const c=l.name?`<strong>${l.name}</strong>`:"",d=l.time?String(l.time):"";return`<li class="church-schedule-item">${c}${c&&d?" — ":""}${d}</li>`}).join("")}`;const s=new URL("./images/common/hero.jpg",document.baseURI).href;t.innerHTML=`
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
      
    `}function mi(e){const t=e&&e.virtual_tour&&typeof e.virtual_tour=="object"?e.virtual_tour:{};let n=Array.isArray(t.links)?t.links:[];!n.length&&e&&typeof e.virtual_tour_url=="string"&&(n=[{label:"Открыть 3D-тур",url:e.virtual_tour_url}]);const a=n.filter(r=>r&&typeof r.url=="string"&&r.url.trim()).map(r=>({label:typeof r.label=="string"&&r.label.trim()?r.label.trim():"Открыть 3D-тур",url:r.url.trim()}));return a.length?{title:typeof t.title=="string"&&t.title.trim()?t.title.trim():"Виртуальный 3D-тур",description:typeof t.description=="string"?t.description.trim():"Посмотрите храм и территорию изнутри — панорама Google Maps.",links:a}:null}async function gi(e){var _;const t=document.getElementById(e);if(!t)return;const[n,a]=await Promise.all([ln(),ba()]);if(!n){t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const r=n.working_hours.map(L=>`<li>${L}</li>`).join(""),o=a&&a.schedule_info,i=o&&o.title?String(o.title):"",s=o&&Array.isArray(o.items)?o.items.filter(L=>L&&(L.name||L.time)):[],l=i&&s.length?`<div class="contacts-schedule-info">
                <h3 class="contacts-schedule-title">${i}</h3>
                <ul class="contacts-schedule-list">
                    ${s.map(L=>{const Y=L.name?`<strong>${L.name}</strong>`:"",z=L.time?String(L.time):"";return`<li class="contacts-schedule-item">${Y}${Y&&z?" — ":""}${z}</li>`}).join("")}
                </ul>
            </div>`:"",c="55.828678, 38.201837",[d,u]=c.split(",").map(L=>L.trim()),p=`https://yandex.ru/map-widget/v1/?ll=${u}%2C${d}&z=16&pt=${u},${d}&l=map`,f=[{label:"Google Maps",url:`https://www.google.com/maps/dir/?api=1&destination=${c}`},{label:"Yandex Maps",url:`https://yandex.ru/maps/?rtext=~${c}&rtt=auto`},{label:"2ГИС",url:`https://2gis.ru/routeSearch/rsType/car/to/${u},${d}`}],y=mi(n),k=`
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
                    ${f.map(L=>`
                        <a href="${L.url}" target="_blank" rel="noopener" class="route-option">
                            ${L.label}
                        </a>`).join("")}
                </div>
                <button type="button" class="route-sheet-close" data-close-route aria-label="Закрыть">×</button>
            </div>
        </div>`,v=y?`
        <div class="action-menu" id="tourMenu">
            <p class="action-menu-title">${y.title}</p>
            <p class="action-menu-text">${y.description}</p>
            <div class="action-options">
                ${y.links.map(L=>`<a href="${L.url}" target="_blank" rel="noopener" class="action-option">${L.label}</a>`).join("")}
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
    `;const $="./assets/icons/contacts-icons.svg",m=document.getElementById("social-vk");m&&m.appendChild(Sa($,"icon-vk","icon-social-small"));const w=t.querySelector(".contacts-actions"),S=Array.from(t.querySelectorAll(".action-btn")),h=(L=null)=>{S.forEach(Y=>{if(Y===L)return;const z=document.getElementById(Y.getAttribute("aria-controls"));z&&z.classList.remove("open"),Y.classList.remove("is-open"),Y.setAttribute("aria-expanded","false")})};S.forEach(L=>{const Y=document.getElementById(L.getAttribute("aria-controls"));Y&&L.addEventListener("click",z=>{z.stopPropagation();const he=!Y.classList.contains("open");h(L),Y.classList.toggle("open",he),L.classList.toggle("is-open",he),L.setAttribute("aria-expanded",String(he))})}),w&&document.addEventListener("click",L=>{w.contains(L.target)||h()}),document.addEventListener("keydown",L=>{L.key==="Escape"&&h()});const M=t.querySelector("#routeBtn"),I=t.querySelector("#routeSheet"),T=()=>{I&&(I.hidden=!1,requestAnimationFrame(()=>I.classList.add("open")),M&&M.setAttribute("aria-expanded","true"),document.body.classList.add("route-sheet-open"))},D=()=>{I&&(I.classList.remove("open"),M&&M.setAttribute("aria-expanded","false"),document.body.classList.remove("route-sheet-open"),setTimeout(()=>{I&&!I.classList.contains("open")&&(I.hidden=!0)},250))};M==null||M.addEventListener("click",L=>{L.stopPropagation(),T()}),t.querySelectorAll("[data-close-route]").forEach(L=>{L.addEventListener("click",D)}),document.addEventListener("keydown",L=>{L.key==="Escape"&&I&&!I.hidden&&D()})}const Nt="install_prompt_shown",yi="Храм Георгия Победоносца",bi="Храм",Ut="храм-монино.рф",Ga="./assets/icons/icon-192.png",vi="./images/common/hero.jpg",wi="Расписание богослужений, история храма, контакты и реквизиты храма великомученика Георгия Победоносца в пгт Монино. Работает без интернета.",ki=[{title:"Расписание всегда под рукой",text:"Богослужения, молебны и события прихода — на день и на месяц вперёд."},{title:"Работает без интернета",text:"После первого открытия сайт сохраняется в памяти устройства."},{title:"Как настоящее приложение",text:"Отдельное окно и иконка на экране «Домой» или рабочем столе."},{title:"Обновления сами",text:"Расписание и объявления прихода всегда актуальные."}],Si='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',$i='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.6l4.2 4.2L19 7.4" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',Ei='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v11M12 3l-4 4M12 3l4 4M7 11H5.5A1.5 1.5 0 0 0 4 12.5v6A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-6A1.5 1.5 0 0 0 18.5 11H17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';let Kn=!1,yn=!1,bn=!1,De=!1,ve=!1,Ae=null,ee=null,G=null,et=null;const tt=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Ka(e){try{return localStorage.getItem(e)}catch{return null}}function Xa(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Dt(){Xa(Nt,"true")}function vn(){return window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone===!0}function wn(){const e=String(window.navigator.userAgent||"").toLowerCase();return/iphone|ipad|ipod/.test(e)||window.navigator.platform==="MacIntel"&&window.navigator.maxTouchPoints>1?"ios":/android/.test(e)?"android":"desktop"}function xi(){const e=String(window.location.host||"");return!e||/xn--/i.test(e)||/localhost|127\.0\.0\.1|^\d+\.\d+\.\d+\.\d+/.test(e)?Ut:e}function Ti(){let e;try{e=new URLSearchParams(window.location.search)}catch{return null}if(!e.has("install"))return null;const t=String(e.get("install")||"").toLowerCase();let n=null;["1","true","on","yes"].includes(t)?n="1":["0","false","off","no"].includes(t)&&(n="0"),e.delete("install");const a=e.toString(),r=window.location.pathname+(a?`?${a}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",r)}catch{}return n}function pt(e=!1){if(!ee)return;const t=ee;ee=null,t.classList.remove("visible"),e?t.remove():setTimeout(()=>t.remove(),350)}function nt(e=!1){!e&&(!yn||ve||De||G)||ee&&document.body.contains(ee)||(bn=!0,Dt(),ee=document.createElement("div"),ee.className="install-banner",ee.setAttribute("role","region"),ee.setAttribute("aria-label","Установка приложения"),ee.innerHTML=`
        <div class="install-banner-inner">
            <img class="install-banner-icon" src="${Ga}" alt="">
            <div class="install-banner-text">
                <strong>Установите приложение «${bi}»</strong>
                <span>Расписание всегда под рукой</span>
            </div>
            <div class="install-banner-actions">
                <button type="button" class="install-banner-install">Установить</button>
                <button type="button" class="install-banner-close" aria-label="Закрыть баннер">${Si}</button>
            </div>
        </div>
    `,document.body.appendChild(ee),ee.querySelector(".install-banner-install").addEventListener("click",()=>kn()),ee.querySelector(".install-banner-close").addEventListener("click",()=>{De=!0,Dt(),pt()}),requestAnimationFrame(()=>{ee&&ee.classList.add("visible")}))}function Mi(){const e=tt(xi());return`
        <div class="install-app-card">
            <div class="install-app-head">
                <img class="install-app-icon" src="${Ga}" alt="">
                <div class="install-app-meta">
                    <span class="install-app-name">Приложение «${tt(yi)}»</span>
                    <span class="install-app-url">${e}</span>
                </div>
            </div>
            <p class="install-app-desc">${tt(wi)}</p>
            <div class="install-preview" aria-hidden="true">
                <div class="install-preview-bar">
                    <span class="install-preview-dots"><i></i><i></i><i></i></span>
                    <span class="install-preview-url">${e}</span>
                </div>
                <img class="install-preview-img" src="${vi}" alt="" loading="lazy" decoding="async">
            </div>
        </div>
    `}function Ai(){return`
        <ul class="install-features">
            ${ki.map(e=>`
                <li class="install-feature">
                    <span class="install-feature-icon" aria-hidden="true">${$i}</span>
                    <span class="install-feature-text">
                        <strong>${tt(e.title)}</strong>
                        <span>${tt(e.text)}</span>
                    </span>
                </li>
            `).join("")}
        </ul>
        <p class="install-note">Установка бесплатна и занимает несколько секунд. Приложение открывает тот же сайт — данные всегда совпадают.</p>
    `}function Li(){const e=wn();return e==="ios"?{sub:"Несколько секунд в Safari",lead:"В Safari приложение добавляется на экран «Домой» вручную:",items:[`Нажмите кнопку «Поделиться» <span class="install-inline-icon">${Ei}</span> в нижней панели Safari.`,"Пролистайте меню и выберите «На экран „Домой“».","Нажмите «Добавить» — иконка храма появится на экране «Домой»."]}:e==="android"?{sub:"Несколько секунд в меню браузера",lead:"Браузер не показывает окно установки — добавьте сайт на главный экран вручную:",items:["Откройте меню браузера (⋮ в правом верхнем углу).","Выберите «Установить приложение» или «Добавить на главный экран» — в некоторых браузерах пункт лежит в «Поделиться».","Подтвердите установку — иконка «Храм» появится на экране «Домой»."]}:{sub:"Через меню браузера",lead:"Браузер не показывает окно установки — установите сайт через его меню:",items:["Нажмите значок установки в адресной строке (справа от адреса) или откройте меню браузера (⋮).","Выберите «Установить приложение…»: в Chrome и Edge — «Установить сайт как приложение», в Яндекс Браузере — «Установить приложение».","Нажмите «Установить» — сайт откроется в отдельном окне, а иконка появится на рабочем столе."]}}function Ci(e){return`
        <p class="install-steps-lead">${e.lead}</p>
        <ol class="install-steps">
            ${e.items.map(t=>`<li>${t}</li>`).join("")}
        </ol>
    `}function Ii(e){if(e==="details"){lt("details");return}if(e==="back"){lt("intro");return}if(e==="cancel"||e==="done"){Re();return}if(e==="guide"){Re(),window.location.hash="#install";return}e==="install"&&Di()}const an=new Set;function Rt(){const e=rn();an.forEach(t=>{try{t(e)}catch{}})}function rn(){return{standalone:vn(),platform:wn(),canPrompt:!!Ae&&!ve,installed:ve}}function Ni(e){return typeof e!="function"?()=>{}:(an.add(e),()=>an.delete(e))}async function Qa(){if(!Ae)return"unavailable";const e=Ae;Ae=null;let t="dismissed";try{await e.prompt();const n=await e.userChoice;t=n&&n.outcome==="accepted"?"accepted":"dismissed"}catch{return Rt(),"unavailable"}return t==="accepted"&&(ve=!0,Dt(),Re({restoreBanner:!1}),pt(!0),ne("Устанавливаем приложение…")),Rt(),t}async function Di(){if(!Ae){lt("instructions");return}const e=await Qa();if(e==="unavailable"){lt("instructions");return}e!=="accepted"&&(De=!0,Re({restoreBanner:!1}),pt(!0))}function lt(e){if(!G)return;const t=G.querySelector(".install-dialog-title"),n=G.querySelector(".install-dialog-sub"),a=G.querySelector(".install-dialog-body"),r=G.querySelector(".install-dialog-actions");if(e==="details")t.textContent="Что даёт приложение",n.textContent="Тот же сайт, но удобнее и всегда с собой",a.innerHTML=Ai(),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="back">Назад</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;else if(e==="instructions"){const o=Li();t.textContent="Как установить",n.textContent=o.sub,a.innerHTML=Ci(o),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="guide">Инструкция с картинками</button>
            <button type="button" class="install-btn install-btn--primary" data-action="done">Понятно</button>
        `}else t.textContent="Установить приложение",n.textContent="Откройте сайт в отдельном окне — как настоящее приложение",a.innerHTML=Mi(),r.innerHTML=`
            <button type="button" class="install-btn install-btn--ghost" data-action="details">Подробнее</button>
            <button type="button" class="install-btn install-btn--primary" data-action="install">Установить</button>
            <button type="button" class="install-btn install-btn--quiet" data-action="cancel">Отмена</button>
        `;r.querySelectorAll("[data-action]").forEach(o=>{o.addEventListener("click",()=>Ii(o.dataset.action))})}function kn(){if(G)return;pt(!0),G=document.createElement("div"),G.className="modal-overlay install-modal",G.setAttribute("role","dialog"),G.setAttribute("aria-modal","true"),G.setAttribute("aria-labelledby","installDialogTitle"),G.innerHTML=`
        <div class="modal-content install-dialog">
            <div class="install-dialog-head">
                <h3 class="install-dialog-title" id="installDialogTitle">Установить приложение</h3>
                <p class="install-dialog-sub"></p>
            </div>
            <div class="install-dialog-body"></div>
            <div class="install-dialog-actions"></div>
        </div>
    `,document.body.appendChild(G),lt("intro"),G.addEventListener("click",t=>{t.target===G&&Re()}),et=t=>{t.key==="Escape"&&Re()},document.addEventListener("keydown",et),requestAnimationFrame(()=>{G&&G.classList.add("active")});const e=G.querySelector(".install-btn--primary");if(e)try{e.focus({preventScroll:!0})}catch{}}function Re({restoreBanner:e=!0}={}){if(!G)return;const t=G;G=null,et&&(document.removeEventListener("keydown",et),et=null),t.classList.remove("active"),setTimeout(()=>t.remove(),320),e&&!ve&&!De&&nt()}function Xn(e,t=12e3){const n=Date.now(),a=()=>{if(!document.getElementById("infoModal")||Date.now()-n>t){e();return}setTimeout(a,400)};setTimeout(a,700)}function Ri(){if(Kn)return;Kn=!0;const e=Ti();if(window.addEventListener("beforeinstallprompt",t=>{ve||(t.preventDefault(),Ae=t,Rt(),!bn&&!De&&Xn(()=>nt()))}),window.addEventListener("appinstalled",()=>{ve=!0,Ae=null,Dt(),Re({restoreBanner:!1}),pt(!0),ne("Приложение установлено"),Rt()}),e!=="0"&&!vn()&&!(!e&&Ka(Nt))){if(yn=!0,e==="1"){setTimeout(()=>{nt(),kn()},800);return}Xn(()=>nt())}}typeof window!="undefined"&&(window.xpamInstall={open:()=>kn(),banner:()=>{De=!1,ve=!1,yn=!0,nt(!0)},reset:()=>{Xa(Nt,null),window.location.reload()},state:()=>({standalone:vn(),platform:wn(),nativePrompt:!!Ae,bannerShown:bn,bannerDismissed:De,installed:ve,stored:Ka(Nt)})});const _i=""+new URL("ios-1-BJ2oeYGB.jpg",import.meta.url).href,qi=""+new URL("ios-2-BYsNFn5i.jpg",import.meta.url).href,Bi=""+new URL("ios-3-CJpq42W4.jpg",import.meta.url).href,Oi=""+new URL("android-1-B_HlFPeG.jpg",import.meta.url).href,Hi=""+new URL("android-2-DJ90yZy9.jpg",import.meta.url).href,Pi=""+new URL("android-3-PkZ3Vb6T.jpg",import.meta.url).href,ji=""+new URL("desktop-1-TkrOeH2k.jpg",import.meta.url).href,Ui=""+new URL("desktop-2-BLVWL3Lu.jpg",import.meta.url).href,Fi=""+new URL("desktop-3-CLpRFF98.jpg",import.meta.url).href,Ce=["ios","android","desktop"],ct={ios:{tab:"iOS",title:"Установка на iPhone и iPad",steps:[{text:"Откройте сайт храма в <b>Safari</b> и нажмите кнопку «Поделиться» в нижней панели",image:_i,alt:"Safari на iPhone: кнопка «Поделиться» в нижней панели"},{text:"Пролистайте меню и выберите пункт «На экран „Домой“»",image:qi,alt:"Меню «Поделиться»: пункт «На экран „Домой“»"},{text:"Нажмите «Добавить» — иконка храма появится на экране «Домой»",image:Bi,alt:"Окно «На экран „Домой“»: кнопка «Добавить»"}]},android:{tab:"Android",title:"Установка на Android",steps:[{text:"Откройте сайт в <b>Chrome</b> и нажмите значок «⋮» в правом верхнем углу",image:Oi,alt:"Chrome на Android: значок меню «⋮» в правом верхнем углу"},{text:"Выберите «Установить приложение» — в некоторых браузерах пункт называется «Добавить на главный экран»",image:Hi,alt:"Меню Chrome: пункт «Установить приложение»"},{text:"Подтвердите установку, нажав «Установить»",image:Pi,alt:"Окно установки: кнопка «Установить»"}]},desktop:{tab:"Компьютер",title:"Установка на компьютер",steps:[{text:"Откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке",image:ji,alt:"Адресная строка браузера: значок установки приложения"},{text:"Или откройте меню браузера «⋮» и выберите «Установить приложение…»",image:Ui,alt:"Меню браузера: пункт «Установить приложение…»"},{text:"Нажмите «Установить» — сайт откроется в отдельном окне",image:Fi,alt:"Окно установки: кнопка «Установить»"}]}};function zi(e){return Ce.map(t=>{const n=t===e;return`
            <button type="button"
                    class="install-guide-tab${n?" is-active":""}"
                    role="tab"
                    id="install-tab-${t}"
                    data-platform="${t}"
                    aria-controls="install-panel"
                    aria-selected="${n}"
                    tabindex="${n?0:-1}">${ct[t].tab}</button>
        `}).join("")}function Qn(e){const t=ct[e]||ct.desktop;return`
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
    `}function Vi(e){const t=document.getElementById(e);if(!t||t.dataset.ready==="true")return;t.dataset.ready="true";let n=rn().platform;ct[n]||(n="desktop"),t.innerHTML=`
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
                ${zi(n)}
            </div>
            <section class="install-guide-panel"
                     id="install-panel"
                     role="tabpanel"
                     aria-labelledby="install-tab-${n}">
                ${Qn(n)}
            </section>
        </div>
    `;const a=t.querySelector(".install-guide-tabs"),r=t.querySelector(".install-guide-panel"),o=t.querySelector(".install-guide-install"),i=t.querySelector(".install-guide-hint"),s=(c,{focus:d=!1}={})=>{ct[c]&&(n=c,a.querySelectorAll(".install-guide-tab").forEach(u=>{const p=u.dataset.platform===c;u.classList.toggle("is-active",p),u.setAttribute("aria-selected",String(p)),u.tabIndex=p?0:-1,p&&d&&u.focus()}),r.setAttribute("aria-labelledby",`install-tab-${c}`),r.innerHTML=Qn(c))};a.addEventListener("click",c=>{const d=c.target.closest(".install-guide-tab");d&&s(d.dataset.platform)}),a.addEventListener("keydown",c=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(c.key))return;c.preventDefault();const d=Ce.indexOf(n);let u=d;c.key==="ArrowLeft"?u=(d-1+Ce.length)%Ce.length:c.key==="ArrowRight"?u=(d+1)%Ce.length:c.key==="Home"?u=0:c.key==="End"&&(u=Ce.length-1),s(Ce[u],{focus:!0})});const l=(c=rn())=>{if(c.standalone){o.disabled=!0,o.textContent="Приложение установлено",i.textContent="Вы уже открываете сайт как приложение — всё работает.";return}if(c.installed){o.disabled=!0,o.textContent="Приложение установлено",i.textContent="Иконка «Храм» появится на экране «Домой» или рабочем столе.";return}o.disabled=!1,o.textContent="Установить приложение",c.canPrompt?i.textContent="Нажмите кнопку — браузер установит приложение за несколько секунд.":c.platform==="ios"?i.textContent="В Safari приложение добавляется на экран «Домой» вручную — шаги ниже.":c.platform==="android"?i.textContent="Браузер не показывает окно установки — добавьте сайт на главный экран, шаги ниже.":i.textContent="Браузер пока не предлагает установку — откройте сайт в Chrome, Edge или Яндекс Браузере и нажмите значок установки в адресной строке."};l(),o.addEventListener("click",async()=>{if(o.disabled)return;const c=await Qa();if(l(),c==="unavailable"){ne("Установите вручную — шаги ниже");const d=r.querySelector(".install-guide-steps");d&&d.scrollIntoView({behavior:"smooth",block:"start"})}}),Ni(l)}function Yi(e){try{const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:-9999px;opacity:0;",document.body.appendChild(t),t.focus(),t.select(),t.setSelectionRange(0,t.value.length);const n=document.execCommand("copy");return t.remove(),n}catch{return!1}}async function Wi(e){const t=String(e==null?"":e);try{if(navigator.clipboard&&typeof navigator.clipboard.writeText=="function")return await navigator.clipboard.writeText(t),!0}catch{}return Yi(t)}async function Za(e,t){const n=String(e==null?"":e),a=String(t==null?"":t);if(navigator.clipboard&&typeof navigator.clipboard.write=="function"&&typeof window.ClipboardItem=="function")try{const r=new ClipboardItem({"text/html":new Blob([n],{type:"text/html"}),"text/plain":new Blob([a],{type:"text/plain"})});return await navigator.clipboard.write([r]),!0}catch{}return Wi(a)}const Ie={text:"«Суета сует, — сказал Екклесиаст, — суета сует, всё суета!»",source:"— Еккл. 1:2",link:"https://azbyka.ru/biblia/?Eccl.1:2"},Gi="Скопировано",Zn=`
    <div class="card-actions">
        <button type="button" class="icon-btn quote-copy-btn" title="Копировать" aria-label="Копировать цитату">
            ${Ea}
        </button>
        <button type="button" class="icon-btn quote-share-btn" title="Поделиться фото" aria-label="Поделиться цитатой как фото">
            ${$a}
        </button>
    </div>`;async function Ki(e){const t=document.getElementById(e);if(!t)return;t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
            </div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;let n=null;const a=s=>{var l,c;(l=s.querySelector(".quote-copy-btn"))==null||l.addEventListener("click",()=>Xi(s,n)),(c=s.querySelector(".quote-share-btn"))==null||c.addEventListener("click",()=>Zi(s,n))},r=s=>{const l=document.getElementById("az_quote_wrap");l&&(l.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Zn}
            </div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
        `,n={isFallback:!1,data:s},a(l))},o=()=>{const s=document.getElementById("az_quote_wrap");s&&(s.innerHTML=`
            <div class="quote-head">
                <div class="quote-label">Цитата дня</div>
                ${Zn}
            </div>
            <div class="quote-text-wrapper">
                <blockquote class="quote-fallback-text">${Ie.text}</blockquote>
                <cite class="quote-fallback-source">${Ie.source}</cite>
            </div>
        `,n={isFallback:!0,data:{html:Ie.text,link:Ie.link,title:Ie.source}},a(s))};let i=null;try{i=await Ar()}catch(s){console.warn("[Quote] Цитата дня Азбуки недоступна:",s)}i&&i.html?r(i):o()}function Xi(e,t){const n=Qi(e,t),a=`<blockquote>${Jn(n.text)}</blockquote><p><em>${Jn(n.source)}</em></p>`,r=`> ${n.text}

_${n.source}_`;Za(a,r).then(o=>{ne(o?Gi:"Не удалось скопировать")})}function Qi(e,t){if(t&&t.isFallback)return{text:Ie.text,source:Ie.source};const n=e?e.querySelector(".quote-text-wrapper"):null;let a="",r="";if(n){const o=Array.from(n.children).filter(i=>(i.innerText||"").trim());o.length>=2?(a=o[0].innerText.trim(),r=o.slice(1).map(i=>i.innerText.trim()).join(" ")):a=(n.innerText||"").trim()}if(!r){const o=t&&t.data&&t.data.title;r=o&&o.trim()||"Азбука веры"}return a&&!/^[«"„]/.test(a)&&(a=`«${a}»`),{text:a,source:r}}function Jn(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}async function Zi(e,t){const n=e.querySelector(".quote-share-btn");n&&(n.disabled=!0);try{const a=Ji(e,t),r={files:[a]};if(typeof navigator.share=="function"&&(!navigator.canShare||navigator.canShare(r))){await navigator.share(r);return}const o=document.createElement("a");o.href=URL.createObjectURL(a),o.download=a.name,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(o.href),3e4),ne("Пересылка недоступна. Скачиваем фото")}catch(a){if(a.name==="AbortError")return;console.error("[Quote] Ошибка отправки фото:",a),ne("Не удалось поделиться фото")}finally{n&&(n.disabled=!1)}}function ea(e,t,n){const a=[];for(const r of t.trim().split(/\n+/)){let o="";for(const i of r.trim().split(/\s+/)){const s=o?o+" "+i:i;if(e.measureText(s).width<=n){o=s;continue}o&&a.push(o),o="";for(const l of i)o&&e.measureText(o+l).width>n&&(a.push(o),o=""),o+=l}o&&a.push(o)}return a}function Ji(e,t){const n=e.querySelector(".quote-text-wrapper"),a=n.cloneNode(!0),r=a.lastElementChild;let o="";r&&(r.matches("cite, a, small, footer")||r.querySelector("a, cite")||a.children.length>1&&r.textContent.trim().length<90)&&(o=r.textContent.trim(),r.remove()),a.querySelectorAll("br").forEach(T=>T.replaceWith(`
`)),a.querySelectorAll("p, div, blockquote").forEach(T=>T.append(`
`));let i=a.textContent.trim();i||(i=n.innerText.trim(),o=""),!o&&(t!=null&&t.data.title)&&!i.includes(t.data.title)&&(o=t.data.title.trim());const s=getComputedStyle(e),l=T=>s.getPropertyValue("--"+T).trim(),c=l("font-main")||"Georgia, serif",d="italic 54px "+c,u="bold 33px "+c,p=document.createElement("canvas"),f=p.getContext("2d"),y=1080,k=84;f.font=d;const g=ea(f,i,y-k*2);f.font=u;const v=ea(f,o,y-k*2),$=164+g.length*72,m=$+(v.length?50+v.length*46:0)+k,w=Math.min(1,8192/m);p.width=Math.ceil(y*w),p.height=Math.ceil(m*w),f.scale(w,w);const S=f.createLinearGradient(0,0,y,m);S.addColorStop(0,l("paper-2")),S.addColorStop(1,l("surface")),f.fillStyle=S,f.fillRect(0,0,y,m),f.strokeStyle=l("gold"),f.lineWidth=2,f.globalAlpha=.55,f.strokeRect(29,29,y-58,m-58),f.globalAlpha=1,f.textAlign="center",f.fillStyle=l("primary"),f.font="bold 28px "+c,f.fillText("ЦИТАТА ДНЯ",y/2,112),f.fillStyle=l("gold");for(const T of[k,y-k-300])f.fillRect(T,101,300,2);f.fillStyle=l("primary"),f.font=d,g.forEach((T,D)=>f.fillText(T,y/2,215+D*72)),v.length&&(f.fillStyle=l("gold"),f.fillRect(y/2-45,$+24,90,3),f.fillStyle=l("text"),f.font=u,v.forEach((T,D)=>f.fillText(T,y/2,$+83+D*46)));const h=p.toDataURL("image/png").split(",")[1];if(!h)throw new Error("Ошибка экспорта PNG");const M=atob(h),I=new Uint8Array(M.length);for(let T=0;T<I.length;T++)I[T]=M.charCodeAt(T);return new File([I],"цитата-дня.png",{type:"image/png"})}function el(e,t=null){if(!e)return t;const n=String(e).match(/href\s*=\s*["']([^"']+)["']/i);return n&&n[1]?n[1]:t}function Ja(e,t,n={}){if(!e||!t||!t.html)return!1;const{label:a,modifier:r="",showButton:o=!0,buttonText:i="Читать на Азбуке.ру →"}=n,s=t.link||el(t.html,null),l=o&&!!s;return e.innerHTML=`
        <div class="azbyka-widget ${r}">
            <div class="azbyka-label">${a}</div>
            <div class="azbyka-text">${t.html}</div>
            ${l?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${i}
                    </a>
                </div>`:""}
        </div>
    `,!0}function er(e,t){e&&(e.innerHTML=`
        <div class="azbyka-widget azbyka-widget--loading">
            <div class="azbyka-label">${t}</div>
            <p class="azbyka-loader">Загрузка…</p>
        </div>
    `)}function tr(e,t={}){if(!e)return;const{label:n,modifier:a="",heading:r="",text:o="",message:i="Данные Азбуки.ру сейчас недоступны — попробуйте позже.",link:s="https://azbyka.ru/",linkText:l="Перейти на Азбуку.ру →"}=t,c=!!(r||o),d=c?`
            <div class="azbyka-text azbyka-fallback">
                ${r?`<h3 class="azbyka-fallback-title">${r}</h3>`:""}
                ${o?`<p class="azbyka-fallback-text">${o}</p>`:""}
            </div>`:`<p class="azbyka-empty">${i}</p>`,u=["azbyka-widget",c?"":"azbyka-widget--empty",a].filter(Boolean).join(" ");e.innerHTML=`
        <div class="${u}">
            <div class="azbyka-label">${n}</div>
            ${d}
            ${s?`
                <div class="azbyka-actions">
                    <a href="${s}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${l}
                    </a>
                </div>`:""}
        </div>
    `}const Ft="Вопрос дня",ta={heading:"Что значит «нести свой крест»?",text:"Крест — это символ жертвенной любви и следования за Христом."};async function tl(e){const t=document.getElementById(e);if(!t)return;er(t,Ft);let n=null;try{n=await Lr()}catch(a){console.warn("[Question] Вопрос дня Азбуки недоступен:",a)}if(!n){tr(t,{label:Ft,modifier:"azbyka-question",heading:ta.heading,text:ta.text});return}Ja(t,n,{label:Ft,modifier:"azbyka-question",buttonText:"Читать ответ →"})}const zt="Термин дня",na={heading:"Патриарх",text:"Высший духовный сан в Православной Церкви, глава Поместной Церкви."};async function nl(e){const t=document.getElementById(e);if(!t)return;er(t,zt);let n=null;try{n=await Cr()}catch(a){console.warn("[Term] Термин дня Азбуки недоступен:",a)}if(!n){tr(t,{label:zt,modifier:"azbyka-term",heading:na.heading,text:na.text});return}Ja(t,n,{label:zt,modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"})}const al="https://azbyka.ru/days/widgets/presentations.json",Sn="Святые дня",rl=12e3;async function ol(e){const t=document.getElementById(e);if(t){t.innerHTML=`
        <div class="azbyka-label">${Sn}</div>
        <p class="azbyka-loader">Загрузка…</p>
    `;try{const n=await sl(rl),a=n&&typeof n.presentations=="string"?n.presentations.trim():"";if(!a)throw new Error("Пустой ответ");il(t,n.imgs,a)}catch(n){console.warn("[Saints] Виджет «Святые дня» Азбуки недоступен:",n),ll(t)}}}async function sl(e){const t=new AbortController,n=setTimeout(()=>t.abort(),e);try{const a=new URLSearchParams({image:"1",prevNextLinks:"0"}),r=await fetch(`${al}?${a.toString()}`,{signal:t.signal,headers:{Accept:"application/json"}});if(!r.ok)throw new Error(`HTTP ${r.status}`);return await r.json()}finally{clearTimeout(n)}}function il(e,t,n){const a=Array.isArray(t)?t.filter(Boolean):[],r=a.length?a[Math.floor(Math.random()*a.length)]:"";e.innerHTML=`
        <div class="azbyka-label">${Sn}</div>
        <div class="azbyka-saints-body">
            ${r?`<div class="days-image">${r}</div>`:""}
            ${n}
        </div>
    `,e.querySelectorAll("a[href]").forEach(o=>{o.target||(o.target="_blank",o.rel="noopener noreferrer")}),e.querySelectorAll(".days-image img").forEach(o=>{if(o.style.width="",o.style.height="",o.style.maxWidth="",o.removeAttribute("width"),o.removeAttribute("height"),!o.alt){const i=o.closest("a");o.alt=i&&i.title||"Икона святого дня"}o.loading="lazy",o.decoding="async"})}function ll(e){e.innerHTML=`
        <div class="azbyka-label">${Sn}</div>
        <p class="azbyka-empty">Святые дня сейчас недоступны — Азбука.ру не отвечает.</p>
        <div class="azbyka-actions">
            <a href="https://azbyka.ru/days/" target="_blank" rel="noopener" class="azbyka-btn">
                Открыть календарь на Азбуке.ру →
            </a>
        </div>
    `}function cl(e){return e>=48&&e<=57?e-22:e>=65&&e<=90?e-65:e>=97&&e<=122?e-97:-1}function dl(e,t,n){let l=0;for(e=Math.floor(n?e/700:e/2),e+=Math.floor(e/t);e>Math.floor(910/2);)e=Math.floor(e/35),l+=36;return Math.floor(l+36*e/(e+38))}function ul(e){const i=[],s=e.length;let l=0,c=128,d=72,u=e.lastIndexOf("-");u<0&&(u=0);for(let p=0;p<u;p++){const f=e.charCodeAt(p);if(f>=128)throw new Error("bad punycode");i.push(f)}for(let p=u>0?u+1:0;p<s;){const f=l;let y=1;for(let g=36;;g+=36){if(p>=s)throw new Error("bad punycode");const v=cl(e.charCodeAt(p++));if(v<0)throw new Error("bad punycode digit");l+=v*y;const $=g<=d?1:g>=d+26?26:g-d;if(v<$)break;y*=36-$}const k=i.length+1;d=dl(l-f,k,f===0),c+=Math.floor(l/k),l%=k,i.splice(l,0,c),l++}return i.map(p=>String.fromCodePoint(p)).join("")}function fl(e){return String(e||"").split(".").map(t=>{if(!/^xn--/i.test(t))return t;try{return ul(t.slice(4))}catch{return t}}).join(".")}function pl(){try{const e=location.origin,t=location.hostname,n=fl(t),a=e.replace(`://${t}`,`://${n}`),r=`${location.pathname}#services`;return{href:`${e}${r}`,display:`${a}${r}`}}catch{return{href:"#services",display:"#services"}}}const hl=["янв","фев","мар","апр","мая","июн","июл","авг","сен","окт","ноя","дек"],ml=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],gl=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];function yl(e){const t=e%10,n=e%100;return t===1&&n!==11?"день":t>=2&&t<=4&&(n<12||n>14)?"дня":"дней"}function bl(e){const t=new Date;t.setHours(0,0,0,0);const n=new Date(e);n.setHours(0,0,0,0);const a=Math.round((n-t)/864e5);return a<=0?"сегодня":a===1?"завтра":a===2?"послезавтра":`через ${a} ${yl(a)}`}const vl="Скопировано";function be(e){return String(e==null?"":e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function wl(e,t){const{href:n,display:a}=pl(),r=e.map(c=>{const d=be(c.time||"—:—"),u=be(c.name||"Богослужение");return`<li>${d} — ${u}</li>`}).join(""),o=e.map(c=>{const d=c.time||"—:—",u=c.name||"Богослужение";return`• ${d} — ${u}`}).join(`
`),s=`<blockquote><p><strong>Ближайшая служба</strong></p><p><strong>${be(t)}</strong></p><ul>${r}</ul></blockquote><p>Открыть календарь: <a href="${n}">${be(a)}</a></p>`,l=`*Ближайшая служба*
*${t}*
${o}

Открыть календарь: ${a}`;return{html:s,plain:l}}let Te=null;function kl(e,t,n){Te&&(clearTimeout(Te),Te=null);let a=null;if(t.forEach(c=>{const d=String(c.time||"").match(/(\d{1,2}):(\d{2})/);if(!d)return;const u=parseInt(d[1],10)*60+parseInt(d[2],10);(a===null||u>a)&&(a=u)}),a===null)return;const r=Math.floor(a/60),o=a%60,s=new Date(n.date.getFullYear(),n.monthIndex,n.day,r,o,0,0).getTime()+3600*1e3-Date.now();if(s<=0)return;const l=Math.min(s+1e3,1440*60*1e3);Te=setTimeout(()=>{Te=null,nr(e)},l)}async function nr(e){var m,w,S;const t=document.getElementById(e);if(!t)return;const n=await va(3);if(!n.length){Te&&(clearTimeout(Te),Te=null),t.innerHTML=`
            <div class="mob-nearest">
                <div class="mob-nearest-top">
                    <div class="kicker">Ближайшая служба</div>
                </div>
                <div class="mob-nearest-head">
                    <span class="mob-nearest-date">Расписание формируется</span>
                </div>
                <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
            </div>`;return}const a=Date.now(),r=h=>{const M=String(h.time||"").match(/(\d{1,2}):(\d{2})/),I=new Date(h.date);return I.setHours(M?+M[1]:0,M?+M[2]:0,0,0),I.getTime()};let o=n.filter(h=>!h.cancelled&&r(h)>a);o.length||(o=n.filter(h=>!h.cancelled));const i=o[0]||n[0],s=new Date(i.date).getTime(),c=(o.length?o:n).filter(h=>new Date(h.date).getTime()===s),d=n.filter(h=>h.cancelled&&r(h)>a&&(new Date(h.date).getTime()===s||r(h)<=r(i))).slice(0,3),u=i,p=`${gl[u.date.getDay()]}, ${u.day} ${ml[u.monthIndex]||""}`,f=bl(u.date),y=["вс","пн","вт","ср","чт","пт","сб"],k=h=>`${y[h.date.getDay()]} ${h.day} ${hl[h.monthIndex]||""}`.replace(/\s+/g," ").trim(),g=c.map(h=>`
        <li class="mob-svc${h.cancelled?" is-cancelled":""}">
            <span class="mob-svc-time">${h.time||"—:—"}</span>
            <span class="mob-svc-name">${be(h.name)}${h.note?`<small class="mob-svc-note">${be(h.note)}</small>`:""}</span>
            ${h.cancelled?'<span class="svc-cancel-tag">отмена</span>':""}
        </li>`).join(""),v=d.length?`
        <div class="mob-nearest-cancel">
            ${d.map(h=>`
                <div class="mob-cancel-item"><s>${be(k(h))} · ${be(h.time||"")} ${be(h.name)}</s><span class="svc-cancel-tag">отмена</span></div>`).join("")}
        </div>`:"";t.innerHTML=`
        <div class="mob-nearest">
            <div class="mob-nearest-top">
                <div class="kicker">Ближайшая служба</div>
                <div class="card-actions">
                    <button type="button" class="icon-btn mob-copy-btn" title="Копировать" aria-label="Копировать расписание службы">
                        ${Ea}
                    </button>
                    <button type="button" class="icon-btn mob-photo-btn" title="Сохранить как фото" aria-label="Сохранить службу как фото">
                        ${$a}
                    </button>
                    <button type="button" class="icon-btn mob-alarm-btn" title="Добавить в календарь" aria-label="Добавить службу в календарь">
                        ${Yr}
                    </button>
                </div>
            </div>
            <div class="mob-nearest-head">
                <span class="mob-nearest-date">${p}</span>
                <span class="mob-nearest-until">${f}</span>
            </div>
            <ul class="mob-nearest-list">${g}</ul>
            ${v}
            <a class="mob-nearest-link" href="#services">Открыть календарь богослужений →</a>
        </div>
    `;const $=t.querySelector(".mob-nearest");(m=$.querySelector(".mob-copy-btn"))==null||m.addEventListener("click",()=>{const{html:h,plain:M}=wl(c,p);Za(h,M).then(I=>{ne(I?vl:"Не удалось скопировать")})}),(w=$.querySelector(".mob-photo-btn"))==null||w.addEventListener("click",async h=>{const M=h.currentTarget;M.disabled=!0;try{const{blob:I,file:T}=await Ts($,{filename:"ближайшая-служба.png"}),D=await Ms(T,I,{title:"Ближайшая служба",text:"Ближайшая служба",downloadName:"ближайшая-служба.png"});As(D)}catch(I){console.error("[Nearest] Не удалось сделать скриншот:",I),ne("Не удалось создать картинку")}finally{M.disabled=!1}}),(S=$.querySelector(".mob-alarm-btn"))==null||S.addEventListener("click",async h=>{const M=h.currentTarget,I=u.date.getFullYear(),T=c.map((_,L)=>({year:I,monthIndex:_.monthIndex,day:_.day,time:_.time,start:_.start,end:_.end,name:_.name||"Богослужение",index:L}));if(!(!T.length||!await en())){M.disabled=!0;try{const _=Wt(T),L=`sluzhba-${I}-${String(u.monthIndex+1).padStart(2,"0")}-${String(u.day).padStart(2,"0")}.ics`,Y=Qt(_,L),z=await Zt(Y,{title:"Богослужение",text:"Богослужение",downloadName:L});Jt(z,{calendar:!0})}catch(_){console.error("[Nearest] Не удалось собрать .ics:",_),ne("Не удалось сохранить файл")}finally{M.disabled=!1}}}),kl(e,c,u)}const Sl={exterior:"Храм снаружи",interior:"Убранство",history:"История",parish_life:"Приходская жизнь",events:"Праздники"},Me=e=>String(e!=null?e:"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),kt=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";async function ar(e="gallery-root"){const t=document.getElementById(e);if(!t||t.dataset.ready)return;t.dataset.ready="1",t.innerHTML='<p class="gallery-empty">Загрузка…</p>';let n;try{n=await wr()}catch{t.innerHTML='<p class="gallery-empty">Не удалось загрузить фотографии.</p><button type="button" class="gallery-retry">Повторить</button>',t.querySelector("button").onclick=()=>{delete t.dataset.ready,ar(e)};return}const a=(n||[]).filter(m=>m&&m.src&&!m.placeholder);if(!a.length){t.innerHTML='<p class="gallery-empty">Фотографии скоро появятся.</p>';return}const r=new Map;a.forEach((m,w)=>{const S=m.category||"";r.has(S)||r.set(S,{label:m.categoryLabel||Sl[S]||(S?S.replace(/_/g," "):"Другие фотографии"),indices:[]}),r.get(S).indices.push(w)});const o=4,i=m=>{const w=m.filter(S=>Number.isFinite(Number(a[S].cover))).sort((S,h)=>Number(a[S].cover)-Number(a[h].cover)).slice(0,o);return w.length?w:[m[0]]},s=[...r.values()].map(m=>({...m,coverIndices:i(m.indices)})),l=[];for(const m of s){const w=m.coverIndices[0];if(Number.isInteger(w)&&!l.includes(w)&&l.push(w),l.length===o)break}for(let m=0;m<a.length&&l.length<o;m++)l.includes(m)||l.push(m);const c=[{label:"Все фотографии",indices:a.map((m,w)=>w),coverIndices:l},...s];let d=null;t.innerHTML=`
        <div class="gallery-page">
            <header class="gallery-page-head">
                <h1 class="gallery-page-title">Галерея</h1>
                <p class="gallery-page-lead">Фотографии храма, богослужений и приходской жизни.</p>
            </header>
            <div class="gallery-grid gallery-albums">
                ${c.map((m,w)=>{const S=m.coverIndices||[m.indices[0]];return`<button type="button" class="gallery-album" data-album="${w}">
                        <div class="gallery-album-cover${S.length>1?" gallery-album-cover--collage":""}" data-count="${S.length}">
                            ${S.map(h=>`<img src="${Me(a[h].src)}" alt="" loading="lazy" decoding="async">`).join("")}
                        </div>
                        <span class="gallery-album-info">${Me(m.label)}<small>${m.indices.length} фото</small></span>
                    </button>`}).join("")}
            </div>
            <section class="gallery-detail" hidden>
                <button type="button" class="gallery-back">← Назад к альбомам</button>
                <h2 class="gallery-album-title" tabindex="-1"></h2>
                <p class="gallery-album-count"></p>
                <div class="gallery-grid gallery-photos"></div>
            </section>
        </div>`;const u=t.querySelector(".gallery-albums"),p=t.querySelector(".gallery-detail"),f=t.querySelector(".gallery-photos"),y=t.querySelector(".gallery-album-title");let k=null,g=0;const v=t.querySelector(".gallery-page-head"),$=()=>d?d.indices.map(m=>a[m]):[];u.addEventListener("click",m=>{const w=m.target.closest("[data-album]");w&&(d=c[Number(w.dataset.album)],d&&(k=w,g=window.scrollY,y.textContent=d.label,p.querySelector(".gallery-album-count").textContent=`${d.indices.length} фото`,f.innerHTML=d.indices.map(S=>$l(a[S],S)).join(""),El(f),u.hidden=!0,v.hidden=!0,p.hidden=!1,y.focus({preventScroll:!0}),p.scrollIntoView({block:"start",behavior:"instant"})))}),p.querySelector(".gallery-back").addEventListener("click",()=>{p.hidden=!0,f.replaceChildren(),d=null,u.hidden=!1,v.hidden=!1,k==null||k.focus({preventScroll:!0}),window.scrollTo({top:g,behavior:"instant"})}),u.querySelectorAll("img").forEach(m=>{const w=()=>{m.style.visibility="hidden"};m.addEventListener("error",w),m.complete&&!m.naturalWidth&&w()}),xl({grid:f,photos:a,getVisiblePhotos:$})}function $l(e,t){const n=e.alt||"",a=e.category||"";return`
        <button type="button" class="gallery-item" data-category="${Me(a)}" data-index="${t}"
                aria-label="${Me(n||"Открыть фотографию")}">
            <img src="${Me(e.src)}" alt="${Me(n)}" loading="lazy" decoding="async">
        </button>`}function El(e){e.querySelectorAll(".gallery-item img").forEach(t=>{const n=()=>{const a=t.closest(".gallery-item"),r=document.createElement("span");r.className="gallery-item-placeholder",r.textContent="✥",t.replaceWith(r),a&&(a.dataset.broken="1",a.disabled=!0,a.classList.add("gallery-item--broken"))};if(t.complete&&t.naturalWidth===0){n();return}t.addEventListener("error",n)})}function xl({grid:e,photos:t,getVisiblePhotos:n}){const a=document.createElement("div");a.className="gallery-lightbox",a.hidden=!0,a.setAttribute("role","dialog"),a.setAttribute("aria-modal","true"),a.setAttribute("aria-label","Просмотр фотографий"),a.innerHTML=`
        <span class="gallery-lightbox-counter" aria-live="polite"></span>
        <button type="button" class="gallery-lightbox-close" aria-label="Закрыть">×</button>

        <div class="gallery-lightbox-stage">
            <button type="button" class="gallery-lightbox-nav" data-dir="prev" aria-label="Предыдущее фото">←</button>
            <img class="gallery-lightbox-img" alt="" draggable="false">
            <button type="button" class="gallery-lightbox-nav" data-dir="next" aria-label="Следующее фото">→</button>
            <p class="gallery-lightbox-caption" hidden></p>
        </div>

        <div class="gallery-lightbox-thumbs" role="group" aria-label="Лента миниатюр"></div>
    `,document.body.appendChild(a);const r=a.querySelector(".gallery-lightbox-stage"),o=a.querySelector(".gallery-lightbox-img"),i=a.querySelector(".gallery-lightbox-counter"),s=a.querySelector(".gallery-lightbox-caption"),l=a.querySelector(".gallery-lightbox-thumbs"),c=a.querySelector(".gallery-lightbox-close"),d=a.querySelector('[data-dir="prev"]'),u=a.querySelector('[data-dir="next"]');let p=[],f=0,y=!1,k=null;o.addEventListener("error",()=>{y&&(o.hidden=!0,s.textContent="Не удалось загрузить фотографию",s.hidden=!1)});let g=0;const v=()=>{l.innerHTML=p.map((T,D)=>{const L=T.alt||""||`Фото ${D+1} из ${p.length}`;return`
                <button type="button" class="gallery-lightbox-thumb" data-thumb-index="${D}"
                        aria-label="${Me(L)}">
                    <img src="${Me(T.src)}" alt="" loading="lazy" decoding="async">
                </button>`}).join("")},$=(T=kt())=>{const D=l.querySelectorAll(".gallery-lightbox-thumb");D.forEach((L,Y)=>{const z=Y===f;L.classList.toggle("active",z),z?L.setAttribute("aria-current","true"):L.removeAttribute("aria-current")});const _=D[f];_&&typeof _.scrollIntoView=="function"&&_.scrollIntoView({behavior:T,inline:"center",block:"nearest"})},m=({scroll:T=kt()}={})=>{const D=p[f];if(!D)return;o.hidden=!1,i.textContent=`${f+1} / ${p.length}`,o.src=D.src;const _=D.alt||"";o.alt=_,s.textContent=_,s.hidden=!_;const L=p.length>1;d.hidden=!L,u.hidden=!L,l.hidden=!L,$(T)},w=T=>{p.length<=1||(f=(f+T+p.length)%p.length,m({scroll:kt()}))},S=(T,D)=>{const _=new Set([...e.querySelectorAll(".gallery-item:disabled")].map(L=>t[Number(L.dataset.index)]));p=n().filter(L=>!_.has(L)),p.length&&(f=p.indexOf(t[T]),f<0&&(f=0),k=D||null,a.hidden=!1,y=!0,document.body.classList.add("gallery-lightbox-open"),v(),m({scroll:"auto"}),c.focus({preventScroll:!0}))},h=()=>{y&&(a.hidden=!0,y=!1,o.removeAttribute("src"),l.replaceChildren(),p=[],document.body.classList.remove("gallery-lightbox-open"),k&&document.contains(k)&&k.focus({preventScroll:!0}),k=null)};e.addEventListener("click",T=>{const D=T.target.closest(".gallery-item");if(!D||D.dataset.broken==="1")return;const _=Number(D.dataset.index);Number.isInteger(_)&&S(_,D)}),l.addEventListener("click",T=>{const D=T.target.closest(".gallery-lightbox-thumb");if(!D)return;const _=Number(D.dataset.thumbIndex);!Number.isInteger(_)||_===f||(f=_,m({scroll:kt()}))}),c.addEventListener("click",h),d.addEventListener("click",()=>w(-1)),u.addEventListener("click",()=>w(1)),a.addEventListener("click",T=>{Date.now()-g<350||(T.target===a||T.target===r)&&h()});let M=null,I=null;r.addEventListener("touchstart",T=>{T.touches.length===1&&(M=T.touches[0].clientX,I=T.touches[0].clientY)},{passive:!0}),r.addEventListener("touchcancel",()=>{M=I=null}),r.addEventListener("touchend",T=>{if(M===null)return;const D=T.changedTouches[0],_=D.clientX-M,L=D.clientY-I;M=null,I=null,!(Math.abs(_)<40||Math.abs(_)<=Math.abs(L))&&(g=Date.now(),w(_<0?1:-1))},{passive:!0}),document.addEventListener("keydown",T=>{if(y)if(T.key==="Tab"){const D=[...a.querySelectorAll("button:not([disabled])")].filter(Y=>Y.getClientRects().length),_=D[0],L=D[D.length-1];T.shiftKey&&(document.activeElement===_||!a.contains(document.activeElement))?(T.preventDefault(),L==null||L.focus()):!T.shiftKey&&(document.activeElement===L||!a.contains(document.activeElement))&&(T.preventDefault(),_==null||_.focus())}else T.key==="Escape"?h():T.key==="ArrowLeft"?(T.preventDefault(),w(-1)):T.key==="ArrowRight"&&(T.preventDefault(),w(1))})}const rr="weather_snow_cache",Tl=1800*1e3,Ml=5e3,Al=55.835,Ll=38.185,Cl=new Set([71,73,75,77,85,86]),Il=`https://api.open-meteo.com/v1/forecast?latitude=${Al}&longitude=${Ll}&current=weather_code,snowfall&timezone=Europe%2FMoscow`;let St=null;function Nl(){try{const e=localStorage.getItem(rr);if(!e)return null;const t=JSON.parse(e);return!t||typeof t.snowing!="boolean"||!Number.isFinite(t.ts)?null:t}catch{return null}}function Dl(e){try{localStorage.setItem(rr,JSON.stringify(e))}catch{}}async function Rl(){const e=typeof AbortController!="undefined"?new AbortController:null,t=setTimeout(()=>{e&&e.abort()},Ml);try{const n=await fetch(Il,e?{signal:e.signal}:void 0);if(!n.ok)throw new Error(`HTTP ${n.status}`);const a=await n.json(),r=a&&a.current;if(!r)throw new Error("в ответе нет блока current");const o=Number(r.weather_code),i=Number(r.snowfall||0);return Cl.has(o)||i>0}finally{clearTimeout(t)}}async function _l(){const e=Nl();return e&&Date.now()-e.ts<Tl?e.snowing:(St||(St=Rl().then(t=>(Dl({ts:Date.now(),snowing:t}),t)).catch(t=>(console.warn("[weather] Не удалось получить погоду:",t),e?e.snowing:null)).finally(()=>{St=null})),St)}const aa="snow-layer",ql="snowflake",Bl=26,Ol=14,or="(max-width: 767px)",on="snow_override";let fe=null,ra=!1,oa=0,Vt=null;function Hl(e){try{return localStorage.getItem(e)}catch{return null}}function sa(e,t){try{t===null?localStorage.removeItem(e):localStorage.setItem(e,t)}catch{}}function Pl(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function $n(){return!!(window.matchMedia&&window.matchMedia(or).matches)}function sr(){const e=document.querySelector(".page-view.active");return!e||e.dataset.view==="home"}function jl(){return $n()?Ol:Bl}function ir(){const e=Hl(on);return e==="on"||e==="off"?e:null}function Fe(e){e==="on"||e==="off"?sa(on,e):sa(on,null)}function Ul(){let e;try{e=new URLSearchParams(window.location.search)}catch{return}if(!e.has("snow"))return;const t=String(e.get("snow")||"").toLowerCase();["1","true","on","yes"].includes(t)?Fe("on"):["0","false","off","no"].includes(t)?Fe("off"):Fe(null),e.delete("snow");const n=e.toString(),a=window.location.pathname+(n?`?${n}`:"")+window.location.hash;try{window.history.replaceState(window.history.state,"",a)}catch{}}function Fl(){return Vt||(Vt=_l()),Vt}function zl(e){let t=Math.imul(e,1664525)+1013904223>>>0;return t^=t>>>13,t=Math.imul(t,2654435761)>>>0,t^=t>>>16,(t>>>0)/4294967296}function Vl(e){const t=document.createElement("span");t.className=ql;const n=(e+1)*7919,a=u=>zl(n+u),r=3+Math.round(a(1)*4),o=a(2)*100,i=9+a(3)*10,s=-(a(4)*19),l=Math.round(a(5)*60-30),c=.35+a(6)*.5,d=.6+a(7)*.9;return t.style.width=`${r}px`,t.style.height=`${r}px`,t.style.left=`${o.toFixed(2)}%`,t.style.setProperty("--snow-duration",`${i.toFixed(1)}s`),t.style.setProperty("--snow-delay",`${s.toFixed(1)}s`),t.style.setProperty("--snow-drift",`${l}px`),t.style.setProperty("--snow-opacity",c.toFixed(2)),t.style.setProperty("--snow-scale",d.toFixed(2)),t}function Yl(){if(fe||document.querySelector(`.${aa}`))return;fe=document.createElement("div"),fe.className=aa,fe.setAttribute("aria-hidden","true");const e=jl();for(let t=0;t<e;t+=1)fe.appendChild(Vl(t));document.body.appendChild(fe)}function Wl(){fe&&(fe.remove(),fe=null)}async function Gl(){if(Pl())return!1;const e=ir();if(e==="on")return!0;if(e==="off"||!dt()||!$n()||!sr())return!1;const t=await Fl();return t===null?!0:t}async function ia(){const e=oa+=1,t=await Gl();e===oa&&(t?Yl():Wl())}function $t(){typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>ia()):setTimeout(()=>ia(),0)}function Kl(){if(!ra){if(ra=!0,Ul(),window.addEventListener("hashchange",$t),window.matchMedia){const e=window.matchMedia(or);e.addEventListener?e.addEventListener("change",$t):e.addListener&&e.addListener($t)}$t()}}typeof window!="undefined"&&(window.xpamSnow={on:()=>{Fe("on"),window.location.reload()},off:()=>{Fe("off"),window.location.reload()},auto:()=>{Fe(null),window.location.reload()},state:()=>({override:ir(),winter:dt(),mobile:$n(),home:sr(),layer:!!fe})});const Xl=["home","services","calendar","readings","church","gallery","install","contacts"];function Ql(){const e=(location.hash||"#home").slice(1);let t=e==="about"?"church":e;return t==="prayers"&&(t="readings"),t==="calendar"?"home":Xl.includes(t)?t:"home"}let la=!1,ca=!1,da=!1,ua=!1;function fa(){const e=Ql();document.querySelectorAll(".page-view").forEach(t=>{t.classList.toggle("active",t.dataset.view===e)}),document.querySelectorAll("[data-page]").forEach(t=>{t.classList.toggle("active",t.dataset.page===e)}),e==="calendar"&&!la&&(la=!0,Ws("orthodox-calendar-root")),e==="readings"&&!ca&&(ca=!0,Qs("readings-root")),e==="gallery"&&!da&&(da=!0,ar("gallery-root")),e==="install"&&!ua&&(ua=!0,Vi("install-guide-root")),window.scrollTo({top:0,behavior:"smooth"})}document.addEventListener("DOMContentLoaded",async()=>{pr(),Kl(),Vr("header-root"),Or(),Xr("hero-root"),_r(),oo("mobile-nav-root"),Ki("azbyka-quote-root"),nr("home-nearest-root"),tl("azbyka-question-root"),nl("azbyka-term-root"),ol("azbyka-saints-root"),hi("church-intro"),pi("church-root"),gi("contacts-root"),so("services-welcome-root",!0),Bs("calendar-root"),Zs("footer-root"),window.addEventListener("hashchange",fa),fa(),Ri(),await Zl()});async function Zl(){if(!localStorage.getItem("welcome_shown")){Lt({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");const a=await Nn();a&&localStorage.setItem("app_version",a.version);return}const t=await Nn();let n=!1;t&&localStorage.getItem("app_version")!==t.version&&(t.showPopup&&(Lt({type:t.type||"update",title:t.title,message:t.message,items:t.items,buttonText:t.buttonText,thanksText:t.thanksText}),n=!0),localStorage.setItem("app_version",t.version)),n||await Jl()}async function Jl(){const e=await cn(),t=Array.isArray(e)?e:e&&e.announcements||[];if(!t.length)return;let n=[];try{n=JSON.parse(localStorage.getItem("seen_announcements")||"[]")}catch{n=[]}Array.isArray(n)||(n=[]);const a=Date.now(),r=t.find(o=>rt(o,a)&&o.popup!==!1&&!n.includes(o.id));r&&Lt({type:r.type||"announcement",title:r.title,message:r.message,items:r.items,image:r.image,imageAlt:r.title||"Объявление",buttonText:r.buttonText,thanksText:r.thanksText,actionText:r.actionText,actionHref:r.actionHref,onClose:()=>window.dispatchEvent(new CustomEvent("feed-read",{detail:r}))})}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(e=>console.log("[PWA] SW registered, scope:",e.scope)).catch(e=>console.warn("[PWA] SW error",e))});
