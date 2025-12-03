import React, { useContext, useState } from "react";
import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { AuthContext } from "../../contexts/AuthContext";

export default function SignIn() {
  const { signIn, loadingAuth } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    if (email === "" || password === "") {
      return;
    }

    await signIn({ email, password });
  }

  return (
    <View style={styles.container}>
      <Image
        style={styles.logo}
        source={require("../../../assets/images/bella-forneria.png")}
      />

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Digite o seu email..."
          style={styles.input}
          placeholderTextColor="#818181"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          placeholder="Digite a sua senha..."
          style={styles.input}
          placeholderTextColor="#818181"
          secureTextEntry={true}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          {loadingAuth ? (
            <ActivityIndicator size={25} color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Entrar</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e7c67f",
  },
  logo: {
    width: 320,
    height: 320,
    resizeMode: "contain",
    marginBottom: 18,
    marginTop: -85,
  },
  inputContainer: {
    width: "95%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 32,
    paddingHorizontal: 14,
    marginTop: -100,
  },
  input: {
    width: "95%",
    height: 40,
    backgroundColor: "#f1eaa6",
    marginBottom: 12,
    borderRadius: 4,
    paddingHorizontal: 8,
    color: "#000",
  },
  button: {
    width: "95%",
    height: 40,
    backgroundColor: "#ff2c3a",
    borderRadius: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
});
