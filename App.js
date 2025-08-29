import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import Calculadora from "./components/soma";

export default function App() {
  return (
    <View style={styles.container}>
      <Calculadora />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
