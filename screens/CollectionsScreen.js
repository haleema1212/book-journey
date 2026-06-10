import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import PaperBackground from "../components/PaperBackground";
import PrimaryButton from "../components/PrimaryButton";
import { COLORS } from "../theme/colors";
import { getFavourites, getToRead, getJournal } from "../storage/storage";

export default function CollectionsScreen({ navigation }) {
  const [favCount, setFavCount] = useState(0);
  const [toReadCount, setToReadCount] = useState(0);
  const [journalCount, setJournalCount] = useState(0);
  const [infoOpen, setInfoOpen] = useState(false);

  useEffect(() => {
    const unsub = navigation.addListener("focus", async () => {
      const [favs, toRead, journal] = await Promise.all([
        getFavourites(),
        getToRead(),
        getJournal(),
      ]);

      setFavCount(Array.isArray(favs) ? favs.length : 0);
      setToReadCount(Array.isArray(toRead) ? toRead.length : 0);
      setJournalCount(journal ? Object.keys(journal).length : 0);
    });

    return unsub;
  }, [navigation]);

  return (
    <PaperBackground variant="app">
      <View style={styles.container}>
        {}
        <View style={styles.topBar}>
          <TouchableOpacity
            onPress={() => setInfoOpen(true)}
            activeOpacity={0.85}
            style={styles.infoBtn}
          >
            <Text style={styles.infoText}>i</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.title}>View My Collection</Text>
        <Text style={styles.subtitle}>
          Your favourites, your to-be-read plan, and your reflection journal — all in one place.
        </Text>

        <View style={styles.countCard}>
          <Text style={styles.countLine}>
            My Favourites: <Text style={styles.countNum}>{favCount}</Text>
          </Text>
          <Text style={styles.countLine}>
            To Be Read: <Text style={styles.countNum}>{toReadCount}</Text>
          </Text>
          <Text style={styles.countLine}>
            My Reflective Journals: <Text style={styles.countNum}>{journalCount}</Text>
          </Text>
        </View>

        <PrimaryButton
          title={`Favourites (${favCount})`}
          onPress={() => navigation.navigate("Favourites")}
        />
        <PrimaryButton
          title={`To Be Read (${toReadCount})`}
          onPress={() => navigation.navigate("ToRead")}
        />
        <PrimaryButton
          title={`My Journal (${journalCount})`}
          variant="dark"
          onPress={() => navigation.navigate("Journal")}
        />

        <PrimaryButton
          title="Back to Library"
          variant="dark"
          onPress={() => navigation.navigate("Library")}
        />

        {}
        <Modal visible={infoOpen} transparent animationType="fade">
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>What is this page?</Text>
              <Text style={styles.modalBody}>
                • Favourites: books you liked{"\n"}
                • To Be Read: books you plan to read{"\n"}
                • My Journal: your saved reflections + quotes{"\n\n"}
                Tap a section to view and manage it.
              </Text>

              <TouchableOpacity
                onPress={() => setInfoOpen(false)}
                activeOpacity={0.9}
                style={styles.modalBtn}
              >
                <Text style={styles.modalBtnText}>Got it</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>
    </PaperBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  topBar: {
    position: "absolute",
    top: 20,
    right: 16,
    zIndex: 10,
  },
  infoBtn: {
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.12)",
    alignItems: "center",
    justifyContent: "center",
  },
  infoText: { fontWeight: "900", color: COLORS.mocha, fontSize: 16 },

  title: { fontSize: 26, fontWeight: "900", color: COLORS.mocha, marginBottom: 10 },
  subtitle: {
    textAlign: "center",
    color: COLORS.muted,
    fontWeight: "700",
    marginBottom: 14,
    lineHeight: 18,
  },
  countCard: {
    width: "88%",
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.08)",
  },
  countLine: { fontWeight: "800", color: COLORS.mochaSoft, marginBottom: 6 },
  countNum: { fontWeight: "900", color: COLORS.mocha },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(20,12,10,0.35)",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
  },
  modalCard: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.10)",
  },
  modalTitle: { fontSize: 18, fontWeight: "900", color: COLORS.mocha, marginBottom: 8 },
  modalBody: { color: COLORS.ink, fontWeight: "700", lineHeight: 20, marginBottom: 12 },
  modalBtn: {
    backgroundColor: COLORS.mocha,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: "center",
  },
  modalBtnText: { color: COLORS.paper, fontWeight: "900" },
});
