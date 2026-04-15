export async function searchShows(query) {
  const res = await fetch(
    `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`
  );
  if (!res.ok) throw new Error("Failed to fetch shows");
  const data = await res.json();
  return data.map((item) => item.show);
}

export async function getPopularShows() {
  const res = await fetch(`https://api.tvmaze.com/shows?page=0`);
  if (!res.ok) throw new Error("Failed to fetch shows");
  const data = await res.json();
  return data
    .filter((show) => show.image && show.rating?.average)
    .sort((a, b) => (b.rating?.average || 0) - (a.rating?.average || 0))
    .slice(0, 20);
}