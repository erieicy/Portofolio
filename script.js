// Tandai bahwa JavaScript aktif (dipakai untuk animasi muncul saat digulir)
document.documentElement.classList.add('js');

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================================
   Header tetap di atas
   ========================================================= */
const navbar = document.querySelector('.a-navbar');
if (navbar) {
  const updateNavbar = function () {
    navbar.classList.toggle('scrolled', window.scrollY > 8);
  };
  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });
}

/* =========================================================
   Side menu (tampilan HP)
   ========================================================= */
const menuBtn = document.getElementById('menuBtn');
const sideMenu = document.getElementById('sideMenu');
const closeBtn = document.getElementById('closeBtn');
const menuBackdrop = document.getElementById('menuBackdrop');
const menuLinks = document.querySelectorAll('.side-menu a');

function openMenu() {
  if (!menuBtn || !sideMenu) return;
  menuBtn.classList.add('active');
  menuBtn.setAttribute('aria-expanded', 'true');
  sideMenu.classList.add('active');
  sideMenu.setAttribute('aria-hidden', 'false');
  if (menuBackdrop) menuBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  if (!menuBtn || !sideMenu) return;
  menuBtn.classList.remove('active');
  menuBtn.setAttribute('aria-expanded', 'false');
  sideMenu.classList.remove('active');
  sideMenu.setAttribute('aria-hidden', 'true');
  if (menuBackdrop) menuBackdrop.classList.remove('active');
  document.body.style.overflow = '';
}

if (menuBtn && sideMenu) {
  menuBtn.addEventListener('click', function () {
    if (sideMenu.classList.contains('active')) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

if (closeBtn) closeBtn.addEventListener('click', closeMenu);
if (menuBackdrop) menuBackdrop.addEventListener('click', closeMenu);

menuLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && sideMenu && sideMenu.classList.contains('active')) {
    closeMenu();
  }
});

/* =========================================================
   Animasi tekan tombol: turun lalu naik
   ========================================================= */
if (!reduceMotion) {
  document.addEventListener('click', function (e) {
    const target = e.target.closest('a, button');
    if (!target) return;
    if (target.classList.contains('hamburger') || target.classList.contains('close-btn')) return;
    if (target.hasAttribute('disabled')) return;

    target.classList.remove('press-anim');
    // Paksa reflow supaya animasi bisa diulang saat diklik berkali-kali
    void target.offsetWidth;
    target.classList.add('press-anim');
    target.addEventListener('animationend', function handler() {
      target.classList.remove('press-anim');
      target.removeEventListener('animationend', handler);
    });
  });
}

/* =========================================================
   Link navigasi aktif mengikuti section yang terlihat
   ========================================================= */
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const sections = Array.from(document.querySelectorAll('main section[id]'));

function setActiveLink(id) {
  navLinks.forEach(function (link) {
    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
  });
}

if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
  const spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setActiveLink(entry.target.id);
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

  sections.forEach(function (section) { spy.observe(section); });
}

/* =========================================================
   Animasi muncul saat element masuk layar
   ========================================================= */
const revealEls = document.querySelectorAll('.reveal');

if (revealEls.length) {
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }
}

/* =========================================================
   Efek ketik pada bio
   ========================================================= */
const typewriterEl = document.getElementById('typewriterText');
if (typewriterEl && !reduceMotion) {
  const fullText = typewriterEl.getAttribute('data-text') || typewriterEl.textContent;
  let index = 0;
  typewriterEl.textContent = '';

  function stepType() {
    if (index < fullText.length) {
      typewriterEl.textContent += fullText.charAt(index);
      index += 1;
      setTimeout(stepType, 20);
    }
  }

  stepType();
}

/* =========================================================
   Slide preview pada Featured Project
   ========================================================= */
const previewBtns = document.querySelectorAll('[data-preview-btn]');
const previewSlides = document.querySelectorAll('[data-preview-slide]');

if (previewBtns.length && previewSlides.length) {
  previewBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const target = btn.getAttribute('data-preview-btn');
      previewBtns.forEach(function (b) { b.classList.remove('active'); });
      previewSlides.forEach(function (s) { s.classList.remove('active'); });
      btn.classList.add('active');
      const slide = document.querySelector('[data-preview-slide="' + target + '"]');
      if (slide) slide.classList.add('active');
    });
  });
}

/* =========================================================
   Link yang belum diisi (href="#") tidak memantul ke atas
   ========================================================= */
document.querySelectorAll('a[href="#"]').forEach(function (link) {
  link.addEventListener('click', function (e) {
    e.preventDefault();
  });
});

/* =========================================================
   Tumpukan kartu Memory
   ========================================================= */
const memoryDeck = document.getElementById('memoryDeck');
const memoryNextBtn = document.getElementById('memoryNextBtn');

if (memoryDeck && memoryNextBtn) {
  const cards = Array.from(memoryDeck.querySelectorAll('.memory-card'));
  const posClasses = ['pos-0', 'pos-1', 'pos-2', 'pos-3'];
  let offset = 0;

  memoryNextBtn.addEventListener('click', function () {
    offset = (offset + 1) % cards.length;
    cards.forEach(function (card, idx) {
      posClasses.forEach(function (cls) { card.classList.remove(cls); });
      const posIdx = (idx - offset + cards.length) % cards.length;
      card.classList.add(posClasses[posIdx]);
    });
  });
}

/* =========================================================
   Card License / Privacy / Terms: muncul saat tautan footer ditekan
   ========================================================= */
const legalModal = document.getElementById('legalModal');
const legalLinks = document.querySelectorAll('.footer-license, .footer-privacy, .footer-terms');

if (legalModal && legalLinks.length) {
  const legalCards = Array.from(legalModal.querySelectorAll('.legal-card'));
  let lastTrigger = null;

  function getOpenCard() {
    return legalModal.querySelector('.legal-card.is-active');
  }

  function closeLegal() {
    legalModal.classList.remove('is-open');
    legalCards.forEach(function (card) {
      card.classList.remove('is-active');
      card.removeAttribute('role');
      card.removeAttribute('aria-modal');
    });
    document.body.style.overflow = '';

    // Fokus kembali ke tautan footer yang membuka card ini
    if (lastTrigger) lastTrigger.focus();
    lastTrigger = null;
  }

  function openLegal(id, trigger) {
    const target = legalCards.filter(function (card) { return card.id === id; })[0];
    if (!target) return;

    lastTrigger = trigger;
    legalCards.forEach(function (card) {
      card.classList.toggle('is-active', card === target);
      card.removeAttribute('role');
      card.removeAttribute('aria-modal');
    });
    target.setAttribute('role', 'dialog');
    target.setAttribute('aria-modal', 'true');
    legalModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    // Fokus pindah ke card yang baru dibuka
    target.focus();
  }

  legalLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      openLegal(link.getAttribute('href').slice(1), link);
    });
  });

  legalModal.addEventListener('click', function (e) {
    if (e.target.closest('[data-legal-close]')) closeLegal();
  });

  document.addEventListener('keydown', function (e) {
    if (!legalModal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      closeLegal();
      return;
    }

    // Tab berputar di dalam card yang terbuka
    if (e.key === 'Tab') {
      const openCard = getOpenCard();
      if (!openCard) return;
      const focusable = openCard.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && (document.activeElement === first || document.activeElement === openCard)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}
