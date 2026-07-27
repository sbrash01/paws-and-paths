/* ==========================================================================
   card.js
   One place card, shared by the search results and the favorites list so the
   two pages cannot drift apart.
   ========================================================================== */

import { CATEGORIES, POLICIES } from './places.js';
import { isFavorite } from './store.js';
import { ICONS } from './icons.js';

/**
 * @param {object} place
 * @param {object} [options]
 * @param {boolean} [options.showRemove] show a Remove button instead of the phone number
 * @returns {string} an <li> element as HTML
 */
export function cardMarkup(place, { showRemove = false } = {}) {
  const saved = isFavorite(place.id);
  const tags = (place.policies ?? []).map((p) => `<li>${POLICIES[p] ?? p}</li>`).join('');
  const distance = typeof place.distanceKm === 'number' ? `${place.distanceKm.toFixed(1)} km away` : '';
  const rating = typeof place.rating === 'number' ? place.rating.toFixed(1) : '';

  return `
    <li class="card">
      <div class="card__art card__art--${place.category}">${ICONS[place.category] ?? ICONS.paw}</div>

      <button type="button"
              class="heart"
              data-save="${place.id}"
              aria-pressed="${saved}"
              aria-label="${saved ? 'Remove' : 'Save'} ${place.name}">
        ${ICONS.heart}
      </button>

      <div class="card__body">
        <div class="card__top">
          <h3 class="card__name">${place.name}</h3>
          ${rating ? `<span class="card__rating"><em aria-hidden="true">★</em>${rating}</span>` : ''}
        </div>
        <p class="card__meta">${[place.address, distance].filter(Boolean).join(' · ')}</p>
        ${place.note ? `<p class="card__note">${place.note}</p>` : ''}
        <ul class="tags">${tags}</ul>
      </div>

      <div class="card__foot">
        <span class="chip-cat chip-cat--${place.category}">${CATEGORIES[place.category] ?? place.category}</span>
        ${showRemove
          ? `<button type="button" class="btn btn--outline btn--sm" data-remove="${place.id}">Remove</button>`
          : `<span class="card__meta">${place.phone || 'No phone listed'}</span>`}
      </div>
    </li>`;
}
