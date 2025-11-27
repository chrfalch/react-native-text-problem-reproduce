import { Image } from "expo-image";
import React from "react";
import { Platform, ScrollView, StyleSheet, Text, View } from "react-native";

import { HelloWave } from "@/components/HelloWave";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

// Font system types and data
type FontTypeName =
  | "extraLight"
  | "extraLightItalic"
  | "light"
  | "lightItalic"
  | "regular"
  | "regularItalic"
  | "medium"
  | "mediumItalic"
  | "semiBold"
  | "semiBoldItalic"
  | "bold"
  | "boldItalic"
  | "extraBold";

type FontSuffix =
  | "200ExtraLight"
  | "200ExtraLight_Italic"
  | "300Light"
  | "300Light_Italic"
  | "400Regular"
  | "400Regular_Italic"
  | "500Medium"
  | "500Medium_Italic"
  | "600SemiBold"
  | "600SemiBold_Italic"
  | "700Bold"
  | "700Bold_Italic"
  | "800ExtraBold";

type FontWeight = "200" | "300" | "400" | "500" | "600" | "700" | "800";

type Fonts = Record<
  FontTypeName,
  {
    fontFamily: string;
    fontWeight: FontWeight | undefined;
    fontStyle?: "normal" | "italic";
  }
>;

type SingleFontData = {
  name: FontTypeName;
  suffix: FontSuffix;
  weight: FontWeight;
};

const fontsData: SingleFontData[] = [
  { name: "extraLight", suffix: "200ExtraLight", weight: "200" },
  { name: "extraLightItalic", suffix: "200ExtraLight_Italic", weight: "200" },
  { name: "light", suffix: "300Light", weight: "300" },
  { name: "lightItalic", suffix: "300Light_Italic", weight: "300" },
  { name: "regular", suffix: "400Regular", weight: "400" },
  { name: "regularItalic", suffix: "400Regular_Italic", weight: "400" },
  { name: "medium", suffix: "500Medium", weight: "500" },
  { name: "mediumItalic", suffix: "500Medium_Italic", weight: "500" },
  { name: "semiBold", suffix: "600SemiBold", weight: "600" },
  { name: "semiBoldItalic", suffix: "600SemiBold_Italic", weight: "600" },
  { name: "bold", suffix: "700Bold", weight: "700" },
  { name: "boldItalic", suffix: "700Bold_Italic", weight: "700" },
  { name: "extraBold", suffix: "800ExtraBold", weight: "800" },
];

const googleFont = (family: string = "NotoSans"): Fonts => {
  const fonts = {} as Fonts;

  for (const { suffix, name } of fontsData) {
    // Google Fonts use underscore naming
    fonts[name] = {
      fontFamily: `${family}_${suffix}`,
      fontWeight: undefined,
      ...(suffix.includes("_Italic") && { fontStyle: "italic" as const }),
    };
  }

  return fonts;
};

const localFont = (family: string = "Local-NotoSans"): Fonts => {
  const fonts = {} as Fonts;

  for (const { suffix, name, weight } of fontsData) {
    // Local fonts use hyphen naming
    const localSuffix = suffix.replace(/^\d+/, "").replace("_Italic", "Italic");
    fonts[name] = {
      fontFamily: `${family}-${localSuffix}`,
      fontWeight: undefined,
      ...(suffix.includes("_Italic") && { fontStyle: "italic" as const }),
    };
  }

  return fonts;
};

const googleNotoSansFonts = googleFont("NotoSans");
const localNotoSansFonts = localFont("Local-NotoSans");

const fontSizes = [10, 12, 14, 16, 18, 20, 22, 24];

const uiManager = global?.nativeFabricUIManager ? "Fabric" : "Paper";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">
          Welcome! {uiManager} {String(global._IS_FABRIC)}
        </ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 1: Try it</ThemedText>
        <ThemedText>
          Edit{" "}
          <ThemedText type="defaultSemiBold">app/(tabs)/index.tsx</ThemedText>{" "}
          to see changes. Press{" "}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: "cmd + d",
              android: "cmd + m",
              web: "F12",
            })}
          </ThemedText>{" "}
          to open developer tools.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 2: Explore</ThemedText>
        <ThemedText>
          {`Tap the Explore tab to learn more about what's included in this starter app.`}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">
            npm run reset-project
          </ThemedText>{" "}
          to get a fresh <ThemedText type="defaultSemiBold">app</ThemedText>{" "}
          directory. This will move the current{" "}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{" "}
          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Font Showcase</ThemedText>
        <ThemedText>
          Here are all the custom fonts configured in this app with different
          sizes (12-24px):
        </ThemedText>

        {/* Google Fonts vs Local Fonts Comparison */}
        <Text style={styles.fontTitle}>
          Google Fonts vs Local Fonts Comparison:
        </Text>
        {fontsData.map((fontData) => (
          <React.Fragment key={fontData.name}>
            <Text style={styles.fontSubtitle}>
              {fontData.suffix.replace(/^\d+/, "").replace("_Italic", "")} (
              {fontData.weight})
              {fontData.suffix.includes("_Italic") ? " Italic" : ""}:
            </Text>

            {/* Google Fonts Version */}
            <Text style={[styles.fontSourceLabel, { color: "#2563eb" }]}>
              Google Fonts:
            </Text>
            <ScrollView
              horizontal
              style={{ flexDirection: "row", marginBottom: 8 }}
            >
              {fontSizes.map((size) => (
                <View
                  key={`google-${fontData.name}-${size}`}
                  style={{
                    maxWidth: "100%",
                    minWidth: 48,
                    paddingHorizontal: 8,
                  }}
                >
                  <Text
                    style={{
                      ...googleNotoSansFonts[fontData.name],
                      fontSize: size,
                      lineHeight: size * 1.75,
                    }}
                  >
                    Prison Break
                  </Text>
                </View>
              ))}
            </ScrollView>

            {/* Local Fonts Version */}
            <Text style={[styles.fontSourceLabel, { color: "#dc2626" }]}>
              Local Fonts:
            </Text>
            <ScrollView
              horizontal
              style={{ flexDirection: "row", marginBottom: 16 }}
            >
              {fontSizes.map((size) => (
                <View
                  key={`local-${fontData.name}-${size}`}
                  style={{
                    maxWidth: "100%",
                    minWidth: 48,
                    paddingHorizontal: 8,
                  }}
                >
                  <Text
                    style={{
                      ...localNotoSansFonts[fontData.name],
                      fontSize: size,
                      lineHeight: size * 1.75,
                    }}
                  >
                    Prison <Text style={{ fontWeight: "bold" }}>Break</Text>
                  </Text>
                </View>
              ))}
            </ScrollView>
          </React.Fragment>
        ))}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  fontTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  fontSubtitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
    color: "#666",
  },
  fontSourceLabel: {
    fontSize: 14,
    fontWeight: "500",
    marginTop: 0,
    marginBottom: 4,
  },
});
