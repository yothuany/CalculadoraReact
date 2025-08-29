import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function Calculadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const somar = () => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      Alert.alert("Erro", "Por favor, insira números válidos!");
      return;
    }

    setResultado(n1 + n2);
  };

  const limpar = () => {
    setNum1("");
    setNum2("");
    setResultado(null);
  };

  return (
    <View style={styles.janela}>
      <TextInput
        placeholder="Digite o primeiro número"
        value={num1}
        onChangeText={setNum1}
        keyboardType="numeric"
        style={styles.input}
      />
      <TextInput
        placeholder="Digite o segundo número"
        value={num2}
        onChangeText={setNum2}
        keyboardType="numeric"
        style={styles.input}
      />

      {/* Botões lado a lado */}
      <View style={styles.botoes}>
        <View style={styles.botao}>
          <Button title="Somar" onPress={somar} />
        </View>
        <View style={styles.botao}>
          <Button title="Limpar" onPress={limpar} color="red" />
        </View>
      </View>

      {resultado !== null && (
        <Text style={styles.resultado}>Resultado: {resultado}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  janela: {
    borderWidth: 1,
    borderColor: "#0f0685ff",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    width: 250,
    backgroundColor: "#befdffff",
  },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 5,
    width: "100%",
    padding: 8,
    marginBottom: 10,
  },
  botoes: {
    flexDirection: "row", 
    justifyContent: "space-between",
    width: "100%",
    marginVertical: 10,
  },
  botao: {
    flex: 1,
    marginHorizontal: 5, 
  },
  resultado: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },
});
