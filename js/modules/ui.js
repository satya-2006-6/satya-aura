/* ==========================================================================
   AURA BOUTIQUE — Shared UI (Overlays, Toasts, Accordions, Forms, Reveal)
   ========================================================================== */

import { qs, qsa } from '../utils/helpers.js';

export function openOverlay(element) {
  closeAllOverlays();
  const backdrop = qs('#site-backdrop');
  element?.classList.add('is-open');
  element?.setAttribute('aria-hidden', 'false');
  backdrop?.classList.add('is-open');
  document.body.classList.add('no-scroll');
}

export function closeAllOverlays() {
  const backdrop = qs('#site-backdrop');
  qsa('.cart-drawer.is-open, .mobile-nav.is-open, .search-overlay.is-open, .modal.is-open').forEach((el) => {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
  });
  backdrop?.classList.remove('is-open');
  document.body.classList.remove('no-scroll');
}

export function showToast(message) {
  let container = qs('#toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('is-visible');
  });

  setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => toast.remove(), 350);
  }, 3200);
}

export function initAccordions(scope = document) {
  qsa('.accordion__trigger', scope).forEach((trigger) => {
    if (trigger.dataset.bound) return;
    trigger.dataset.bound = 'true';

    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion__item');
      const panel = item?.querySelector('.accordion__panel');
      if (!item || !panel) return;

      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', String(isOpen));
      panel.style.maxHeight = isOpen ? `${panel.scrollHeight}px` : '0px';
    });
  });
}

export function initForms() {
  // Newsletter forms (footer + homepage)
  qsa('[data-newsletter-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = input?.value.trim();
      if (!email) return;
      showToast('Welcome to Aura — you are now on our private list.');
      form.reset();
    });
  });

  // Contact form
  const contactForm = qs('#contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Thank you. Our concierge will respond within 24 hours.');
      contactForm.reset();
    });
  }
}

export function initScrollReveal() {
  const targets = qsa('.reveal');
  if (targets.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

