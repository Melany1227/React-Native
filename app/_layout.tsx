import { globalStyles } from "@/styles/global-styles";
import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";

import "react-native-reanimated";

/* {
 
export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
}*/

const RootLayout = () => {
  return (
    <View style={globalStyles.background}>
      <Text>H</Text>

      <Slot />

      <StatusBar></StatusBar>
      <Text>F</Text>
    </View>
  );
};

export default RootLayout;
