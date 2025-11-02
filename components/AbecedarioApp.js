import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import * as Speech from 'expo-speech';

export default function AbecedarioApp() {
  const letters = [
    "A","B","C","D","E","F",
    "G","H","I","J","K","L",
    "M","N","O","P","Q","R",
    "S","T","U","V","W","X",
    "Y","Z"
  ];

  const speakLetter = (letter) => {
    Speech.speak(letter, { language: 'en', pitch: 1, rate: 1 });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>VOCABULARY LETTERS</Text>
      <Text style={styles.subtitle}>Touch a letter and learn it!</Text>

      <View style={styles.grid}>
        {letters.map((letter, index) => (
          <TouchableOpacity
            key={index}
            style={styles.button} // todos los botones usan el mismo tamaño
            onPress={() => speakLetter(letter)}
          >
            <Text style={styles.buttonText}>{letter}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 40,
    backgroundColor: '#F0FFF5',
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#008080',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#444',
    marginBottom: 20,
  },
  grid: {
    width: '90%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  button: {
    width: '18%',  // tamaño uniforme para todos
    aspectRatio: 1,
    backgroundColor: '#00C49A',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    margin: '1%',
    elevation: 5,
  },
  buttonText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
  },
});
