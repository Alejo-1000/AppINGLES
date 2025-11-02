import React, { useRef, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, Pressable, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

function MenuApp({ navigation }) {

  const buttons = [
    "GAMES (Fruit)",
    "GAMES (Animals)",
    "VOCABULARY (Numbers)",
    "VOCABULARY (Letters)",
    "ALPHABET"

  ];
 

  // Animaciones de botones
  const animValues = useRef(
    buttons.map(() => ({
      opacity: new Animated.Value(0),
      translateY: new Animated.Value(50),
      scale: new Animated.Value(1)
    }))
  ).current;



  // Animación del título
  const titleScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(titleScale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true
    }).start();

    const animations = animValues.map((item, index) =>
      Animated.parallel([
        Animated.timing(item.opacity, {
          toValue: 1,
          duration: 500,
          delay: index * 120,
          useNativeDriver: true,
        }),
        Animated.spring(item.translateY, {
          toValue: 0,
          friction: 6,
          delay: index * 120,
          useNativeDriver: true,
        }),
      ])
    );

    Animated.stagger(120, animations).start();
  }, []);

  // Animación de presión de botón
  const handlePress = (scaleAnim) => {
    Animated.sequence([
      Animated.spring(scaleAnim, { toValue: 0.92, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, friction: 5, useNativeDriver: true }),
    ]).start();
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {/* Título animado */}
        <Animated.Text style={[styles.title, { transform: [{ scale: titleScale }] }]}>
          MENU
        </Animated.Text>

        {buttons.map((text, index) => {
          const item = animValues[index];
          return (
            <Animated.View
              key={index}
              style={{
                opacity: item.opacity,
                transform: [
                  { translateY: item.translateY },
                  { scale: item.scale }
                ]
              }}
            >
              <Pressable
                style={styles.button}
                onPressIn={() => handlePress(item.scale)}
                onPress={() => {
                  if (text === "VOCABULARY (Numbers)") {
                    navigation.navigate("GamesNumbers");
                  } else if (text === "VOCABULARY (Letters)") {
                    navigation.navigate("VocabularyColors");
                  } else if (text === "ALPHABET") {
                    navigation.navigate("Abecedario");
                  } else if (text === "GAMES (Fruit)") {
                    navigation.navigate("GamesFruit");
                  } else if (text === "GAMES (Animals)") {
                    navigation.navigate("GamesAnimals");
                  }
                }}
              >
                <LinearGradient colors={['pink', 'purple']} style={styles.gradient}>
                  <Text style={styles.buttonText}>{text}</Text>
                </LinearGradient>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#FDF0FF',
  },
  container: { 
    alignItems: 'center',
    width: '100%',
  },
  title: {
    fontSize: 34,
    fontWeight: '900',
    color: '#DB1C8B',
    marginBottom: 20,
    letterSpacing: 2,
  },
  button: {
    width: 300,
    height: 65,
    marginVertical: 10,
    borderRadius: 25,
    overflow: 'hidden',
    elevation: 8,
  },
  gradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 25,
  },
  buttonText: {
    fontSize: 19,
    color: '#fff',
    fontWeight: '800',
    textTransform: 'uppercase',
  },
});

export default MenuApp;
