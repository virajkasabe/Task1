const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const headerHamburger = qs('.hamburger');
const sidebar = qs('#sidebar');
const overlay = qs('.drawer-overlay');

function openDrawer() {
  sidebar.classList.add('open');
  overlay.classList.add('open');
  headerHamburger?.setAttribute('aria-expanded', 'true');
  sidebar?.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  sidebar.classList.remove('open');
  overlay.classList.remove('open');
  headerHamburger?.setAttribute('aria-expanded', 'false');
  sidebar?.setAttribute('aria-hidden', 'true');
}

headerHamburger?.addEventListener('click', () => {
  if (sidebar.classList.contains('open')) closeDrawer();
  else openDrawer();
});

overlay?.addEventListener('click', closeDrawer);
overlay?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeDrawer();
});

const navLinks = qsa('.nav-link');
navLinks.forEach((link) => link.addEventListener('click', closeDrawer));

function initCarousel(container) {
  const slidesWrap = qs('.slides', container);
  const slides = qsa('.slide', slidesWrap);
  const prevBtn = qs('.carousel-btn.prev', container);
  const nextBtn = qs('.carousel-btn.next', container);
  const dotsWrap = qs('.carousel-dots', container);
  let index = 0;

  function renderDots() {
    dotsWrap.innerHTML = '';
    slides.forEach((_, i) => {
      const b = document.createElement('button');
      if (i === index) b.classList.add('active');
      b.setAttribute('aria-label', `Go to slide ${i + 1}`);
      b.addEventListener('click', () => {
        index = i; update();
      });
      dotsWrap.appendChild(b);
    });
  }

  function update() {
    const offset = -index * 100;
    slidesWrap.style.transform = `translateX(${offset}%)`;
    slidesWrap.style.transition = 'transform 240ms ease';
    renderDots();
  }

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length; update();
  });

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % slides.length; update();
  });

  update();
}

const c3 = qs('.container-3');
if (c3) initCarousel(c3);

const toast = qs('.toast');
const buttons = qsa('.button-row .btn');
let toastTimer;
buttons.forEach((b) => {
  b.addEventListener('click', () => {
    const action = b.getAttribute('data-action');
    toast.textContent = `You clicked Button ${action}`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.textContent = ''; }, 1400);
  });
  // Ripple micro-interaction
  b.addEventListener('mousedown', () => {
    if (!b.classList.contains('ripple')) return;
    b.classList.add('rippling');
    setTimeout(() => b.classList.remove('rippling'), 450);
  });
});

const scaleRange = qs('#scaleRange');
const interactiveImg = qs('.interactive-box img');
scaleRange?.addEventListener('input', (e) => {
  const val = Number(e.target.value) / 100;
  interactiveImg.style.transform = `scale(${val})`;
});

// Scroll reveal for sections
const reveals = qsa('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  reveals.forEach((el) => io.observe(el));
} else {
  // Fallback: show immediately
  reveals.forEach((el) => el.classList.add('visible'));
}

// Keyboard support for carousel
if (c3) {
  c3.addEventListener('keydown', (e) => {
    const prev = qs('.carousel-btn.prev', c3);
    const next = qs('.carousel-btn.next', c3);
    if (e.key === 'ArrowLeft') prev?.click();
    if (e.key === 'ArrowRight') next?.click();
  });
}