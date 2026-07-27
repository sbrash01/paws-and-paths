/* ==========================================================================
   search.js
   Drives the search tool: reads the form, asks places.js for results,
   renders cards, and wires up the heart buttons.
   ========================================================================== */

import { searchPlaces, CATEGORIES, POLICIES } from './places.js';
import { isFavorite, toggleFavorite, onFavoritesChange } from './store.js';
import { cardMarkup } from './card.js';
import { toast } from './app.js';

const form        = document.querySelector('#search-form');
const queryInput  = document.querySelector('#q');
const catSelect   = document.querySelector('#category');
const radiusInput = document.querySelector('#radius');
const filterList  = document.querySelector('#policy-filters');
const resultsEl   = document.querySelector('#results');
const summaryEl   = document.querySelector('#results-summary');

let lastResults = [];

/* --- Policy filter pills, built from the shared list ---------------------- */

Object.entries(POLICIES).forEach(([key, label]) => {
  const li = document.createElement('li');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pill';
  btn.dataset.policy = key;
  btn.setAttribute('aria-pressed', 'false');
  btn.textContent = label;
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') === 'true';
    btn.setAttribute('aria-pressed', on ? 'false' : 'true');
    runSearch();
  });
  li.appendChild(btn);
  filterList.appendChild(li);
});

function activePolicies() {
  return [...filterList.querySelectorAll('[aria-pressed="true"]')].map((b) => b.dataset.policy);
}

/* --- States --------------------------------------------------------------- */

function showLoading() {
  summaryEl.textContent = 'Searching';
  resultsEl.className = 'skeleton-row';
  resultsEl.innerHTML = '<li class="skeleton"></li>'.repeat(6);
}

function showEmpty() {
  resultsEl.className = 'results';
  resultsEl.innerHTML = `
    <li class="state">
      <h3>No matches inside that radius</h3>
      <p>Widen the distance or turn off a filter. Off leash areas and no size limit are the two that narrow results the most.</p>
      <button type="button" class="btn btn--brand" data-reset>Clear filters</button>
    </li>`;
}

function showError(message) {
  resultsEl.className = 'results';
  resultsEl.innerHTML = `
    <li class="state state--error">
      <h3>The search did not come back</h3>
      <p>${message} Check your connection and search again.</p>
    </li>`;
}

function render(results) {
  lastResults = results;

  if (results.length === 0) {
    summaryEl.textContent = '0 places';
    showEmpty();
    return;
  }

  summaryEl.textContent = `${results.length} ${results.length === 1 ? 'place' : 'places'}`;
  resultsEl.className = 'results';
  resultsEl.innerHTML = results.map((p) => cardMarkup(p)).join('');
}

/* --- Interaction ---------------------------------------------------------- */

resultsEl.addEventListener('click', (event) => {
  const reset = event.target.closest('[data-reset]');
  if (reset) {
    filterList.querySelectorAll('[aria-pressed="true"]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    radiusInput.value = '50';
    runSearch();
    return;
  }

  const btn = event.target.closest('[data-save]');
  if (!btn) return;

  const place = lastResults.find((p) => p.id === btn.dataset.save);
  if (!place) return;

  const nowSaved = toggleFavorite(place);
  toast(nowSaved ? `Saved ${place.name}` : `Removed ${place.name}`);
});

/* Keep visible hearts matching the store, including changes from another tab */
onFavoritesChange(() => {
  resultsEl.querySelectorAll('[data-save]').forEach((btn) => {
    const saved = isFavorite(btn.dataset.save);
    btn.setAttribute('aria-pressed', String(saved));
  });
});

/* --- Running a search ----------------------------------------------------- */

async function runSearch() {
  showLoading();
  try {
    const results = await searchPlaces({
      query: queryInput.value,
      category: catSelect.value,
      radiusKm: Number(radiusInput.value) || 25,
      policies: activePolicies()
    });
    render(results);
  } catch (err) {
    showError(err.message || 'Something went wrong.');
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  runSearch();
});

catSelect.addEventListener('change', runSearch);
radiusInput.addEventListener('change', runSearch);

/* Pick up a search handed over from the home page or footer links,
   for example search.html?q=Denver&category=stay */
const params = new URLSearchParams(window.location.search);
if (params.get('q')) queryInput.value = params.get('q');
if (params.get('category') && CATEGORIES[params.get('category')]) {
  catSelect.value = params.get('category');
}

runSearch();
