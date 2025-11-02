import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

const FindMinValueScreen = ({ navigation }) => {
  const [nilai1, setNilai1] = useState("");
  const [nilai2, setNilai2] = useState("");
  const [nilai3, setNilai3] = useState("");
  const [nilai4, setNilai4] = useState("");

  const findMinValue = () => {
    // Validasi input
    if (!nilai1 || !nilai2 || !nilai3 || !nilai4) {
      Alert.alert("Input Tidak Lengkap", "Semua nilai harus diisi!", [
        { text: "OK" },
      ]);
      return;
    }

    // Konversi ke number dan validasi
    const num1 = parseFloat(nilai1);
    const num2 = parseFloat(nilai2);
    const num3 = parseFloat(nilai3);
    const num4 = parseFloat(nilai4);

    if (isNaN(num1) || isNaN(num2) || isNaN(num3) || isNaN(num4)) {
      Alert.alert("Input Tidak Valid", "Semua nilai harus berupa angka!", [
        { text: "OK" },
      ]);
      return;
    }

    // Mencari nilai terkecil
    const minValue = Math.min(num1, num2, num3, num4);

    // Navigasi ke screen konfirmasi dengan membawa nilai terkecil
    navigation.navigate("Confirmation", { minValue });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Aplikasi Pencari nilai terkecil</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nilai 1:</Text>
          <TextInput
            style={styles.input}
            value={nilai1}
            onChangeText={setNilai1}
            placeholder="Masukkan nilai 1"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nilai 2:</Text>
          <TextInput
            style={styles.input}
            value={nilai2}
            onChangeText={setNilai2}
            placeholder="Masukkan nilai 2"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nilai 3:</Text>
          <TextInput
            style={styles.input}
            value={nilai3}
            onChangeText={setNilai3}
            placeholder="Masukkan nilai 3"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Nilai 4:</Text>
          <TextInput
            style={styles.input}
            value={nilai4}
            onChangeText={setNilai4}
            placeholder="Masukkan nilai 4"
            keyboardType="numeric"
          />
        </View>

        <TouchableOpacity style={styles.cariButton} onPress={findMinValue}>
          <Text style={styles.cariButtonText}>Cari</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  scrollContent: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: "#333",
  },
  input: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 5,
    padding: 12,
    fontSize: 16,
  },
  cariButton: {
    backgroundColor: "#34C759",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 20,
  },
  cariButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default FindMinValueScreen;
