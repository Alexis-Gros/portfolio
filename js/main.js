/**
 * E-PORTFOLIO ALEXIS GROS - ENSEEIHT
 * Script principal : Bilinguisme, Navigation & Motion Design
 */

(function () {
  'use strict';

  // 1. GESTION DU BILINGUISME (FR / EN)
  const LANG_STORAGE_KEY = 'n7_portfolio_lang';

  function applyLanguage(lang) {
    const validLang = lang === 'en' ? 'en' : 'fr';
    document.documentElement.setAttribute('lang', validLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, validLang);
    } catch (e) {
      console.warn('Storage inaccessible', e);
    }
  }

  function toggleLanguage() {
    const current = document.documentElement.getAttribute('lang') || 'fr';
    const next = current === 'fr' ? 'en' : 'fr';
    applyLanguage(next);
  }

  // 2. MOTION DESIGN : BARRE DE PROGRESSION DE SCROLL
  function initScrollProgress() {
    let progressBar = document.getElementById('scroll-progress');
    if (!progressBar) {
      progressBar = document.createElement('div');
      progressBar.id = 'scroll-progress';
      document.body.prepend(progressBar);
    }

    function updateProgress() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = progress + '%';
    }

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // 3. MOTION DESIGN : EFFET DE SPOTLIGHT INTERACTIF SUR LES CARTES
  function initCardSpotlights() {
    const cards = document.querySelectorAll('.card, .project-card, .contact-hero-card, .hero-card');
    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
      card.addEventListener('mouseleave', () => {
        card.style.removeProperty('--mouse-x');
        card.style.removeProperty('--mouse-y');
      });
    });
  }

  // 4. MOTION DESIGN : SCROLL REVEAL FLUIDE AVEC INTERSECTION OBSERVER
  function initScrollReveal() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    // Éléments à animer
    const targets = document.querySelectorAll(
      '.card, .project-card, .timeline-entry, .section-block, .page-header, .video-box-vertical, .hero-card'
    );

    // Attribution automatique de la classe de base .reveal
    targets.forEach((el) => {
      // Si l'élément est déjà visible dans le viewport initial (ex: hero), on le révèle vite
      el.classList.add('reveal-element');
    });

    // Observer pour déclencher la révélation au scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    targets.forEach((el, index) => {
      // Décalage temporel (stagger) pour les grilles
      if (el.parentElement && (el.parentElement.classList.contains('grid-2') || el.parentElement.classList.contains('grid-3'))) {
        const siblings = Array.from(el.parentElement.children);
        const childIndex = siblings.indexOf(el);
        el.style.transitionDelay = `${childIndex * 0.09}s`;
      }
      observer.observe(el);
    });
  }

  // 5. MOTION DESIGN : EN-TÊTE DYNAMIQUE SUR SCROLL
  function initHeaderScroll() {
    const header = document.querySelector('header.site-header');
    if (!header) return;

    function handleScroll() {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  // 6. INITIALISATION GLOBALE AU CHARGEMENT
  document.addEventListener('DOMContentLoaded', () => {
    // A. Bilinguisme
    let saved = 'fr';
    try {
      const stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'en' || stored === 'fr') {
        saved = stored;
      }
    } catch (e) {}
    applyLanguage(saved);

    document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        toggleLanguage();
      });
    });

    // B. Menu Mobile Burger
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if (mobileBtn && navMenu) {
      mobileBtn.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const isOpen = navMenu.classList.contains('open');
        mobileBtn.setAttribute('aria-expanded', isOpen);
        mobileBtn.innerHTML = isOpen ? '✕' : '☰';
      });
    }

    // C. Highlight du lien actif
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a').forEach((link) => {
      const href = link.getAttribute('href');
      if (href && (href === currentPath || href === `./${currentPath}`)) {
        link.classList.add('active');
      }
    });

    // D. Initialisation des modules de Motion Design
    initScrollProgress();
    initHeaderScroll();
    initCardSpotlights();
    initScrollReveal();
    initButtonArrows();
  });

  // 7. MOTION DESIGN : ANIMATION HORIZONTALE DES FLÈCHES DE BOUTONS
  function initButtonArrows() {
    document.querySelectorAll('.btn').forEach((btn) => {
      const targets = btn.querySelectorAll('.lang-fr, .lang-en');
      const nodes = targets.length > 0 ? Array.from(targets) : [btn];
      nodes.forEach((el) => {
        if (el.innerHTML.includes('→') && !el.querySelector('.btn-arrow')) {
          el.innerHTML = el.innerHTML.replace(/→/g, '<span class="btn-arrow">→</span>');
        }
      });
    });
  }
})();
