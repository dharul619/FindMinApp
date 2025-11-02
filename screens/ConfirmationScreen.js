import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert } from "react-native";

const ConfirmationScreen = ({ route, navigation }) => {
  const { minValue } = route.params;

  const handleSimpan = () => {
    Alert.alert("Berhasil", "Nilai terkecil telah disimpan!", [
      {
        text: "OK",
        onPress: () => navigation.navigate("FindMinValue"),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Konfirmasi</Text>

        <View style={styles.resultContainer}>
          <Text style={styles.resultLabel}>Nilai terkecil adalah:</Text>
          <Text style={styles.resultValue}>{minValue}</Text>
        </View>

        <TouchableOpacity style={styles.simpanButton} onPress={handleSimpan}>
          <Text style={styles.simpanButtonText}>Simpan</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 50,
    color: "#333",
  },
  resultContainer: {
    backgroundColor: "white",
    padding: 30,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
    marginBottom: 40,
  },
  resultLabel: {
    fontSize: 18,
    marginBottom: 10,
    color: "#666",
  },
  resultValue: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#007AFF",
  },
  simpanButton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
  },
  simpanButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default ConfirmationScreen;
