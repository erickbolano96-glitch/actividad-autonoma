import React from "react";
import { View, Text, Button, StyleSheet, Image } from "react-native";

export default function Bienvenida({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Bienvenido</Text>

      <Image
        source={{ uri: "https://cdn-icons-png.flaticon.com/512/888/888879.png" }}
        style={styles.imagen}
      />

      <Button
        title="Acceder"
        onPress={() => navigation.navigate("Division")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  imagen: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
});