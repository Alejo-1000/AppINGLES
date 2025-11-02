import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts, Pacifico_400Regular } from '@expo-google-fonts/pacifico';
import { Poppins_600SemiBold } from '@expo-google-fonts/poppins';
import AppLoading from 'expo-app-loading';

export default function MenuApp({ navigation }) {
  const [fontsLoaded] = useFonts({
    Pacifico_400Regular,
    Poppins_600SemiBold,
  });

  const [loadingButton, setLoadingButton] = useState(null);

  // 🔹 Creamos animaciones independientes para cada botón (opacity y translateY)
  const buttonsAnim = Array(5)
    .fill()
    .map(() => ({
      opacity: useRef(new Animated.Value(0)).current,
      translateY: useRef(new Animated.Value(50)).current,
      scale: useRef(new Animated.Value(1)).current,
    }));

  useEffect(() => {
    // 🔸 Animación en cascada: cada botón entra con rebote
    buttonsAnim.forEach((anim, i) => {
      Animated.parallel([
        Animated.timing(anim.opacity, {
          toValue: 1,
          duration: 400,
          delay: i * 150,
          useNativeDriver: true,
        }),
        Animated.spring(anim.translateY, {
          toValue: 0,
          friction: 6,
          delay: i * 150,
          useNativeDriver: true,
        }),
      ]).start();
    });
  }, []);

  if (!fontsLoaded) {
    return <AppLoading />;
  }

  const handleNavigation = (screenName, buttonKey) => {
    setLoadingButton(buttonKey);
    setTimeout(() => {
      setLoadingButton(null);
      navigation.navigate(screenName);
    }, 1200);
  };

  const buttonData = [
    { title: 'GAMES (Fruits)', colors: ['#FF0000', '#FF5F6D'], screen: 'GamesFruit', key: 'fruits' },
    { title: 'GAMES (Animals)', colors: ['#FF7F00', '#FFB347'], screen: 'GamesAnimals', key: 'animals' },
    { title: 'VOCABULARY (Numbers)', colors: ['#FFFF00', '#FFF176'], screen: 'GamesNumbers', key: 'numbers' },
    { title: 'VOCABULARY (Letters)', colors: ['#00FF00', '#00C853'], screen: 'VocabularyColors', key: 'letters' },
    { title: 'ALPHABET', colors: ['#0000FF', '#3D5AFE'], screen: 'Abecedario', key: 'alphabet' },
  ];

  return (
    <ScrollView style={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Menu</Text>

        {buttonData.map((btn, i) => (
          <Animated.View
            key={btn.key}
            style={{
              opacity: buttonsAnim[i].opacity,
              transform: [
                { translateY: buttonsAnim[i].translateY },
                { scale: buttonsAnim[i].scale },
              ],
            }}
          >
            <TouchableOpacity
              style={styles.button}
              onPress={() => handleNavigation(btn.screen, btn.key)}
              disabled={loadingButton !== null}
              onPressIn={() =>
                Animated.spring(buttonsAnim[i].scale, {
                  toValue: 0.92,
                  useNativeDriver: true,
                }).start()
              }
              onPressOut={() =>
                Animated.spring(buttonsAnim[i].scale, {
                  toValue: 1,
                  friction: 5,
                  useNativeDriver: true,
                }).start()
              }
            >
              <LinearGradient colors={btn.colors} style={styles.gradient}>
                {loadingButton === btn.key ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.text}>{btn.title}</Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#FDF0FF',
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
     backgroundColor: '#C8CEEE',
  },
  title: {
    fontSize: 38,
    color: '#DB1C8B',
    marginBottom: 30,
    letterSpacing: 3,
    fontFamily: 'Pacifico_400Regular',
  },
  button: {
    width: 300,
    height: 70,
    borderRadius: 50,
    overflow: 'hidden',
    marginVertical: 12,
    elevation: 8,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },
  text: {
    fontSize: 20,
    color: '#fff',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontFamily: 'Poppins_600SemiBold',
  },
});
