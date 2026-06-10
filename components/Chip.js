import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";

export default function Chip({ label, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.chip,
        selected ? styles.chipSelected : styles.chipUnselected,
      ]}
    >
      <Text style={[styles.text, selected ? styles.textSelected : styles.textUnselected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    marginRight: 8,
    marginBottom: 8,
  },

  //border outline, to make it readable
  chipUnselected: {
    backgroundColor: "rgba(255,255,255,0.88)",
    borderWidth: 2,
    borderColor: "rgba(0,0,0,0.28)",
  },
  chipSelected: {
    backgroundColor: COLORS.mocha,
    borderWidth: 2,
    borderColor: "rgba(0,0,0,0.35)",
  },

  text: { fontWeight: "900", fontSize: 12 },
  textUnselected: { color: "#000" },
  textSelected: { color: COLORS.paper },
});
