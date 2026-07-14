// Al Miraj Global — site behaviour: nav, mobile drawer, scroll reveal, counters

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  initNavScroll();
  initMobileDrawer();
  initActiveNavLink();
  initScrollReveal();
  initCounters();
  initScrollTop();
  initScrollProgress();
  initGallery();
});

function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.id = 'scrollProgress';
  document.body.appendChild(bar);

  const onScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    bar.style.width = `${Math.min(pct, 100)}%`;
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
}

function initNavScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    navbar.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileDrawer() {
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  const closeDrawer = () => {
    drawer.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  };

  const openDrawer = () => {
    drawer.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.innerHTML = '<i data-lucide="x"></i>';
    if (window.lucide) lucide.createIcons();
  };

  toggle.addEventListener('click', () => {
    drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) closeDrawer();
  });
}

function initActiveNavLink() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-drawer a').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('#')) return;
    link.classList.toggle('active', href === current);
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const groups = new Map();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const parent = el.parentElement;
      let index = groups.get(parent);
      if (index === undefined) index = 0;

      const delay = Math.min(index * 100, 500);
      el.style.transitionDelay = `${delay}ms`;
      el.classList.add('is-visible');

      groups.set(parent, index + 1);
      observer.unobserve(el);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  items.forEach(el => observer.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-num[data-count]');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animate);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animate(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function initScrollTop() {
  const btn = document.getElementById('scrollTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('is-visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---------- Gallery ----------

const GALLERY_IMAGES = [
  { file: '473078873_122180085860109524_4747070093290524680_n.jpg', category: 'departures', caption: 'Pilgrims welcomed with garlands before departure' },
  { file: '628864562_122228359160109524_7928017091704314517_n.jpg', category: 'departures', caption: 'An Umrah group departing Gujrat with the Al Miraj banner' },
  { file: '629922522_122228359202109524_6284308984733166669_n.jpg', category: 'departures', caption: 'A group dua before setting off for the Haramain' },
  { file: '631274490_122228362214109524_8308598593357888315_n.jpg', category: 'departures', caption: 'A pilgrim ready for departure day' },
  { file: '639449080_122230138394109524_1618846851487225845_n.jpg', category: 'departures', caption: 'An emotional welcome home at the airport' },
  { file: '639756226_122230138442109524_4709776562281509871_n.jpg', category: 'departures', caption: 'Family greeting a returning pilgrim with garlands' },
  { file: '640283476_122230138736109524_128374483896272598_n.jpg', category: 'departures', caption: 'A warm welcome for a returning pilgrim' },
  { file: '640304668_122230137782109524_1272085260673476014_n.jpg', category: 'departures', caption: 'A traveller at the airport gate' },
  { file: '641304645_122230138184109524_5832291891968884712_n.jpg', category: 'departures', caption: 'Travellers reunited on arrival day' },
  { file: '641452220_122230138490109524_179919853237880023_n.jpg', category: 'departures', caption: 'A pilgrim beginning his journey home' },
  { file: '641505541_122230138232109524_1934763318367594687_n.jpg', category: 'departures', caption: 'A warm embrace on arrival, luggage in tow' },
  { file: '540046090_122210393042109524_4164788780594674394_n.jpg', category: 'ziyarat', caption: 'Masjid al-Haram, Makkah, at night' },
  { file: '633571451_122229207026109524_7194353289339455048_n.jpg', category: 'ziyarat', caption: 'Almusalla Mosque — Alghamama, Madinah' },
  { file: '634913045_122229206942109524_9114751609806553159_n.jpg', category: 'ziyarat', caption: 'Masjid Ali bin Abi Talib, Madinah' },
  { file: '638038631_122229207068109524_8143909462169653211_n.jpg', category: 'ziyarat', caption: 'Masjid Abi Bakr Al-Siddiq, Madinah' },
  { file: '634778872_122229206732109524_7016215958734811025_n.jpg', category: 'ziyarat', caption: 'Masjid an-Nabawi under a clear Madinah sky' },
  { file: '635117489_122229206816109524_7650947530337943859_n.jpg', category: 'ziyarat', caption: 'A historic mosque along the Madinah skyline' },
  { file: '634342589_122229206984109524_2474332795484822086_n.jpg', category: 'ziyarat', caption: 'Another view of Madinah\'s historic mosques' },
  { file: '635610327_122229200606109524_5282623637359016972_n.jpg', category: 'ziyarat', caption: 'Masjid an-Nabawi, the Prophet\'s Mosque' },
  { file: '473264005_122180086478109524_4789843289661708156_n.jpg', category: 'ziyarat', caption: 'Group ziyarat at the Jabal Uhud historical site' },
  { file: '634028061_122229200516109524_2021645984979642753_n.jpg', category: 'museum', caption: 'A scale model of Masjid al-Haram on display, Madinah' },
  { file: '633942504_122229201206109524_223289850600551768_n.jpg', category: 'museum', caption: 'A scale model on display at the Ziyarat Museum, Madinah' },
  { file: '634133626_122229200654109524_3520804838425817913_n.jpg', category: 'museum', caption: 'A historic artifact on display at the Ziyarat Museum, Madinah' },
  { file: '634196238_122229200786109524_6084568661561279224_n.jpg', category: 'museum', caption: 'A historic artifact on display at the Ziyarat Museum, Madinah' },
  { file: '634257574_122229200204109524_3080877674711824190_n.jpg', category: 'museum', caption: 'Visitors exploring an interactive exhibit, Madinah' },
  { file: '634403263_122229201122109524_2956006751265262081_n.jpg', category: 'museum', caption: 'A detailed scale model of historic Madinah' },
  { file: '634440060_122229201164109524_3391182980526972596_n.jpg', category: 'museum', caption: 'Visitors viewing a scale model of Madinah' },
  { file: '634695500_122229200912109524_2287315112159747006_n.jpg', category: 'museum', caption: 'A historic artifact on display at the Ziyarat Museum, Madinah' },
  { file: '634849473_122229200696109524_3139438330473274833_n.jpg', category: 'museum', caption: 'A brass candelabra on display, Madinah' },
  { file: '635161097_122229200744109524_7453761928005142470_n.jpg', category: 'museum', caption: 'The museum\'s collectibles display, Madinah' },
  { file: '635276651_122229201080109524_4629545176140537659_n.jpg', category: 'museum', caption: 'A historic artifact on display at the Ziyarat Museum, Madinah' },
  { file: '635479366_122229200252109524_7088951242839729013_n.jpg', category: 'museum', caption: 'An interactive exhibit at the Ziyarat Museum, Madinah' },
  { file: '635593195_122229200474109524_3290884175139021814_n.jpg', category: 'museum', caption: 'A scale model of Masjid an-Nabawi, Madinah' },
  { file: '636030432_122229200558109524_211546398294782446_n.jpg', category: 'museum', caption: 'Scale models of the Haramain on display, Madinah' },
  { file: '636673216_122229200966109524_965605507820194668_n.jpg', category: 'museum', caption: 'A historic artifact on display at the Ziyarat Museum, Madinah' },
  { file: '637106645_122229200432109524_6804341545209477188_n.jpg', category: 'museum', caption: 'A close view of the Masjid an-Nabawi model, Madinah' },
  { file: '637300635_122229200828109524_3135086846757024318_n.jpg', category: 'museum', caption: 'A copper incense burner on display, Madinah' },
  { file: '638321092_122229201014109524_3370176413749563289_n.jpg', category: 'museum', caption: 'A long-necked jug on display, Madinah' },
];

let galleryState = { filter: 'all', index: 0 };

function initGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;

  renderGallery(grid);
  initGalleryFilters(grid);
  initLightbox();
}

function visibleGalleryImages() {
  return galleryState.filter === 'all'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === galleryState.filter);
}

function renderGallery(grid) {
  grid.innerHTML = GALLERY_IMAGES.map((img) => `
    <button type="button" class="gallery-item reveal" data-category="${img.category}" aria-label="View photo: ${img.caption}">
      <img src="images/${img.file}" alt="${img.caption}" loading="lazy">
      <span class="gallery-item-expand"><i data-lucide="maximize-2"></i></span>
      <span class="gallery-item-overlay"><span class="gallery-item-caption">${img.caption}</span></span>
    </button>
  `).join('');

  if (window.lucide) lucide.createIcons();
  initScrollReveal();

  grid.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const visible = visibleGalleryImages();
      const clickedFile = item.querySelector('img').getAttribute('src');
      const idx = visible.findIndex(img => `images/${img.file}` === clickedFile);
      openLightbox(idx >= 0 ? idx : 0);
    });
  });
}

function initGalleryFilters(grid) {
  const filters = document.querySelectorAll('.gallery-filter');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      galleryState.filter = btn.getAttribute('data-filter');

      grid.querySelectorAll('.gallery-item').forEach(item => {
        const match = galleryState.filter === 'all' || item.getAttribute('data-category') === galleryState.filter;
        item.classList.toggle('is-hidden', !match);
      });
    });
  });
}

function initLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const img = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  const show = (i) => {
    const visible = visibleGalleryImages();
    if (!visible.length) return;
    galleryState.index = (i + visible.length) % visible.length;
    const item = visible[galleryState.index];
    img.src = `images/${item.file}`;
    img.alt = item.caption;
    caption.textContent = item.caption;
  };

  window.openLightbox = (i) => {
    show(i);
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', () => show(galleryState.index - 1));
  nextBtn.addEventListener('click', () => show(galleryState.index + 1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(galleryState.index - 1);
    if (e.key === 'ArrowRight') show(galleryState.index + 1);
  });
}
