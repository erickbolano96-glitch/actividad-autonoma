import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Bienvenida from "./src/bienvenida";
import Division from "./src/division";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen 
          name="Bienvenida" 
          component={Bienvenida} 
        />
        <Stack.Screen 
          name="Division" 
          component={Division} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}