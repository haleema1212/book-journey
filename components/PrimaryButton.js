import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { COLORS } from "../theme/colors";
import { TEXT } from "../theme/typography";

export default function PrimaryButton({ title, onPress, variant = "light" }) {
  const isDark = variant === "dark";
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        styles.btn,
        { backgroundColor: isDark ? COLORS.mocha : COLORS.white },
      ]}
    >
      <Text style={[styles.text, { color: isDark ? COLORS.paper : COLORS.ink }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: {
    width: "88%",
    paddingVertical: 14,
    borderRadius: 26,
    alignItems: "center",
    marginVertical: 8,
    shadowColor: "#000",
    shadowOpacity: 0.10,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  text: {
    ...TEXT.button,
    letterSpacing: 0.2,
  },
});
