import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";
import HomeScreen from "./screens/HomeScreen";
import TreinoScreen from "./screens/TreinoScreen";
import ProgressoScreen from "./screens/ProgressoScreen";

const Stack = createNativeStackNavigator();
export default function App() {
  return <NavigationContainer>
    <StatusBar style="light" />
    <Stack.Navigator initialRouteName="Inicio" screenOptions={{headerStyle:{backgroundColor:"#071426"},headerTintColor:"#fff",headerTitleStyle:{fontWeight:"900"},contentStyle:{backgroundColor:"#071426"}}}>
      <Stack.Screen name="Inicio" component={HomeScreen} options={{title:"PULSO • TREINO DIÁRIO"}} />
      <Stack.Screen name="Treino" component={TreinoScreen} options={{title:"MISSÃO DE HOJE"}} />
      <Stack.Screen name="Progresso" component={ProgressoScreen} options={{title:"SEU DESEMPENHO"}} />
    </Stack.Navigator>
  </NavigationContainer>;
}
