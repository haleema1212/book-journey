import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
  Platform,
  Animated,
  Alert,
} from "react-native";

import PaperBackground from "../components/PaperBackground";
import BookCard from "../components/BookCard";
import Chip from "../components/Chip";
import SortModal from "../components/SortModal";

import { COLORS } from "../theme/colors";
import { TEXT } from "../theme/typography";
import * as BooksData from "../data/books";

import {
  getCustomBooks,
  getFavourites,
  getToRead,
  toggleFavourite,
  toggleToRead,
  getRemovedBooks,
  deleteBookEverywhere,
} from "../storage/storage";

import {
  applyQueryFilterSort,
  getUniqueGenres,
  getUniqueMoods,
} from "../utils/filterSort";
// use window dimensions
export default function LibraryScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const numColumns = width >= 900 ? 4 : width >= 600 ? 3 : 2;

// usestate variables:
  const [query, setQuery] = useState("");
  const [customBooks, setCustomBooks] = useState([]);
  const [favIds, setFavIds] = useState([]);
  const [toReadIds, setToReadIds] = useState([]);
  const [removedIds, setRemovedIds] = useState([]);

  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedMood, setSelectedMood] = useState("All");

  const [sortKey, setSortKey] = useState("NEWEST");
  const [sortOpen, setSortOpen] = useState(false);

  
  const [toast, setToast] = useState({ visible: false, text: "" });
  const toastAnim = useRef(new Animated.Value(0)).current;
  const toastTimer = useRef(null);

  const showToast = (text) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);

    setToast({ visible: true, text });
    Animated.timing(toastAnim, {
      toValue: 1,
      duration: 160,
      useNativeDriver: true,
    }).start();

    toastTimer.current = setTimeout(() => {
      Animated.timing(toastAnim, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }).start(() => setToast({ visible: false, text: "" }));
    }, 900);
  };
//Usememo reacr hook
  const initialBooks = useMemo(() => {
    const arr =
      (Array.isArray(BooksData.INITIAL_BOOKS) && BooksData.INITIAL_BOOKS) ||
      (Array.isArray(BooksData.BOOKS) && BooksData.BOOKS) ||
      (Array.isArray(BooksData.books) && BooksData.books) ||
      (Array.isArray(BooksData.default) && BooksData.default) ||
      [];
    return arr;
  }, []);

  const reload = async () => {
    const [storedBooks, favs, toRead, removed] = await Promise.all([
      getCustomBooks(),
      getFavourites(),
      getToRead(),
      getRemovedBooks(),
    ]);

    setCustomBooks(Array.isArray(storedBooks) ? storedBooks : []);
    setFavIds(Array.isArray(favs) ? favs.map(String) : []);
    setToReadIds(Array.isArray(toRead) ? toRead.map(String) : []);
    setRemovedIds(Array.isArray(removed) ? removed.map(String) : []);
  };

  useEffect(() => {
    const unsub = navigation.addListener("focus", reload);
    return unsub;
  }, [navigation]);

  const removedSet = useMemo(() => new Set((removedIds || []).map(String)), [removedIds]);

  const allBooks = useMemo(() => {
    const c = Array.isArray(customBooks) ? customBooks : [];
    const i = Array.isArray(initialBooks) ? initialBooks : [];
  
    return [...c, ...i].filter((b) => !removedSet.has(String(b?.id)));
  }, [customBooks, initialBooks, removedSet]);

  const genres = useMemo(() => ["All", ...getUniqueGenres(allBooks)], [allBooks]);
  const moods = useMemo(() => ["All", ...getUniqueMoods(allBooks)], [allBooks]);

  const filtered = useMemo(() => {
    return applyQueryFilterSort({
      books: allBooks,
      query,
      selectedGenre,
      selectedMood,
      sortKey,
    });
  }, [allBooks, query, selectedGenre, selectedMood, sortKey]);

  const clearFilters = () => {
    setSelectedGenre("All");
    setSelectedMood("All");
    setQuery("");
  };

  const favStr = useMemo(() => (favIds || []).map(String), [favIds]);
  const toReadStr = useMemo(() => (toReadIds || []).map(String), [toReadIds]);

  const onToggleFav = async (bookId) => {
    const id = String(bookId);
    const next = await toggleFavourite(id);
    const nextArr = Array.isArray(next) ? next.map(String) : [];
    setFavIds(nextArr);
    showToast(nextArr.includes(id) ? "Added to favourites ❤️" : "Removed from favourites");
  };

  const onToggleToRead = async (bookId) => {
    const id = String(bookId);
    const next = await toggleToRead(id);
    const nextArr = Array.isArray(next) ? next.map(String) : [];
    setToReadIds(nextArr);
    showToast(nextArr.includes(id) ? "Added to reading list ✅" : "Removed from reading list");
  };

  const onRemoveBook = (bookId, title) => {
    const id = String(bookId);
    Alert.alert(
      "Remove book?",
      `Remove "${title || "this book"}" from your library?\n\nThis will also remove it from:\n• Favourites\n• To-Read\n• Journal`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            await deleteBookEverywhere(id);
            await reload();
            showToast("Removed from library 🗑");
          },
        },
      ]
    );
  };

  const maxContentWidth = width >= 740 ? 720 : width;
  const outerPadding = 12;
  const gap = 12;
  const tileWidth =
    (maxContentWidth - outerPadding * 2 - gap * (numColumns - 1)) / numColumns;

  const Header = (
    <View style={[styles.inner, width >= 740 && { width: 720 }]}>
      <Text style={styles.header}>Find a book, or save one you know!</Text>

      <View style={styles.searchRow}>
        <TextInput
          style={styles.search}
          placeholder="Search title, author, genre…"
          placeholderTextColor="#9A8F89"
          value={query}
          onChangeText={setQuery}
        />

        <TouchableOpacity
          onPress={() => setSortOpen(true)}
          activeOpacity={0.85}
          style={styles.sortBtn}
        >
          <Text style={styles.sortText}>Sort</Text>
          <Text style={styles.sortIcon}>⇅</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filters}>
        <Text style={styles.filterLabel}>Genre</Text>
        <FlatList
          data={genres}
          keyExtractor={(item) => String(item)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
          renderItem={({ item }) => (
            <Chip
              label={item}
              selected={selectedGenre === item}
              onPress={() => setSelectedGenre(item)}
            />
          )}
        />

        <Text style={[styles.filterLabel, { marginTop: 10 }]}>Mood</Text>
        <FlatList
          data={moods}
          keyExtractor={(item) => String(item)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
          renderItem={({ item }) => (
            <Chip
              label={item}
              selected={selectedMood === item}
              onPress={() => setSelectedMood(item)}
            />
          )}
        />

        <View style={styles.metaRow}>
          <Text style={styles.countText}>{filtered.length} book(s)</Text>
          <TouchableOpacity onPress={clearFilters} activeOpacity={0.8}>
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <PaperBackground variant="app">
      <View style={styles.container}>
        <FlatList
          data={filtered}
          key={`${numColumns}`}
          numColumns={numColumns}
          keyExtractor={(item) => String(item.id)}
          ListHeaderComponent={Header}
          contentContainerStyle={{
            paddingHorizontal: outerPadding,
            paddingBottom: 110,
            alignItems: width >= 740 ? "center" : "stretch",
          }}
          columnWrapperStyle={numColumns > 1 ? { gap } : undefined}
          renderItem={({ item }) => {
            const idStr = String(item.id);
            return (
              <View style={{ width: tileWidth, marginBottom: gap }}>
                <BookCard
                  book={item}
                  isFav={favStr.includes(idStr)}
                  isToRead={toReadStr.includes(idStr)}
                  onPress={() => navigation.navigate("BookDetail", { bookId: idStr })}
                  onToggleFav={() => onToggleFav(idStr)}
                  onToggleToRead={() => onToggleToRead(idStr)}
                  showRemove={true} // ✅ show for all books
                  onRemove={() => onRemoveBook(idStr, item?.title)}
                />
              </View>
            );
          }}
          showsVerticalScrollIndicator
        />

        {/* Sticky bottom bar */}
        <View style={styles.stickyBar}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.stickyBtnLight}
            onPress={() => navigation.navigate("AddBook")}
          >
            <Text style={styles.stickyBtnTextDark}>Add New Book</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.9}
            style={styles.stickyBtnDark}
            onPress={() => navigation.navigate("Collections")}
          >
            <Text style={styles.stickyBtnTextLight}>My Collection</Text>
          </TouchableOpacity>
        </View>

        <SortModal
          visible={sortOpen}
          onClose={() => setSortOpen(false)}
          value={sortKey}
          onChange={setSortKey}
        />

        {toast.visible && (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.toast,
              {
                opacity: toastAnim,
                transform: [
                  {
                    translateY: toastAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [10, 0],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.toastText}>{toast.text}</Text>
          </Animated.View>
        )}
      </View>
    </PaperBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  inner: { width: "100%", alignSelf: "center", alignItems: "center" },

  header: {
    width: "92%",
    ...TEXT.h2,
    color: COLORS.mocha,
    textAlign: "center",
    marginTop: 16,
    marginBottom: 10,
  },

  searchRow: {
    width: "92%",
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
    marginBottom: 10,
  },
  search: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.10)",
    fontFamily: TEXT.body.fontFamily,
    fontSize: 14,
    color: COLORS.ink,
  },
  sortBtn: {
    backgroundColor: COLORS.mocha,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  sortText: { ...TEXT.bodySmall, color: COLORS.paper },
  sortIcon: { ...TEXT.bodySmall, color: COLORS.paper, opacity: 0.9 },

  filters: { width: "92%", marginBottom: 8 },
  filterLabel: { ...TEXT.bodySmall, color: COLORS.mochaSoft, marginBottom: 6 },
  chipRow: { paddingRight: 10 },

  metaRow: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  countText: { ...TEXT.bodySmall, color: COLORS.muted },
  clearText: { ...TEXT.bodySmall, color: COLORS.mocha },

  stickyBar: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: Platform.OS === "ios" ? 22 : 14,
    flexDirection: "row",
    gap: 12,
    backgroundColor: "rgba(251, 246, 239, 0.92)",
    borderTopWidth: 1,
    borderTopColor: "rgba(43,31,26,0.10)",
  },
  stickyBtnLight: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.12)",
  },
  stickyBtnDark: {
    flex: 1,
    backgroundColor: "#2B1F1A",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
  },
  stickyBtnTextDark: { ...TEXT.button, color: "#2B1F1A", fontSize: 15 },
  stickyBtnTextLight: { ...TEXT.button, color: "#FBF6EF", fontSize: 15 },

  toast: {
    position: "absolute",
    left: 14,
    right: 14,
    bottom: 86,
    backgroundColor: "rgba(43,31,26,0.92)",
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    alignItems: "center",
  },
  toastText: { ...TEXT.bodySmall, color: "#FBF6EF" },
});
