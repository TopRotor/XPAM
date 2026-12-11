(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const o of n)if(o.type==="childList")for(const d of o.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function e(n){const o={};return n.integrity&&(o.integrity=n.integrity),n.referrerPolicy&&(o.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?o.credentials="include":n.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(n){if(n.ep)return;n.ep=!0;const o=e(n);fetch(n.href,o)}})();function $(s,t,e=""){const a="http://www.w3.org/2000/svg",n=document.createElementNS(a,"svg");e&&n.setAttribute("class",e),n.setAttribute("aria-hidden","true"),n.setAttribute("focusable","false");const o=document.createElementNS(a,"use");return o.setAttribute("href",`${s}#${t}`),n.appendChild(o),n}function N(s){const t=document.getElementById(s);if(!t)return;const e="./assets/icons/sidebar-icons.svg",a=[{id:"schedule",label:"Календарь",icon:"icon-calendar"},{id:"about",label:"О храме",icon:"icon-church"},{id:"contacts",label:"Контакты",icon:"icon-phone"}];t.innerHTML=`
        <div class="sidebar-header">
            <div class="sidebar-logo" id="sidebar-logo-box"></div>
            <span class="sidebar-title">XPAM</span>
            <!-- Кнопка свернуть (для ПК) -->
            <button class="sidebar-collapse-btn" id="sidebarCollapseBtn" title="Свернуть меню">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
            </button>
        </div>
        <nav class="sidebar-nav">
            <ul id="sidebar-menu"></ul>
        </nav>
    `;const n=document.getElementById("sidebar-logo-box");n&&n.appendChild($(e,"icon-cross","icon-sm"));const o=document.getElementById("sidebar-menu");a.forEach(c=>{const r=document.createElement("li");r.className="sidebar-item",r.innerHTML=`
            <a href="#${c.id}" class="sidebar-link" data-id="${c.id}">
                <span class="sidebar-icon" id="icon-${c.id}"></span>
                <span class="sidebar-label">${c.label}</span>
            </a>
        `,o.appendChild(r),document.getElementById(`icon-${c.id}`).appendChild($(e,c.icon,"icon-sm"))});const d=t.querySelectorAll(".sidebar-link");d.forEach(c=>{c.addEventListener("click",()=>{d.forEach(r=>r.classList.remove("active")),c.classList.add("active"),window.innerWidth<768&&t.classList.remove("open")})});const i=document.getElementById("sidebarCollapseBtn");if(i){const c=()=>{const r=t.classList.contains("collapsed");i.setAttribute("aria-expanded",String(!r)),i.setAttribute("title",r?"Развернуть меню":"Свернуть меню")};i.setAttribute("aria-expanded","true"),i.addEventListener("click",()=>{t.classList.toggle("collapsed"),c()})}window.addEventListener("resize",()=>{window.innerWidth<768&&t.classList.remove("collapsed")})}function _(){const s=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return s==="dark"||!s&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function W(){const s=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",s?"dark":"light"),s?"dark":"light"}function O(s){const t=document.getElementById(s);if(!t)return;const e=_();t.innerHTML=`
        <header class="site-header">
            <div class="header-inner">
                <!-- Бургер для мобильных -->
                <button class="nav-toggle" id="navToggle" aria-label="Открыть меню"></button>

                <!-- Логотип и текст -->
                <div class="logo-area">
                    <div class="logo-image">
                        <img src="./assets/icons/icon-512.png" alt="Храм Георгия Победоносца">
                    </div>
                    <div class="logo-text">
                        <span class="logo-subtitle">Русская Православная Церковь</span>
                        <h1>Храм Георгия Победоносца</h1>
                        <span class="logo-location">пос. Монино</span>
                    </div>
                </div>
                
                <!-- Переключатель темы -->
                <button class="theme-toggle" id="themeToggle" aria-label="Сменить тему"></button>
            </div>
        </header>
    `;const a="./assets/icons/header-icons.svg",n=document.getElementById("navToggle");n.appendChild($(a,"icon-menu","icon-sm"));const o=document.getElementById("themeToggle"),d=i=>{o.innerHTML="";const c=i==="light"?"icon-light":"icon-dark";o.appendChild($(a,c,"icon-sm"))};d(e),o.addEventListener("click",()=>{const i=W();d(i)}),n.addEventListener("click",()=>{const i=document.getElementById("sidebar-root");i&&i.classList.toggle("open")})}async function P(s,t){const e=document.getElementById(s);if(!e)return;e.innerHTML=`
        <div class="next-service-card">
            <div class="next-service-header">
                <div class="dash-title" id="dashTitle">Ближайшее богослужение</div>
                <div class="dash-badge" id="dashBadge"></div>
            </div>
            <div class="dash-date" id="dashDate">Поиск...</div>
            <div class="dash-services-list" id="dashServicesList"></div>
            <button class="all-services-btn" id="btn-all-services">
                Все богослужения
            </button>
        </div>
    `;const a="./assets/icons/dashboard-icons.svg",n=document.getElementById("btn-all-services");if(n){const l=$(a,"icon-calendar","icon-sm");l.style.marginRight="8px",n.prepend(l),n.addEventListener("click",()=>{const v=document.getElementById("schedule");v&&v.scrollIntoView({behavior:"smooth"})})}const o=document.getElementById("dashTitle"),d=document.getElementById("dashBadge"),i=document.getElementById("dashDate"),c=document.getElementById("dashServicesList"),r=new Date;r.setHours(0,0,0,0);let g=null,E=!1;if(r.getFullYear()===t.year&&r.getMonth()===t.monthIndex&&t.days[r.getDate()])g=r.getDate(),E=!0;else for(let l=r.getDate()+1;l<=31;l++)if(t.days[l]){g=l;break}if(g){const l=t.days[g],v=new Date(t.year,t.monthIndex,g),h=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],f=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],b=h[v.getDay()],y=f[v.getMonth()];if(i.textContent=`${b}, ${g} ${y}`,E)o.textContent="Богослужение сегодня",d.textContent="Сегодня",d.className="dash-badge today-badge";else{const w=Math.abs(v-r),u=Math.ceil(w/(1e3*60*60*24));o.textContent="Ближайшее богослужение",d.textContent=`через ${u} ${R(u)}`,d.className="dash-badge future-badge"}let m="";l.services.forEach(w=>{m+=`<div class="service-item">${w}</div>`}),l.saint&&(m+=`<div class="service-saint">${l.saint}</div>`),c.innerHTML=m}else o.textContent="Расписание",i.textContent="Нет данных на этот месяц",c.innerHTML="<p>Пожалуйста, проверьте расписание позже.</p>",d.style.display="none"}function R(s){const t=s%10,e=s%100;return e>=11&&e<=14?"дней":t===1?"день":t>=2&&t<=4?"дня":"дней"}function F(s,t){const e=document.getElementById(s);if(!e)return;const a=new Date;let n=null;if(a.getMonth()===t.monthIndex&&a.getFullYear()===t.year)n=a.getDate();else{const p=Object.keys(t.days).find(l=>t.days[l].services&&t.days[l].services.length>0);n=p?parseInt(p):1}let o="month";e.innerHTML=`
        <div class="calendar-section" id="schedule">
            <div class="calendar-header">
                <h2>${t.month}</h2>
                <div class="view-toggle">
                    <button class="view-btn active" data-view="month">Месяц</button>
                    <button class="view-btn" data-view="days">Дни</button>
                </div>
            </div>
            
            <div id="calendar-content"></div>
            
            <!-- Легенда -->
            <div class="calendar-legend">
                <div class="legend-item">
                    <span class="legend-dot dot-liturgy"></span>
                    <span class="legend-text">Литургия</span>
                </div>
                <div class="legend-item">
                    <span class="legend-dot dot-vigil"></span>
                    <span class="legend-text">Всенощное</span>
                </div>
                <div class="legend-item">
                    <span class="legend-dot dot-default"></span>
                    <span class="legend-text">Молебен</span>
                </div>
                <div class="legend-item">
                    <span class="legend-dot dot-feast"></span>
                    <span class="legend-text">Праздник</span>
                </div>
            </div>
        </div>
    `;const d=document.getElementById("calendar-content"),i=e.querySelectorAll(".view-btn");i.forEach(p=>{p.addEventListener("click",()=>{o=p.dataset.view,i.forEach(l=>l.classList.remove("active")),p.classList.add("active"),c()})});function c(){d.innerHTML="",o==="month"?r(d):E(d)}function r(p){const l=t.year,v=t.monthIndex,h=new Date(l,v+1,0).getDate();let f=new Date(l,v,1).getDay(),b=f===0?6:f-1,m=`<div class="weekdays-grid">${["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].map(u=>`<div class="weekday">${u}</div>`).join("")}</div>`;m+='<div class="calendar-grid">';for(let u=0;u<b;u++)m+='<div class="day-cell empty"></div>';for(let u=1;u<=h;u++){const z=new Date(l,v,u);let L="day-cell";z.getDay()===0&&(L+=" sunday");const k=t.days[u];k&&k.type==="feast"&&(L+=" feast-day"),n==u&&(L+=" selected"),m+=`<div class="${L}" data-day="${u}">`,m+=`<div class="day-number">${u}</div>`,k&&k.services&&(m+='<div class="day-services">',k.services.forEach(T=>{let I="dot-default",x="М";T.includes("Литургия")?(I="dot-liturgy",x="Л"):T.includes("Всенощное")?(I="dot-vigil",x="В"):T.includes("Заупокойная")&&(I="dot-default",x="З");const C=T.match(/\d{2}:\d{2}/),A=C?C[0]:"";m+=`
                        <div class="service-item">
                            <span class="dot ${I}"></span>
                            <span class="service-time">${A} ${x}</span>
                        </div>
                    `}),m+="</div>"),m+="</div>"}m+="</div>",m+='<div id="selected-day-card-container"></div>',p.innerHTML=m;const w=document.getElementById("selected-day-card-container");g(w),p.querySelectorAll(".day-cell[data-day]").forEach(u=>{u.addEventListener("click",()=>{n=parseInt(u.dataset.day),r(p)})})}function g(p){const l=t.days[n],v=document.createElement("div");if(v.className="selected-day-card",!l)v.innerHTML=`
        <div class="card-empty">
            <p><strong>В этот день богослужений в храме нет.</strong></p>
            <p>Просто можете помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer" style="color: var(--primary); text-decoration: underline;">молитвослов Азбука веры</a>).</p>
        </div>
    `;else{const h=new Date(t.year,t.monthIndex,n),f=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],b=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];let y="";l.services.forEach(w=>{y+=`<div class="card-service-item">${w}</div>`});let m=l.saint?`<div class="card-saint">${l.saint}</div>`:"";v.innerHTML=`
                <div class="card-header">
                    <div class="card-date">${n} ${b[t.monthIndex]}</div>
                    <div class="card-weekday">${f[h.getDay()]}</div>
                </div>
                <div class="card-body">
                    ${y}
                    ${m}
                </div>
            `}p.innerHTML="",p.appendChild(v),requestAnimationFrame(()=>v.classList.add("visible"))}function E(p){let l='<div class="list-view">';for(let v=1;v<=31;v++){const h=t.days[v];if(!h)continue;const f=new Date(t.year,t.monthIndex,v),b=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];let y="list-card";f.getDay()===0&&(y+=" sunday"),h.type==="feast"&&(y+=" feast-day"),l+=`<div class="${y}">`,l+=`<div class="list-date">${v} — ${b[f.getDay()]}</div>`,l+=`<div class="list-services">${h.services.join(" • ")}</div>`,h.saint&&(l+=`<div class="list-saint">${h.saint}</div>`),l+="</div>"}l+="</div>",p.innerHTML=l}c()}async function V(s){const t=document.getElementById(s);if(!t)return;let e="v0.0.0";try{const i=await fetch("./sw.js");if(i.ok){const r=(await i.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);r&&r[1]&&(e=r[1])}}catch(i){console.warn("Не удалось получить версию из sw.js",i)}const a="toprotor@protonmail.com",n=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),d=`mailto:${a}?subject=${n}&body=${o}`;t.innerHTML=`
        <footer class="site-footer">
            <div class="footer-inner">
                <!-- 1. Навигация -->
                <div class="footer-col">
                    <h4>Разделы</h4>
                    <div class="footer-links">
                        <a href="#schedule">Расписание</a>
                        <a href="#about">О храме</a>
                        <a href="#contacts">Контакты</a>
                    </div>
                </div>

                <!-- 2. Цитата -->
                <div class="footer-col footer-quote">
                    <p>«Мир Божий да пребывает в сердцах ваших»</p>
                    <span>Добро пожаловать в наш храм</span>
                </div>

                <!-- 3. Соцсети, предложения и версия -->
                <div class="footer-col footer-meta">
                    <div class="footer-actions">
                        <a href="https://vk.com/hrammonino" target="_blank" rel="noopener" class="footer-social">
                            Мы ВКонтакте
                        </a>
                        <a href="${d}" class="footer-feedback" title="Предложить улучшение">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                            <span>Предложить улучшение</span>
                        </a>
                    </div>
                    <p class="footer-version">Версия: ${e}</p>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; ${new Date().getFullYear()} Храм Великомученика Георгия Победоносца в Монино.</p>
            </div>
        </footer>
    `}async function Y(s){const t=document.getElementById(s);if(!t)return;let e;try{e=await(await fetch("./data/about.json")).json()}catch(c){console.error("Ошибка загрузки данных о храме:",c),t.innerHTML="<p>Не удалось загрузить информацию о храме.</p>";return}const a=e.description.map(c=>`<p>${c}</p>`).join(""),n=e.history.map(c=>`<p>${c}</p>`).join(""),o=e.schedule_info.items.map(c=>`
        <li><strong>${c.name}:</strong> ${c.time}</li>
    `).join("");t.innerHTML=`
        <section class="about-section" id="about">
            <h2 class="section-title">${e.title}</h2>
            <p class="about-subtitle">${e.subtitle}</p>
            
            <!-- Верхняя часть: Две колонки (Текст + Фото) -->
            <div class="about-content">
                <div class="about-text">
                    ${a}
                    
                    <div class="about-schedule">
                        <h3>${e.schedule_info.title}</h3>
                        <ul>${o}</ul>
                    </div>
                </div>
                
                <div class="about-image">
                    <img src="${e.image}" alt="${e.title}" loading="lazy">
                </div>
            </div>

            <!-- Нижняя часть: История на всю ширину -->
            <div class="about-history-wrapper">
                <div class="about-history-content" id="historyContent">
                    <h3>Историческая справка</h3>
                    ${n}
                </div>
                <button class="history-toggle-btn" id="historyToggle">
                    Читать историю полностью
                </button>
            </div>
        </section>
    `;const d=document.getElementById("historyContent"),i=document.getElementById("historyToggle");i.addEventListener("click",()=>{const c=d.classList.toggle("expanded");i.textContent=c?"Скрыть историю":"Читать историю полностью"})}async function K(s){const t=document.getElementById(s);if(!t)return;let e;try{e=await(await fetch("./data/contacts.json")).json()}catch(r){console.error("Ошибка загрузки контактов:",r),t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const a=e.working_hours.map(r=>`<li>${r}</li>`).join(""),n="55.828678, 38.201837";t.innerHTML=`
        <section class="contacts-wrapper" id="contacts">
            <div class="contacts-card">
                <h2 class="contacts-title">${e.title}</h2>
                
                <div class="contacts-grid">
                    <!-- Левая часть: Информация -->
                    <div class="contacts-info">
                        <div class="contacts-highlight">
                            <a href="tel:${e.phone.replace(/[^0-9+]/g,"")}" class="highlight-phone">
                                ${e.phone}
                            </a>
                            <p class="highlight-address">${e.address}</p>
                        </div>

                        <div class="info-row">
                            <span class="info-label">Настоятель</span>
                            <p>${e.rector}</p>
                        </div>

                        ${e.email?`
                        <div class="info-row">
                            <span class="info-label">E-mail</span>
                            <p><a href="mailto:${e.email}">${e.email}</a></p>
                        </div>`:""}

                        <!-- Соцсеть (VK) под email -->
                        ${e.social&&e.social.vk?`
                        <div class="info-row info-social-row">
                            <span class="info-label">Официальная группа</span>
                            <a href="${e.social.vk}" target="_blank" rel="noopener" class="social-link" aria-label="ВКонтакте">
                                <span class="social-link-text">ВКонтакте</span>
                                <span class="social-link-icon" id="social-vk"></span>
                            </a>
                        </div>`:""}

                        <div class="info-row">
                            <span class="info-label">Режим работы</span>
                            <ul class="info-hours">${a}</ul>
                        </div>
                    </div>

                    <!-- Правая часть: Проезд -->
                    <div class="contacts-side">
                        <div class="directions-wrapper">
                            <div class="directions-content" id="directionsContent">
                                <p>${e.directions}</p>
                                <a href="https://yandex.ru/maps/?rtext=~${n}&rtt=auto" target="_blank" rel="noopener" class="btn-route">
                                    Построить маршрут
                                </a>
                            </div>
                            <button class="history-toggle-btn" id="directionsToggle">
                                Как добраться
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Реквизиты -->
                <div class="contacts-requisites">
                    <h3>Реквизиты для пожертвований</h3>
                    <p class="req-org">${e.requisites.organization}</p>
                    <div class="req-grid">
                        <div><strong>ИНН:</strong> ${e.requisites.inn}</div>
                        <div><strong>КПП:</strong> ${e.requisites.kpp}</div>
                        <div><strong>БИК:</strong> ${e.requisites.bik}</div>
                        <div><strong>К/с:</strong> ${e.requisites.ks}</div>
                        <div class="req-full"><strong>Р/с:</strong> ${e.requisites.rs}</div>
                        <div class="req-full"><strong>Банк:</strong> ${e.requisites.bank_name}</div>
                    </div>
                </div>
            </div>
        </section>
    `;const o="./assets/icons/contacts-icons.svg",d=document.getElementById("social-vk");d&&d.appendChild($(o,"icon-vk","icon-social-small"));const i=document.getElementById("directionsToggle"),c=document.getElementById("directionsContent");i&&c&&i.addEventListener("click",()=>{const r=c.classList.toggle("expanded");i.textContent=r?"Скрыть":"Как добраться"})}function H(s){const t=document.getElementById("infoModal");t&&t.remove();const e=document.createElement("div");e.id="infoModal",e.className="modal-overlay",s.type&&e.classList.add(`info-modal--${s.type}`);const a=s.items?`<ul class="info-list">${s.items.map(i=>`<li>${i}</li>`).join("")}</ul>`:`<p class="info-message">${s.message||""}</p>`;e.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${s.title||"Информация"}</h3>
                ${a}
                <button class="info-btn">${s.buttonText||"Понятно"}</button>
                ${s.thanksText?`<p class="info-thanks">${s.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(e),setTimeout(()=>e.classList.add("active"),10);const n=e.querySelector(".modal-close"),o=e.querySelector(".info-btn"),d=()=>{e.classList.remove("active"),setTimeout(()=>e.remove(),300)};n.addEventListener("click",d),o.addEventListener("click",d),e.addEventListener("click",i=>{i.target===e&&d()})}const U="https://azbyka.ru/wp-json/az/v1";async function B(s,t=null){try{const e=await fetch(`${U}/${s}`);if(!e.ok)throw new Error(`HTTP ${e.status}`);const a=await e.json();return a&&a.html?a:t}catch(e){return console.warn(`[Азбука] ${s} недоступен, используем fallback`,e),t}}function q(s,t,e){setInterval(async()=>{const a=await B(s,null);a&&e(a)},t)}function Q(s,t=null){if(!s)return t;const e=s.match(/href\s*=\s*["']([^"']+)["']/i);return e&&e[1]?e[1]:t}function M(s,t,e){const{label:a,modifier:n,showButton:o=!0,buttonText:d="Читать на Азбуке.ру →"}=e,i=t.link||Q(t.html,null),c=o&&!!i;s.innerHTML=`
        <div class="azbyka-widget ${n}">
            <div class="azbyka-label">${a}</div>
            <div class="azbyka-text">${t.html}</div>
            ${c?`
                <div class="azbyka-actions">
                    <a href="${i}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${d}
                    </a>
                </div>`:""}
        </div>
    `}function S(s,t){s.innerHTML=`
        <div class="azbyka-widget">
            <div class="azbyka-label">${t}</div>
            <div class="azbyka-loader">Загрузка...</div>
        </div>
    `}const D="bquote-of-day",J=300*1e3,X={html:`<p>«Ибо так возлюбил Бог мир, что отдал Сына Своего Единородного,
            дабы всякий верующий в Него, не погиб, но имел жизнь вечную».</p>
           <a href="https://azbyka.ru/biblia/?Jn.3:16" target="_blank" rel="noopener">(Ин. 3:16)</a>`};async function G(s){const t=document.getElementById(s);if(!t)return;S(t,"Цитата дня");const e=await B(D,X),a=n=>M(t,n,{label:"Цитата дня",modifier:"azbyka-quote"});a(e),q(D,J,a)}const Z="question-of-day";async function ee(s){const t=document.getElementById(s);if(!t)return;S(t,"Вопрос дня");const e=await B(Z,null);if(!e){t.style.display="none";return}M(t,e,{label:"Вопрос дня",modifier:"azbyka-question",buttonText:"Читать ответ →"})}const j="term-of-day",te=300*1e3;async function se(s){const t=document.getElementById(s);if(!t)return;S(t,"Термин дня");const e=await B(j,null);if(!e){t.style.display="none";return}const a=n=>M(t,n,{label:"Термин дня",modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"});a(e),q(j,te,a)}function ne(s){const t=document.getElementById(s);if(!t)return;const e=new Date().getHours();let a="Добро пожаловать";e>=5&&e<12?a="Доброе утро":e>=12&&e<18?a="Добрый день":a="Добрый вечер";const n=new Date,o=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],d=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],i=`${n.getDate()} ${d[n.getMonth()]}, ${o[n.getDay()]}`;t.innerHTML=`
        <div class="welcome-block">
            <p class="welcome-date">Сегодня, ${i}</p>
            <h1 class="welcome-title">${a},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}document.addEventListener("DOMContentLoaded",async()=>{let s=null;try{s=await(await fetch("./data/schedule.json")).json()}catch(t){console.error("Ошибка загрузки расписания:",t)}if(N("sidebar-root"),O("header-root"),ne("welcome-root"),G("azbyka-quote-root"),ee("azbyka-question-root"),Y("about-root"),K("contacts-root"),s)P("dashboard-root",s),F("calendar-root",s);else{const t=document.getElementById("dashboard-root");t&&(t.innerHTML="<p>Не удалось загрузить расписание.</p>")}se("azbyka-term-root"),V("footer-root"),await ae()});async function ae(){if(!localStorage.getItem("welcome_shown")){H({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");try{const e=await(await fetch("./data/updates.json")).json();localStorage.setItem("app_version",e.version)}catch(t){console.warn("Не удалось сохранить версию после приветствия",t)}return}try{const e=await(await fetch("./data/updates.json")).json();localStorage.getItem("app_version")!==e.version&&(e.showPopup&&H({type:e.type||"update",title:e.title,message:e.message,items:e.items,buttonText:e.buttonText,thanksText:e.thanksText}),localStorage.setItem("app_version",e.version))}catch(t){console.log("Не удалось проверить обновления",t)}}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(s=>console.log("[PWA] SW registered, scope:",s.scope)).catch(s=>console.warn("[PWA] SW error",s))});
