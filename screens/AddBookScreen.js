import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput, Alert } from "react-native";
import PaperBackground from "../components/PaperBackground";
import PrimaryButton from "../components/PrimaryButton";
import Chip from "../components/Chip";
import { COLORS } from "../theme/colors";
import { addCustomBook, toggleFavourite, toggleToRead } from "../storage/storage";

export default function AddBookScreen({ navigation }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [mood, setMood] = useState(""); 
  const [coverUrl, setCoverUrl] = useState(""); 

  const [saveAs, setSaveAs] = useState("JUST_SAVE"); 

  const onSave = async () => {
    const t = title.trim();
    const a = author.trim();
    const g = genre.trim();
    const m = mood.trim();
    const c = coverUrl.trim();

    if (!t || !a) {
      Alert.alert("Missing info", "Please enter at least a book title and author.");
      return;
    }

    const id = `c_${Date.now()}`;

    const newBook = {
      id,
      title: t,
      author: a,
      genre: g || "Custom",
      mood: m ? [m] : ["Cozy"],
      coverUri: c ? c : `https://picsum.photos/seed/${encodeURIComponent(t)}/200/200`,
      blurb: "A custom book added by you.",
      tags: ["custom"],
      isCustom: true,
    };

    await addCustomBook(newBook);

    if (saveAs === "FAVOURITE") {
      await toggleFavourite(id);
    } else if (saveAs === "TO_READ") {
      await toggleToRead(id);
    }

    const msg =
      saveAs === "FAVOURITE"
        ? "Saved and added to Favourites ❤️"
        : saveAs === "TO_READ"
        ? "Saved and added to To Be Read "
        : "Saved to your Library ";

    Alert.alert("Done!", msg);
    navigation.goBack();
  };

  return (
    <PaperBackground variant="app">
      <View style={styles.container}>
        <Text style={styles.title}>Expand your digital library</Text>
        <Text style={styles.subtitle}>Save a new book and optionally add it to your shelves.</Text>

        <TextInput
          style={styles.input}
          placeholder="Book Name"
          placeholderTextColor="#9A8F89"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={styles.input}
          placeholder="Author"
          placeholderTextColor="#9A8F89"
          value={author}
          onChangeText={setAuthor}
        />
        <TextInput
          style={styles.input}
          placeholder="Genre (optional)"
          placeholderTextColor="#9A8F89"
          value={genre}
          onChangeText={setGenre}
        />
        <TextInput
          style={styles.input}
          placeholder="Mood (optional) e.g., Calm / Dark / Reflective"
          placeholderTextColor="#9A8F89"
          value={mood}
          onChangeText={setMood}
        />
        <TextInput
          style={styles.input}
          placeholder="Cover Image URL (optional)"
          placeholderTextColor="#9A8F89"
          value={coverUrl}
          onChangeText={setCoverUrl}
          autoCapitalize="none"
        />

        <Text style={styles.section}>Save As</Text>
        <View style={styles.chipRow}>
          <Chip label="Just Save" selected={saveAs === "JUST_SAVE"} onPress={() => setSaveAs("JUST_SAVE")} />
          <Chip label="Favourite" selected={saveAs === "FAVOURITE"} onPress={() => setSaveAs("FAVOURITE")} />
          <Chip label="To Be Read" selected={saveAs === "TO_READ"} onPress={() => setSaveAs("TO_READ")} />
        </View>

        <Text style={styles.hint}>
          After saving, open the book in Library to write your Reflection Journal and favourite quote.
        </Text>

        <PrimaryButton title="Save" onPress={onSave} />
        <PrimaryButton title="Back" variant="dark" onPress={() => navigation.goBack()} />
      </View>
    </PaperBackground>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", paddingTop: 24 },
  title: {
    fontSize: 22,
    fontWeight: "900",
    color: COLORS.mocha,
    textAlign: "center",
    marginBottom: 6,
  },
  subtitle: {
    width: "88%",
    textAlign: "center",
    color: COLORS.muted,
    fontWeight: "700",
    marginBottom: 14,
    lineHeight: 18,
  },
  input: {
    width: "88%",
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.10)",
    fontWeight: "800",
    color: COLORS.ink,
  },
  section: {
    width: "88%",
    marginTop: 4,
    marginBottom: 8,
    color: COLORS.mochaSoft,
    fontWeight: "900",
  },
  chipRow: {
    width: "88%",
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 6,
  },
  hint: {
    width: "88%",
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "700",
    marginTop: 6,
    marginBottom: 10,
    lineHeight: 16,
  },
});
