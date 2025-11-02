import React, { useRef, useEffect } from 'react';
import { Text, TouchableOpacity, StyleSheet, Animated, Easing, Image, ScrollView, View } from 'react-native';
import { useFonts, Pacifico_400Regular } from '@expo-google-fonts/pacifico';
import { Poppins_400Regular, Poppins_600SemiBold } from '@expo-google-fonts/poppins';
import { LinearGradient } from 'expo-linear-gradient';

function HomeScreen({ route, navigation }) {
  const [fontsLoaded] = useFonts({
    Pacifico_400Regular,
    Poppins_400Regular,
    Poppins_600SemiBold,
  });

  const { name } = route.params || {};

  const fadeScale = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const buttonScale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(fadeScale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
      Animated.spring(buttonScale, {
        toValue: 1,
        friction: 9,
        tension: 90,
        delay: 300,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: -10,
          duration: 1800,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 8,
          duration: 1200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const enterLogin = () => {
    navigation.navigate("Menu");
  };

  if (!fontsLoaded) {
    return null; // Espera hasta que las fuentes carguen
  }

  return (
    <LinearGradient colors={['#7F7CFF', '#FF6BD9']} style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Animated.Text
          style={[
            styles.title,
            { transform: [{ translateY: floatAnim }] }
          ]}
        >
          English Kids
        </Animated.Text>

        <Text style={styles.subtitle}>Aprende inglés jugando</Text>

        <Image style={styles.logo} source={require('../assets/Logo_Pardo.png')} />

        <Animated.View style={{ transform: [{ scale: buttonScale }] }}>
          <TouchableOpacity style={styles.button} onPress={enterLogin}>
            <LinearGradient colors={['#FF90D0', '#D31F93']} style={styles.gradient}>
              <Text style={styles.buttonText}>START</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {name && (
          <Animated.Text
            style={[
              styles.greeting,
              {
                opacity: fadeScale,
                transform: [{ scale: fadeScale }],
                marginTop: 20,
              }
            ]}
          >
            Welcome, {name}!
          </Animated.Text>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  title: { 
    fontSize: 46, 
    color: '#D5F8FF',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    marginBottom: 10,
    fontFamily: 'Pacifico_400Regular',
  },
  subtitle: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 40,
    fontStyle: 'italic',
    opacity: 0.9,
    fontFamily: 'Poppins_400Regular',
  },
  button: {
    width: 180,
    height: 55,
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 8,
    marginTop: -30,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {  
    color: '#fff',
    fontSize: 22,
    letterSpacing: 2,
    fontFamily: 'Poppins_600SemiBold',
  },
  greeting: {
    fontSize: 22,
    color: '#fff',
    fontFamily: 'Poppins_600SemiBold',
  },
  logo: {
    height: 350,
    width: 350,
    resizeMode: 'contain',
    marginTop: 20,
  },
});

export default HomeScreen;
