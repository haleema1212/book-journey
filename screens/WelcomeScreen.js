import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Modal } from "react-native";
import PaperBackground from "../components/PaperBackground";
import PrimaryButton from "../components/PrimaryButton";
import { COLORS } from "../theme/colors";

export default function WelcomeScreen({ navigation }) {
  const [infoOpen, setInfoOpen] = useState(false);

  const onStart = () => {
   
    navigation.navigate("Library");
  };

  return (
    <PaperBackground variant="welcome">
      <View style={styles.container}>
        {}
        <TouchableOpacity
          onPress={() => setInfoOpen(true)}
          activeOpacity={0.85}
          style={styles.infoBtn}
        >
          <Text style={styles.infoText}>i</Text>
        </TouchableOpacity>

        {}
        <View style={styles.content}>
          <Text style={styles.title}>Book Journey</Text>
          <Text style={styles.subtitle}>
            Turn a book list into your personal reading plan and journal.
          </Text>

          <PrimaryButton title="Start Journey" onPress={onStart} />
          <Text style={styles.note}>Your Digital Book Collection!</Text>
        </View>

        
        <Modal visible={infoOpen} transparent animationType="fade">
          <View style={styles.modalBackdrop}>
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>About Book Journey</Text>
              <Text style={styles.modalBody}>
                • Browse a library of books{"\n"}
                • Build your personlized Lists (Favourites + To-Read){"\n"}
                • Write your Reflection Journal and favourite quote{"\n"}
                • Saved locally (no account needed)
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
  container: { flex: 1 },

  
  infoBtn: {
    position: "absolute",
    top: 22,
    right: 16,
    width: 34,
    height: 34,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.90)",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.15)",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  infoText: { fontWeight: "900", color: "#111", fontSize: 16 },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 10, // bring center text slightly down
  },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#111",
    marginBottom: 10,
    letterSpacing: 0.3,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
    marginBottom: 26,
    opacity: 0.92,
    lineHeight: 22,
  },
  note: {
    marginTop: 14,
    fontSize: 12,
    color: "#111",
    fontWeight: "700",
    opacity: 0.85,
  },

  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(20,12,10,0.45)",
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
    borderColor: "rgba(0,0,0,0.10)",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "900",
    color: COLORS.mocha,
    marginBottom: 8,
  },
  modalBody: {
    color: COLORS.ink,
    fontWeight: "700",
    lineHeight: 20,
    marginBottom: 12,
  },
  modalBtn: {
    backgroundColor: COLORS.mocha,
    borderRadius: 16,
    paddingVertical: 12,
    alignItems: "center",
  },
  modalBtnText: { color: COLORS.paper, fontWeight: "900" },
});
