/* ==========================================================================
   app.js
   Runs on every page: keeps the saved count in the header current, provides
   the toast used after a save, and stamps the year in the footer.
   ========================================================================== */

import { onFavoritesChange } from './store.js';

/* Header count */
const countEl = document.querySelector('[data-fav-count]');
if (countEl) {
  onFavoritesChange((list) => {
    countEl.textContent = String(list.length);
    countEl.hidden = list.length === 0;
  });
}

/* Toast */
let toastEl = null;
let toastTimer = null;

export function toast(message) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = message;
  // force a reflow so the transition replays on rapid repeat calls
  void toastEl.offsetWidth;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
}

/* Footer year */
const yearEl = document.querySelector('[data-year]');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
