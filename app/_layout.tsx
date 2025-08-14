import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/useColorScheme";
import {
  NotoSans_200ExtraLight,
  NotoSans_200ExtraLight_Italic,
  NotoSans_300Light,
  NotoSans_300Light_Italic,
  NotoSans_400Regular,
  NotoSans_400Regular_Italic,
  NotoSans_500Medium,
  NotoSans_500Medium_Italic,
  NotoSans_600SemiBold,
  NotoSans_600SemiBold_Italic,
  NotoSans_700Bold,
  NotoSans_700Bold_Italic,
  NotoSans_800ExtraBold,
  useFonts as useNotoSans,
} from "@expo-google-fonts/noto-sans";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded, error] = useNotoSans({
    // Google Fonts
    NotoSans_200ExtraLight,
    NotoSans_200ExtraLight_Italic,
    NotoSans_300Light,
    NotoSans_300Light_Italic,
    NotoSans_400Regular,
    NotoSans_400Regular_Italic,
    NotoSans_500Medium,
    NotoSans_500Medium_Italic,
    NotoSans_600SemiBold,
    NotoSans_600SemiBold_Italic,
    NotoSans_700Bold,
    NotoSans_700Bold_Italic,
    NotoSans_800ExtraBold,

    // Local Fonts (with different naming to avoid conflicts)
    "Local-NotoSans-ExtraLight": require("../assets/fonts/NotoSans-ExtraLight.ttf"),
    "Local-NotoSans-ExtraLightItalic": require("../assets/fonts/NotoSans-ExtraLightItalic.ttf"),
    "Local-NotoSans-Light": require("../assets/fonts/NotoSans-Light.ttf"),
    "Local-NotoSans-LightItalic": require("../assets/fonts/NotoSans-LightItalic.ttf"),
    "Local-NotoSans-Regular": require("../assets/fonts/NotoSans-Regular.ttf"),
    "Local-NotoSans-Italic": require("../assets/fonts/NotoSans-Italic.ttf"),
    "Local-NotoSans-Medium": require("../assets/fonts/NotoSans-Medium.ttf"),
    "Local-NotoSans-MediumItalic": require("../assets/fonts/NotoSans-MediumItalic.ttf"),
    "Local-NotoSans-SemiBold": require("../assets/fonts/NotoSans-SemiBold.ttf"),
    "Local-NotoSans-SemiBoldItalic": require("../assets/fonts/NotoSans-SemiBoldItalic.ttf"),
    "Local-NotoSans-Bold": require("../assets/fonts/NotoSans-Bold.ttf"),
    "Local-NotoSans-BoldItalic": require("../assets/fonts/NotoSans-BoldItalic.ttf"),
    "Local-NotoSans-ExtraBold": require("../assets/fonts/NotoSans-ExtraBold.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
