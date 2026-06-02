// ada.js — Ada Diş Polikliniği

/* ---- Navbar ---- */
const nav = document.getElementById('navbar');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 60), { passive: true });

/* ---- Mobile Menu ---- */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const iconBars = document.getElementById('iconBars');
const iconX = document.getElementById('iconX');

function toggleMenu() {
  const open = mobileMenu.classList.toggle('open');
  iconBars.style.display = open ? 'none' : 'block';
  iconX.style.display = open ? 'block' : 'none';
}
menuBtn.addEventListener('click', toggleMenu);
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  iconBars.style.display = 'block';
  iconX.style.display = 'none';
}));

/* ---- Scroll Reveal ---- */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

/* ---- Animated Counters ---- */
function easeOut(t) { return 1 - Math.pow(1 - t, 3); }
function runCounter(el) {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const dec = parseInt(el.dataset.dec || 0);
  const dur = 2200, s = performance.now();
  (function tick(now) {
    const t = Math.min((now - s) / dur, 1);
    el.textContent = (easeOut(t) * target).toFixed(dec) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  })(s);
}
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.done) {
      e.target.dataset.done = '1';
      runCounter(e.target);
    }
  });
}, { threshold: 0.6 });
document.querySelectorAll('[data-count]').forEach(el => cntObs.observe(el));

/* ---- Before/After Sliders (Premium Touch & Drag Engine) ---- */
document.querySelectorAll('.ba-wrap').forEach(wrap => {
  const panel = wrap.querySelector('.ba-aft-panel');
  const handle = wrap.querySelector('.ba-handle');
  const btn = wrap.querySelector('.ba-btn');
  let isDragging = false;

  function updateSlider(clientX) {
    const rect = wrap.getBoundingClientRect();
    // Calculate position relative to container, clamped safely between 0 and 1
    let position = (clientX - rect.left) / rect.width;
    if (position < 0) position = 0;
    if (position > 1) position = 1;

    // Fluid updates mapping straight to elements
    const percentage = position * 100 + '%';
    panel.style.width = percentage;
    handle.style.left = percentage;
    btn.style.left = percentage;
  }

  // Mouse Control Listeners
  wrap.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSlider(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSlider(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch Control Listeners (Mobile & Tablet Devices)
  wrap.addEventListener('touchstart', (e) => {
    isDragging = true;
    updateSlider(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updateSlider(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  // Guard alignment against ghost container resizing
  window.addEventListener('resize', () => {
    panel.style.width = '50%';
    handle.style.left = '50%';
    btn.style.left = '50%';
  });
});

/* ---- Hero Entry ---- */
document.querySelectorAll('.hero-item').forEach((el, i) => {
  el.style.cssText = 'opacity:0;transform:translateY(30px);transition:opacity .85s cubic-bezier(.16,1,.3,1),transform .85s cubic-bezier(.16,1,.3,1)';
  setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; }, 180 + i * 145);
});

/* ---- Tweaks Protocol ---- */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#5FD3FF"
}/*EDITMODE-END*/;

let tweaks = { ...TWEAK_DEFAULTS };

function applyAccent(color) {
  document.documentElement.style.setProperty('--cyan', color);
  document.querySelectorAll('.gtext').forEach(el => {
    el.style.background = `linear-gradient(135deg,${color} 0%,#2BB5A8 50%,${color} 100%)`;
    el.style.backgroundSize = '200% 200%';
    el.style.webkitBackgroundClip = 'text';
    el.style.webkitTextFillColor = 'transparent';
    el.style.backgroundClip = 'text';
  });
  document.querySelectorAll('.btn-p').forEach(el => {
    el.style.background = `linear-gradient(135deg,${color},#2BB5A8)`;
  });
  document.querySelectorAll('.svc-ico').forEach(el => {
    el.style.color = `${color}b3`;
  });
}

function applyTweak(key, val) {
  tweaks[key] = val;
  if (key === 'accent') applyAccent(val);
  window.parent.postMessage({ type: '__edit_mode_set_keys', edits: tweaks }, '*');
}

// Apply saved defaults on load
if (tweaks.accent !== '#5FD3FF') applyAccent(tweaks.accent);

window.addEventListener('message', e => {
  if (e.data?.type === '__activate_edit_mode') document.getElementById('tweaksPanel')?.classList.remove('hidden');
  if (e.data?.type === '__deactivate_edit_mode') document.getElementById('tweaksPanel')?.classList.add('hidden');
});
window.parent.postMessage({ type: '__edit_mode_available' }, '*');