import React, { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, Pressable, Animated, Easing } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function MainMenu({ navigation }) {
  const [pressedButton, setPressedButton] = useState(null);

  // Datos de botones
  const buttonData = [
    { key: "vocab", title: "Vocabulary", icon: "book-outline", colors: ["#7C3AED", "#A78BFA"], screen: "VocabularyAlto" },
    { key: "dialogue", title: "Dialogues", icon: "chatbubbles-outline", colors: ["#EC4899", "#F9A8D4"], screen: "Dialogo" },
    { key: "words", title: "Words", icon: "text-outline", colors: ["#2563EB", "#3B82F6"], screen: "Palabras" },
    { key: "grammar", title: "Grammar", icon: "pencil", colors: ["#2563EB", "#3B82F6"], screen: "GrammarApp" },
  ];

  // Animaciones
  const titleAnim = useRef(new Animated.Value(0)).current;
  const subtitleAnim = useRef(new Animated.Value(0)).current;
  const buttonsAnim = useRef(buttonData.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    // Animación título y subtítulo
    Animated.sequence([
      Animated.timing(titleAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(subtitleAnim, { toValue: 1, duration: 600, useNativeDriver: true })
    ]).start();

    // Animación de botones en cascada
    buttonsAnim.forEach((anim, index) => {
      Animated.spring(anim, {
        toValue: 1,
        friction: 6,
        tension: 90,
        delay: 200 * index, // retraso progresivo
        useNativeDriver: true,
      }).start();
    });
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      {/* Título */}
      <Animated.Text
        style={[
          styles.title,
          {
            opacity: titleAnim,
            transform: [{ translateY: titleAnim.interpolate({ inputRange: [0, 1], outputRange: [-30, 0] }) }]
          }
        ]}
      >
        Learning Menu
      </Animated.Text>

      {/* Subtítulo */}
      <Animated.View
        style={[
          styles.topContainer,
          {
            opacity: subtitleAnim,
            transform: [{ translateY: subtitleAnim.interpolate({ inputRange: [0, 1], outputRange: [-20, 0] }) }]
          }
        ]}
      >
        <Ionicons name="school-outline" size={100} color="#7C3AED" />
        <Text style={styles.subtitle}>Choose your section</Text>
      </Animated.View>

      {/* Botones */}
      {buttonData.map((btn, index) => (
        <Animated.View
          key={btn.key}
          style={{
            opacity: buttonsAnim[index],
            transform: [
              { scale: buttonsAnim[index].interpolate({ inputRange: [0, 1], outputRange: [0.8, 1] }) },
              { translateY: buttonsAnim[index].interpolate({ inputRange: [0, 1], outputRange: [30, 0] }) }
            ],
            width: "100%",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <Pressable
            onPressIn={() => setPressedButton(btn.key)}
            onPressOut={() => setPressedButton(null)}
            onPress={() => navigation.navigate(btn.screen)}
            style={({ pressed }) => [
              styles.buttonWrapper,
              pressed || pressedButton === btn.key ? styles.buttonPressed : null,
            ]}
          >
            <LinearGradient
              colors={btn.colors}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.button}
            >
              <Ionicons name={btn.icon} size={28} color="#fff" style={styles.icon} />
              <Text style={styles.buttonText}>{btn.title}</Text>
            </LinearGradient>
          </Pressable>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    alignItems: "center",
    paddingVertical: 40,
    backgroundColor: "#F8F4FF",
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#6C2BD9",
    marginTop: 20,
    textAlign: "center",
    letterSpacing: 1.5,
  },
  topContainer: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 20,
    color: "#6B21A8",
    marginTop: 10,
    fontWeight: "600",
  },
  buttonWrapper: {
    width: "85%",
    borderRadius: 20,
    overflow: "hidden",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  buttonPressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.9,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 18,
    borderRadius: 20,
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
    letterSpacing: 1,
  },
});
