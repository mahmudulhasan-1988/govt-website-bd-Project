/**
 * services/api.js  —  Data Abstraction Layer
 *
 * All data fetching goes through this module.
 * Currently uses static local data, but every function signature is
 * designed for a future CMS / REST API drop-in replacement.
 *
 * To migrate to a real API: replace the import lines with
 *   const res = await fetch(`${API_BASE}/places`);
 *   return res.json();
 */

import { PLACES_DATA, CATEGORIES, REGIONS } from '../data/places';
import { EVENTS_DATA, EVENT_CATEGORIES }     from '../data/events';
import { TRAVEL_UPDATES }                     from '../data/updates';

// ── Simulate async (makes future swap to real fetch trivial) ──────────────────
const delay = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));

// ── Places ────────────────────────────────────────────────────────────────────

/**
 * @returns {Promise<{ data: Array, categories: Array, regions: Array }>}
 */
export async function getPlaces({ query = '', category = 'All', region = 'All' } = {}) {
  await delay();
  const q = query.trim().toLowerCase();

  const data = PLACES_DATA.filter(p => {
    const matchSearch = !q ||
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.region.toLowerCase().includes(q);

    const matchCategory = category === 'All' || p.category === category;
    const matchRegion   = region   === 'All' || p.region   === region;

    return matchSearch && matchCategory && matchRegion;
  });

  return { data, categories: CATEGORIES, regions: REGIONS };
}

/**
 * @param {string} id  — place.id slug
 * @returns {Promise<Object|null>}
 */
export async function getPlaceById(id) {
  await delay();
  return PLACES_DATA.find(p => p.id === id) ?? null;
}

/**
 * @returns {Promise<Array>}  — featured places for home sections
 */
export async function getFeaturedPlaces() {
  await delay();
  return PLACES_DATA.filter(p => p.featured);
}

// ── Events ────────────────────────────────────────────────────────────────────

/**
 * @returns {Promise<{ data: Array, categories: Array }>}
 */
export async function getEvents({ query = '', category = 'All' } = {}) {
  await delay();
  const q = query.trim().toLowerCase();

  const data = EVENTS_DATA.filter(e => {
    const matchSearch = !q ||
      e.title.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q);
    const matchCategory = category === 'All' || e.category === category;
    return matchSearch && matchCategory;
  });

  return { data, categories: EVENT_CATEGORIES };
}

/**
 * @param {string} id
 * @returns {Promise<Object|null>}
 */
export async function getEventById(id) {
  await delay();
  return EVENTS_DATA.find(e => e.id === id) ?? null;
}

/**
 * @returns {Promise<Array>}  — upcoming featured events for home preview
 */
export async function getUpcomingEvents(limit = 3) {
  await delay();
  return EVENTS_DATA.filter(e => e.featured).slice(0, limit);
}

// ── Travel Updates ────────────────────────────────────────────────────────────

/**
 * @returns {Promise<{ data: Array }>}
 */
export async function getTravelUpdates({ category = 'All' } = {}) {
  await delay();
  const data = category === 'All'
    ? TRAVEL_UPDATES
    : TRAVEL_UPDATES.filter(u => u.category === category);
  return { data };
}

// ── Contact / Newsletter (mock submit) ────────────────────────────────────────

/**
 * @param {{ name: string, email: string, subject: string, message: string }} payload
 * @returns {Promise<{ success: boolean }>}
 */
export async function submitContactEnquiry(payload) {
  await delay(600); // simulate network
  console.info('[API] Contact enquiry received:', payload);
  return { success: true };
}

/**
 * @param {{ fullName: string, email: string }} payload
 * @returns {Promise<{ success: boolean }>}
 */
export async function subscribeNewsletter(payload) {
  await delay(400);
  console.info('[API] Newsletter subscription:', payload);
  return { success: true };
}
