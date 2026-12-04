import { Stack } from "expo-router";
import { ApplicationsProvider } from "@/context/ApplicationsContext";
import { StatusBar } from "react-native";
import { COLORS } from "@/constants/theme";

const RootLayout = () => {
  return (
    <ApplicationsProvider>
      <StatusBar/>
      <Stack
      screenOptions = {{
        headerStyle : {backgroundColor : COLORS.surface} , 
        headerTitleStyle  : {fontWeight : "700"} , 
        contentStyle: {backgroundColor : COLORS.background},
      }}>
        <Stack.Screen name = "index" options = {{ title : "Job Applications"}}/>
        <Stack.Screen name="form" options={{ title: "Application" }} />
      </Stack>
    </ApplicationsProvider>
  );
}

export default RootLayout;
