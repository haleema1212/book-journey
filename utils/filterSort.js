function norm(x) {
  return String(x || "").toLowerCase().trim();
}

export function getUniqueGenres(books) {
  const set = new Set();
  (books || []).forEach((b) => {
    if (b?.genre) set.add(String(b.genre));
  });
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function getUniqueMoods(books) {
  const set = new Set();
  (books || []).forEach((b) => {
    const m = b?.mood;
    if (Array.isArray(m)) m.forEach((x) => set.add(String(x)));
    else if (typeof m === "string" && m.trim()) set.add(m.trim());
  });
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function applyQueryFilterSort({ books, query, selectedGenre, selectedMood, sortKey }) {
  const q = norm(query);

  let out = (books || []).filter((b) => {
    const title = norm(b?.title);
    const author = norm(b?.author);
    const genre = norm(b?.genre);
    const tags = Array.isArray(b?.tags) ? b.tags.map(norm).join(" ") : "";

    const matchesQuery = !q || title.includes(q) || author.includes(q) || genre.includes(q) || tags.includes(q);

    const matchesGenre = selectedGenre === "All" || String(b?.genre) === String(selectedGenre);

    const moodArr = Array.isArray(b?.mood) ? b.mood.map(String) : typeof b?.mood === "string" ? [b.mood] : [];
    const matchesMood = selectedMood === "All" || moodArr.includes(String(selectedMood));

    return matchesQuery && matchesGenre && matchesMood;
  });

  if (sortKey === "TITLE") {
    out.sort((a, b) => String(a.title || "").localeCompare(String(b.title || "")));
  } else if (sortKey === "AUTHOR") {
    out.sort((a, b) => String(a.author || "").localeCompare(String(b.author || "")));
  } else if (sortKey === "GENRE") {
    out.sort((a, b) => String(a.genre || "").localeCompare(String(b.genre || "")));
  } else {
    // new
    out.sort((a, b) => String(b.id || "").localeCompare(String(a.id || "")));
  }

  return out;
}
