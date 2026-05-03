const key = "xcrypto-watchlist";

export const getWatchlist = () => {
  try {
    return JSON.parse(localStorage.getItem(key)) || [];
  } catch (err) {
    return [];
  }
};

export const isWatched = (id) => getWatchlist().includes(id);

export const toggleWatchlist = (id) => {
  const current = getWatchlist();
  const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
  localStorage.setItem(key, JSON.stringify(next));
  window.dispatchEvent(new Event("watchlist-change"));
  return next;
};
