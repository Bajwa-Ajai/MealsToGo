import { Lato_400Regular } from "@expo-google-fonts/lato";
import { Oswald_400Regular, useFonts } from "@expo-google-fonts/oswald";
import React from "react";
import { ThemeProvider } from "styled-components/native";
import { RestaurantScreen } from "../src/features/restaurants/screens/restaurants.screen";
import { theme } from "../src/infrastructure/theme/index";

export default function App() {
  let [oswaldLoaded] = useFonts({
    Oswald_400Regular,
  });
  let [latoLoaded] = useFonts({
    Lato_400Regular,
  });
  if (!oswaldLoaded && !latoLoaded) {
    return null;
  }
  return (
    <>
      <ThemeProvider theme={theme}>
        <RestaurantScreen />
      </ThemeProvider>
      {/* <StatusBar style="auto"/> */}
    </>
  );
}
