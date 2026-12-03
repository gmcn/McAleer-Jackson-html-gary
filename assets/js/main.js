import '../scss/main.scss';
import Swiper from 'swiper';
import { Navigation, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'bootstrap/js/dist/modal';

const header = document.querySelector('.site-header');
if (header) {
  const triggers = [...header.querySelectorAll('[data-menu]')];
  const panels = [...header.querySelectorAll('[data-menu-panel]')];
  const searchTrigger = header.querySelector('.search-trigger');
  const searchPanel = header.querySelector('.site-search');
  const mobileToggle = header.querySelector('.mobile-toggle');
  const mobilePanel = header.querySelector('.mobile-menu');

  const closeMenus = () => {
    triggers.forEach((trigger) => trigger.setAttribute('aria-expanded', 'false'));
    panels.forEach((panel) => { panel.hidden = true; });
  };
  const openMenu = (name) => {
    closeMenus();
    if (searchPanel) searchPanel.hidden = true;
    searchTrigger?.setAttribute('aria-expanded', 'false');
    const trigger = triggers.find((item) => item.dataset.menu === name);
    const panel = panels.find((item) => item.dataset.menuPanel === name);
    if (trigger && panel) {
      trigger.setAttribute('aria-expanded', 'true');
      panel.hidden = false;
    }
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';
      isOpen ? closeMenus() : openMenu(trigger.dataset.menu);
    });
    trigger.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'mouse' && panels.some((panel) => !panel.hidden)) {
        openMenu(trigger.dataset.menu);
      }
    });
  });
  header.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') closeMenus();
  });
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) closeMenus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenus();
      if (searchPanel) searchPanel.hidden = true;
      searchTrigger?.setAttribute('aria-expanded', 'false');
      if (mobilePanel) mobilePanel.hidden = true;
      mobileToggle?.setAttribute('aria-expanded', 'false');
    }
  });
  searchTrigger?.addEventListener('click', () => {
    closeMenus();
    searchPanel.hidden = !searchPanel.hidden;
    searchTrigger.setAttribute('aria-expanded', String(!searchPanel.hidden));
    if (!searchPanel.hidden) searchPanel.querySelector('input')?.focus();
  });
  header.querySelector('.search-close')?.addEventListener('click', () => {
    searchPanel.hidden = true;
    searchTrigger.setAttribute('aria-expanded', 'false');
    searchTrigger.focus();
  });
  header.querySelector('#search-input')?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;
    const term = event.currentTarget.value.trim().toLowerCase();
    const heading = [...document.querySelectorAll('main h1, main h2, main h3')]
      .find((item) => item.textContent.toLowerCase().includes(term));
    if (term && heading) {
      event.preventDefault();
      searchPanel.hidden = true;
      heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  mobileToggle?.addEventListener('click', () => {
    mobilePanel.hidden = !mobilePanel.hidden;
    mobileToggle.setAttribute('aria-expanded', String(!mobilePanel.hidden));
    mobileToggle.setAttribute('aria-label', mobilePanel.hidden ? 'Open menu' : 'Close menu');
  });
  mobilePanel?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mobilePanel.hidden = true;
    mobileToggle.setAttribute('aria-expanded', 'false');
  }));
}

const serviceDescriptions = {
  accounts: {
    text: 'Annual accounts, payroll, management reporting, group consolidations, cloud accounting and company secretarial work, at the level of support you want and tailored to your needs.',
    image: 'd9157.png',
    alt: 'Adviser discussing accounts with a client',
  },
  tax: {
    text: 'Practical tax planning and compliance support for your business, from everyday returns to more complex decisions.',
    image: 'cdf9f.png',
    alt: 'Advisers reviewing financial documents',
  },
  audits: {
    text: 'Clear, independent audit work that gives you confidence in your financial reporting and the decisions ahead.',
    image: 'ddee2.png',
    alt: 'Adviser and client meeting around a laptop',
  },
  advice: {
    text: 'Experienced advice to help you plan growth, manage cash flow and make informed choices as your business changes.',
    image: 'd9157.png',
    alt: 'Adviser discussing a business plan with a client',
  },
  succession: {
    text: 'Joined-up advice on buying, selling and passing on a business, with support through each important step.',
    image: 'cdf9f.png',
    alt: 'Advisers reviewing a business document',
  },
  recovery: {
    text: 'Straightforward advice when financial pressure calls for a careful, practical plan.',
    image: 'ddee2.png',
    alt: 'Adviser talking with a client',
  },
};
const serviceLinks = [...document.querySelectorAll('.service-link')];
const serviceDescription = document.querySelector('#service-description');
const serviceImage = document.querySelector('#service-image');
const activateService = (key) => {
  const detail = serviceDescriptions[key];
  if (!detail || !serviceDescription || !serviceImage) return;
  serviceLinks.forEach((link) => link.classList.toggle('is-active', link.dataset.service === key));
  serviceDescription.textContent = detail.text;
  serviceImage.src = new URL(`./assets/images/${detail.image}`, document.baseURI).href;
  serviceImage.alt = detail.alt;
};
serviceLinks.forEach((link) => {
  link.addEventListener('mouseenter', () => activateService(link.dataset.service));
  link.addEventListener('focus', () => activateService(link.dataset.service));
  link.addEventListener('click', (event) => {
    if (matchMedia('(hover: none)').matches && !link.classList.contains('is-active')) {
      event.preventDefault();
      activateService(link.dataset.service);
    }
  });
});
document.querySelector('.support-widget__form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  activateService(event.currentTarget.querySelector('select').value);
  document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
});

if (document.querySelector('.industries-swiper')) {
  new Swiper('.industries-swiper', {
    modules: [Navigation, A11y],
    slidesPerView: 1.12,
    spaceBetween: 20,
    navigation: { prevEl: '.industries-prev', nextEl: '.industries-next' },
    breakpoints: { 768: { slidesPerView: 2.1, spaceBetween: 28 }, 1200: { slidesPerView: 3.15, spaceBetween: 40 } },
  });
}
const testimonialElement = document.querySelector('.testimonials-swiper');
if (testimonialElement) {
  const layout = testimonialElement.closest('.testimonials__layout');
  const availableWidth = () => {
    if (getComputedStyle(layout).display === 'flex') return layout.clientWidth;
    const gap = parseFloat(getComputedStyle(layout).columnGap) || 0;
    const buttonWidth = [...layout.querySelectorAll(':scope > button')]
      .reduce((total, button) => total + button.getBoundingClientRect().width, 0);
    return Math.max(1, layout.clientWidth - buttonWidth - gap * 2);
  };
  const testimonials = new Swiper(testimonialElement, {
    modules: [Navigation, Pagination, A11y],
    slidesPerView: 1,
    spaceBetween: 36,
    width: availableWidth(),
    navigation: { prevEl: '.testimonials-prev', nextEl: '.testimonials-next' },
    pagination: { el: '.testimonials-pagination', clickable: true },
    autoHeight: true,
  });
  new ResizeObserver(() => {
    const width = availableWidth();
    if (Math.abs(testimonials.width - width) < 1) return;
    testimonials.params.width = width;
    testimonials.update();
  }).observe(layout);
}

const testimonialVideoModal = document.querySelector('#testimonial-video-modal');
if (testimonialVideoModal) {
  const videoFrame = testimonialVideoModal.querySelector('iframe');
  testimonialVideoModal.addEventListener('show.bs.modal', (event) => {
    const videoId = event.relatedTarget?.dataset.youtubeId;
    if (!videoId) {
      event.preventDefault();
      return;
    }
    videoFrame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
  });
  testimonialVideoModal.addEventListener('hidden.bs.modal', () => {
    videoFrame.removeAttribute('src');
  });
}

if (!matchMedia('(prefers-reduced-motion: reduce)').matches && document.querySelector('main')) {
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ anchors: true, autoRaf: false, duration: 1.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const reveal = (items, stagger = 0) => {
    if (!items.length) return;
    gsap.set(items, { opacity: 0 });
    ScrollTrigger.batch(items, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, {
        opacity: 1,
        duration: .75,
        stagger,
        ease: 'power2.out',
        overwrite: true,
      }),
    });
  };
  reveal([...document.querySelectorAll('main section h2, .hero__copy, .services__detail, .feature__copy, .contact-callout .container-xxl, .careers__intro')]);
  document.querySelectorAll('.card-grid, .careers__cards, .site-footer__offices').forEach((row) => {
    reveal([...row.children], .1);
  });
  // Swiper moves slides independently. Animate only the initially visible cards.
  reveal([...document.querySelectorAll('.industries-swiper .swiper-slide')], .1);
}


const initialiseStickyNavbar = () => {
  const siteHeader = document.querySelector(".site-header");
  if (!siteHeader) return;

  let lastScrollPosition = Math.max(window.scrollY, 0);
  let scrollFrame;

  const updateNavbar = () => {
    const scrollPosition = Math.max(window.scrollY, 0);
    const scrollDelta = scrollPosition - lastScrollPosition;
    const shouldStick = scrollPosition > 0;
    const hasOpenNavigation = [...siteHeader.querySelectorAll('[data-menu-panel], .site-search, .mobile-menu')]
      .some((panel) => !panel.hidden);
    let shouldHide = siteHeader.classList.contains('is-hidden');

    if (scrollPosition <= 200 || hasOpenNavigation) shouldHide = false;
    else if (scrollDelta > 1) shouldHide = true;
    else if (scrollDelta < -1) shouldHide = false;

    siteHeader.classList.toggle("has-sticky-navbar", shouldStick);
    siteHeader.classList.toggle("is-sticky", shouldStick);
    siteHeader.classList.toggle("is-hidden", shouldHide);

    lastScrollPosition = scrollPosition;
    scrollFrame = null;
  };

  const requestUpdate = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(updateNavbar);
  };
  const measureNavbar = () => {
    document.documentElement.style.setProperty('--sticky-navbar-height', `${siteHeader.offsetHeight}px`);
    requestUpdate();
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', measureNavbar);
  siteHeader.addEventListener('click', requestUpdate);
  siteHeader.addEventListener('focusin', () => {
    siteHeader.classList.remove('is-hidden');
  });

  measureNavbar();
};

initialiseStickyNavbar();
