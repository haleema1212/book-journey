import React, { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import PaperBackground from "../components/PaperBackground";
import { COLORS } from "../theme/colors";
import { INITIAL_BOOKS } from "../data/books";

import {
  getFavourites,
  toggleFavourite,
  getCustomBooks,
} from "../storage/storage";

export default function FavouritesScreen({ navigation }) {
  const [favIds, setFavIds] = useState([]);
  const [customBooks, setCustomBooks] = useState([]);

  useEffect(() => {
    const unsub = navigation.addListener("focus", async () => {
      const [favs, custom] = await Promise.all([getFavourites(), getCustomBooks()]);
      setFavIds(Array.isArray(favs) ? favs.map(String) : []);
      setCustomBooks(Array.isArray(custom) ? custom : []);
    });
    return unsub;
  }, [navigation]);

  const booksById = useMemo(() => {
    const all = [...customBooks, ...INITIAL_BOOKS];
    const map = {};
    all.forEach((b) => (map[String(b.id)] = b));
    return map;
  }, [customBooks]);

  const favList = useMemo(() => {
    return (favIds || [])
      .map((id) => {
        const b = booksById[String(id)];
        if (!b) return null;
        return { id: String(id), title: b.title, author: b.author };
      })
      .filter(Boolean);
  }, [favIds, booksById]);

  const onRemove = async (id) => {
    const next = await toggleFavourite(String(id)); 
    setFavIds(Array.isArray(next) ? next.map(String) : []);
  };

  return (
    <PaperBackground variant="app">
      <View style={styles.container}>
        <Text style={styles.title}>Favourites</Text>
        <Text style={styles.subtitle}>Your favourite books (simple list view).</Text>

        {favList.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No favourites yet</Text>
            <Text style={styles.emptySub}>Tap ♡ on a book in the Library.</Text>
          </View>
        ) : (
          <FlatList
            data={favList}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 20 }}
            renderItem={({ item }) => (
              <View style={styles.row}>
                <TouchableOpacity
                  style={{ flex: 1 }}
                  activeOpacity={0.9}
                  onPress={() => navigation.navigate("BookDetail", { bookId: item.id })}
                >
                  <Text style={styles.rowTitle} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.rowSub} numberOfLines={1}>by {item.author}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => onRemove(item.id)}
                  activeOpacity={0.85}
                  style={styles.removeBtn}
                >
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </View>
            )}
            showsVerticalScrollIndicator
          />
        )}

        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.9}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>
    </PaperBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 22, alignItems: "center" },
  title: { fontSize: 26, fontWeight: "900", color: COLORS.mocha, marginBottom: 6 },
  subtitle: {
    width: "88%",
    textAlign: "center",
    color: COLORS.muted,
    fontWeight: "700",
    lineHeight: 18,
    marginBottom: 12,
  },

  empty: {
    width: "88%",
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.08)",
    marginTop: 10,
  },
  emptyTitle: { fontSize: 16, fontWeight: "900", color: COLORS.mocha, marginBottom: 6 },
  emptySub: { color: COLORS.muted, fontWeight: "700", lineHeight: 18 },

  row: {
    width: 330,
    maxWidth: "88%",
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 14,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.08)",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  rowTitle: { fontWeight: "900", color: COLORS.mocha, fontSize: 15 },
  rowSub: { fontWeight: "700", color: COLORS.muted, marginTop: 3 },

  removeBtn: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    backgroundColor: "rgba(122,35,35,0.08)",
    borderWidth: 1,
    borderColor: "rgba(122,35,35,0.20)",
  },
  removeText: { fontWeight: "900", color: "#7A2323" },

  backBtn: {
    marginTop: 12,
    width: "88%",
    backgroundColor: COLORS.mocha,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
  },
  backText: { color: COLORS.paper, fontWeight: "900" },
});
