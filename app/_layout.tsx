import { images } from "@/constants/images";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { Image } from "react-native";
import "../global.css";
export default function RootLayout() {

  useEffect(() => {
    Image.prefetch(Image.resolveAssetSource(images.highlight).uri);
    Image.prefetch(Image.resolveAssetSource(images.bg).uri);
    Image.prefetch(Image.resolveAssetSource(images.rankingGradient).uri);
  }, []);
  
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="movies/[id]" options={{ headerShown: false }} />
    </Stack>
  );
}
