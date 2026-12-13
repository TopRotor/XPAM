(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(n){if(n.ep)return;n.ep=!0;const i=e(n);fetch(n.href,i)}})();function $(s,t,e=""){const o="http://www.w3.org/2000/svg",n=document.createElementNS(o,"svg");e&&n.setAttribute("class",e),n.setAttribute("aria-hidden","true"),n.setAttribute("focusable","false");const i=document.createElementNS(o,"use");return i.setAttribute("href",`${s}#${t}`),n.appendChild(i),n}function z(s){const t=document.getElementById(s);if(!t)return;const e="./assets/icons/sidebar-icons.svg",o=[{id:"schedule",label:"Календарь",icon:"icon-calendar"},{id:"about",label:"О храме",icon:"icon-church"},{id:"contacts",label:"Контакты",icon:"icon-phone"}];t.innerHTML=`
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
    `;const n=document.getElementById("sidebar-logo-box");n&&n.appendChild($(e,"icon-cross","icon-sm"));const i=document.getElementById("sidebar-menu");o.forEach(l=>{const d=document.createElement("li");d.className="sidebar-item",d.innerHTML=`
            <a href="#${l.id}" class="sidebar-link" data-id="${l.id}">
                <span class="sidebar-icon" id="icon-${l.id}"></span>
                <span class="sidebar-label">${l.label}</span>
            </a>
        `,i.appendChild(d),document.getElementById(`icon-${l.id}`).appendChild($(e,l.icon,"icon-sm"))});const a=t.querySelectorAll(".sidebar-link");a.forEach(l=>{l.addEventListener("click",()=>{a.forEach(d=>d.classList.remove("active")),l.classList.add("active"),window.innerWidth<768&&t.classList.remove("open")})});const c=document.getElementById("sidebarCollapseBtn");if(c){const l=()=>{const d=t.classList.contains("collapsed");c.setAttribute("aria-expanded",String(!d)),c.setAttribute("title",d?"Развернуть меню":"Свернуть меню")};c.setAttribute("aria-expanded","true"),c.addEventListener("click",()=>{t.classList.toggle("collapsed"),l()})}window.addEventListener("resize",()=>{window.innerWidth<768&&t.classList.remove("collapsed")})}function N(){const s=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return s==="dark"||!s&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function P(){const s=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",s?"dark":"light"),s?"dark":"light"}function O(s){const t=document.getElementById(s);if(!t)return;const e=N();t.innerHTML=`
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
    `;const o="./assets/icons/header-icons.svg",n=document.getElementById("navToggle");n.appendChild($(o,"icon-menu","icon-sm"));const i=document.getElementById("themeToggle"),a=c=>{i.innerHTML="";const l=c==="light"?"icon-light":"icon-dark";i.appendChild($(o,l,"icon-sm"))};a(e),i.addEventListener("click",()=>{const c=P();a(c)}),n.addEventListener("click",()=>{const c=document.getElementById("sidebar-root");c&&c.classList.toggle("open")})}async function W(s,t){const e=document.getElementById(s);if(!e)return;e.innerHTML=`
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
    `;const o="./assets/icons/dashboard-icons.svg",n=document.getElementById("btn-all-services");if(n){const r=$(o,"icon-calendar","icon-sm");r.style.marginRight="8px",n.prepend(r),n.addEventListener("click",()=>{const v=document.getElementById("schedule");v&&v.scrollIntoView({behavior:"smooth"})})}const i=document.getElementById("dashTitle"),a=document.getElementById("dashBadge"),c=document.getElementById("dashDate"),l=document.getElementById("dashServicesList"),d=new Date;d.setHours(0,0,0,0);let h=null,k=!1;if(d.getFullYear()===t.year&&d.getMonth()===t.monthIndex&&t.days[d.getDate()])h=d.getDate(),k=!0;else for(let r=d.getDate()+1;r<=31;r++)if(t.days[r]){h=r;break}if(h){const r=t.days[h],v=new Date(t.year,t.monthIndex,h),g=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],f=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],b=g[v.getDay()],y=f[v.getMonth()];if(c.textContent=`${b}, ${h} ${y}`,k)i.textContent="Богослужение сегодня",a.textContent="Сегодня",a.className="dash-badge today-badge";else{const w=Math.abs(v-d),u=Math.ceil(w/(1e3*60*60*24));i.textContent="Ближайшее богослужение",a.textContent=`через ${u} ${R(u)}`,a.className="dash-badge future-badge"}let p="";r.services.forEach(w=>{p+=`<div class="service-item">${w}</div>`}),r.saint&&(p+=`<div class="service-saint">${r.saint}</div>`),l.innerHTML=p}else i.textContent="Расписание",c.textContent="Нет данных на этот месяц",l.innerHTML="<p>Пожалуйста, проверьте расписание позже.</p>",a.style.display="none"}function R(s){const t=s%10,e=s%100;return e>=11&&e<=14?"дней":t===1?"день":t>=2&&t<=4?"дня":"дней"}function F(s,t){const e=document.getElementById(s);if(!e)return;const o=new Date;let n=null;if(o.getMonth()===t.monthIndex&&o.getFullYear()===t.year)n=o.getDate();else{const m=Object.keys(t.days).find(r=>t.days[r].services&&t.days[r].services.length>0);n=m?parseInt(m):1}let i="month";e.innerHTML=`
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
    `;const a=document.getElementById("calendar-content"),c=e.querySelectorAll(".view-btn");c.forEach(m=>{m.addEventListener("click",()=>{i=m.dataset.view,c.forEach(r=>r.classList.remove("active")),m.classList.add("active"),l()})});function l(){a.innerHTML="",i==="month"?d(a):k(a)}function d(m){const r=t.year,v=t.monthIndex,g=new Date(r,v+1,0).getDate();let f=new Date(r,v,1).getDay(),b=f===0?6:f-1,p=`<div class="weekdays-grid">${["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].map(u=>`<div class="weekday">${u}</div>`).join("")}</div>`;p+='<div class="calendar-grid">';for(let u=0;u<b;u++)p+='<div class="day-cell empty"></div>';for(let u=1;u<=g;u++){const A=new Date(r,v,u);let L="day-cell";A.getDay()===0&&(L+=" sunday");const E=t.days[u];E&&E.type==="feast"&&(L+=" feast-day"),n==u&&(L+=" selected"),p+=`<div class="${L}" data-day="${u}">`,p+=`<div class="day-number">${u}</div>`,E&&E.services&&(p+='<div class="day-services">',E.services.forEach(T=>{let I="dot-default",x="М";T.includes("Литургия")?(I="dot-liturgy",x="Л"):T.includes("Всенощное")?(I="dot-vigil",x="В"):T.includes("Заупокойная")&&(I="dot-default",x="З");const C=T.match(/\d{2}:\d{2}/),_=C?C[0]:"";p+=`
                        <div class="service-item">
                            <span class="dot ${I}"></span>
                            <span class="service-time">${_} ${x}</span>
                        </div>
                    `}),p+="</div>"),p+="</div>"}p+="</div>",p+='<div id="selected-day-card-container"></div>',m.innerHTML=p;const w=document.getElementById("selected-day-card-container");h(w),m.querySelectorAll(".day-cell[data-day]").forEach(u=>{u.addEventListener("click",()=>{n=parseInt(u.dataset.day),d(m)})})}function h(m){const r=t.days[n],v=document.createElement("div");if(v.className="selected-day-card",!r)v.innerHTML=`
        <div class="card-empty">
            <p><strong>В этот день богослужений в храме нет.</strong></p>
            <p>Просто можете помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer" style="color: var(--primary); text-decoration: underline;">молитвослов Азбука веры</a>).</p>
        </div>
    `;else{const g=new Date(t.year,t.monthIndex,n),f=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],b=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];let y="";r.services.forEach(w=>{y+=`<div class="card-service-item">${w}</div>`});let p=r.saint?`<div class="card-saint">${r.saint}</div>`:"";v.innerHTML=`
                <div class="card-header">
                    <div class="card-date">${n} ${b[t.monthIndex]}</div>
                    <div class="card-weekday">${f[g.getDay()]}</div>
                </div>
                <div class="card-body">
                    ${y}
                    ${p}
                </div>
            `}m.innerHTML="",m.appendChild(v),requestAnimationFrame(()=>v.classList.add("visible"))}function k(m){let r='<div class="list-view">';for(let v=1;v<=31;v++){const g=t.days[v];if(!g)continue;const f=new Date(t.year,t.monthIndex,v),b=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];let y="list-card";f.getDay()===0&&(y+=" sunday"),g.type==="feast"&&(y+=" feast-day"),r+=`<div class="${y}">`,r+=`<div class="list-date">${v} — ${b[f.getDay()]}</div>`,r+=`<div class="list-services">${g.services.join(" • ")}</div>`,g.saint&&(r+=`<div class="list-saint">${g.saint}</div>`),r+="</div>"}r+="</div>",m.innerHTML=r}l()}async function V(s){const t=document.getElementById(s);if(!t)return;let e="v0.0.0";try{const c=await fetch("./sw.js");if(c.ok){const d=(await c.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);d&&d[1]&&(e=d[1])}}catch(c){console.warn("Не удалось получить версию из sw.js",c)}const o="toprotor@protonmail.com",n=encodeURIComponent("Предложение по улучшению сайта храма"),i=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),a=`mailto:${o}?subject=${n}&body=${i}`;t.innerHTML=`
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
                        <a href="${a}" class="footer-feedback" title="Предложить улучшение">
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
    `}async function Y(s){const t=document.getElementById(s);if(!t)return;let e;try{e=await(await fetch("./data/about.json")).json()}catch(l){console.error("Ошибка загрузки данных о храме:",l),t.innerHTML="<p>Не удалось загрузить информацию о храме.</p>";return}const o=e.description.map(l=>`<p>${l}</p>`).join(""),n=e.history.map(l=>`<p>${l}</p>`).join(""),i=e.schedule_info.items.map(l=>`
        <li><strong>${l.name}:</strong> ${l.time}</li>
    `).join("");t.innerHTML=`
        <section class="about-section" id="about">
            <h2 class="section-title">${e.title}</h2>
            <p class="about-subtitle">${e.subtitle}</p>
            
            <!-- Верхняя часть: Две колонки (Текст + Фото) -->
            <div class="about-content">
                <div class="about-text">
                    ${o}
                    
                    <div class="about-schedule">
                        <h3>${e.schedule_info.title}</h3>
                        <ul>${i}</ul>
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
    `;const a=document.getElementById("historyContent"),c=document.getElementById("historyToggle");c.addEventListener("click",()=>{const l=a.classList.toggle("expanded");c.textContent=l?"Скрыть историю":"Читать историю полностью"})}async function K(s){const t=document.getElementById(s);if(!t)return;let e;try{e=await(await fetch("./data/contacts.json")).json()}catch(d){console.error("Ошибка загрузки контактов:",d),t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const o=e.working_hours.map(d=>`<li>${d}</li>`).join(""),n="55.828678, 38.201837";t.innerHTML=`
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
                            <ul class="info-hours">${o}</ul>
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
    `;const i="./assets/icons/contacts-icons.svg",a=document.getElementById("social-vk");a&&a.appendChild($(i,"icon-vk","icon-social-small"));const c=document.getElementById("directionsToggle"),l=document.getElementById("directionsContent");c&&l&&c.addEventListener("click",()=>{const d=l.classList.toggle("expanded");c.textContent=d?"Скрыть":"Как добраться"})}function H(s){const t=document.getElementById("infoModal");t&&t.remove();const e=document.createElement("div");e.id="infoModal",e.className="modal-overlay",s.type&&e.classList.add(`info-modal--${s.type}`);const o=s.items?`<ul class="info-list">${s.items.map(c=>`<li>${c}</li>`).join("")}</ul>`:`<p class="info-message">${s.message||""}</p>`;e.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${s.title||"Информация"}</h3>
                ${o}
                <button class="info-btn">${s.buttonText||"Понятно"}</button>
                ${s.thanksText?`<p class="info-thanks">${s.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(e),setTimeout(()=>e.classList.add("active"),10);const n=e.querySelector(".modal-close"),i=e.querySelector(".info-btn"),a=()=>{e.classList.remove("active"),setTimeout(()=>e.remove(),300)};n.addEventListener("click",a),i.addEventListener("click",a),e.addEventListener("click",c=>{c.target===e&&a()})}const U="https://azbyka.ru/wp-json/az/v1";async function B(s,t=null){try{const e=await fetch(`${U}/${s}`);if(!e.ok)throw new Error(`HTTP ${e.status}`);const o=await e.json();return o&&o.html?o:t}catch(e){return console.warn(`[Азбука] ${s} недоступен, используем fallback`,e),t}}function j(s,t,e){setInterval(async()=>{const o=await B(s,null);o&&e(o)},t)}function Q(s,t=null){if(!s)return t;const e=s.match(/href\s*=\s*["']([^"']+)["']/i);return e&&e[1]?e[1]:t}function S(s,t,e){const{label:o,modifier:n,showButton:i=!0,buttonText:a="Читать на Азбуке.ру →"}=e,c=t.link||Q(t.html,null),l=i&&!!c;s.innerHTML=`
        <div class="azbyka-widget ${n}">
            <div class="azbyka-label">${o}</div>
            <div class="azbyka-text">${t.html}</div>
            ${l?`
                <div class="azbyka-actions">
                    <a href="${c}" target="_blank" rel="noopener" class="azbyka-btn">
                        ${a}
                    </a>
                </div>`:""}
        </div>
    `}function M(s,t){s.innerHTML=`
        <div class="azbyka-widget">
            <div class="azbyka-label">${t}</div>
            <div class="azbyka-loader">Загрузка...</div>
        </div>
    `}const D="bquote-of-day",J=300*1e3,X={html:`<p>«Ибо так возлюбил Бог мир, что отдал Сына Своего Единородного,
            дабы всякий верующий в Него, не погиб, но имел жизнь вечную».</p>
           <a href="https://azbyka.ru/biblia/?Jn.3:16" target="_blank" rel="noopener">(Ин. 3:16)</a>`};async function G(s){const t=document.getElementById(s);if(!t)return;M(t,"Цитата дня");const e=await B(D,X),o=n=>S(t,n,{label:"Цитата дня",modifier:"azbyka-quote"});o(e),j(D,J,o)}const Z="question-of-day";async function ee(s){const t=document.getElementById(s);if(!t)return;M(t,"Вопрос дня");const e=await B(Z,null);if(!e){t.style.display="none";return}S(t,e,{label:"Вопрос дня",modifier:"azbyka-question",buttonText:"Читать ответ →"})}const q="term-of-day",te=300*1e3;async function se(s){const t=document.getElementById(s);if(!t)return;M(t,"Термин дня");const e=await B(q,null);if(!e){t.style.display="none";return}const o=n=>S(t,n,{label:"Термин дня",modifier:"azbyka-term",buttonText:"Читать в энциклопедии →"});o(e),j(q,te,o)}function ne(s){const t=document.getElementById(s);if(!t)return;const e=new Date().getHours();let o="Добро пожаловать";e>=5&&e<12?o="Доброе утро":e>=12&&e<18?o="Добрый день":o="Добрый вечер";const n=new Date,i=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],a=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],c=`${n.getDate()} ${a[n.getMonth()]}, ${i[n.getDay()]}`;t.innerHTML=`
        <div class="welcome-block">
            <p class="welcome-date">Сегодня, ${c}</p>
            <h1 class="welcome-title">${o},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}function oe(){if(window.matchMedia("(display-mode: standalone)").matches||window.navigator.standalone||localStorage.getItem("install_prompt_shown"))return;const e=window.navigator.userAgent.toLowerCase(),o=/iphone|ipad|ipod/.test(e),n=/android/.test(e);if(!o&&!n)return;let i=null;const a=document.createElement("div");a.className="install-prompt",document.body.appendChild(a);const c=l=>{let d="",h="";o?(d='Нажмите «Поделиться» в Safari и выберите «На экран "Домой"».',h='<button class="install-prompt-close">Понятно</button>'):n&&(l==="native"?(d="Нажмите кнопку ниже, чтобы установить приложение.",h=`
                    <button class="install-prompt-btn" id="nativeInstallBtn">Установить</button>
                    <button class="install-prompt-close">Понятно</button>
                `):(d="Найдите в настройках браузера пункт «Установить приложение» или «Добавить на главный экран». Если не получается, попробуйте открыть сайт в <b>Chrome</b>.",h='<button class="install-prompt-close">Понятно</button>')),a.innerHTML=`
            <div class="install-prompt-content">
                <div class="install-prompt-text">
                    <strong>Установите приложение</strong>
                    <p>${d}</p>
                </div>
                <div class="install-prompt-actions">
                    ${h}
                </div>
            </div>
        `,a.querySelector(".install-prompt-close").addEventListener("click",()=>{a.classList.remove("visible"),setTimeout(()=>a.remove(),300),localStorage.setItem("install_prompt_shown","true")});const m=a.querySelector("#nativeInstallBtn");m&&i&&m.addEventListener("click",async()=>{i.prompt(),await i.userChoice,i=null,a.classList.remove("visible"),setTimeout(()=>a.remove(),300),localStorage.setItem("install_prompt_shown","true")}),setTimeout(()=>a.classList.add("visible"),100)};window.addEventListener("beforeinstallprompt",l=>{l.preventDefault(),i=l,a.innerHTML||c("native")}),setTimeout(()=>{!i&&!a.innerHTML&&c("fallback")},2e3)}document.addEventListener("DOMContentLoaded",async()=>{let s=null;try{s=await(await fetch("./data/schedule.json")).json()}catch(t){console.error("Ошибка загрузки расписания:",t)}if(z("sidebar-root"),O("header-root"),ne("welcome-root"),G("azbyka-quote-root"),ee("azbyka-question-root"),Y("about-root"),K("contacts-root"),s)W("dashboard-root",s),F("calendar-root",s);else{const t=document.getElementById("dashboard-root");t&&(t.innerHTML="<p>Не удалось загрузить расписание.</p>")}se("azbyka-term-root"),V("footer-root"),oe(),await ae()});async function ae(){if(!localStorage.getItem("welcome_shown")){H({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");try{const e=await(await fetch("./data/updates.json")).json();localStorage.setItem("app_version",e.version)}catch(t){console.warn("Не удалось сохранить версию после приветствия",t)}return}try{const e=await(await fetch("./data/updates.json")).json();localStorage.getItem("app_version")!==e.version&&(e.showPopup&&H({type:e.type||"update",title:e.title,message:e.message,items:e.items,buttonText:e.buttonText,thanksText:e.thanksText}),localStorage.setItem("app_version",e.version))}catch(t){console.log("Не удалось проверить обновления",t)}}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(s=>console.log("[PWA] SW registered, scope:",s.scope)).catch(s=>console.warn("[PWA] SW error",s))});
