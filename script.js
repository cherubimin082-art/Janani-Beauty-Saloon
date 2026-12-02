/* =====================================================
   SALON DETAILS: edit everything here in one place
   ===================================================== */
const CONFIG = {
  name: 'Janani Beauty Saloon',
  phone: '+917010760076',
  phoneDisplay: '+91 70107 60076',
  whatsapp: '917010760076',
  whatsappMessage: 'Hi Janani Beauty Saloon, I would like to book an appointment.',
  email: 'info@jananibeautysaloon.com', // TODO
  address: 'No 2, Muthu Saravanan Complex,\nOpposite to DABC Orchid Apartment,\nPolachery, Tamil Nadu 600127',
  hours: 'Monday – Sunday\n10:00 AM – 8:00 PM', // TODO: confirm
  mapsQuery: 'Janani Beauty Saloon, Muthu Saravanan Complex, Polachery, Tamil Nadu 600127',
  instagram: '#',
  facebook: '#',
  // Gallery photos: add a line per photo. cat must be 'makeup' or 'hair' (matches the filter tabs)
  gallery: [
    { src: 'images/hero.jpg', title: 'Bridal Glam', label: 'Bridal Makeup', cat: 'makeup' },
    { src: 'images/about-1.jpg', title: 'Jasmine Fishtail Braid', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/bridal-hair.jpg', title: 'Bridal Hairstyle Collection', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/about-2.jpg', title: 'Rose & Jasmine Braid', label: 'Haircut & Hairstyle', cat: 'hair' },
    // Haircut & Hairstyles — photos
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.20.27 PM (1).jpeg', title: 'Elegant Bridal Braid', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.20.27 PM.jpeg', title: 'Classic Hair Style', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.20.28 PM.jpeg', title: 'Floral Hair Design', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.20.29 PM.jpeg', title: 'Silk Blow-Out', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.20.58 PM (1).jpeg', title: 'Layered Cut', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.20.58 PM.jpeg', title: 'Modern Layers', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.21.00 PM.jpeg', title: 'Jasmine Puff Style', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.21.01 PM (1).jpeg', title: 'Bridal Updo', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.21.01 PM.jpeg', title: 'Rose Pin-Up Look', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.21.02 PM.jpeg', title: 'Smooth Blowdry', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.21.03 PM.jpeg', title: 'Curled Party Look', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.21.04 PM (1).jpeg', title: 'Side-Swept Style', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.21.04 PM.jpeg', title: 'Half-Up Half-Down', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.21.05 PM.jpeg', title: 'Loose Wave Finish', label: 'Haircut & Hairstyle', cat: 'hair' },
    { src: 'images/Haircut and hairstyles/WhatsApp Image 2026-12-01 at 3.21.06 PM.jpeg', title: 'Fresh Precision Cut', label: 'Haircut & Hairstyle', cat: 'hair' },
    // Haircut & Hairstyles — videos
    { src: 'images/Haircut and hairstyles/WhatsApp Video 2026-12-01 at 3.20.28 PM.mp4', title: 'Styling in Action', label: 'Haircut & Hairstyle', cat: 'hair', type: 'video' },
    { src: 'images/Haircut and hairstyles/WhatsApp Video 2026-12-01 at 3.20.29 PM.mp4', title: 'Bridal Prep Session', label: 'Haircut & Hairstyle', cat: 'hair', type: 'video' },
    { src: 'images/Haircut and hairstyles/WhatsApp Video 2026-12-01 at 3.20.59 PM (1).mp4', title: 'Hair Transformation', label: 'Haircut & Hairstyle', cat: 'hair', type: 'video' },
    { src: 'images/Haircut and hairstyles/WhatsApp Video 2026-12-01 at 3.20.59 PM.mp4', title: 'Blow-Dry Magic', label: 'Haircut & Hairstyle', cat: 'hair', type: 'video' },
    { src: 'images/Haircut and hairstyles/WhatsApp Video 2026-12-01 at 3.21.00 PM.mp4', title: 'Curling Masterclass', label: 'Haircut & Hairstyle', cat: 'hair', type: 'video' },
    { src: 'images/Haircut and hairstyles/WhatsApp Video 2026-12-01 at 3.21.02 PM.mp4', title: 'Precision Cut Live', label: 'Haircut & Hairstyle', cat: 'hair', type: 'video' },
    { src: 'images/Haircut and hairstyles/WhatsApp Video 2026-12-01 at 3.21.03 PM.mp4', title: 'Updo Creation', label: 'Haircut & Hairstyle', cat: 'hair', type: 'video' },
    { src: 'images/Haircut and hairstyles/WhatsApp Video 2026-12-01 at 3.21.06 PM.mp4', title: 'Final Look Reveal', label: 'Haircut & Hairstyle', cat: 'hair', type: 'video' },
  ],
};

/* ---------- Fill details ---------- */
document.querySelectorAll('[data-config]').forEach(el => {
  const val = CONFIG[el.dataset.config];
  if (val) el.textContent = val;
});

const links = {
  phone: `tel:${CONFIG.phone}`,
  whatsapp: `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`,
  email: `mailto:${CONFIG.email}`,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.mapsQuery)}`,
  instagram: CONFIG.instagram,
  facebook: CONFIG.facebook,
};
document.querySelectorAll('[data-link]').forEach(el => {
  el.href = links[el.dataset.link] || '#';
});
const mapFrame = document.getElementById('mapFrame');
if (mapFrame) mapFrame.src = `https://maps.google.com/maps?q=${encodeURIComponent(CONFIG.mapsQuery)}&output=embed`;
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- Header + back-to-top + active nav ---------- */
const header = document.getElementById('header');
const toTop = document.getElementById('toTop');
const navLinks = document.querySelectorAll('.nav a');
// only same-page links (#about) map to sections; links to other pages keep their static active state
const sections = [...navLinks].map(a => {
  const href = a.getAttribute('href');
  return href.startsWith('#') ? document.querySelector(href) : null;
});
const trackSections = sections.some(Boolean);

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 50);
  toTop.classList.toggle('show', y > 600);
  if (!trackSections) return;
  let current = 0;
  sections.forEach((s, i) => { if (s && s.offsetTop - 140 <= y) current = i; });
  navLinks.forEach((a, i) => a.classList.toggle('active', i === current));
});

/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('open');
  nav.classList.toggle('open');
});
navLinks.forEach(a => a.addEventListener('click', () => {
  menuToggle.classList.remove('open');
  nav.classList.remove('open');
}));

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => revealObserver.observe(el));

/* ---------- Counters ---------- */
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = +el.dataset.target;
    const start = performance.now();
    const duration = 2000;
    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

/* ---------- Reviews slider ---------- */
const slides = document.getElementById('slides');
if (slides) {
  const dotsWrap = document.getElementById('dots');
  const total = slides.children.length;
  let slide = 0;
  let timer;
  const goTo = i => {
    slide = i;
    slides.style.transform = `translateX(-${i * 100}%)`;
    [...dotsWrap.children].forEach((d, j) => d.classList.toggle('active', j === i));
  };
  const restart = () => { clearInterval(timer); timer = setInterval(() => goTo((slide + 1) % total), 5000); };
  for (let i = 0; i < total; i++) {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Review ${i + 1}`);
    b.onclick = () => { goTo(i); restart(); };
    dotsWrap.appendChild(b);
  }
  goTo(0);
  restart();
}

/* ---------- Click animation for WhatsApp / Call buttons ---------- */
const toast = document.createElement('div');
toast.className = 'toast';
document.body.appendChild(toast);
let toastTimer;
function showToast(icon, text) {
  toast.innerHTML = `<i class="${icon}"></i><span>${text}</span>`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

function burst(x, y) {
  const colors = ['#f1d58a', '#d9b45c', '#fff3c9', '#1f8a66', '#c9a24a'];
  const spawn = (el, dist) => {
    const angle = Math.random() * Math.PI * 2;
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    el.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
    el.style.setProperty('--rot', (Math.random() * 540 - 270) + 'deg');
    document.body.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  };
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('span');
    p.className = 'burst' + (i % 4 === 0 ? ' star' : '');
    if (i % 4 === 0) p.textContent = '✦';
    else p.style.background = colors[i % colors.length];
    spawn(p, 50 + Math.random() * 70);
  }
  // mini beauty-tool confetti
  ['i-lipstick', 'i-brush', 'i-scissors', 'i-polish', 'i-comb', 'i-mirror'].forEach(id => {
    const t = document.createElement('span');
    t.className = 'burst tool';
    t.innerHTML = `<svg class="icon"><use href="#${id}" /></svg>`;
    spawn(t, 90 + Math.random() * 80);
  });
  // two expanding gold shockwave rings
  [0, 140].forEach(delay => {
    const s = document.createElement('span');
    s.className = 'shock';
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    s.style.animationDelay = delay + 'ms';
    document.body.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  });
}

/* Full-screen "booking moment" overlay */
const overlay = document.createElement('div');
overlay.className = 'book-overlay';
overlay.setAttribute('role', 'status');
overlay.innerHTML = `
  <button class="bo-close" aria-label="Cancel"><i class="fa-solid fa-xmark"></i></button>
  <div class="bo-inner">
    <div class="bo-logo">
      <span class="bo-ring"></span><span class="bo-ring r2"></span>
      <img src="images/logo.png" alt="" />
      <span class="bo-badge"><i></i></span>
    </div>
    <h3 class="bo-title"><span></span><span class="bo-dots"><b>.</b><b>.</b><b>.</b></span></h3>
    <p class="bo-sub"></p>
    <div class="bo-bar"><span></span></div>
    <small class="bo-hint">Tap anywhere to continue</small>
  </div>`;
document.body.appendChild(overlay);
let pendingGo = null;

function closeOverlay() {
  overlay.classList.remove('open');
  clearTimeout(pendingGo?.timer);
  pendingGo = null;
}
function goNow() {
  if (!pendingGo) return;
  const { go } = pendingGo;
  clearTimeout(pendingGo.timer);
  pendingGo = null;
  go();
  setTimeout(closeOverlay, 350);
}
overlay.addEventListener('click', e => {
  if (e.target.closest('.bo-close')) closeOverlay();
  else goNow();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) closeOverlay();
});

// what the click animation and overlay show for each kind of action link
const ACTIONS = {
  whatsapp: { icon: 'fa-brands fa-whatsapp', badge: '', title: 'Opening WhatsApp', toast: 'Opening WhatsApp…',
    sub: () => `Book your glow-up with ${CONFIG.name}` },
  phone: { icon: 'fa-solid fa-phone', badge: 'phone', title: 'Calling', toast: `Calling ${CONFIG.phoneDisplay}…`,
    sub: () => `${CONFIG.name} · ${CONFIG.phoneDisplay}` },
  maps: { icon: 'fa-solid fa-location-dot', badge: 'phone', title: 'Opening Google Maps', toast: 'Opening Google Maps…',
    sub: () => CONFIG.address.replace(/\n/g, ' ') },
};

function showOverlay(x, y, kind, go) {
  const a = ACTIONS[kind];
  overlay.style.setProperty('--x', x + 'px');
  overlay.style.setProperty('--y', y + 'px');
  overlay.querySelector('.bo-badge').className = 'bo-badge ' + a.badge;
  overlay.querySelector('.bo-badge i').className = a.icon;
  overlay.querySelector('.bo-title span').textContent = a.title;
  overlay.querySelector('.bo-sub').textContent = a.sub();
  overlay.classList.remove('open');
  void overlay.offsetWidth; // restart the entrance animations
  overlay.classList.add('open');
  pendingGo = { go, timer: setTimeout(goNow, 1600) };
}

document.querySelectorAll('[data-link="whatsapp"], [data-link="phone"], [data-link="maps"]').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault();
    const rect = btn.getBoundingClientRect();
    // keyboard "clicks" have no pointer position, so use the button centre
    const x = e.detail ? e.clientX : rect.left + rect.width / 2;
    const y = e.detail ? e.clientY : rect.top + rect.height / 2;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // ripple + pop only on real buttons, not plain text links
    if (!reduceMotion && btn.matches('.btn, .float-book, .socials a, .info-link')) {
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x - rect.left - size / 2 + 'px';
      ripple.style.top = y - rect.top - size / 2 + 'px';
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());

      // bounce via the separate `scale` property so the button's own CSS animations keep running
      btn.animate([{ scale: 1 }, { scale: 0.88, offset: 0.3 }, { scale: 1.1, offset: 0.65 }, { scale: 1 }],
        { duration: 500, easing: 'cubic-bezier(.3,1.6,.5,1)' });
    }
    if (!reduceMotion) burst(x, y);

    const kind = btn.dataset.link;
    const go = () => {
      // phone numbers dial in place; WhatsApp and Maps open in a new tab
      if (kind === 'phone') { location.href = btn.href; return; }
      const win = window.open(btn.href, '_blank');
      if (win) win.opener = null;
      else location.href = btn.href;
    };

    if (reduceMotion) {
      showToast(ACTIONS[kind].icon, ACTIONS[kind].toast);
      go();
      return;
    }
    // let the burst play for a moment, then sweep in the overlay
    setTimeout(() => showOverlay(x, y, kind, go), 180);
  });
});

/* ---------- Motion extras ---------- */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

/* ---------- Gallery (gallery.html only) ---------- */
function initGallery() {
  const gGrid = document.getElementById('gGrid');
  const gItems = CONFIG.gallery.map((g, i) => {
    const fig = document.createElement('figure');
    fig.className = 'g-item';
    fig.dataset.cat = g.cat;
    fig.dataset.index = i;
    fig.tabIndex = 0;
    fig.setAttribute('role', 'button');
    fig.setAttribute('aria-label', `Open ${g.type === 'video' ? 'video' : 'photo'}: ${g.title}`);
    fig.style.setProperty('--i', i);
    const isVideo = g.type === 'video';
    fig.innerHTML = `
      <div class="g-media">
        ${isVideo
          ? `<video src="${g.src}" muted loop playsinline preload="metadata"></video><span class="g-play"><i class="fa-solid fa-play"></i></span>`
          : `<img src="${g.src}" alt="${g.title}" loading="lazy" />`}
      </div>
      <span class="g-frame"></span>
      <span class="g-zoom"><i class="fa-solid fa-${isVideo ? 'play' : 'expand'}"></i></span>
      <figcaption class="g-cap"><small>${g.label}</small><b>${g.title}</b></figcaption>`;
    if (isVideo) {
      const vid = fig.querySelector('video');
      vid.muted = true;
      vid.volume = 0;
      vid.addEventListener('volumechange', () => { vid.muted = true; vid.volume = 0; });
      fig.addEventListener('mouseenter', () => { vid.muted = true; vid.volume = 0; vid.play().catch(() => {}); });
      fig.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
    }
    gGrid.appendChild(fig);
    return fig;
  });
  const shownItems = () => gItems.filter(el => !el.classList.contains('hide'));
  // resolves when the animations finish, or after ms at the latest (e.g. background tabs)
  const afterAnims = (anims, ms) => Promise.race([
    Promise.all(anims.map(a => a.finished)),
    new Promise(resolve => setTimeout(resolve, ms)),
  ]);
  // every second visible photo sits a little lower for a staggered look
  const staggerRows = () => shownItems().forEach((el, i) => el.classList.toggle('low', i % 2 === 1));
  staggerRows();
  new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;
    gItems.forEach(el => el.classList.add('in'));
    obs.disconnect();
  }, { threshold: 0.15 }).observe(gGrid);

  // filter tabs with a sliding gold pill
  const gFilters = [...document.querySelectorAll('.g-filter')];
  const glider = document.querySelector('.g-glider');
  const moveGlider = () => {
    const btn = document.querySelector('.g-filter.active');
    glider.style.width = btn.offsetWidth + 'px';
    glider.style.transform = `translateX(${btn.offsetLeft}px)`;
  };
  moveGlider();
  document.fonts.ready.then(moveGlider);
  window.addEventListener('resize', moveGlider);

  gFilters.forEach(btn => btn.addEventListener('click', () => {
    if (btn.classList.contains('active')) return;
    gFilters.forEach(b => b.classList.toggle('active', b === btn));
    moveGlider();
    const f = btn.dataset.filter;
    const keep = el => f === 'all' || el.dataset.cat === f;
    const t = reduceMotion ? 0 : 1;
    const outs = shownItems().filter(el => !keep(el)).map(el => el.animate(
      [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.6) rotate(-8deg)' }],
      { duration: 320 * t, easing: 'ease-in', fill: 'forwards' }));
    afterAnims(outs, 340 * t).then(() => {
      const first = new Map(gItems.map(el => [el, el.getBoundingClientRect()]));
      gItems.forEach(el => el.classList.toggle('hide', !keep(el)));
      outs.forEach(a => a.cancel());
      staggerRows();
      // slide the remaining photos into their new spots; re-shown ones replay the flip-in
      shownItems().forEach(el => {
        const a = first.get(el);
        if (!a.width) return;
        const b = el.getBoundingClientRect();
        el.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)` }, { transform: 'none' }],
          { duration: 650 * t, easing: 'cubic-bezier(.2,.8,.2,1)' });
      });
    });
  }));

  // lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = lb.querySelector('.lb-img');
  const lbVideo = lb.querySelector('.lb-video');
  lbVideo.muted = true;
  lbVideo.volume = 0;
  lbVideo.addEventListener('volumechange', () => { lbVideo.muted = true; lbVideo.volume = 0; });
  lbVideo.addEventListener('loadeddata', () => { lbVideo.muted = true; lbVideo.volume = 0; });
  const lbCap = lb.querySelector('.lb-cap');
  const lbCount = lb.querySelector('.lb-count');
  const lbThumbs = lb.querySelector('.lb-thumbs');
  let lbIndex = 0;
  CONFIG.gallery.forEach((g, i) => {
    const b = document.createElement('button');
    b.style.setProperty('--i', i);
    b.setAttribute('aria-label', `Show ${g.title}`);
    b.innerHTML = `<img src="${g.src}" alt="" />`;
    b.addEventListener('click', () => lbShow(i, i > lbIndex ? 1 : -1));
    lbThumbs.appendChild(b);
  });
  const shownIdx = () => shownItems().map(el => +el.dataset.index);

  function lbFill(i) {
    const g = CONFIG.gallery[i];
    const list = shownIdx();
    lbIndex = i;
    const isVideo = g.type === 'video';
    if (isVideo) {
      lbImg.style.display = 'none';
      lbVideo.style.display = '';
      lbVideo.muted = true;
      lbVideo.volume = 0;
      lbVideo.src = g.src;
      lbVideo.load();
      lbVideo.play().catch(() => {});
    } else {
      lbVideo.style.display = 'none';
      lbVideo.pause();
      lbVideo.src = '';
      lbImg.style.display = '';
      lbImg.src = g.src;
      lbImg.alt = g.title;
    }
    lbCap.querySelector('span').textContent = g.label;
    lbCap.querySelector('b').textContent = g.title;
    lbCount.textContent = `${String(list.indexOf(i) + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}`;
    [...lbThumbs.children].forEach((t, j) => {
      t.classList.toggle('active', j === i);
      t.hidden = !list.includes(j);
    });
  }
  // transform that makes the lightbox image sit exactly over a given rectangle
  function flyTo(rect) {
    const to = lbImg.getBoundingClientRect();
    const s = rect.width / to.width;
    return `translate(${rect.left - to.left}px, ${rect.top + rect.height / 2 - (to.top + (to.height * s) / 2)}px) scale(${s})`;
  }
  async function lbOpen(i) {
    lbImg.getAnimations().forEach(a => a.cancel()); // clear the previous fly-back
    lbFill(i);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus({ preventScroll: true });
    try { await lbImg.decode(); } catch (e) { /* show it anyway */ }
    if (reduceMotion) return;
    const from = gItems[i].querySelector('img').getBoundingClientRect();
    lbImg.animate([{ transform: flyTo(from), opacity: 0.5, borderRadius: '20px' }, { transform: 'none', opacity: 1 }],
      { duration: 700, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }
  function lbClose() {
    if (!lb.classList.contains('open')) return;
    lbVideo.pause();
    const tile = gItems[lbIndex];
    const done = () => {
      lb.classList.remove('open');
      document.body.style.overflow = '';
      tile.focus({ preventScroll: true });
    };
    const r = tile.getBoundingClientRect();
    if (reduceMotion || !r.width || r.bottom < 0 || r.top > innerHeight) { done(); return; }
    lbImg.animate([{ transform: 'none' }, { transform: flyTo(r), opacity: 0.3 }],
      { duration: 480, easing: 'cubic-bezier(.6,0,.4,1)', fill: 'forwards' });
    setTimeout(done, 280);
  }
  function lbShow(i, dir) {
    if (i === lbIndex) return;
    if (reduceMotion) { lbFill(i); return; }
    const out = lbImg.animate(
      [{ transform: 'none', opacity: 1 }, { transform: `translateX(${-90 * dir}px) rotate(${-5 * dir}deg) scale(.9)`, opacity: 0 }],
      { duration: 230, easing: 'ease-in', fill: 'forwards' });
    afterAnims([out], 250).then(async () => {
      lbFill(i);
      try { await lbImg.decode(); } catch (e) { /* ignore */ }
      out.cancel();
      lbImg.animate(
        [{ transform: `translateX(${90 * dir}px) rotate(${5 * dir}deg) scale(.9)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
        { duration: 460, easing: 'cubic-bezier(.2,.8,.2,1)' });
      lbCap.animate([{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }],
        { duration: 420, delay: 120, easing: 'ease-out', fill: 'backwards' });
    });
  }
  const lbStep = dir => {
    const list = shownIdx();
    lbShow(list[(list.indexOf(lbIndex) + dir + list.length) % list.length], dir);
  };


  gItems.forEach((el, i) => {
    el.addEventListener('click', () => lbOpen(i));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); lbOpen(i); }
    });
  });
  lb.querySelector('.lb-close').addEventListener('click', lbClose);
  lb.querySelector('.lb-prev').addEventListener('click', () => lbStep(-1));
  lb.querySelector('.lb-next').addEventListener('click', () => lbStep(1));
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-stage')) lbClose(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') lbClose();
    if (e.key === 'ArrowLeft') lbStep(-1);
    if (e.key === 'ArrowRight') lbStep(1);
  });
  let touchX = null;
  lb.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
    touchX = null;
  });


}
if (document.getElementById('gGrid')) initGallery();

// gold scroll progress bar
const progress = document.createElement('div');
progress.className = 'scroll-progress';
document.body.appendChild(progress);
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
});

// rotating word in the tagline
const rotator = document.querySelector('.rotator');
const words = ['more beautiful', 'more confident', 'more radiant', 'more graceful'];
if (rotator && !reduceMotion) {
  let w = 0;
  setInterval(() => {
    rotator.classList.add('out');
    setTimeout(() => {
      w = (w + 1) % words.length;
      rotator.textContent = words[w];
      rotator.classList.remove('out');
    }, 450);
  }, 3200);
}

if (finePointer && !reduceMotion) {
  // hero parallax + gold sparkle trail
  const hero = document.querySelector('.hero');
  const layers = [...hero.querySelectorAll('[data-depth]')];
  let lastTrail = 0;
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    const mx = (e.clientX - r.left) / r.width - 0.5;
    const my = (e.clientY - r.top) / r.height - 0.5;
    layers.forEach(l => {
      const d = +l.dataset.depth;
      l.style.translate = `${mx * d}px ${my * d}px`;
    });
    const now = performance.now();
    if (now - lastTrail > 40) {
      lastTrail = now;
      const t = document.createElement('span');
      t.className = 'trail';
      t.style.left = e.clientX + 'px';
      t.style.top = e.clientY + 'px';
      document.body.appendChild(t);
      t.addEventListener('animationend', () => t.remove());
    }
  });
  hero.addEventListener('mouseleave', () => layers.forEach(l => { l.style.translate = ''; }));

  // 3D tilt with gold glare
  document.querySelectorAll('.package, .stat, .why-item, .tool-card').forEach(card => {
    card.classList.add('tilt');
    // once the card has faded in, drop its stagger delay so tilting reacts instantly
    card.addEventListener('transitionend', e => {
      if (e.propertyName === 'opacity') card.classList.remove('delay-1', 'delay-2', 'delay-3', 'delay-4', 'delay-5');
    });
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      const angle = Math.hypot(x, y) * 18;
      card.style.rotate = angle > 0.5 ? `${-y} ${x} 0 ${angle}deg` : '';
      card.style.setProperty('--gx', (x + 0.5) * 100 + '%');
      card.style.setProperty('--gy', (y + 0.5) * 100 + '%');
    });
    card.addEventListener('mouseleave', () => { card.style.rotate = ''; });
  });

  // magnetic buttons
  document.querySelectorAll('.btn, .float-book').forEach(b => {
    b.addEventListener('mousemove', e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
    });
    b.addEventListener('mouseleave', () => { b.style.translate = ''; });
  });
}

/* ---------- Rising gold dust (hero) ---------- */
const dust = document.querySelector('.hero-dust');
for (let i = 0; dust && i < 28; i++) {
  const d = document.createElement('span');
  d.className = 'dust';
  const size = 2 + Math.random() * 4;
  d.style.width = d.style.height = size + 'px';
  d.style.left = Math.random() * 100 + '%';
  d.style.setProperty('--sway', (Math.random() * 80 - 40) + 'px');
  d.style.animationDuration = 9 + Math.random() * 10 + 's';
  d.style.animationDelay = -Math.random() * 18 + 's';
  dust.appendChild(d);
}

/* ---------- Falling petals ---------- */
const petals = document.querySelector('.petals');
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    if (document.hidden || petals.childElementCount > 14) return;
    const p = document.createElement('span');
    p.className = 'petal';
    const size = 8 + Math.random() * 10;
    p.style.left = Math.random() * 100 + 'vw';
    p.style.width = p.style.height = size + 'px';
    p.style.setProperty('--drift', (Math.random() * 200 - 100) + 'px');
    p.style.animationDuration = 8 + Math.random() * 6 + 's';
    petals.appendChild(p);
    p.addEventListener('animationend', () => p.remove());
  }, 900);
}

/* ---------- Page transition curtain ---------- */
const curtain = document.querySelector('.page-curtain');
if (curtain) {
  const root = document.documentElement;
  const resetCurtain = () => {
    curtain.className = 'page-curtain instant';
    void curtain.offsetWidth;
    curtain.classList.remove('instant');
  };
  // arriving from another page: the curtain starts closed, then lifts away
  if (root.classList.contains('pt-in')) {
    try { sessionStorage.removeItem('pt'); } catch (e) { /* ignore */ }
    curtain.classList.add('cover');
    root.classList.remove('pt-in');
    requestAnimationFrame(() => requestAnimationFrame(() => curtain.classList.add('exit')));
    setTimeout(resetCurtain, 1100);
  }
  // leaving for another page of the site: slide the curtain up, then navigate
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || a.target === '_blank' || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('tel:') || href.startsWith('mailto:') || /^https?:\/\//.test(href)) return;
    const url = new URL(href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname) return; // same page, normal scrolling
    e.preventDefault();
    if (reduceMotion) { location.href = url.href; return; }
    resetCurtain();
    curtain.classList.add('cover');
    try { sessionStorage.setItem('pt', '1'); } catch (e2) { /* ignore */ }
    setTimeout(() => { location.href = url.href; }, 700);
  });
  // coming back with the browser's Back button can restore a covered page
  window.addEventListener('pageshow', e => { if (e.persisted) resetCurtain(); });
}