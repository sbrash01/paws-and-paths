/* ==========================================================================
   store.js
   Owns the user's saved places.

   Right now this reads and writes the browser's localStorage so the front end
   works on its own. When your database and login are ready, only the four
   functions marked SWAP POINT need to change. Nothing else in the site talks
   to storage directly, so the rest of the code stays untouched.
   ========================================================================== */

const KEY = 'pawsandpaths.favorites.v1';

/* Some browsers block localStorage (private mode, embedded frames). Fall back
   to an in-memory copy so the page keeps working for the length of the visit. */
let memoryFallback = [];
let usingFallback = false;

function readRaw() {
  if (usingFallback) return memoryFallback;
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    usingFallback = true;
    return memoryFallback;
  }
}

function writeRaw(list) {
  memoryFallback = list;
  if (usingFallback) return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(list));
  } catch (err) {
    usingFallback = true;
  }
}

/* --- Change notifications -------------------------------------------------
   Pages subscribe so the header count and any open list stay in sync,
   including when a second tab makes a change. */

const listeners = new Set();

function announce() {
  const list = readRaw();
  listeners.forEach((fn) => fn(list));
}

export function onFavoritesChange(fn) {
  listeners.add(fn);
  fn(readRaw());
  return () => listeners.delete(fn);
}

window.addEventListener('storage', (event) => {
  if (event.key === KEY) announce();
});

/* --- Public API -----------------------------------------------------------
   SWAP POINT: replace the bodies below with calls to your own routes, for
   example GET /api/favorites, POST /api/favorites, DELETE /api/favorites/:id.
   Keep the same names and the same return shapes and the UI will not notice.
   Mark each function `async` and `await` the fetch when you do. */

export function getFavorites() {
  return readRaw();
}

export function isFavorite(placeId) {
  return readRaw().some((item) => item.id === placeId);
}

export function addFavorite(place) {
  const list = readRaw();
  if (list.some((item) => item.id === place.id)) return list;
  const next = [{ ...place, savedAt: new Date().toISOString() }, ...list];
  writeRaw(next);
  announce();
  return next;
}

export function removeFavorite(placeId) {
  const next = readRaw().filter((item) => item.id !== placeId);
  writeRaw(next);
  announce();
  return next;
}

export function toggleFavorite(place) {
  if (isFavorite(place.id)) {
    removeFavorite(place.id);
    return false;
  }
  addFavorite(place);
  return true;
}

export function clearFavorites() {
  writeRaw([]);
  announce();
}
