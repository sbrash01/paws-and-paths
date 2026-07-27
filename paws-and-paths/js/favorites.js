/* ==========================================================================
   favorites.js
   Renders saved places as cards grouped by category, and handles removal.
   ========================================================================== */

import { CATEGORIES } from './places.js';
import { cardMarkup } from './card.js';
import { onFavoritesChange, removeFavorite, clearFavorites, getFavorites } from './store.js';
import { toast } from './app.js';

const listEl   = document.querySelector('#favorites');
const countEl  = document.querySelector('#favorites-count');
const clearBtn = document.querySelector('#clear-favorites');

function groupByCategory(list) {
  const groups = new Map();
  Object.keys(CATEGORIES).forEach((key) => groups.set(key, []));
  list.forEach((place) => {
    if (!groups.has(place.category)) groups.set(place.category, []);
    groups.get(place.category).push(place);
  });
  return [...groups.entries()].filter(([, items]) => items.length > 0);
}

function render(list) {
  countEl.textContent = list.length === 0
    ? 'Nothing saved yet'
    : `${list.length} ${list.length === 1 ? 'place' : 'places'} saved`;

  clearBtn.hidden = list.length === 0;

  if (list.length === 0) {
    listEl.innerHTML = `
      <div class="state">
        <h3>Nothing saved yet</h3>
        <p>Tap the heart on anything while you search and it lands here, grouped by category, so a trip comes together one place at a time.</p>
        <a class="btn btn--brand" href="search.html">Start searching</a>
      </div>`;
    return;
  }

  listEl.innerHTML = groupByCategory(list).map(([category, items]) => `
    <section class="fav-group">
      <div class="fav-group__head">
        <h2>${CATEGORIES[category]}</h2>
        <span class="fav-group__count">${items.length}</span>
      </div>
      <ul class="results">
        ${items.map((p) => cardMarkup(p, { showRemove: true })).join('')}
      </ul>
    </section>`).join('');
}

listEl.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-remove], [data-save]');
  if (!btn) return;

  const id = btn.dataset.remove || btn.dataset.save;
  const place = getFavorites().find((p) => p.id === id);
  removeFavorite(id);
  if (place) toast(`Removed ${place.name}`);
});

clearBtn.addEventListener('click', () => {
  const total = getFavorites().length;
  const ok = window.confirm(`Remove all ${total} saved places? This cannot be undone.`);
  if (!ok) return;
  clearFavorites();
  toast('All saved places removed');
});

onFavoritesChange(render);
