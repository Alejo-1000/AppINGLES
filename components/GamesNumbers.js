import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import * as Speech from 'expo-speech';

export default function GamesNumbers() {

  const numbers = [
    { num: 1, text: "One" },
    { num: 2, text: "Two" },
    { num: 3, text: "Three" },
    { num: 4, text: "Four" },
    { num: 5, text: "Five" },
    { num: 6, text: "Six" },
    { num: 7, text: "Seven" },
    { num: 8, text: "Eight" },
    { num: 9, text: "Nine" },
    { num: 10, text: "Ten", center: true }
  ];

  const speakNumber = (word) => {
    Speech.speak(word, {
      language: 'en',
      pitch: 1,
      rate: 1,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>VOCABULARY NUMBERS </Text>
      <Text style={styles.subtitle}>Touch a number and learn it!</Text>

      <View style={styles.grid}>
        {numbers.slice(0, 9).map(item => (
          <TouchableOpacity 
            key={item.num} 
            style={styles.button} 
            onPress={() => speakNumber(item.text)}
          >
            <Text style={styles.buttonText}>
              {item.num} {"\n"} {item.text}
            </Text>
          </TouchableOpacity>
        ))}

        {/* Última fila solo para el número 10 */}
        <View style={styles.lastRow}>
          <TouchableOpacity 
            style={styles.button} 
            onPress={() => speakNumber("Ten")}
          >
            <Text style={styles.buttonText}>
              10 {"\n"} Ten
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#E30075',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#444',
    marginBottom: 20,
  },
  grid: {
    width: "90%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  button: {
    width: "30%",
    aspectRatio: 1,
    backgroundColor: "#FF80AB",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    margin: "1.5%",
    padding: 5,
    elevation: 5,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#222",
    textAlign: "center",
  },
  lastRow: {
    width: "100%",
    alignItems: "center",
  }
});
