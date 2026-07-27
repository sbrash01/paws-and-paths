# Paws &amp; Paths

A pet travel companion site. Search for pet friendly hotels, restaurants, parks,
veterinary clinics, supply shops, and groomers near a destination, then save the
ones worth a detour.

Front end only: HTML, CSS, and vanilla JavaScript ES modules. No build step and
no dependencies.

## Running it

The pages use ES modules, which browsers block over `file://`. Serve the folder
over HTTP instead:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then open `http://localhost:8000`.

## Files

```
index.html        Home
mission.html      Mission statement
search.html       Search tool
favorites.html    Saved places
css/styles.css    All styling, design tokens at the top
js/app.js         Shared behavior: header count, toast, footer year
js/places.js      Data layer: sample results now, API calls later
js/store.js       Favorites: localStorage now, database later
js/card.js        The place card, shared by search and favorites
js/icons.js       Inline SVG icons, no icon library needed
js/search.js      Search page behavior
js/favorites.js   Favorites page behavior
```

The place card lives in one file on purpose. Search results and saved places
render through the same `cardMarkup()`, so the two pages cannot drift apart when
you change the design.

## Connecting the backend

Two files are the seams. Nothing else touches data, so the rest of the site does
not change.

### 1. Places API, in `js/places.js`

Set `USE_BACKEND = true` and point `BACKEND_URL` at your route. The front end
sends `query`, `category`, `radiusKm`, and repeated `policy` parameters, and
expects back a JSON array of objects shaped like the samples in that file:

```js
{
  id: 'string',            // stable, used as the favorites key
  name: 'string',
  category: 'stay' | 'eat' | 'park' | 'vet' | 'shop' | 'groom',
  address: 'string',
  distanceKm: 1.4,
  rating: 4.4,
  phone: 'string',
  policies: ['patio', 'water'],
  note: 'string',
  lat: 42.36, lng: -71.05
}
```

Your server calls Google Places and maps its response into that shape. Google
does not return pet policies as a field, so plan how you will derive them: a
lookup table keyed by place ID, an editable column in your database, or parsing
the `editorialSummary` text are all reasonable for the scope of this project.

**Keep the API key on the server.** A key in this repo is public as soon as you
push. The browser should only ever talk to your own route.

### 2. Favorites, in `js/store.js`

Replace the bodies of `getFavorites`, `addFavorite`, `removeFavorite`, and
`clearFavorites` with calls to your own routes, for example:

```
GET    /api/favorites
POST   /api/favorites
DELETE /api/favorites/:placeId
```

Make each one `async` and `await` the fetch. Keep the names and return shapes.
Call `announce()` after any write so the header count and open lists refresh.

A workable schema:

```sql
CREATE TABLE users (
  id            INTEGER PRIMARY KEY,
  email         TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE favorites (
  id         INTEGER PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id),
  place_id   TEXT NOT NULL,
  name       TEXT NOT NULL,
  category   TEXT NOT NULL,
  address    TEXT,
  phone      TEXT,
  lat        REAL,
  lng        REAL,
  saved_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, place_id)
);
```

The `UNIQUE (user_id, place_id)` constraint enforces at the database level the
same duplicate check `addFavorite` currently does in the browser.

## Accessibility notes

Keyboard focus is visible on every control, the toast announces through
`aria-live`, each page has a skip link, and motion is disabled under
`prefers-reduced-motion`.

## Sample data

`js/places.js` ships with sixteen sample places around Boston so the site is
demonstrable with no key and no server. Delete the `SAMPLE` array once live
search is working.
