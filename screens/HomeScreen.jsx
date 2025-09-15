import React from "react";
import { View, Text, Image, StyleSheet, Button } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require("../assets/perfil.jpg")} style={styles.foto} />
      <Text style={styles.nome}>Emanuel Messias Pinheiro</Text>
      <Text style={styles.profissao}>Desenvolvedor Front-End</Text>
      <Button title="Sobre Mim" onPress={() => navigation.navigate("Sobre")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f2f2f2",
  },
  foto: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  nome: {
    fontSize: 24,
    fontWeight: "bold",
  },
  profissao: {
    fontSize: 18,
    color: "gray",
    marginBottom: 20,
  },
});
