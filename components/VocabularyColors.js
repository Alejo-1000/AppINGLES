import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import * as Speech from 'expo-speech';

export default function VocabularyColors() {
  const colors = [
    { name: "Red", hex: "#FF0000" },
    { name: "Blue", hex: "#0000FF" },
    { name: "Green", hex: "#00FF00" },
    { name: "Yellow", hex: "#FFFF00" },
    { name: "Orange", hex: "#FFA500" },
    { name: "Purple", hex: "#800080" },
    { name: "Pink", hex: "#FFC0CB" },
    { name: "Brown", hex: "#A52A2A" },
    { name: "Gray", hex: "#808080" },
    { name: "Black", hex: "#000000" }
  ];

  const [modalVisible, setModalVisible] = useState(false);
  const [currentColor, setCurrentColor] = useState({});
  const [phonetic, setPhonetic] = useState("");

  const speakWord = (word) => {
    Speech.speak(word, { language: 'en', pitch: 1, rate: 1 });
  };

  const handlePress = async (color) => {
    setCurrentColor(color);
    setPhonetic("");
    setModalVisible(true);

    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${color.name.toLowerCase()}`);
      const data = await response.json();

      if (data[0]) {
        const phon = data[0].phonetic || "";
        setPhonetic(phon);
      } else {
        setPhonetic("");
      }
    } catch (error) {
      console.error(error);
      setPhonetic("");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>VOCABULARY COLORS</Text>
      <Text style={styles.subtitle}>Touch a color and learn it!</Text>

      <View style={styles.grid}>
        {colors.map((color, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.button, { backgroundColor: color.hex }]}
            onPress={() => handlePress(color)}
          >
            <Text style={styles.buttonText}>{color.name}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>{currentColor.name}</Text>
            {phonetic ? <Text style={styles.phonetic}>/{phonetic}/</Text> : null}

            <TouchableOpacity style={styles.speakButton} onPress={() => speakWord(currentColor.name)}>
              <Text style={styles.speakButtonText}>🔊 Listen</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Close ✖</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  // Contenedor principal
  container: { 
    flex: 1, 
    alignItems: 'center', 
    paddingTop: 30, 
    backgroundColor: '#FFF5F5' 
  },

  // Títulos
  title: { 
    fontSize: 28, 
    fontWeight: '900', 
    color: '#E30075', 
    marginBottom: 5 
  },
  subtitle: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: '#444', 
    marginBottom: 20 
  },

  // Grid de botones
  grid: { 
    width: '90%', 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    justifyContent: 'center' 
  },
  button: { 
    width: '30%', 
    aspectRatio: 1, 
    borderRadius: 15, 
    justifyContent: 'center', 
    alignItems: 'center', 
    margin: '1.5%', 
    elevation: 5 
  },
  buttonText: { 
    fontSize: 16, 
    fontWeight: '700', 
    color: '#fff', 
    textAlign: 'center' 
  },

  // Modal
  modalBackground: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  modalContainer: { 
    width: '80%', 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 20, 
    alignItems: 'center' 
  },
  modalTitle: { 
    fontSize: 24, 
    fontWeight: '900', 
    marginBottom: 5 
  },
  phonetic: { 
    fontSize: 16, 
    fontStyle: 'italic', 
    marginBottom: 15, 
    color: '#555' 
  },

  // Botones dentro del modal
  speakButton: { 
    backgroundColor: '#E30075', 
    borderRadius: 12, 
    padding: 10, 
    marginBottom: 10 
  },
  speakButtonText: { 
    color: '#fff', 
    fontWeight: '700', 
    fontSize: 16 
  },
  closeButton: { 
    padding: 8 
  },
  closeButtonText: { 
    color: '#E30075', 
    fontWeight: '700', 
    fontSize: 16 
  }
});
