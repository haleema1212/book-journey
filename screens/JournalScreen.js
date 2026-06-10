import React, { useEffect, useMemo, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import PaperBackground from "../components/PaperBackground";
import { COLORS } from "../theme/colors";

import { getJournal, getCustomBooks } from "../storage/storage";
import { INITIAL_BOOKS } from "../data/books";

export default function JournalScreen({ navigation }) {
  const [journal, setJournal] = useState({});
  const [customBooks, setCustomBooks] = useState([]);

  useEffect(() => {
    const unsub = navigation.addListener("focus", async () => {
      const [j, c] = await Promise.all([getJournal(), getCustomBooks()]);
      setJournal(j && typeof j === "object" ? j : {});
      setCustomBooks(Array.isArray(c) ? c : []);
    });
    return unsub;
  }, [navigation]);

  const booksById = useMemo(() => {
    const all = [...customBooks, ...INITIAL_BOOKS];
    const map = {};
    all.forEach((b) => {
      map[String(b.id)] = b;
    });
    return map;
  }, [customBooks]);

  const entries = useMemo(() => {
    const ids = Object.keys(journal || {});
    const list = ids
      .map((id) => {
        const b = booksById[id];
        const e = journal[id] || {};
        const summary = (e.summary || "").trim();
        const quote = (e.quote || "").trim();

        if (!summary && !quote) return null;

        return {
          id,
          title: b?.title || "Unknown book",
          author: b?.author || "",
          summary,
          quote,
          rating: e.rating || 0,
          updatedAt: e.updatedAt || "",
        };
      })
      .filter(Boolean);

    list.sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
    return list;
  }, [journal, booksById]);

  return (
    <PaperBackground variant="app">
      <View style={styles.container}>
        <Text style={styles.title}>My Journal</Text>
        <Text style={styles.subtitle}>
          Your saved reflections and favourite quotes (text-only view).
        </Text>

        {entries.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No journal entries yet</Text>
            <Text style={styles.emptySub}>
              Open a book → write a reflection or quote → tap “Save Notes”.
            </Text>
          </View>
        ) : (
          <FlatList
            data={entries}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 24 }}
            renderItem={({ item }) => (
              <View style={styles.entryCard}>
                <Text style={styles.entryTitle}>{item.title}</Text>
                {!!item.author && <Text style={styles.entryAuthor}>by {item.author}</Text>}

                {!!item.summary && (
                  <>
                    <Text style={styles.label}>Reflection Journal</Text>
                    <Text style={styles.body}>{item.summary}</Text>
                  </>
                )}

                {!!item.quote && (
                  <>
                    <Text style={styles.label}>Favourite Quote</Text>
                    <Text style={styles.quote}>“{item.quote}”</Text>
                  </>
                )}

                {item.rating ? (
                  <Text style={styles.rating}>Rating: {"★".repeat(item.rating)}</Text>
                ) : null}
              </View>
            )}
            showsVerticalScrollIndicator
          />
        )}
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

  entryCard: {
    width: 330,
    maxWidth: "88%",
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 14,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.08)",
  },
  entryTitle: { fontWeight: "900", color: COLORS.mocha, fontSize: 16 },
  entryAuthor: { fontWeight: "700", color: COLORS.muted, marginTop: 2, marginBottom: 10 },

  label: { marginTop: 10, marginBottom: 4, fontWeight: "900", color: COLORS.mochaSoft },
  body: { color: COLORS.ink, fontWeight: "700", lineHeight: 18 },
  quote: { color: COLORS.ink, fontWeight: "800", fontStyle: "italic", lineHeight: 18 },

  rating: { marginTop: 10, fontWeight: "900", color: COLORS.mocha },
});
