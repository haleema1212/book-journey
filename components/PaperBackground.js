import React from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  Platform,
  StatusBar,
  SafeAreaView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Circle } from "react-native-svg";
import { COLORS } from "../theme/colors";

const SPECKLES = [
  [18, 22, 1.2],
  [60, 40, 0.9],
  [120, 70, 1.1],
  [200, 30, 0.8],
  [260, 90, 1.0],
  [320, 50, 0.9],
  [30, 120, 1.0],
  [90, 160, 0.8],
  [160, 140, 1.1],
  [240, 170, 0.9],
  [300, 200, 1.0],
];


export default function PaperBackground({
  children,
  variant = "app",
  safeTop = true,
}) {
  const bgSource =
    variant === "welcome"
      ? require("../assets/welcomebg.jpg")
      : require("../assets/appBackground.png");

  
  const darkOverlay =
    variant === "welcome"
      ? "rgba(0,0,0,0.32)"   
      : "rgba(0,0,0,0.38)";  

  const topPad =
    safeTop && Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0;

  return (
    <View style={styles.root}>
      <ImageBackground
        source={bgSource}
        style={StyleSheet.absoluteFill}
        resizeMode="cover"
      >
        {}
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: darkOverlay },
          ]}
        />

        {}
        <LinearGradient
          colors={[
            "rgba(248,240,228,0.65)",
            "rgba(236,222,200,0.65)",
          ]}
          style={StyleSheet.absoluteFill}
        />

        {}
        <Svg style={StyleSheet.absoluteFill} width="100%" height="100%">
          {Array.from({ length: 120 }).map((_, i) => {
            const base = SPECKLES[i % SPECKLES.length];
            const x = (base[0] * (i + 3)) % 360;
            const y = (base[1] * (i + 7)) % 800;
            const r = base[2];
            return (
              <Circle
                key={i}
                cx={x}
                cy={y}
                r={r}
                fill={COLORS.mocha}
                opacity={0.04}
              />
            );
          })}
        </Svg>
      </ImageBackground>

      {}
      <SafeAreaView style={[styles.safe, { paddingTop: topPad }]}>
        {children}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.paper,
  },
  safe: {
    flex: 1,
  },
});
