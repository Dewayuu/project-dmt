
/* ==========================================
   RENTALEK WEBSITE INTERACTIONS
========================================== */

/* MOBILE NAVIGATION */

const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('navLinks');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const opened = nav.classList.toggle('show');

    toggle.setAttribute('aria-expanded', String(opened));
    toggle.textContent = opened ? '×' : '☰';
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('show');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = '☰';
    });
  });
}

/* ==========================================
   ACTIVE NAVIGATION / SCROLL SPY
========================================== */

const header = document.querySelector('header');

const navItems = nav
  ? [...nav.querySelectorAll('a[href^="#"]')]
      .map(link => ({
        link,
        section: document.querySelector(link.getAttribute('href'))
      }))
      .filter(item => item.section)
  : [];

function updateActiveNavigation() {
  if (!navItems.length) return;

  const headerHeight = header?.offsetHeight || 70;
  const activationPoint = headerHeight + 110;

  let activeItem = navItems[0];

  navItems.forEach(item => {
    if (item.section.getBoundingClientRect().top <= activationPoint) {
      activeItem = item;
    }
  });

  navItems.forEach(item => {
    const active = item === activeItem;

    item.link.classList.toggle('active', active);

    if (active) {
      item.link.setAttribute('aria-current', 'location');
    } else {
      item.link.removeAttribute('aria-current');
    }
  });
}

let navigationPending = false;

window.addEventListener('scroll', () => {
  if (navigationPending) return;

  navigationPending = true;

  requestAnimationFrame(() => {
    updateActiveNavigation();
    navigationPending = false;
  });
}, { passive: true });

window.addEventListener('resize', updateActiveNavigation);
window.addEventListener('load', updateActiveNavigation);
window.addEventListener('hashchange', updateActiveNavigation);

requestAnimationFrame(updateActiveNavigation);

/* ==========================================
   FAQ ACCORDION
========================================== */

document.querySelectorAll('.faq-q').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');

    if (!item) return;

    const opened = item.classList.toggle('open');

    button.setAttribute('aria-expanded', String(opened));
  });
});

/* ==========================================
   DETAIL GAME PER UNIT
========================================== */

const unitDetails = {

  'playbox-ps4': {
    name: 'Playbox PS4',
    platform: 'PlayStation 4 · Playbox',

    description:
      'Konsol PS4 dengan layar monitor terintegrasi dalam box. Praktis dibawa dan tidak memerlukan TV tambahan.',

    equipment: [
      'Monitor terintegrasi dalam box',
      '2 buah stik PS4',
      'Kabel power',
      'Koleksi game PS4'
    ],

    games: [
      'Naruto Storm 4',
      'FC 26',
      'MotoGP 24',
      'Resident Evil 4',
      'GTA V',
      'RDR2',
      'PES 21 Bitbox Patch 26',
      'Demon Slayer',
      'COD Warzone 2',
      'Mortal Kombat 11',
      'Tekken 7',
      'CTR',
      'Dragon Ball / It Takes Two'
    ]
  },

  'ps4-hen-slim': {
    name: 'PlayStation 4 HEN Slim',
    platform: 'PlayStation 4 · HEN Slim',

    description:
      'Konsol PS4 HEN Slim untuk digunakan bersama TV melalui sambungan HDMI.',

    equipment: [
      '2 buah stik PS4',
      'Kabel HDMI',
      'Kabel power',
      'Koleksi game PS4'
    ],

    games: [
      'Naruto Storm 4',
      'FC 26',
      'MotoGP 24',
      'Resident Evil 4',
      'GTA V',
      'RDR2',
      'PES 21 Bitbox Patch 26',
      'Demon Slayer',
      'COD Warzone 2',
      'Mortal Kombat 11',
      'Tekken 7',
      'CTR',
      'Dragon Ball / It Takes Two'
    ]
  },

  'playbox-ps3': {
    name: 'Playbox PS3',
    platform: 'PlayStation 3 · Playbox',

    description:
      'Konsol PS3 dengan layar monitor terintegrasi di dalam box, sehingga tidak memerlukan TV tambahan.',

    equipment: [
      'Monitor terintegrasi dalam box',
      '2 buah stik PS3',
      'Kabel power',
      'Koleksi game PS3'
    ],

    games: [
      'eFootball 2025',
      'God of War 3',
      'Need for Speed Rivals',
      'Resident Evil 6',
      'Batman: Arkham Origins Blackgate',
      'Ace Combat Assault Horizon',
      'Assassin Creed Rogue',
      'Battlefield Hardline',
      'Injustice: Gods Among Us',
      'Call of Duty Black Ops 3',
      'FIFA Street',
      'The Sims 3',
      'Sonic Adventure 2',
      'Tekken 6',
      'Call of Duty Advance Warfare',
      'Watch Dogs',
      'Grand Theft Auto V',
      'Angry Birds Trilogy',
      'Dragon Ball Xenoverse',
      'FIFA 20',
      'MotoGP 15 Season 2018',
      'The Evil Within',
      'Sniper Elite 3',
      'Resident Evil 5 Gold Edition',
      'Need for Speed Most Wanted',
      'Persona 4 Arena Ultimax',
      'Kamen Rider Battride War Sousei Memorial',
      'Minecraft: PlayStation 3 Edition',
      'Naruto Shippuden: Ultimate Ninja Storm Revolution'
    ]
  },

  'ps3-hen-slim': {
    name: 'PlayStation 3 HEN Slim',
    platform: 'PlayStation 3 · HEN Slim',

    description:
      'Konsol PS3 HEN Slim untuk digunakan bersama TV melalui sambungan HDMI.',

    equipment: [
      '2 buah stik PS3',
      'Kabel HDMI',
      'Kabel power',
      'Koleksi game PS3'
    ],

    games: [
      'eFootball 2025',
      'God of War 3',
      'Need for Speed Rivals',
      'Resident Evil 6',
      'Batman: Arkham Origins Blackgate',
      'Ace Combat Assault Horizon',
      'Assassin Creed Rogue',
      'Battlefield Hardline',
      'Injustice: Gods Among Us',
      'Call of Duty Black Ops 3',
      'FIFA Street',
      'The Sims 3',
      'Sonic Adventure 2',
      'Tekken 6',
      'Call of Duty Advance Warfare',
      'Watch Dogs',
      'Grand Theft Auto V',
      'Angry Birds Trilogy',
      'Dragon Ball Xenoverse',
      'FIFA 20',
      'MotoGP 15 Season 2018',
      'The Evil Within',
      'Sniper Elite 3',
      'Resident Evil 5 Gold Edition',
      'Need for Speed Most Wanted',
      'Persona 4 Arena Ultimax',
      'Kamen Rider Battride War Sousei Memorial',
      'Minecraft: PlayStation 3 Edition',
      'Naruto Shippuden: Ultimate Ninja Storm Revolution'
    ]
  }

};

/* ==========================================
   DETAIL MODAL
========================================== */

const detailDialog = document.getElementById('unitDetailDialog');

const dialogTitle = document.getElementById('unitDialogTitle');
const dialogPlatform = document.getElementById('unitDialogPlatform');
const dialogDescription = document.getElementById('unitDialogDescription');

const dialogEquipment = document.getElementById('unitDialogEquipment');
const dialogGames = document.getElementById('unitDialogGames');

const dialogWhatsApp = document.getElementById('unitDialogWhatsApp');

document.querySelectorAll('[data-unit-detail]').forEach(button => {

  button.addEventListener('click', () => {

    const detail = unitDetails[button.dataset.unitDetail];

    if (!detail || !detailDialog) return;

    dialogTitle.textContent = detail.name;
    dialogPlatform.textContent = detail.platform;
    dialogDescription.textContent = detail.description;

    dialogGames.replaceChildren(
      ...detail.games.map(game => {
        const li = document.createElement('li');
        li.textContent = game;
        return li;
      })
    );

    dialogEquipment.replaceChildren(
      ...detail.equipment.map(item => {
        const li = document.createElement('li');
        li.textContent = item;
        return li;
      })
    );

    const message =
      `Halo RENTALEK, saya ingin menanyakan ketersediaan unit ${detail.name}. Mohon informasi jadwal dan harga sewanya. Terima kasih.`;

    dialogWhatsApp.href =
      'https://wa.me/6289657359894?text=' +
      encodeURIComponent(message);

    dialogWhatsApp.textContent =
      'Tanyakan Ketersediaan Unit ↗';

    detailDialog.showModal();

  });

});

/* CLOSE DETAIL MODAL */

document.querySelectorAll('[data-dialog-close]').forEach(button => {
  button.addEventListener('click', () => {
    detailDialog?.close();
  });
});

detailDialog?.addEventListener('click', event => {
  if (event.target === detailDialog) {
    detailDialog.close();
  }
});

/* ==========================================
   HERO IMAGE INTERACTION
========================================== */

const heroVisual = document.querySelector('[data-hero-visual]');

const finePointer =
  window.matchMedia('(hover: hover) and (pointer: fine)').matches;

const motionPreference =
  window.matchMedia('(prefers-reduced-motion: reduce)');

if (heroVisual && finePointer && !motionPreference.matches) {

  heroVisual.addEventListener('pointermove', event => {

    const rect = heroVisual.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    heroVisual.style.setProperty(
      '--hero-tilt-x',
      `${(0.5 - y) * 4}deg`
    );

    heroVisual.style.setProperty(
      '--hero-tilt-y',
      `${(x - 0.5) * 5}deg`
    );

  });

  heroVisual.addEventListener('pointerleave', () => {

    heroVisual.style.setProperty('--hero-tilt-x', '0deg');
    heroVisual.style.setProperty('--hero-tilt-y', '0deg');

  });

}

/* ==========================================
   TESTIMONIAL CAROUSEL
   - Otomatis bergeser.
   - Tombol kiri dan kanan aktif.
   - Bisa digeser dengan mouse dan jari.
   - Berhenti ketika sedang di-hover.
========================================== */

const testimonialSection =
  document.getElementById('testimoni');

const testimonialTrack =
  document.getElementById('testimonialTrack');

const testimonialPrev =
  document.querySelector('[data-testimonial-prev]');

const testimonialNext =
  document.querySelector('[data-testimonial-next]');

const testimonialCards = testimonialTrack
  ? [...testimonialTrack.querySelectorAll('.testimonial-card')]
  : [];

let testimonialTimer = null;
let testimonialResumeTimer = null;

let testimonialVisible = false;
let testimonialHover = false;
let testimonialFocus = false;
let testimonialTouch = false;

function getTestimonialStep() {

  if (!testimonialTrack || !testimonialCards.length) return 300;

  const cardWidth =
    testimonialCards[0].getBoundingClientRect().width;

  const styles = window.getComputedStyle(testimonialTrack);

  const gap =
    parseFloat(styles.columnGap || styles.gap) || 16;

  return cardWidth + gap;

}

function stopTestimonialAutoplay() {

  if (testimonialTimer !== null) {
    window.clearInterval(testimonialTimer);
    testimonialTimer = null;
  }

}

function moveTestimonial(direction) {

  if (!testimonialTrack || testimonialCards.length < 2) return;

  const maxScroll = Math.max(
    0,
    testimonialTrack.scrollWidth - testimonialTrack.clientWidth
  );

  const currentScroll = testimonialTrack.scrollLeft;
  const step = getTestimonialStep();

  const behavior = motionPreference.matches ? 'auto' : 'smooth';

  if (direction > 0) {

    if (currentScroll + step >= maxScroll - 8) {

      testimonialTrack.scrollTo({
        left: 0,
        behavior
      });

    } else {

      testimonialTrack.scrollBy({
        left: step,
        behavior
      });

    }

  } else {

    if (currentScroll <= 8) {

      testimonialTrack.scrollTo({
        left: maxScroll,
        behavior
      });

    } else {

      testimonialTrack.scrollBy({
        left: -step,
        behavior
      });

    }

  }

}

function startTestimonialAutoplay() {

  stopTestimonialAutoplay();

  window.clearTimeout(testimonialResumeTimer);

  if (
    !testimonialTrack ||
    testimonialCards.length < 2 ||
    !testimonialVisible ||
    testimonialHover ||
    testimonialFocus ||
    testimonialTouch ||
    document.hidden ||
    motionPreference.matches
  ) {
    return;
  }

  testimonialTimer = window.setInterval(() => {
    moveTestimonial(1);
  }, 4000);

}

function pauseTestimonialAutoplay() {

  stopTestimonialAutoplay();

  window.clearTimeout(testimonialResumeTimer);

  testimonialResumeTimer = window.setTimeout(() => {
    startTestimonialAutoplay();
  }, 5000);

}

/* Tombol navigasi */

testimonialPrev?.addEventListener('click', () => {
  moveTestimonial(-1);
  pauseTestimonialAutoplay();
});

testimonialNext?.addEventListener('click', () => {
  moveTestimonial(1);
  pauseTestimonialAutoplay();
});

/* Pause saat mouse masuk */

testimonialTrack?.addEventListener('mouseenter', () => {
  testimonialHover = true;
  stopTestimonialAutoplay();
});

testimonialTrack?.addEventListener('mouseleave', () => {
  testimonialHover = false;
  startTestimonialAutoplay();
});

/* Pause saat keyboard fokus */

testimonialTrack?.addEventListener('focusin', () => {
  testimonialFocus = true;
  stopTestimonialAutoplay();
});

testimonialTrack?.addEventListener('focusout', () => {
  setTimeout(() => {
    testimonialFocus =
      testimonialTrack.contains(document.activeElement);

    startTestimonialAutoplay();
  }, 100);
});

/* Interaksi layar sentuh */

testimonialTrack?.addEventListener('touchstart', () => {
  testimonialTouch = true;
  stopTestimonialAutoplay();
}, { passive: true });

testimonialTrack?.addEventListener('touchend', () => {
  testimonialTouch = false;
  pauseTestimonialAutoplay();
}, { passive: true });

testimonialTrack?.addEventListener('wheel', () => {
  pauseTestimonialAutoplay();
}, { passive: true });

/* Autoplay hanya ketika section terlihat */

if (testimonialSection && 'IntersectionObserver' in window) {

  const testimonialObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      testimonialVisible = entry.isIntersecting;

      if (testimonialVisible) {
        startTestimonialAutoplay();
      } else {
        stopTestimonialAutoplay();
      }

    });

  }, { threshold: 0.12 });

  testimonialObserver.observe(testimonialSection);

} else {

  testimonialVisible = true;
  startTestimonialAutoplay();

}

/* Berhenti ketika tab tidak aktif */

document.addEventListener('visibilitychange', () => {

  if (document.hidden) {
    stopTestimonialAutoplay();
  } else {
    startTestimonialAutoplay();
  }

});

/* ==========================================
   SCROLL REVEAL ANIMATION
========================================== */

if (!motionPreference.matches && 'IntersectionObserver' in window) {

  const observed = new Set();

  function observeAs(element, className, delay = 0) {

    if (!element) return;

    element.classList.add(className);

    element.style.setProperty(
      '--sr-delay',
      `${delay}ms`
    );

    observed.add(element);

  }

  /* Heading muncul kata demi kata */

  const headingNodes = document.querySelectorAll(
    'main h1, main h2, main h3, #unitDetailDialog h2, #unitDetailDialog h3'
  );

  headingNodes.forEach((heading, headingIndex) => {

    const walker = document.createTreeWalker(
      heading,
      NodeFilter.SHOW_TEXT
    );

    const textNodes = [];

    while (walker.nextNode()) {
      if (walker.currentNode.nodeValue.trim()) {
        textNodes.push(walker.currentNode);
      }
    }

    let wordIndex = 0;

    textNodes.forEach(textNode => {

      const fragment = document.createDocumentFragment();

      textNode.nodeValue.split(/(\s+)/).forEach(part => {

        if (!part) return;

        if (/^\s+$/.test(part)) {

          fragment.append(document.createTextNode(part));

        } else {

          const word = document.createElement('span');

          word.className = 'sr-word';

          word.style.setProperty(
            '--word-index',
            String(Math.min(wordIndex, 9))
          );

          word.textContent = part;

          fragment.append(word);

          wordIndex++;

        }

      });

      textNode.replaceWith(fragment);

    });

    observeAs(
      heading,
      'sr-heading',
      (headingIndex % 3) * 45
    );

  });

  /* Paragraf dan deskripsi */

  document.querySelectorAll(
    'main p, main .eyebrow, #unitDetailDialog p'
  ).forEach((element, index) => {

    observeAs(
      element,
      'sr-copy',
      100 + (index % 3) * 55
    );

  });

  /* Kartu konten */

  document.querySelectorAll(
    '.hero-stat, .strip-item, .intro-big, .intro-copy, .product, .feature, ' +
    '.delivery-grid > div, .delivery-card, .step, .term, .faq-item, ' +
    '.testimonial-card, .price-panel, .cta .container'
  ).forEach((element, index) => {

    observeAs(
      element,
      'sr-card',
      (index % 3) * 65
    );

  });

  /* Gambar */

  document.querySelectorAll('main img').forEach((element, index) => {

    observeAs(
      element,
      'sr-media',
      80 + (index % 3) * 60
    );

  });

  const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      entry.target.classList.toggle(
        'is-in-view',
        entry.isIntersecting
      );

    });

  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -7% 0px'
  });

  observed.forEach(element => {
    revealObserver.observe(element);
  });

  document.documentElement.classList.add('scroll-reveal-ready');

}
