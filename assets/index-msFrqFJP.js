(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))d(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&d(i)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function d(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();function $(n,t,e=""){const d="http://www.w3.org/2000/svg",s=document.createElementNS(d,"svg");e&&s.setAttribute("class",e),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false");const o=document.createElementNS(d,"use");return o.setAttribute("href",`${n}#${t}`),s.appendChild(o),s}function H(n){const t=document.getElementById(n);if(!t)return;const e="./assets/icons/sidebar-icons.svg",d=[{id:"schedule",label:"Календарь",icon:"icon-calendar"},{id:"about",label:"О храме",icon:"icon-church"},{id:"contacts",label:"Контакты",icon:"icon-phone"}];t.innerHTML=`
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
    `;const s=document.getElementById("sidebar-logo-box");s&&s.appendChild($(e,"icon-cross","icon-sm"));const o=document.getElementById("sidebar-menu");d.forEach(c=>{const r=document.createElement("li");r.className="sidebar-item",r.innerHTML=`
            <a href="#${c.id}" class="sidebar-link" data-id="${c.id}">
                <span class="sidebar-icon" id="icon-${c.id}"></span>
                <span class="sidebar-label">${c.label}</span>
            </a>
        `,o.appendChild(r),document.getElementById(`icon-${c.id}`).appendChild($(e,c.icon,"icon-sm"))});const i=t.querySelectorAll(".sidebar-link");i.forEach(c=>{c.addEventListener("click",()=>{i.forEach(r=>r.classList.remove("active")),c.classList.add("active"),window.innerWidth<768&&t.classList.remove("open")})});const a=document.getElementById("sidebarCollapseBtn");if(a){const c=()=>{const r=t.classList.contains("collapsed");a.setAttribute("aria-expanded",String(!r)),a.setAttribute("title",r?"Развернуть меню":"Свернуть меню")};a.setAttribute("aria-expanded","true"),a.addEventListener("click",()=>{t.classList.toggle("collapsed"),c()})}window.addEventListener("resize",()=>{window.innerWidth<768&&t.classList.remove("collapsed")})}function q(){const n=localStorage.getItem("theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches;return n==="dark"||!n&&t?(document.body.classList.add("dark-theme"),"dark"):(document.body.classList.remove("dark-theme"),"light")}function D(){const n=document.body.classList.toggle("dark-theme");return localStorage.setItem("theme",n?"dark":"light"),n?"dark":"light"}function j(n){const t=document.getElementById(n);if(!t)return;const e=q();t.innerHTML=`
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
    `;const d="./assets/icons/header-icons.svg",s=document.getElementById("navToggle");s.appendChild($(d,"icon-menu","icon-sm"));const o=document.getElementById("themeToggle"),i=a=>{o.innerHTML="";const c=a==="light"?"icon-light":"icon-dark";o.appendChild($(d,c,"icon-sm"))};i(e),o.addEventListener("click",()=>{const a=D();i(a)}),s.addEventListener("click",()=>{const a=document.getElementById("sidebar-root");a&&a.classList.toggle("open")})}async function _(n,t){const e=document.getElementById(n);if(!e)return;e.innerHTML=`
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
    `;const d="./assets/icons/dashboard-icons.svg",s=document.getElementById("btn-all-services");if(s){const l=$(d,"icon-calendar","icon-sm");l.style.marginRight="8px",s.prepend(l),s.addEventListener("click",()=>{const v=document.getElementById("schedule");v&&v.scrollIntoView({behavior:"smooth"})})}const o=document.getElementById("dashTitle"),i=document.getElementById("dashBadge"),a=document.getElementById("dashDate"),c=document.getElementById("dashServicesList"),r=new Date;r.setHours(0,0,0,0);let g=null,E=!1;if(r.getFullYear()===t.year&&r.getMonth()===t.monthIndex&&t.days[r.getDate()])g=r.getDate(),E=!0;else for(let l=r.getDate()+1;l<=31;l++)if(t.days[l]){g=l;break}if(g){const l=t.days[g],v=new Date(t.year,t.monthIndex,g),h=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],f=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],b=h[v.getDay()],y=f[v.getMonth()];if(a.textContent=`${b}, ${g} ${y}`,E)o.textContent="Богослужение сегодня",i.textContent="Сегодня",i.className="dash-badge today-badge";else{const w=Math.abs(v-r),m=Math.ceil(w/(1e3*60*60*24));o.textContent="Ближайшее богослужение",i.textContent=`через ${m} ${A(m)}`,i.className="dash-badge future-badge"}let u="";l.services.forEach(w=>{u+=`<div class="service-item">${w}</div>`}),l.saint&&(u+=`<div class="service-saint">${l.saint}</div>`),c.innerHTML=u}else o.textContent="Расписание",a.textContent="Нет данных на этот месяц",c.innerHTML="<p>Пожалуйста, проверьте расписание позже.</p>",i.style.display="none"}function A(n){const t=n%10,e=n%100;return e>=11&&e<=14?"дней":t===1?"день":t>=2&&t<=4?"дня":"дней"}function W(n,t){const e=document.getElementById(n);if(!e)return;const d=new Date;let s=null;if(d.getMonth()===t.monthIndex&&d.getFullYear()===t.year)s=d.getDate();else{const p=Object.keys(t.days).find(l=>t.days[l].services&&t.days[l].services.length>0);s=p?parseInt(p):1}let o="month";e.innerHTML=`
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
    `;const i=document.getElementById("calendar-content"),a=e.querySelectorAll(".view-btn");a.forEach(p=>{p.addEventListener("click",()=>{o=p.dataset.view,a.forEach(l=>l.classList.remove("active")),p.classList.add("active"),c()})});function c(){i.innerHTML="",o==="month"?r(i):E(i)}function r(p){const l=t.year,v=t.monthIndex,h=new Date(l,v+1,0).getDate();let f=new Date(l,v,1).getDay(),b=f===0?6:f-1,u=`<div class="weekdays-grid">${["Пн","Вт","Ср","Чт","Пт","Сб","Вс"].map(m=>`<div class="weekday">${m}</div>`).join("")}</div>`;u+='<div class="calendar-grid">';for(let m=0;m<b;m++)u+='<div class="day-cell empty"></div>';for(let m=1;m<=h;m++){const C=new Date(l,v,m);let L="day-cell";C.getDay()===0&&(L+=" sunday");const k=t.days[m];k&&k.type==="feast"&&(L+=" feast-day"),s==m&&(L+=" selected"),u+=`<div class="${L}" data-day="${m}">`,u+=`<div class="day-number">${m}</div>`,k&&k.services&&(u+='<div class="day-services">',k.services.forEach(x=>{let I="dot-default",T="М";x.includes("Литургия")?(I="dot-liturgy",T="Л"):x.includes("Всенощное")?(I="dot-vigil",T="В"):x.includes("Заупокойная")&&(I="dot-default",T="З");const B=x.match(/\d{2}:\d{2}/),S=B?B[0]:"";u+=`
                        <div class="service-item">
                            <span class="dot ${I}"></span>
                            <span class="service-time">${S} ${T}</span>
                        </div>
                    `}),u+="</div>"),u+="</div>"}u+="</div>",u+='<div id="selected-day-card-container"></div>',p.innerHTML=u;const w=document.getElementById("selected-day-card-container");g(w),p.querySelectorAll(".day-cell[data-day]").forEach(m=>{m.addEventListener("click",()=>{s=parseInt(m.dataset.day),r(p)})})}function g(p){const l=t.days[s],v=document.createElement("div");if(v.className="selected-day-card",!l)v.innerHTML=`
        <div class="card-empty">
            <p><strong>В этот день богослужений в храме нет.</strong></p>
            <p>Просто можете помолиться дома (<a href="https://azbyka.ru/molitvoslov/1/ezhednevnye-molitvy" target="_blank" rel="noopener noreferrer" style="color: var(--primary); text-decoration: underline;">молитвослов Азбука веры</a>).</p>
        </div>
    `;else{const h=new Date(t.year,t.monthIndex,s),f=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],b=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];let y="";l.services.forEach(w=>{y+=`<div class="card-service-item">${w}</div>`});let u=l.saint?`<div class="card-saint">${l.saint}</div>`:"";v.innerHTML=`
                <div class="card-header">
                    <div class="card-date">${s} ${b[t.monthIndex]}</div>
                    <div class="card-weekday">${f[h.getDay()]}</div>
                </div>
                <div class="card-body">
                    ${y}
                    ${u}
                </div>
            `}p.innerHTML="",p.appendChild(v),requestAnimationFrame(()=>v.classList.add("visible"))}function E(p){let l='<div class="list-view">';for(let v=1;v<=31;v++){const h=t.days[v];if(!h)continue;const f=new Date(t.year,t.monthIndex,v),b=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];let y="list-card";f.getDay()===0&&(y+=" sunday"),h.type==="feast"&&(y+=" feast-day"),l+=`<div class="${y}">`,l+=`<div class="list-date">${v} — ${b[f.getDay()]}</div>`,l+=`<div class="list-services">${h.services.join(" • ")}</div>`,h.saint&&(l+=`<div class="list-saint">${h.saint}</div>`),l+="</div>"}l+="</div>",p.innerHTML=l}c()}async function z(n){const t=document.getElementById(n);if(!t)return;let e="v0.0.0";try{const a=await fetch("./sw.js");if(a.ok){const r=(await a.text()).match(/const APP_VERSION\s*=\s*['"]([^'"]+)['"]/);r&&r[1]&&(e=r[1])}}catch(a){console.warn("Не удалось получить версию из sw.js",a)}const d="toprotor@protonmail.com",s=encodeURIComponent("Предложение по улучшению сайта храма"),o=encodeURIComponent(`Здравствуйте! У меня есть предложение по улучшению сайта:

`),i=`mailto:${d}?subject=${s}&body=${o}`;t.innerHTML=`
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
                        <a href="${i}" class="footer-feedback" title="Предложить улучшение">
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
    `}async function N(n){const t=document.getElementById(n);if(!t)return;let e;try{e=await(await fetch("./data/about.json")).json()}catch(c){console.error("Ошибка загрузки данных о храме:",c),t.innerHTML="<p>Не удалось загрузить информацию о храме.</p>";return}const d=e.description.map(c=>`<p>${c}</p>`).join(""),s=e.history.map(c=>`<p>${c}</p>`).join(""),o=e.schedule_info.items.map(c=>`
        <li><strong>${c.name}:</strong> ${c.time}</li>
    `).join("");t.innerHTML=`
        <section class="about-section" id="about">
            <h2 class="section-title">${e.title}</h2>
            <p class="about-subtitle">${e.subtitle}</p>
            
            <!-- Верхняя часть: Две колонки (Текст + Фото) -->
            <div class="about-content">
                <div class="about-text">
                    ${d}
                    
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
                    ${s}
                </div>
                <button class="history-toggle-btn" id="historyToggle">
                    Читать историю полностью
                </button>
            </div>
        </section>
    `;const i=document.getElementById("historyContent"),a=document.getElementById("historyToggle");a.addEventListener("click",()=>{const c=i.classList.toggle("expanded");a.textContent=c?"Скрыть историю":"Читать историю полностью"})}async function O(n){const t=document.getElementById(n);if(!t)return;let e;try{e=await(await fetch("./data/contacts.json")).json()}catch(r){console.error("Ошибка загрузки контактов:",r),t.innerHTML="<p>Не удалось загрузить контакты.</p>";return}const d=e.working_hours.map(r=>`<li>${r}</li>`).join(""),s="55.828678, 38.201837";t.innerHTML=`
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
                            <ul class="info-hours">${d}</ul>
                        </div>
                    </div>

                    <!-- Правая часть: Проезд -->
                    <div class="contacts-side">
                        <div class="directions-wrapper">
                            <div class="directions-content" id="directionsContent">
                                <p>${e.directions}</p>
                                <a href="https://yandex.ru/maps/?rtext=~${s}&rtt=auto" target="_blank" rel="noopener" class="btn-route">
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
    `;const o="./assets/icons/contacts-icons.svg",i=document.getElementById("social-vk");i&&i.appendChild($(o,"icon-vk","icon-social-small"));const a=document.getElementById("directionsToggle"),c=document.getElementById("directionsContent");a&&c&&a.addEventListener("click",()=>{const r=c.classList.toggle("expanded");a.textContent=r?"Скрыть":"Как добраться"})}function M(n){const t=document.getElementById("infoModal");t&&t.remove();const e=document.createElement("div");e.id="infoModal",e.className="modal-overlay",n.type&&e.classList.add(`info-modal--${n.type}`);const d=n.items?`<ul class="info-list">${n.items.map(a=>`<li>${a}</li>`).join("")}</ul>`:`<p class="info-message">${n.message||""}</p>`;e.innerHTML=`
        <div class="modal-content info-modal">
            <button class="modal-close" aria-label="Закрыть">&times;</button>
            <div class="modal-body">
                <h3 class="info-title">${n.title||"Информация"}</h3>
                ${d}
                <button class="info-btn">${n.buttonText||"Понятно"}</button>
                ${n.thanksText?`<p class="info-thanks">${n.thanksText}</p>`:""}
            </div>
        </div>
    `,document.body.appendChild(e),setTimeout(()=>e.classList.add("active"),10);const s=e.querySelector(".modal-close"),o=e.querySelector(".info-btn"),i=()=>{e.classList.remove("active"),setTimeout(()=>e.remove(),300)};s.addEventListener("click",i),o.addEventListener("click",i),e.addEventListener("click",a=>{a.target===e&&i()})}function P(n){const t=document.getElementById(n);if(!t)return;const e={html:`<p>«Ибо так возлюбил Бог мир, что отдал Сына Своего Единородного, дабы всякий верующий в Него, не погиб, но имел жизнь вечную».</p>
               <a href="https://azbyka.ru/biblia/?Jn.3:16" target="_blank" rel="noopener">(Ин. 3:16)</a>`};t.innerHTML=`
        <div class="azbyka-quote" id="az_quote_wrap">
            <div class="quote-label">Цитата дня</div>
            <div class="quote-loader">Загрузка цитаты...</div>
        </div>
    `;const d=s=>{const o=document.getElementById("az_quote_wrap");if(!o)return;let i="https://azbyka.ru/biblia";const a=s.html.match(/href="([^"]+)"/);a&&a[1]&&(i=a[1]),o.innerHTML=`
            <div class="quote-label">Цитата дня</div>
            <div class="quote-text-wrapper">
                ${s.html}
            </div>
            
            <!-- Явная кнопка на Азбуку -->
            <div class="quote-actions">
                <a href="${i}" target="_blank" rel="noopener" class="quote-btn">
                    Читать на Азбуке.ру →
                </a>
            </div>
        `};fetch("https://azbyka.ru/wp-json/az/v1/bquote-of-day").then(s=>{if(!s.ok)throw new Error("Ошибка сети");return s.json()}).then(s=>{s&&s.html?d(s):d(e)}).catch(s=>{console.warn("Азбука недоступна, показываем резервную цитату",s),d(e)})}function V(n){const t=document.getElementById(n);if(!t)return;const e=new Date().getHours();let d="Добро пожаловать";e>=5&&e<12?d="Доброе утро":e>=12&&e<18?d="Добрый день":d="Добрый вечер";const s=new Date,o=["Воскресенье","Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"],i=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"],a=`${s.getDate()} ${i[s.getMonth()]}, ${o[s.getDay()]}`;t.innerHTML=`
        <div class="welcome-block">
            <p class="welcome-date">Сегодня, ${a}</p>
            <h1 class="welcome-title">${d},</h1>
            <p class="welcome-subtitle">дорогие братья и сестры!</p>
        </div>
    `}document.addEventListener("DOMContentLoaded",async()=>{let n=null;try{n=await(await fetch("./data/schedule.json")).json()}catch(t){console.error("Ошибка загрузки расписания:",t)}if(H("sidebar-root"),j("header-root"),V("welcome-root"),P("azbyka-quote-root"),N("about-root"),O("contacts-root"),n)_("dashboard-root",n),W("calendar-root",n);else{const t=document.getElementById("dashboard-root");t&&(t.innerHTML="<p>Не удалось загрузить расписание.</p>")}z("footer-root"),await F()});async function F(){if(!localStorage.getItem("welcome_shown")){M({type:"announcement",title:"Мир Вам и благословение!",message:"Добро пожаловать в пространство Храма Георгия Победоносца. Здесь вы найдете расписание богослужений, историю прихода и многое другое.",buttonText:"Храни Господь",thanksText:"Спаси Господи!"}),localStorage.setItem("welcome_shown","true");try{const e=await(await fetch("./data/updates.json")).json();localStorage.setItem("app_version",e.version)}catch(t){console.warn("Не удалось сохранить версию после приветствия",t)}return}try{const e=await(await fetch("./data/updates.json")).json();localStorage.getItem("app_version")!==e.version&&(e.showPopup&&M({type:e.type||"update",title:e.title,message:e.message,items:e.items,buttonText:e.buttonText,thanksText:e.thanksText}),localStorage.setItem("app_version",e.version))}catch(t){console.log("Не удалось проверить обновления",t)}}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").then(n=>console.log("[PWA] SW registered, scope:",n.scope)).catch(n=>console.warn("[PWA] SW error",n))});
