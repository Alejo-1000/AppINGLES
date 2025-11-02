import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert, Animated, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// 🔹 Imágenes del gato (divididas en 4 partes)
import cat1 from '../assets/cat1.jpg';
import cat2 from '../assets/cat2.jpg';
import cat3 from '../assets/cat3.jpg';
import cat4 from '../assets/cat4.jpg';

// 🔹 Lista de animales con sus piezas
const animals = [
  {
    name: 'Cat',
    pieces: [cat1, cat2, cat3, cat4],
  },
];

function GamesAnimals({ navigation }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState([]);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const animal = animals[current];
  const shuffled = [...animal.pieces].sort(() => Math.random() - 0.5);

  const handleSelect = (piece) => {
    const correctPiece = animal.pieces[selected.length];

    if (piece === correctPiece) {
      const newSelected = [...selected, piece];
      setSelected(newSelected);

      if (newSelected.length === 4) {
        setTimeout(() => {
          const next = current + 1;
          setScore(score + 1);

          if (next < animals.length) {
            setCurrent(next);
            setSelected([]);
          } else {
            setFinished(true);
          }
        }, 500);
      }
    } else {
      Alert.alert('❌ Wrong!', 'Try again!');
    }
  };

  // 🔹 Animaciones de estrellas
  const star1 = useRef(new Animated.Value(0)).current;
  const star2 = useRef(new Animated.Value(0)).current;
  const star3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (finished) {
      // Secuencia para que las estrellas aparezcan una por una
      Animated.sequence([
        Animated.timing(star1, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(star2, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(star3, {
          toValue: 1,
          duration: 700,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [finished]);

  // 🔹 Pantalla final con estrellas animadas
  if (finished) {
    return (
      <LinearGradient colors={['#FFD580', '#FFB347']} style={styles.container}>
        <Text style={styles.finalTitle}>🎉 Great Job! 🎉</Text>
        <Text style={styles.finalSubtitle}>You completed all animals!</Text>

        <View style={styles.starsContainer}>
          {[star1, star2, star3].map((anim, i) => (
            <Animated.View
              key={i}
              style={{
                opacity: anim,
                transform: [
                  {
                    scale: anim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.2, 1],
                    }),
                  },
                ],
              }}
            >
              <Ionicons
                name="star"
                size={65}
                color="#FFD700"
                style={styles.starGlow}
              />
            </Animated.View>
          ))}
        </View>

        <Text style={styles.finalScore}>Your Score: {score}/{animals.length}</Text>

        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: '#8BC34A' }]}
            onPress={() => {
              setFinished(false);
              setSelected([]);
              setScore(0);
              setCurrent(0);
              star1.setValue(0);
              star2.setValue(0);
              star3.setValue(0);
            }}
          >
            <Ionicons name="refresh" size={22} color="#fff" />
            <Text style={styles.btnText}>Play Again</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.btn, { backgroundColor: '#E91E63' }]}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="exit" size={22} color="#fff" />
            <Text style={styles.btnText}>Exit</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    );
  }

  // 🔹 Pantalla del juego
  return (
    <LinearGradient colors={['#D7C5F0', '#F5B6C5']} style={styles.container}>
      <Text style={styles.title}>GAMES</Text>

      <View style={styles.puzzleContainer}>
        <View style={styles.row}>
          <View style={styles.cell}>
            {selected[0] && <Image source={selected[0]} style={styles.piece} />}
          </View>
          <View style={styles.cell}>
            {selected[1] && <Image source={selected[1]} style={styles.piece} />}
          </View>
        </View>
        <View style={styles.row}>
          <View style={styles.cell}>
            {selected[2] && <Image source={selected[2]} style={styles.piece} />}
          </View>
          <View style={styles.cell}>
            {selected[3] && <Image source={selected[3]} style={styles.piece} />}
          </View>
        </View>
      </View>

      <Text style={styles.word}>{animal.name}</Text>

      <View style={styles.optionsContainer}>
        {shuffled.map((piece, i) => (
          <TouchableOpacity key={i} onPress={() => handleSelect(piece)}>
            <Image source={piece} style={styles.optionImage} />
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.score}>Score: {score}/{animals.length}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 60,
    color: '#000',
  },
  puzzleContainer: {
    width: 160,
    height: 160,
    backgroundColor: '#000',
    padding: 2,
    marginVertical: 20,
  },
  row: { flexDirection: 'row' },
  cell: {
    width: 78,
    height: 78,
    backgroundColor: '#000',
    margin: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  piece: { 
    width: 76, 
    height: 76 
  },
  word: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#000', 
    marginBottom: 10 
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  optionImage: {
    width: 70,
    height: 70,
    margin: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  score: { 
    fontSize: 16, 
    color: '#000', 
    marginTop: 20 
  },
  finalTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
  },
  finalSubtitle: {
    fontSize: 20,
    color: '#333',
    marginBottom: 30,
  },
  starsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  starGlow: {
    textShadowColor: '#FFD70099',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
    marginHorizontal: 10,
  },
  finalScore: {
    fontSize: 18,
    color: '#000',
    marginTop: 10,
  },
  buttonsContainer: {
    flexDirection: 'row',
    marginTop: 30,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  btnText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 6,
    fontWeight: '600',
  },
});

export default GamesAnimals;
