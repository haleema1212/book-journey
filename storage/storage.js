import AsyncStorage from "@react-native-async-storage/async-storage";

const CUSTOM_BOOKS_KEY = "CUSTOM_BOOKS";
const FAVS_KEY = "FAVOURITES";
const TOREAD_KEY = "TO_READ";
const JOURNAL_KEY = "BOOK_JOURNAL";
const REMOVED_KEY = "REMOVED_BOOKS";

// helpers:
async function readArray(key) {
  try {
    const raw = await AsyncStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}
async function writeArray(key, arr) {
  await AsyncStorage.setItem(key, JSON.stringify(arr));
  return arr;
}
const asId = (x) => String(x);

// custom books:
export async function getCustomBooks() {
  return await readArray(CUSTOM_BOOKS_KEY);
}
export async function addCustomBook(book) {
  const current = await readArray(CUSTOM_BOOKS_KEY);
  const next = [book, ...current];
  return await writeArray(CUSTOM_BOOKS_KEY, next);
}
export async function deleteCustomBook(bookId) {
  const id = asId(bookId);
  const current = await readArray(CUSTOM_BOOKS_KEY);
  const next = current.filter((b) => asId(b?.id) !== id);
  return await writeArray(CUSTOM_BOOKS_KEY, next);
}

// favourites:
export async function getFavourites() {
  return await readArray(FAVS_KEY);
}
export async function toggleFavourite(bookId) {
  const id = asId(bookId);
  const current = (await readArray(FAVS_KEY)).map(asId);
  const exists = current.includes(id);
  const next = exists ? current.filter((x) => x !== id) : [id, ...current];
  return await writeArray(FAVS_KEY, next);
}

// to be read:
export async function getToRead() {
  return await readArray(TOREAD_KEY);
}
export async function toggleToRead(bookId) {
  const id = asId(bookId);
  const current = (await readArray(TOREAD_KEY)).map(asId);
  const exists = current.includes(id);
  const next = exists ? current.filter((x) => x !== id) : [id, ...current];
  return await writeArray(TOREAD_KEY, next);
}

// journal:
export async function getJournal() {
  try {
    const raw = await AsyncStorage.getItem(JOURNAL_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (e) {
    return {};
  }
}
export async function saveJournalEntry(bookId, entry) {
  const id = asId(bookId);
  const journal = await getJournal();
  const updated = {
    ...journal,
    [id]: { ...entry, updatedAt: new Date().toISOString() },
  };
  await AsyncStorage.setItem(JOURNAL_KEY, JSON.stringify(updated));
  return updated;
}

// removed:
export async function getRemovedBooks() {
  return (await readArray(REMOVED_KEY)).map(asId);
}
export async function addRemovedBook(bookId) {
  const id = asId(bookId);
  const current = (await readArray(REMOVED_KEY)).map(asId);
  if (current.includes(id)) return current;
  const next = [id, ...current];
  return await writeArray(REMOVED_KEY, next);
}

// delete everywhere :
export async function deleteBookEverywhere(bookId) {
  const id = asId(bookId);

  await deleteCustomBook(id);
  await addRemovedBook(id);

  const favs = (await readArray(FAVS_KEY)).map(asId).filter((x) => x !== id);
  await writeArray(FAVS_KEY, favs);

  const toRead = (await readArray(TOREAD_KEY)).map(asId).filter((x) => x !== id);
  await writeArray(TOREAD_KEY, toRead);

  const journal = await getJournal();
  if (journal && typeof journal === "object" && journal[id]) {
    const nextJournal = { ...journal };
    delete nextJournal[id];
    await AsyncStorage.setItem(JOURNAL_KEY, JSON.stringify(nextJournal));
  }

  return true;
}
