import { seedOrders, seedRequests, seedSitters } from '../domain/seed';

const STORAGE_KEY = 'pet-share-platform-state-v1';

const normalizeReviews = (reviews) =>
  reviews.map((review) => ({
    orderId: '',
    cancelled: false,
    ...review,
  }));

const normalizeSitters = (sitters) =>
  sitters.map((sitter) => ({
    ...sitter,
    ownerReviews: normalizeReviews(sitter.ownerReviews || []),
    ownerCounterReviews: normalizeReviews(sitter.ownerCounterReviews || []),
  }));

const createInitialState = () => ({
  requests: seedRequests,
  sitters: seedSitters,
  orders: seedOrders,
});

const clone = (value) => JSON.parse(JSON.stringify(value));

export function loadState() {
  const rawState = localStorage.getItem(STORAGE_KEY);

  if (!rawState) {
    const state = createInitialState();
    saveState(state);
    return clone(state);
  }

  try {
    const parsed = JSON.parse(rawState);
    return {
      requests: Array.isArray(parsed.requests) ? parsed.requests : [],
      sitters: Array.isArray(parsed.sitters) ? normalizeSitters(parsed.sitters) : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    };
  } catch {
    const state = createInitialState();
    saveState(state);
    return clone(state);
  }
}

export function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetState() {
  const state = createInitialState();
  saveState(state);
  return clone(state);
}
