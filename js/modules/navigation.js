/* ==========================================================================
   AURA BOUTIQUE — Header Navigation, Mobile Drawer & Live Search
   ========================================================================== */

import { PRODUCTS } from '../data/products.js';
import { qs, qsa, resolvePath, formatCurrency, escapeHtml } from '../utils/helpers.js';
import { openOverlay, closeAllOverlays } from './ui.js';

export function initNavigation() {
  const header = qs('.site-header');
  const mobileToggle = qs('#mobile-menu-toggle');
  const mobileNav = qs('#mobile-nav');
  const searchOpenBtn = qs('[data-open-search]');
  const searchOverlay = qs('#search-overlay');
  const searchInput = qs('#search-input');
  const searchResults = qs('#search-results');

  // Sticky header elevation
  if (header) {
    const handleScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // Mobile nav drawer
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      openOverlay(mobileNav);
    });
  }

  // Search overlay
  if (searchOpenBtn && searchOverlay && searchInput && searchResults) {
    const renderSearchResults = (query = '') => {
      const term = query.trim().toLowerCase();
      const matches = term
        ? PRODUCTS.filter(
            (p) =>
              p.name.toLowerCase().includes(term) ||
              p.category.toLowerCase().includes(term) ||
              p.collection.toLowerCase().includes(term) ||
              p.shortDesc.toLowerCase().includes(term)
          )
        : PRODUCTS.slice(0, 4);

      if (matches.length === 0) {
        searchResults.innerHTML = `<p class="text-muted" style="grid-column: 1 / -1; font-size: var(--text-sm);">No pieces found for “${escapeHtml(query)}”.</p>`;
        return;
      }

      searchResults.innerHTML = matches
        .slice(0, 8)
        .map(
          (product) => `
          <a class="search-result-card" href="${resolvePath(`pages/product.html?id=${encodeURIComponent(product.id)}`)}">
            <img src="${resolvePath(product.images[0])}" alt="${escapeHtml(product.name)}" />
            <div>
              <p class="search-result-card__name">${escapeHtml(product.name)}</p>
              <p class="search-result-card__meta">${escapeHtml(product.category)} · ${formatCurrency(product.price)}</p>
            </div>
          </a>
        `
        )
        .join('');
    };

    searchOpenBtn.addEventListener('click', () => {
      openOverlay(searchOverlay);
      renderSearchResults(searchInput.value);
      setTimeout(() => searchInput.focus(), 120);
    });

    searchInput.addEventListener('input', () => {
      renderSearchResults(searchInput.value);
    });
  }

  // Close buttons & backdrop click
  qsa('[data-close-overlay]').forEach((btn) => {
    btn.addEventListener('click', closeAllOverlays);
  });

  qs('#site-backdrop')?.addEventListener('click', closeAllOverlays);

  // Escape key closes overlays
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });
}

