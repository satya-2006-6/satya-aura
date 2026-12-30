/* ==========================================================================
   AURA BOUTIQUE — Utility Helpers
   ========================================================================== */

/**
 * Returns the relative base prefix ("./" on root pages, "../" on /pages/*).
 */
export function getBasePath() {
  return document.body?.dataset?.basePath || './';
}

/**
 * Resolves a project-root-relative asset or page path from the current page.
 */
export function resolvePath(relativePath) {
  if (!relativePath) return '';
  if (/^(https?:|data:|mailto:|tel:|#)/.test(relativePath)) {
    return relativePath;
  }
  const clean = relativePath.replace(/^\.?\//, '');
  return `${getBasePath()}${clean}`;
}

/**
 * Formats a numeric amount into USD currency string.
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Reads a URL query parameter by name.
 */
export function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

/**
 * Simple selector helpers.
 */
export const qs = (selector, scope = document) => scope.querySelector(selector);
export const qsa = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

/**
 * Escapes HTML special characters for safe template insertion.
 */
export function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Generates a compact uppercase order confirmation code.
 */
export function generateOrderCode() {
  const digits = Math.floor(100000 + Math.random() * 900000);
  return `AUR-${digits}`;
}

