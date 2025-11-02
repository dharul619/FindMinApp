import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Kredensial login yang sudah ditentukan
  const validCredentials = {
    username: "admin",
    password: "12345678",
  };

  const handleLogin = () => {
    if (
      username === validCredentials.username &&
      password === validCredentials.password
    ) {
      navigation.navigate("FindMinValue");
    } else {
      Alert.alert("Login Gagal", "Username atau password salah!", [
        { text: "OK" },
      ]);
    }
  };

  // Fungsi untuk mengisi credential default
  const fillDefaultCredentials = () => {
    setUsername(validCredentials.username);
    setPassword(validCredentials.password);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Aplikasi UTS 411222001</Text>

        {/* Informasi credential default */}
        <View style={styles.credentialInfo}>
          <Text style={styles.credentialTitle}>Default Login:</Text>
          <Text style={styles.credentialText}>
            Username:{" "}
            <Text style={styles.highlight}>{validCredentials.username}</Text>
          </Text>
          <Text style={styles.credentialText}>
            Password:{" "}
            <Text style={styles.highlight}>{validCredentials.password}</Text>
          </Text>
          <TouchableOpacity
            style={styles.fillButton}
            onPress={fillDefaultCredentials}
          >
            <Text style={styles.fillButtonText}>Isi Otomatis</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Username:</Text>
          <TextInput
            style={styles.input}
            value={username}
            onChangeText={setUsername}
            placeholder="Masukkan username"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password:</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Masukkan password"
            secureTextEntry
          />
        </View>

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
    color: "#333",
  },
  credentialInfo: {
    backgroundColor: "#e8f4fd",
    padding: 15,
    borderRadius: 8,
    marginBottom: 25,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
  credentialTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#007AFF",
  },
  credentialText: {
    fontSize: 14,
    marginBottom: 4,
    color: "#333",
  },
  highlight: {
    fontWeight: "bold",
    color: "#FF6B35",
  },
  fillButton: {
    backgroundColor: "#FF6B35",
    padding: 8,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  fillButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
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
  loginButton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginTop: 10,
  },
  loginButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default LoginScreen;
