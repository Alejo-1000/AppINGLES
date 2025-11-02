import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import * as Speech from "expo-speech";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function DialogoApp() {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const dialogText = `Hello! How are you?
I'm fine, thank you. And you?
I'm doing great! What are you doing today?
I'm studying English.
That's awesome! Keep practicing and you will improve a lot!`;

  const speakDialogue = () => {
    if (isSpeaking) {
      Speech.stop();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    Speech.speak(dialogText, {
      language: "en-US",
      pitch: 1,
      rate: 0.75,
      onDone: () => setIsSpeaking(false),
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dialogue Practice</Text>

      <ScrollView style={styles.box}>
        <Text style={styles.dialogueText}>{dialogText}</Text>
      </ScrollView>

      <TouchableOpacity onPress={speakDialogue}>
        <LinearGradient
          colors={["#4F46E5", "#7C3AED"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.speakButton}
        >
          <Ionicons
            name={isSpeaking ? "stop-circle-outline" : "volume-high-outline"}
            size={28}
            color="#fff"
          />
          <Text style={styles.btnText}>
            {isSpeaking ? "Stop" : "Listen"}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#F8F4FF",
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: "#4F46E5",
    marginBottom: 20,
  },
  box: {
    width: "100%",
    backgroundColor: "#ffffff",
    padding: 20,
    borderRadius: 20,
    elevation: 6,
    maxHeight: "60%",
  },
  dialogueText: {
    fontSize: 20,
    lineHeight: 30,
    color: "#1E3A8A",
    fontWeight: "500",
  },
  speakButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 25,
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 50,
  },
  btnText: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "700",
    marginLeft: 10,
  },
});
