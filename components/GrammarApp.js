import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts, Pacifico_400Regular } from '@expo-google-fonts/pacifico';
import { Poppins_600SemiBold } from '@expo-google-fonts/poppins';
import AppLoading from 'expo-app-loading';

export default function GrammarApp({ navigation }) {
  const [fontsLoaded] = useFonts({
    Pacifico_400Regular,
    Poppins_600SemiBold,
  });

  // 🔹 Ejercicios variados
  const exercises = [
    { question: 'I ___ to the gym every day.', options: ['go', 'went', 'gone'], answer: 'go' },
    { question: 'She ___ dinner when I called her.', options: ['is cooking', 'was cooking', 'cooked'], answer: 'was cooking' },
    { question: 'If I ___ you, I would apologize.', options: ['am', 'were', 'was'], answer: 'were' },
    { question: 'They ___ already finished their homework.', options: ['have', 'has', 'had'], answer: 'have' },
    { question: 'He ___ to the party last night.', options: ['goes', 'went', 'gone'], answer: 'went' },
    { question: 'We ___ study harder for the exam.', options: ['should', 'must', 'might'], answer: 'should' },
    { question: 'Tomorrow I ___ visit my grandparents.', options: ['will', 'would', 'am'], answer: 'will' },
    { question: 'She ___ in London since 2015.', options: ['lives', 'has lived', 'is living'], answer: 'has lived' },
  ];

  const [current, setCurrent] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [isCorrect, setIsCorrect] = useState(false);
  const [showFinalModal, setShowFinalModal] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(translateY, { toValue: 0, friction: 5, useNativeDriver: true }),
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
    ]).start();
  }, [current]);

  if (!fontsLoaded) return <AppLoading />;

  const handleOptionPress = (option) => {
    setSelectedOption(option);
    if (option === exercises[current].answer) {
      setModalMessage('✅ Correct! Well done!');
      setIsCorrect(true);
    } else {
      setModalMessage('❌ Incorrect. Try again!');
      setIsCorrect(false);
    }
    setModalVisible(true);
  };

  const handleNext = () => {
    setModalVisible(false);
    if (isCorrect) {
      if (current < exercises.length - 1) {
        setCurrent(current + 1);
      } else {
        setShowFinalModal(true); // 🎉 Muestra modal final al terminar todo
      }
      setSelectedOption(null);
    } else {
      setSelectedOption(null);
    }
  };

  const handlePlayAgain = () => {
    setShowFinalModal(false);
    setCurrent(0);
    setSelectedOption(null);
  };

  const handleExit = () => {
    setShowFinalModal(false);
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Animated.Text
        style={[styles.title, { opacity: fadeAnim, transform: [{ translateY }] }]}
      >
        Grammar Practice
      </Animated.Text>

      <Animated.View style={[styles.exerciseBox, { opacity: fadeAnim, transform: [{ translateY }] }]}>
        <Text style={styles.question}>{exercises[current].question}</Text>

        {exercises[current].options.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.optionButton,
              selectedOption === option && styles.selectedOption,
            ]}
            onPress={() => handleOptionPress(option)}
          >
            <LinearGradient colors={['#7C3AED', '#C084FC']} style={styles.gradient}>
              <Text style={styles.optionText}>{option}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </Animated.View>

      {/* 🔹 Modal de respuesta */}
      <Modal transparent animationType="fade" visible={modalVisible}>
        <View style={styles.modalBackground}>
          <View style={[styles.modalBox, isCorrect ? styles.correct : styles.incorrect]}>
            <Text style={styles.modalText}>{modalMessage}</Text>
            <TouchableOpacity onPress={handleNext} style={styles.modalButton}>
              <Text style={styles.modalButtonText}>{isCorrect ? 'Next' : 'Try Again'}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* 🎉 Modal final */}
      <Modal transparent animationType="slide" visible={showFinalModal}>
        <View style={styles.modalBackground}>
          <View style={[styles.modalBox, { backgroundColor: '#22C55E' }]}>
            <Text style={styles.finalTitle}>🎉 Congratulations!</Text>
            <Text style={styles.finalText}>
              You have completed all the grammar exercises!
            </Text>

            <View style={styles.finalButtons}>
              <TouchableOpacity onPress={handlePlayAgain} style={styles.playAgainButton}>
                <Text style={styles.finalButtonText}>🔁 Play Again</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleExit} style={styles.exitButton}>
                <Text style={styles.finalButtonText}>🚪 Exit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 50,
    backgroundColor: '#FDF0FF',
  },
  title: {
    fontSize: 36,
    fontFamily: 'Pacifico_400Regular',
    color: '#DB1C8B',
    marginBottom: 30,
  },
  exerciseBox: {
    width: '90%',
    alignItems: 'center',
  },
  question: {
    fontSize: 20,
    fontFamily: 'Poppins_600SemiBold',
    marginBottom: 20,
    textAlign: 'center',
  },
  optionButton: {
    width: '100%',
    marginVertical: 8,
    borderRadius: 25,
    overflow: 'hidden',
  },
  selectedOption: {
    opacity: 0.7,
  },
  gradient: {
    paddingVertical: 15,
    alignItems: 'center',
    borderRadius: 25,
  },
  optionText: {
    fontSize: 18,
    color: '#fff',
    fontFamily: 'Poppins_600SemiBold',
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalBox: {
    width: '85%',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
  },
  correct: {
    backgroundColor: '#16A34A',
  },
  incorrect: {
    backgroundColor: '#DC2626',
  },
  modalText: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 20,
    textAlign: 'center',
    fontFamily: 'Poppins_600SemiBold',
  },
  modalButton: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  modalButtonText: {
    color: '#000',
    fontSize: 18,
    fontFamily: 'Poppins_600SemiBold',
    fontWeight: '700',
  },
  finalTitle: {
    fontSize: 28,
    color: '#fff',
    fontFamily: 'Pacifico_400Regular',
    marginBottom: 10,
  },
  finalText: {
    color: '#fff',
    fontSize: 18,
    textAlign: 'center',
    marginBottom: 20,
    fontFamily: 'Poppins_600SemiBold',
  },
  finalButtons: {
    flexDirection: 'row',
    gap: 15,
  },
  playAgainButton: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
  },
  exitButton: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
  },
  finalButtonText: {
    color: '#000',
    fontSize: 16,
    fontFamily: 'Poppins_600SemiBold',
  },
});
