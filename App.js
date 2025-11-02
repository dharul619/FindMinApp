import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import LoginScreen from "./screens/LoginScreen";
import FindMinValueScreen from "./screens/FindMinValueScreen";
import ConfirmationScreen from "./screens/ConfirmationScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="FindMinValue"
          component={FindMinValueScreen}
          options={{ title: "Aplikasi Pencari nilai terkecil" }}
        />
        <Stack.Screen
          name="Confirmation"
          component={ConfirmationScreen}
          options={{ title: "Konfirmasi" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
