/**
 * Callisto — Main JS
 * Navbar, mobile menu, smooth scroll, misc interactions
 */

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll state ──────────────────────────────────
  const nav = document.getElementById('nav');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (sy > 30) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
    lastScroll = sy;
  }, { passive: true });

  // ── Mobile menu ──────────────────────────────────────────
  const burger = document.getElementById('nav-burger');
  const mobileMenu = document.getElementById('nav-mobile');

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      burger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.setAttribute('aria-expanded', false);
        document.body.style.overflow = '';
      });
    });
  }

  // ── Smooth scroll for anchor links ───────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ── Agent card hover glow ────────────────────────────────
  document.querySelectorAll('.agent-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const orb = card.querySelector('.agent-orb');
      if (orb) orb.style.transform = 'scale(1.08)';
    });
    card.addEventListener('mouseleave', () => {
      const orb = card.querySelector('.agent-orb');
      if (orb) orb.style.transform = 'scale(1)';
    });
  });

  // ── Feature card subtle glow on hover ───────────────────
  document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-5px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

});
