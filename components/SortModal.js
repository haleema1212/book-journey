import React from "react";
import { Modal, View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";
import { TEXT } from "../theme/typography";

const OPTIONS = [
  { key: "NEWEST", label: "Newest" },
  { key: "TITLE", label: "Title" },
  { key: "AUTHOR", label: "Author" },
  { key: "GENRE", label: "Genre" },
];

export default function SortModal({ visible, onClose, value, onChange }) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <Text style={styles.title}>Sort By</Text>

          {OPTIONS.map((opt) => {
            const active = value === opt.key;
            return (
              <TouchableOpacity
                key={opt.key}
                style={[styles.row, active && styles.rowActive]}
                activeOpacity={0.85}
                onPress={() => {
                  onChange(opt.key);
                  onClose();
                }}
              >
                <Text style={[styles.rowText, active && styles.rowTextActive]}>
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.9}>
            <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(20,12,10,0.35)",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
  },
  card: {
    width: "100%",
    maxWidth: 420,
    backgroundColor: COLORS.white,
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.10)",
  },
  title: { ...TEXT.h2, color: COLORS.mocha, marginBottom: 10 },
  row: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: "rgba(43,31,26,0.04)",
    marginBottom: 8,
  },
  rowActive: {
    backgroundColor: "rgba(43,31,26,0.12)",
    borderWidth: 1,
    borderColor: "rgba(43,31,26,0.18)",
  },
  rowText: { ...TEXT.body, color: COLORS.ink },
  rowTextActive: { fontWeight: "900", color: COLORS.mocha },
  closeBtn: {
    marginTop: 6,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: COLORS.mocha,
    alignItems: "center",
  },
  closeText: { ...TEXT.button, color: COLORS.paper },
});
