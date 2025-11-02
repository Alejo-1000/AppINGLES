import React, { useRef, useEffect } from 'react';
import {  Text, TouchableOpacity, StyleSheet, Animated, Easing, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

function HomeScreen({ route, navigation }) {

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
    navigation.navigate("MainMenu");
  };

  return (
    <LinearGradient colors={['#A18CD1', '#FBC2EB']} style={styles.container}>
      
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
          <LinearGradient colors={['#FF6A88', '#B257FF']} style={styles.gradient}>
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
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center'
  },
  title: { 
    fontSize: 42, 
    fontWeight: '900',
    color: 'white',
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
    marginBottom: 10
  },
  subtitle: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 40,
    fontStyle: 'italic',
    opacity: 0.9,
  },
  button: {
    width: 180,
    height: 55,
    borderRadius: 30,
    overflow: 'hidden',
    elevation: 8,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {  
    color: '#fff',
    fontSize: 22,
    fontWeight: '900',
    letterSpacing: 2,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
  },
   logo: {
    height: 350,
    width: 350,
    resizeMode: 'contain',
    marginTop: 20,
  },
});

export default HomeScreen;
