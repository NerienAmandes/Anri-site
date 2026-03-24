// ============================================================
// IS_LIVE — поменяй на true перед стримом
// ============================================================
const IS_LIVE = true;

document.querySelectorAll('.live-dot').forEach(d => d.classList.toggle('online', IS_LIVE));
document.querySelectorAll('.nav-live').forEach(el => {
  el.childNodes.forEach(n => {
    if (n.nodeType === 3 && n.textContent.trim()) n.textContent = IS_LIVE ? 'Live' : 'Offline'
  });
});


// ============================================================
// ТЕМА — переключалка
// ============================================================
const savedTheme = localStorage.getItem('anri-theme') || 'dark';
document.body.classList.add(savedTheme);
document.documentElement.className = savedTheme;

const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isLight = document.body.classList.contains('light');
    const newTheme = isLight ? 'dark' : 'light';
    document.body.classList.replace(isLight ? 'light' : 'dark', newTheme);
    document.documentElement.className = newTheme;
    localStorage.setItem('anri-theme', newTheme);
  });
}

// ============================================================
// ЛОАДЕР — пламя
// ============================================================
function createLoader() {
  const l = document.createElement('div');
  l.className = 'loader';
  l.id = 'loader';
  l.innerHTML = `<svg class="loader-flame" width="48" height="60" viewBox="0 0 48 60" fill="none">
    <path d="M24 4C24 4 38 20 38 34C38 44 32 52 24 52C16 52 10 44 10 34C10 20 24 4 24 4Z" fill="rgba(200,80,20,0.7)" stroke="rgba(220,120,40,0.4)" stroke-width="1"/>
    <path d="M24 18C24 18 32 28 32 36C32 42 28 46 24 46C20 46 16 42 16 36C16 28 24 18 24 18Z" fill="rgba(220,140,30,0.6)"/>
    <path d="M24 28C24 28 28 34 28 38C28 41 26 43 24 43C22 43 20 41 20 38C20 34 24 28 24 28Z" fill="rgba(240,200,80,0.7)"/>
  </svg>
  <div class="loader-name">АНРИ</div>
  <div class="loader-sub">открываем хроники</div>`;
  document.body.prepend(l);
  return l;
}

const loader = createLoader();
setTimeout(() => {
  loader.classList.add('fade-out');
  setTimeout(() => loader.classList.add('hidden'), 600)
}, 2000);

// ============================================================
// КАРТИНКА ПЕРСОНАЖА
// ============================================================
const img = document.getElementById('char-img');
const ph = document.getElementById('char-ph');
if (img) {
  img.onload = () => {
    if (img.naturalWidth > 0) {
      img.style.display = 'block';
      if (ph) ph.style.display = 'none'
    }
  };
  if (img.complete && img.naturalWidth > 0) {
    img.style.display = 'block';
    if (ph) ph.style.display = 'none'
  }
}

// ============================================================
// ИСКРЫ
// ============================================================
const sp = document.getElementById('sparks');
if (sp) {
  for (let i = 0; i < 14; i++) {
    const s = document.createElement('div');
    s.className = 'spark';
    s.style.cssText = `left:${(Math.random() * 70 + 15).toFixed(1)}%;bottom:${(Math.random() * 40).toFixed(0)}px;--d:${(Math.random() * 5 + 3).toFixed(1)}s;--dl:-${(Math.random() * 5).toFixed(1)}s;--x:${(Math.random() * 50 - 25).toFixed(0)}px`;
    sp.appendChild(s);
  }
}

// ============================================================
// ПОЛОСКИ
// ============================================================
setTimeout(() => {
  document.querySelectorAll('.stat-fill').forEach(el => {
    el.style.width = el.dataset.w + '%'
  });
}, 400);

// ============================================================
// МОБИЛЬНОЕ МЕНЮ
// ============================================================
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');
const overlay = document.getElementById('mobile-overlay');
if (burger) {
  burger.addEventListener('click', () => {
    const open = mobileMenu.classList.contains('open');
    burger.classList.toggle('open', !open);
    mobileMenu.classList.toggle('open', !open);
    overlay.classList.toggle('open', !open);
    document.body.style.overflow = open ? '' : 'hidden';
  });
  overlay.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  });
}

// ============================================================
// ПЕРЕХОДЫ МЕЖДУ СТРАНИЦАМИ
// ============================================================
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (!href || href.startsWith('http') || href.startsWith('#') || !href.endsWith('.html')) return;
  link.addEventListener('click', e => {
    e.preventDefault();
    document.body.classList.add('page-exit');
    setTimeout(() => {
      window.location.href = href
    }, 300);
  });
});

// ============================================================
// ПЛАТФОРМЫ — редактируй этот список
// ============================================================
const PLATFORMS = [
  {name: 'Twitch', handle: 'твой_ник', href: 'https://twitch.tv/', icon: 'twitch'},
  {name: 'ВКонтакте', handle: 'твой_ник', href: '#', icon: 'vk'},
  {name: 'Telegram', handle: 'твой_ник', href: '#', icon: 'telegram'},
  {name: 'YouTube', handle: 'твой_ник', href: '#', icon: 'youtube'},
  {name: 'Discord', handle: 'твой_ник', href: '#', icon: 'discord'},
];

const platGrid = document.getElementById('plat-grid');
if (platGrid && typeof ICONS !== 'undefined') {
  PLATFORMS.forEach(p => {
    const a = document.createElement('a');
    a.className = 'plat-card';
    a.href = p.href;
    if (p.href !== '#') a.tarconst
    IS_LIVE = false;

// Состояние Live
    document.querySelectorAll('.live-dot').forEach(d => d.classList.toggle('online', IS_LIVE));
    document.querySelectorAll('.nav-live').forEach(el => {
      const statusText = el.lastChild;
      if (statusText) statusText.textContent = IS_LIVE ? ' Live' : ' Offline';
    });

// Переключатель темы
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        const isLight = document.body.classList.contains('light');
        const newTheme = isLight ? 'dark' : 'light';
        document.body.classList.toggle('light');
        document.documentElement.className = newTheme;
        localStorage.setItem('anri-theme', newTheme);
      });
    }

// Генерация искр
    const sparksContainer = document.getElementById('sparks');
    if (sparksContainer) {
      for (let i = 0; i < 15; i++) {
        const s = document.createElement('div');
        s.className = 'spark';
        s.style.left = Math.random() * 100 + '%';
        s.style.bottom = Math.random() * 20 + '%';
        s.style.animationDelay = Math.random() * 5 + 's';
        sparksContainer.appendChild(s);
      }
    }

// Бургер-меню
    const burger = document.getElementById('burger');
    const mobileMenu = document.getElementById('mobile-menu');
    const overlay = document.getElementById('mobile-overlay');

    if (burger) {
      burger.addEventListener('click', () => {
        burger.classList.toggle('open');
        mobileMenu.classList.toggle('open');
        overlay.classList.toggle('open');
      });
    }
    get = '_blank';
    a.innerHTML = `
      <div class="plat-ico-wrap">${ICONS[p.icon] || ''}</div>
      <div>
        <div class="plat-name">${p.name}</div>
        <div class="plat-handle">${p.handle}</div>
      </div>`;
    platGrid.appendChild(a);
  });
}
