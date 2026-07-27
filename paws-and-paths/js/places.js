/* ==========================================================================
   places.js
   The only file that knows where place data comes from.

   USE_BACKEND is false, so searches run against the sample set below and the
   site works with no key and no server. Flip it to true once your server route
   is live. Your Google Places key belongs on the server, never in this file:
   anything committed here is public the moment the repo is.
   ========================================================================== */

const USE_BACKEND = false;
const BACKEND_URL = '/api/places/search';

export const CATEGORIES = {
  stay:  'Stay',
  eat:   'Eat',
  park:  'Parks',
  vet:   'Vets',
  shop:  'Supplies',
  groom: 'Grooming'
};

export const POLICIES = {
  indoors:   'Dogs indoors',
  patio:     'Patio seating',
  offleash:  'Off leash area',
  nosizecap: 'No size limit',
  cats:      'Cats welcome',
  nofee:     'No pet fee',
  water:     'Water bowls',
  emergency: 'Open 24 hours'
};

/* Sample results. Replace with live data by turning USE_BACKEND on. */
const SAMPLE = [
  {
    id: 'pp-001', name: 'The Harborline Hotel', category: 'stay',
    address: '18 Sleeper St, Boston, MA', distanceKm: 0.9, rating: 4.6,
    phone: '(617) 555-0142', policies: ['indoors', 'nosizecap', 'nofee', 'water'],
    note: 'Two dogs per room, beds and bowls at check in.',
    lat: 42.3505, lng: -71.0489
  },
  {
    id: 'pp-002', name: 'Cobble & Crumb Cafe', category: 'eat',
    address: '344 Hanover St, Boston, MA', distanceKm: 1.4, rating: 4.4,
    phone: '(617) 555-0119', policies: ['patio', 'water'],
    note: 'Shaded patio, dog menu on the back page.',
    lat: 42.3654, lng: -71.0537
  },
  {
    id: 'pp-003', name: 'Amory Playground Dog Run', category: 'park',
    address: 'Amory St, Brookline, MA', distanceKm: 2.1, rating: 4.7,
    phone: '', policies: ['offleash', 'water', 'nosizecap'],
    note: 'Fenced, separate small dog side, open dawn to dusk.',
    lat: 42.3446, lng: -71.1206
  },
  {
    id: 'pp-004', name: 'Riverbend Emergency Veterinary', category: 'vet',
    address: '77 Western Ave, Cambridge, MA', distanceKm: 3.3, rating: 4.5,
    phone: '(617) 555-0188', policies: ['emergency', 'cats'],
    note: 'Walk in emergencies, no appointment needed.',
    lat: 42.3616, lng: -71.1197
  },
  {
    id: 'pp-005', name: 'Northpoint Pet Supply', category: 'shop',
    address: '2 Education Cir, Cambridge, MA', distanceKm: 3.8, rating: 4.2,
    phone: '(617) 555-0173', policies: ['indoors', 'cats', 'water'],
    note: 'Carries prescription diets and travel crates.',
    lat: 42.3707, lng: -71.0761
  },
  {
    id: 'pp-006', name: 'Sudsy Paws Grooming', category: 'groom',
    address: '901 Beacon St, Brookline, MA', distanceKm: 1.8, rating: 4.8,
    phone: '(617) 555-0154', policies: ['cats', 'indoors'],
    note: 'Self serve wash bays, no appointment before 3pm.',
    lat: 42.3452, lng: -71.1091
  },
  {
    id: 'pp-007', name: 'Wanderlodge Inn', category: 'stay',
    address: '410 Massachusetts Ave, Cambridge, MA', distanceKm: 4.2, rating: 4.1,
    phone: '(617) 555-0166', policies: ['indoors', 'cats'],
    note: 'Pet fee applies, under 40 pounds only.',
    lat: 42.3652, lng: -71.1032
  },
  {
    id: 'pp-008', name: 'The Long Table', category: 'eat',
    address: '55 Boylston St, Boston, MA', distanceKm: 2.6, rating: 4.3,
    phone: '(617) 555-0107', policies: ['patio', 'nosizecap', 'water'],
    note: 'Sidewalk tables only, heaters through October.',
    lat: 42.3517, lng: -71.0699
  },
  {
    id: 'pp-009', name: 'Millbrook Trailhead', category: 'park',
    address: 'Millbrook Rd, Newton, MA', distanceKm: 8.4, rating: 4.6,
    phone: '', policies: ['offleash', 'nosizecap'],
    note: 'Three mile loop, leash required near the pond.',
    lat: 42.3370, lng: -71.2092
  },
  {
    id: 'pp-010', name: 'Charles Street Animal Clinic', category: 'vet',
    address: '128 Charles St, Boston, MA', distanceKm: 2.4, rating: 4.4,
    phone: '(617) 555-0193', policies: ['cats', 'indoors'],
    note: 'Same day sick visits for travelers.',
    lat: 42.3583, lng: -71.0703
  },
  {
    id: 'pp-011', name: 'Fenway Fetch Field', category: 'park',
    address: '1 Park Dr, Boston, MA', distanceKm: 3.1, rating: 4.2,
    phone: '', policies: ['offleash', 'water'],
    note: 'Busy after 6pm, gravel surface.',
    lat: 42.3441, lng: -71.0996
  },
  {
    id: 'pp-012', name: 'Rowhouse Coffee', category: 'eat',
    address: '61 Union St, Somerville, MA', distanceKm: 5.6, rating: 4.5,
    phone: '(617) 555-0128', policies: ['indoors', 'patio', 'water', 'nosizecap'],
    note: 'Dogs allowed at the counter, treats by the register.',
    lat: 42.3798, lng: -71.0994
  },
  {
    id: 'pp-013', name: 'Seaside Suites', category: 'stay',
    address: '5 Marina Way, Quincy, MA', distanceKm: 12.7, rating: 4.0,
    phone: '(617) 555-0181', policies: ['indoors', 'nofee', 'nosizecap', 'cats'],
    note: 'Ground floor rooms open onto a grass run.',
    lat: 42.2833, lng: -71.0134
  },
  {
    id: 'pp-014', name: 'Allston Animal Hospital', category: 'vet',
    address: '204 Cambridge St, Allston, MA', distanceKm: 4.9, rating: 4.3,
    phone: '(617) 555-0136', policies: ['emergency', 'cats', 'indoors'],
    note: 'Overnight staffing Friday through Sunday.',
    lat: 42.3550, lng: -71.1320
  },
  {
    id: 'pp-015', name: 'Trailhead Outfitters', category: 'shop',
    address: '77 Main St, Waltham, MA', distanceKm: 14.2, rating: 4.1,
    phone: '(781) 555-0111', policies: ['indoors', 'nosizecap'],
    note: 'Packs, boots, and cooling vests for larger dogs.',
    lat: 42.3765, lng: -71.2356
  },
  {
    id: 'pp-016', name: 'Clip & Comb Mobile Grooming', category: 'groom',
    address: 'Serves Greater Boston', distanceKm: 6.0, rating: 4.9,
    phone: '(617) 555-0149', policies: ['cats', 'nosizecap'],
    note: 'Comes to your hotel, book two days ahead.',
    lat: 42.3601, lng: -71.0589
  }
];

/**
 * Look up pet friendly places.
 * @param {object} options
 * @param {string} options.query     free text, matched against name and address
 * @param {string} options.category  one of the CATEGORIES keys, or 'all'
 * @param {number} options.radiusKm  maximum distance to include
 * @param {string[]} options.policies policy keys that must all be present
 * @returns {Promise<object[]>}
 */
export async function searchPlaces({ query = '', category = 'all', radiusKm = 25, policies = [] } = {}) {
  if (USE_BACKEND) {
    const params = new URLSearchParams({ query, category, radiusKm: String(radiusKm) });
    policies.forEach((p) => params.append('policy', p));
    const response = await fetch(`${BACKEND_URL}?${params}`);
    if (!response.ok) throw new Error(`Search failed with status ${response.status}`);
    return response.json();
  }

  // Sample mode: a short delay so loading and empty states are visible while
  // you build. Delete this line once the backend is doing the work.
  await new Promise((resolve) => setTimeout(resolve, 450));

  const needle = query.trim().toLowerCase();

  return SAMPLE
    .filter((place) => (category === 'all' ? true : place.category === category))
    .filter((place) => place.distanceKm <= radiusKm)
    .filter((place) => policies.every((p) => place.policies.includes(p)))
    .filter((place) => {
      if (!needle) return true;
      return (
        place.name.toLowerCase().includes(needle) ||
        place.address.toLowerCase().includes(needle) ||
        place.note.toLowerCase().includes(needle) ||
        CATEGORIES[place.category].toLowerCase().includes(needle)
      );
    })
    .sort((a, b) => a.distanceKm - b.distanceKm);
}

/** A maps link that works without an API key, handy for the favorites list. */
export function mapsLink(place) {
  const q = encodeURIComponent(`${place.name} ${place.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${q}`;
}
