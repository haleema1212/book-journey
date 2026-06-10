import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import PaperBackground from "../components/PaperBackground";
import { COLORS } from "../theme/colors";

import { INITIAL_BOOKS } from "../data/books";

import {
  getCustomBooks,
  getFavourites,
  getToRead,
  toggleFavourite,
  toggleToRead,
  getJournal,
  saveJournalEntry,
  deleteBookEverywhere,
} from "../storage/storage";

export default function BookDetailScreen({ route, navigation }) {
  const bookId =
    route?.params?.bookId ??
    route?.params?.id ??
    route?.params?.book?.id ??
    route?.params?.item?.id ??
    null;

  const [book, setBook] = useState(null);

  const [isFav, setIsFav] = useState(false);
  const [isToRead, setIsToRead] = useState(false);

  const [summary, setSummary] = useState("");
  const [quote, setQuote] = useState("");
  const [rating, setRating] = useState(0);
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    load();
    
  }, [bookId]);

  const load = async () => {
    try {
      const [custom, favs, toRead, journal] = await Promise.all([
        getCustomBooks(),
        getFavourites(),
        getToRead(),
        getJournal(),
      ]);

      const all = [...(Array.isArray(custom) ? custom : []), ...INITIAL_BOOKS];
      const found = all.find((b) => String(b.id) === String(bookId));
      setBook(found || null);

      const favStr = (Array.isArray(favs) ? favs : []).map(String);
      const toReadStr = (Array.isArray(toRead) ? toRead : []).map(String);

      setIsFav(favStr.includes(String(bookId)));
      setIsToRead(toReadStr.includes(String(bookId)));

      const entry = journal ? journal[String(bookId)] : null;
      if (entry) {
        setSummary(entry.summary || "");
        setQuote(entry.quote || "");
        setRating(entry.rating || 0);
        setLastSaved(entry.updatedAt || null);
      } else {
        setSummary("");
        setQuote("");
        setRating(0);
        setLastSaved(null);
      }
    } catch (e) {
      console.log("BookDetail load error:", e);
      setBook(null);
    }
  };

  const onToggleFav = async () => {
    const next = await toggleFavourite(String(bookId));
    setIsFav((Array.isArray(next) ? next : []).map(String).includes(String(bookId)));
  };

  const onToggleToRead = async () => {
    const next = await toggleToRead(String(bookId));
    setIsToRead((Array.isArray(next) ? next : []).map(String).includes(String(bookId)));
  };

  const onSaveJournal = async () => {
    try {
      await saveJournalEntry(String(bookId), { summary, quote, rating });
      const now = new Date().toISOString();
      setLastSaved(now);
      Alert.alert("Saved", "Your notes have been saved.");
    } catch (e) {
      Alert.alert("Error", "Could not save notes.");
    }
  };

  const onRemoveBook = () => {
    if (!bookId) return;

    Alert.alert(
      "Remove book?",
      `Remove "${book?.title || "this book"}" from your library?\n\nThis will also remove it from:\n• Favourites\n• To-Read\n• Journal`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteBookEverywhere(String(bookId));
              Alert.alert("Removed", "Book removed successfully.");
              navigation.navigate("Library");
            } catch (e) {
              Alert.alert("Error", "Could not remove book.");
            }
          },
        },
      ]
    );
  };

  if (!book) {
    return (
      <PaperBackground>
        <View style={styles.center}>
          <Text style={styles.notFoundTitle}>Book not found</Text>
          <Text style={styles.notFoundSub}>Please go back and try again.</Text>
          <TouchableOpacity style={styles.btnDark} onPress={() => navigation.goBack()}>
            <Text style={styles.btnDarkText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </PaperBackground>
    );
  }

  return (
    <PaperBackground>
      <ScrollView contentContainerStyle={styles.container}>
        {book.coverUri ? (
          <Image source={{ uri: book.coverUri }} style={styles.cover} />
        ) : (
          <View style={styles.coverPlaceholder}>
            <Text style={{ fontSize: 34 }}>📘</Text>
          </View>
        )}

        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>by {book.author}</Text>

        <View style={styles.statusRow}>
          <TouchableOpacity
            onPress={onToggleFav}
            activeOpacity={0.9}
            style={[styles.statusBtn, isFav && styles.statusBtnActive]}
          >
            <Text style={styles.statusText}>{isFav ? "♥ Favourite" : "♡ Favourite"}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onToggleToRead}
            activeOpacity={0.9}
            style={[styles.statusBtn, isToRead && styles.statusBtnActive]}
          >
            <Text style={styles.statusText}>{isToRead ? "✓ To Read" : "+ To Read"}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onRemoveBook}
            activeOpacity={0.9}
            style={[styles.statusBtn, styles.removeBtn]}
          >
            <Text style={[styles.statusText, styles.removeText]}>🗑 Remove</Text>
          </TouchableOpacity>
        </View>

        {}
        <Text style={styles.section}>Reflection Journal</Text>
        <TextInput
          style={styles.textArea}
          multiline
          placeholder="Write your reflection, what you learned, how it made you feel..."
          value={summary}
          onChangeText={setSummary}
        />

        <Text style={styles.section}>Favourite Quote</Text>
        <TextInput
          style={styles.textArea}
          multiline
          placeholder="Write a quote you loved..."
          value={quote}
          onChangeText={setQuote}
        />

        <Text style={styles.section}>Rating</Text>
        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map((n) => (
            <TouchableOpacity key={n} onPress={() => setRating(n)} activeOpacity={0.8}>
              <Text style={[styles.star, rating >= n && styles.starActive]}>★</Text>
            </TouchableOpacity>
          ))}
        </View>

        {lastSaved ? (
          <Text style={styles.savedText}>Last saved: {new Date(lastSaved).toLocaleString()}</Text>
        ) : (
          <Text style={styles.savedTextMuted}>Not saved yet</Text>
        )}

        <TouchableOpacity style={styles.btnDark} onPress={onSaveJournal} activeOpacity={0.9}>
          <Text style={styles.btnDarkText}>Save Notes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btnLight} onPress={() => navigation.goBack()} activeOpacity={0.9}>
          <Text style={styles.btnLightText}>Back</Text>
        </TouchableOpacity>

        <View style={{ height: 16 }} />
      </ScrollView>
    </PaperBackground>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, alignItems: "center" },
  center: { flex: 1, alignItems: "center", justifyContent: "center", padding: 18 },

  cover: { width: 170, height: 170, borderRadius: 22, marginBottom: 14, backgroundColor: COLORS.cream },
  coverPlaceholder: {
    width: 170, height: 170, borderRadius: 22, marginBottom: 14,
    backgroundColor: COLORS.cream, alignItems: "center", justifyContent: "center",
  },

  title: { fontSize: 22, fontWeight: "900", color: COLORS.mocha, textAlign: "center" },
  author: { fontSize: 14, fontWeight: "800", color: COLORS.muted, marginBottom: 10 },

  statusRow: { flexDirection: "row", flexWrap: "wrap", gap: 10, justifyContent: "center", marginVertical: 10 },
  statusBtn: {
    paddingVertical: 10, paddingHorizontal: 14, borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1, borderColor: "rgba(43,31,26,0.14)",
  },
  statusBtnActive: { backgroundColor: "rgba(43,31,26,0.10)", borderColor: "rgba(43,31,26,0.28)" },
  statusText: { fontWeight: "900", color: COLORS.mocha },

  removeBtn: { borderColor: "rgba(122,35,35,0.28)", backgroundColor: "rgba(122,35,35,0.08)" },
  removeText: { color: "#7A2323" },

  section: { alignSelf: "flex-start", fontWeight: "900", color: COLORS.mochaSoft, marginTop: 12, marginBottom: 6 },
  textArea: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.92)",
    borderRadius: 14,
    padding: 12,
    minHeight: 90,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.14)",
    fontWeight: "700",
    color: COLORS.ink,
  },

  ratingRow: { flexDirection: "row", marginVertical: 6 },
  star: { fontSize: 28, color: "#C8BEB8", marginHorizontal: 4 },
  starActive: { color: "#2B1F1A" },

  savedText: { marginTop: 6, fontSize: 12, color: COLORS.muted, fontWeight: "700" },
  savedTextMuted: { marginTop: 6, fontSize: 12, color: "#A59A94", fontWeight: "700" },

  btnDark: { width: "100%", backgroundColor: COLORS.mocha, borderRadius: 18, paddingVertical: 14, alignItems: "center", marginTop: 12 },
  btnDarkText: { color: COLORS.paper, fontWeight: "900" },

  btnLight: {
    width: "100%",
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.14)",
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: "center",
    marginTop: 10,
  },
  btnLightText: { color: COLORS.mocha, fontWeight: "900" },

  notFoundTitle: { fontWeight: "900", fontSize: 18, color: COLORS.mocha, marginBottom: 6 },
  notFoundSub: { color: COLORS.muted, fontWeight: "700", marginBottom: 12, textAlign: "center" },
});
