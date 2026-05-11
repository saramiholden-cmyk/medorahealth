// Favorites — stored in localStorage so users don't need to log in.
// Just a list of medicine IDs they've starred.

const KEY = 'mediguide_favorites';

export function getFavorites() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isFavorite(id) {
  return getFavorites().includes(id);
}

export function toggleFavorite(id) {
  const favs = getFavorites();
  const next = favs.includes(id) ? favs.filter((x) => x !== id) : [...favs, id];
  localStorage.setItem(KEY, JSON.stringify(next));
  // Fire a custom event so other components can react
  window.dispatchEvent(new Event('favorites-changed'));
  return next;
}
