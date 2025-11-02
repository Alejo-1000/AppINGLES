import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { ZoomIn } from 'react-native-reanimated';

// 🔹 Imágenes de frutas
import apple from '../assets/apple.jpeg';
import banana from '../assets/banana.jpeg';
import grapes from '../assets/grapes.jpeg';
import orange from '../assets/orange.jpeg';

// 🔹 Lista de frutas con opciones
const fruits = [
  { name: 'Apple', image: apple, options: ['Banana', 'Apple', 'Pear', 'Grapes'] },
  { name: 'Banana', image: banana, options: ['Orange', 'Banana', 'Apple', 'Watermelon'] },
  { name: 'Grapes', image: grapes, options: ['Pineapple', 'Strawberry', 'Grapes', 'Pear'] },
  { name: 'Orange', image: orange, options: ['Apple', 'Orange', 'Banana', 'Watermelon'] },
];

function GamesFruit({ navigation }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [gameFinished, setGameFinished] = useState(false);

  const handleAnswer = (option) => {
    const correct = fruits[current].name;

    if (option === correct) {
      const next = current + 1;
      const newScore = score + 1;
      setScore(newScore);

      if (next < fruits.length) {
        setCurrent(next);
      } else {
        setGameFinished(true); // ✅ Juego Terminado
      }
    } else {
      Alert.alert('❌ Wrong!', 'Try again!');
    }
  };

  const handleReplay = () => {
    setCurrent(0);
    setScore(0);
    setGameFinished(false);
  };

  if (gameFinished) {
    return (
      <LinearGradient colors={['#FFD6A5', '#FFB5E8']} style={styles.container}>
        <Text style={styles.title}>🎉 YOU WIN!</Text>

        {/* 🔹 Estrellas animadas */}
        <View style={styles.starsContainer}>
          {[1, 2, 3].map((_, i) => (
            <Animated.Text
              key={i}
              entering={ZoomIn.delay(i * 400).duration(600)}
              style={styles.star}
            >
              ⭐
            </Animated.Text>
          ))}
        </View>

        <Text style={styles.finalScore}>
          Score: {score}/{fruits.length}
        </Text>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity style={styles.buttonReplay} onPress={handleReplay}>
            <Text style={styles.buttonText}>🔁 Play Again</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.buttonExit} onPress={() => navigation.goBack('Menu')}>
            <Text style={styles.buttonText}>🚪 Exit</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  const fruit = fruits[current];

  return (
    <LinearGradient colors={['#FCA5A5', '#DB3093']} style={styles.container}>
      <Text style={styles.title}>FRUIT GAME</Text>

      <View style={styles.imageContainer}>
        <Image source={fruit.image} style={styles.image} />
        <Text style={styles.imageName}>{fruit.name}</Text>
      </View>

      <View style={styles.buttonsContainer}>
        {fruit.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.buttonOption}
            onPress={() => handleAnswer(option)}
          >
            <Text style={styles.buttonText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.score}>
        Score: {score}/{fruits.length}
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  title: { 
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#000'
  },
  imageContainer: {
    alignItems: 'center',
    marginBottom: 30
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 10,
    borderRadius: 20
  },
  imageName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000'
  },
  buttonsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center'
  },
  buttonOption: {
    backgroundColor: '#CFFAFE',
    paddingVertical: 12,
    paddingHorizontal: 20,
    margin: 8,
    borderRadius: 15,
    minWidth: 120,
    alignItems: 'center',
  },
  buttonReplay: {
    backgroundColor: '#90EE90',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 18,
    margin: 10,
  },
  buttonExit: {
    backgroundColor: '#FF7F7F',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 18,
    margin: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000'
  },
  score: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    color: '#000'
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 30,
  },
  star: {
    fontSize: 50,
    marginHorizontal: 10,
  },
  finalScore: {
    fontSize: 22,
    fontWeight: '600',
    color: '#000',
    marginBottom: 30
  },
});

export default GamesFruit;
