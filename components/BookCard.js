import React from "react";
import { View, Text, StyleSheet, Image, Pressable, TouchableOpacity } from "react-native";
import { COLORS } from "../theme/colors";

export default function BookCard({
  book,
  isFav,
  isToRead,
  onPress,
  onToggleFav,
  onToggleToRead,
  showRemove = true,
  onRemove,
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && { opacity: 0.92 }]}>
      {book?.coverUri ? (
        <Image source={{ uri: book.coverUri }} style={styles.cover} />
      ) : (
        <View style={styles.coverPlaceholder}>
          <Text style={{ fontSize: 24 }}>📘</Text>
        </View>
      )}

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={(e) => { e?.stopPropagation?.(); onToggleFav?.(); }}
          activeOpacity={0.85}
          style={styles.actionBtn}
        >
          <Text style={styles.actionText}>{isFav ? "♥" : "♡"}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={(e) => { e?.stopPropagation?.(); onToggleToRead?.(); }}
          activeOpacity={0.85}
          style={styles.actionBtn}
        >
          <Text style={styles.actionText}>{isToRead ? "✓" : "+"}</Text>
        </TouchableOpacity>

        {showRemove && (
          <TouchableOpacity
            onPress={(e) => { e?.stopPropagation?.(); onRemove?.(); }}
            activeOpacity={0.85}
            style={[styles.actionBtn, styles.removeBtn]}
          >
            <Text style={[styles.actionText, styles.removeText]}>🗑</Text>
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.info}>
        <Text numberOfLines={2} style={styles.title}>{book?.title}</Text>
        <Text numberOfLines={1} style={styles.author}>{book?.author}</Text>

        {!!book?.tags?.length && (
          <View style={styles.tagRow}>
            {book.tags.slice(0, 2).map((t) => (
              <View key={t} style={styles.tag}>
                <Text style={styles.tagText}>{t}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.10)",
    overflow: "hidden",

    // adding the shadow effect to highlight the cards a bit more
    shadowColor: "#000",
    shadowOpacity: 0.10,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  cover: { width: "100%", height: 120, backgroundColor: COLORS.cream },
  coverPlaceholder: {
    width: "100%",
    height: 120,
    backgroundColor: COLORS.cream,
    alignItems: "center",
    justifyContent: "center",
  },

  actions: { position: "absolute", top: 10, right: 10, gap: 8 },
  actionBtn: {
    width: 30,
    height: 30,
    borderRadius: 99,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: { fontWeight: "900", color: COLORS.mocha },

  removeBtn: {
    backgroundColor: "rgba(255,245,245,0.95)",
    borderColor: "rgba(120, 35, 35, 0.18)",
  },
  removeText: { color: "#7A2323" },

  info: { padding: 10 },
  title: { fontWeight: "900", color: COLORS.mocha, fontSize: 14, marginBottom: 4 },
  author: { fontWeight: "700", color: COLORS.muted, fontSize: 12 },

  tagRow: { flexDirection: "row", gap: 6, marginTop: 8, flexWrap: "wrap" },
  tag: {
    backgroundColor: "rgba(43,31,26,0.06)",
    borderRadius: 99,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  tagText: { fontSize: 11, fontWeight: "800", color: COLORS.mocha },
});
