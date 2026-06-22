/* ═══════════════════════════════════════════════════════════
   DESPIERTA 2026 — Interactions
   No frameworks. Vanilla ES6.
   ═══════════════════════════════════════════════════════════ */

(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ── NAV: transparent → solid on scroll ─────────────
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 60) nav.classList.add('is-scrolled');
      else nav.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ── COUNTDOWN to event ─────────────────────────────
  // Event: Sábado 18 de julio, 2026, 7:00 PM (America/Caracas = UTC-4)
  const eventDate = new Date('2026-07-18T19:00:00-04:00').getTime();

  const cd = {
    d: document.querySelector('[data-cd="d"]'),
    h: document.querySelector('[data-cd="h"]'),
    m: document.querySelector('[data-cd="m"]'),
    s: document.querySelector('[data-cd="s"]'),
  };

  const pad = (n) => String(n).padStart(2, '0');

  const tick = () => {
    const now = Date.now();
    const diff = Math.max(0, eventDate - now);

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    if (cd.d) cd.d.textContent = pad(days);
    if (cd.h) cd.h.textContent = pad(hours);
    if (cd.m) cd.m.textContent = pad(minutes);
    if (cd.s) cd.s.textContent = pad(seconds);
  };

  if (cd.d) {
    tick();
    setInterval(tick, 1000);
  }

  // ── SCROLL REVEAL via IntersectionObserver ─────────
  const revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length && 'IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ── STAT COUNT-UP when section enters viewport ─────
  const statNums = document.querySelectorAll('[data-count]');
  if (statNums.length && 'IntersectionObserver' in window && !reduced) {
    const animateCount = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const prefix = el.dataset.pref || '';
      const suffix = el.dataset.suf || '';
      const dur = 1600;
      const start = performance.now();

      const step = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
        const val = Math.floor(eased * target);
        el.textContent = `${prefix}${val}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = `${prefix}${target}${suffix}`;
      };

      requestAnimationFrame(step);
    };

    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statNums.forEach((el) => co.observe(el));
  } else {
    statNums.forEach((el) => {
      const prefix = el.dataset.pref || '';
      const suffix = el.dataset.suf || '';
      el.textContent = `${prefix}${el.dataset.count}${suffix}`;
    });
  }

  // ── SMOOTH SCROLL for in-page anchors (offset for fixed nav)
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 60;
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    });
  });
})();
