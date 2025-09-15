import React from "react";
import { View, Text, StyleSheet, Button, ScrollView } from "react-native";

export default function SobreScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Sobre Mim</Text>
      <Text style={styles.texto}>
        Olá! Eu sou Emanuel Pinheiro, desenvolvedor front-end. Tenho
        experiência com React, JavaScript, HTML, CSS e node.js. Estou sempre
        buscando aprender novas tecnologias e criar projetos inovadores.
      </Text>
      <Button title="Voltar" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 15,
  },
  texto: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: "center",
    marginBottom: 20,
  },
});
