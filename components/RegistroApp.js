import React, { useState, useCallback, useEffect, useRef } from 'react';
import {View,Text,Image, TouchableOpacity,TextInput,StyleSheet,Modal,Animated,Easing,ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';

function RegistroApp({ navigation, route }) {
  const { name } = route.params || {};

  const [mail, setMail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 850,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 850,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 4,
        tension: 90,
        useNativeDriver: true,
      }),
    ]).start();
  }, );

  useFocusEffect(
    useCallback(() => {
      setMail('');
      setPassword('');
    }, [])
  );

  const enterRegister = async () => {
  if (!mail || !password) {
    setShowModal(true);
    return;
  }

  // Validación del correo @gmail.com
  const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

  if (!gmailRegex.test(mail)) {
    setShowErrorModal(true);
    return;
  }

  const usersJSON = await AsyncStorage.getItem('users');
  const users = usersJSON ? JSON.parse(usersJSON) : {};

  if (users[mail]) {
    if (users[mail] !== password) {
      setShowErrorModal(true);
      return;
    }
  } else {
    users[mail] = password;
    await AsyncStorage.setItem('users', JSON.stringify(users));
  }

  setMail('');
  setPassword('');
  navigation.navigate('Inicio', { mail, name });
};


  const resetPassword = () => {
    if (!mail) {
      setShowModal(true);
      return;
    }
    navigation.navigate('Password', { mail });
  };

  return (
    <LinearGradient colors={['#E0F2FE', '#7DBFDE']} style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <Animated.Text
          style={[
            styles.headerLabel,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}>
          Register Young
        </Animated.Text>

        {name && (
          <Animated.Text
            style={[
              styles.greeting,
              { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
            ]}>
            Hello {name}! Please register below 👇
          </Animated.Text>
        )}

        <Animated.View
          style={{
            width: '100%',
            alignItems: 'center',
            transform: [{ translateY: slideAnim }],
          }}>
           
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={mail}
            onChangeText={setMail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <View style={styles.passwordWrapper}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeButton}>
              <Ionicons
                name={showPassword ? 'eye' : 'eye-off'}
                size={22}
                color="#7C3AED"
              />
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={resetPassword}
            style={{ marginBottom: 10 }}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </TouchableOpacity>
        </Animated.View>

        <Animated.View
          style={{
            width: '100%',
            alignItems: 'center',
            transform: [{ scale: scaleAnim }],
          }}>
          <TouchableOpacity style={styles.button} onPress={enterRegister}>
            <LinearGradient
              colors={['#C33AED', '#7C3AED']}
              style={styles.gradient}>
              <Text style={styles.buttonText}>START</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      {/* Modal campos vacíos */}
      <Modal
        transparent
        animationType="fade"
        visible={showModal}
        onRequestClose={() => setShowModal(false)}>
        <View style={styles.overlay}>
          <LinearGradient
            colors={['#C084FC', '#7C3AED']}
            style={styles.modalBox}>
            <Text style={styles.modalTitle}>⚠️ Attention</Text>
            <Text style={styles.modalText}>
              Please enter your email and password.
            </Text>
            <TouchableOpacity
              onPress={() => setShowModal(false)}
              style={styles.modalButton}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Modal>

      {/* Modal error contraseña */}
      <Modal
        transparent
        animationType="fade"
        visible={showErrorModal}
        onRequestClose={() => setShowErrorModal(false)}>
        <View style={styles.overlay}>
          <LinearGradient
            colors={['#F87171', '#DC2626']}
            style={styles.modalBox}>
            <Text style={styles.modalTitle}>❌ Error</Text>
            <Text style={styles.modalText}>
              Incorrect password for this email. Please try again.
            </Text>
            <TouchableOpacity
              onPress={() => setShowErrorModal(false)}
              style={styles.modalButton}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Modal>

      {/* Modal olvidar contraseña */}
      <Modal
        transparent
        animationType="fade"
        visible={showForgotModal}
        onRequestClose={() => setShowForgotModal(false)}>
        <View style={styles.overlay}>
          <LinearGradient
            colors={['#C084FC', '#7C3AED']}
            style={styles.modalBox}>
            <Text style={styles.modalTitle}>ℹ️ Password Reset</Text>
            <Text style={styles.modalText}>
              Your password has been cleared. Please enter a new one next time.
            </Text>
            <TouchableOpacity
              onPress={() => setShowForgotModal(false)}
              style={styles.modalButton}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Modal>
    </LinearGradient>
  );
}

export default RegistroApp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  headerLabel: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 15,
    textAlign: 'center',
    marginTop: -70,
  },
  greeting: { fontSize: 16, color: '#1E3A8A', marginBottom: 10 },
  forgotText: {
    color: '#1E3A8A',
    textDecorationLine: 'underline',
    fontSize: 14,
  },
  input: {
    width: '90%',
    height: 45,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D8B4FE',
    paddingHorizontal: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  passwordWrapper: { flexDirection: 'row', alignItems: 'center', width: '90%' },
  eyeButton: { position: 'absolute', right: 15 },
  button: {
    width: '90%',
    marginVertical: 8,
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 7 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 5,
  },
  gradient: { paddingVertical: 14, alignItems: 'center', borderRadius: 15 },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: 280,
    borderRadius: 20,
    padding: 25,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  modalButton: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 25,
  },
  modalButtonText: { color: '#7C3AED', fontSize: 16, fontWeight: 'bold' },


});
