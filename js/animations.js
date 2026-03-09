/**
 * Callisto — Animations
 * IntersectionObserver scroll reveals + typewriter + parallax
 */

// ── Scroll Reveal ──────────────────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

// ── Typewriter Effect ─────────────────────────────────────
function typewriter(el, text, speed = 40) {
  return new Promise(resolve => {
    let i = 0;
    el.textContent = '';
    const cursor = document.querySelector('.typewriter-cursor');
    const interval = setInterval(() => {
      el.textContent += text[i++];
      if (i >= text.length) {
        clearInterval(interval);
        if (cursor) cursor.style.display = 'none';
        resolve();
      }
    }, speed);
  });
}

function initTypewriter() {
  const container = document.getElementById('ai-typewriter');
  if (!container) return;

  const questionEl = container.querySelector('.terminal-question');
  const responsesEl = container.querySelector('.ai-response');
  if (!questionEl || !responsesEl) return;

  const question = "Which broker segments show the highest 90-day LTV drop-off, and what's the recovery playbook?";
  const responses = responsesEl.querySelectorAll('.ai-response-card');

  // Hide initially
  responses.forEach(r => { r.style.opacity = '0'; r.style.transform = 'translateY(10px)'; });

  const observer = new IntersectionObserver(async (entries) => {
    if (entries[0].isIntersecting) {
      observer.disconnect();
      await new Promise(r => setTimeout(r, 500));
      await typewriter(questionEl, question, 22);
      await new Promise(r => setTimeout(r, 400));

      for (let i = 0; i < responses.length; i++) {
        await new Promise(r => setTimeout(r, i * 280));
        responses[i].style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        responses[i].style.opacity = '1';
        responses[i].style.transform = 'translateY(0)';
      }
    }
  }, { threshold: 0.3 });

  observer.observe(container);
}

// ── Parallax (desktop only) ───────────────────────────────
function initParallax() {
  if (window.innerWidth < 768) return;

  const blobs = document.querySelectorAll('.glow-blob[data-parallax]');
  if (!blobs.length) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    requestAnimationFrame(() => {
      const sy = window.scrollY;
      blobs.forEach(b => {
        const speed = parseFloat(b.dataset.parallax) || 0.15;
        b.style.transform = `translateY(${sy * speed}px)`;
      });
      ticking = false;
    });
    ticking = true;
  }, { passive: true });
}

// ── Active nav link ───────────────────────────────────────
function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .nav-mobile a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}`
            ? 'var(--white, #fff)'
            : '';
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(s => observer.observe(s));
}

// ── Count-up animation ────────────────────────────────────
function countUp(el, target, duration = 1800) {
  const start = performance.now();
  const isFloat = String(target).includes('.');
  const base = parseFloat(target);
  const suffix = el.dataset.suffix || '';
  const prefix = el.dataset.prefix || '';

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = base * ease;

    el.textContent = prefix + (isFloat ? value.toFixed(1) : Math.round(value).toLocaleString()) + suffix;

    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

function initCountUps() {
  const els = document.querySelectorAll('[data-countup]');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        observer.unobserve(entry.target);
        countUp(entry.target, entry.target.dataset.countup);
      }
    });
  }, { threshold: 0.5 });

  els.forEach(el => observer.observe(el));
}

// ── Init all ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    return;
  }

  initReveal();
  initTypewriter();
  initParallax();
  initActiveNav();
  initCountUps();
});
