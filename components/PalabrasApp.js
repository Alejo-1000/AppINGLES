import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import * as Speech from "expo-speech";
import { LinearGradient } from "expo-linear-gradient";

export default function PalabrasApp() {
  const [input, setInput] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const sentence = "I like apples"; // Puedes cambiar o hacer una lista de oraciones

  const handleSpeak = () => {
    setIsSpeaking(true);
    Speech.speak(sentence, {
      language: "en-US",
      pitch: 1,
      rate: 0.85, // Más lento para aprender mejor 🧠
      onDone: () => setIsSpeaking(false),
    });
  };

  const checkAnswer = () => {
    if (input.trim().toLowerCase() === sentence.toLowerCase()) {
      Alert.alert("✅ Excellent!", "You wrote it correctly 🎉");
      setInput("");
    } else {
      Alert.alert("❌ Try again", "The sentence is not correct");
    }
  };

  return (
    <LinearGradient
      colors={["#A5D8FF", "#B5F5EC"]}
      style={styles.container}
    >
      <Text style={styles.title}>Listening & Writing Practice</Text>

      <TouchableOpacity
        style={styles.listenButton}
        onPress={handleSpeak}
        disabled={isSpeaking}
      >
        <Text style={styles.listenText}>
          {isSpeaking ? "🔊 Playing..." : "▶️ Listen Sentence"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.instruction}>Write what you heard:</Text>

      <TextInput
        style={styles.input}
        placeholder="Type here..."
        value={input}
        onChangeText={setInput}
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.checkButton} onPress={checkAnswer}>
        <Text style={styles.checkText}>Check Answer ✔️</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    marginBottom: 30,
    color: "#003366",
  },
  listenButton: {
    backgroundColor: "#0077B6",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 18,
    marginBottom: 25,
  },
  listenText: {
    fontSize: 18,
    color: "#FFF",
    fontWeight: "bold",
  },
  instruction: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 10,
    color: "#004466",
  },
  input: {
    width: "90%",
    backgroundColor: "#FFF",
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 12,
    fontSize: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#0077B6",
  },
  checkButton: {
    backgroundColor: "#00B4D8",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 18,
  },
  checkText: {
    fontSize: 18,
    color: "#FFF",
    fontWeight: "bold",
  },
});
