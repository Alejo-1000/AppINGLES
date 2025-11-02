import { useState, useCallback, useRef } from 'react';
import { View, Image, Text, TouchableOpacity, TextInput, StyleSheet, Modal, Animated, Easing, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Notifications from 'expo-notifications';
import { Ionicons } from '@expo/vector-icons';

// 🔔 Configuración global de notificaciones
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

function LoginApp({ navigation }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [showNotifyModal, setShowNotifyModal] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useFocusEffect(
    useCallback(() => {
      setName('');
      setAge('');
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      fadeAnim.setValue(0);
      slideAnim.setValue(50);
      scaleAnim.setValue(0.5);

      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          easing: Easing.out(Easing.exp),
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 5,
          tension: 90,
          useNativeDriver: true,
        }),
      ]).start();
    }, [])
  );

  // 🔔 Programar notificación diaria con modal bonito
  const scheduleDailyNotification = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      setModalMessage('Por favor permite las notificaciones para recibir recordatorios 📱');
      setShowModal(true);
      return;
    }

    await Notifications.cancelAllScheduledNotificationsAsync();

    await Notifications.scheduleNotificationAsync({
      content: {
        title: '📚 ¡Hora de practicar!',
        body: 'Tu progreso te espera. Ven y mejora tu inglés un poco más hoy.',
      },
      trigger: {
        seconds: 60 * 60 * 24, // cada 24 horas
        repeats: true,
      },
    });

    setShowNotifyModal(true);
  };

  // 🔹 Validación de datos y navegación
  const enterLogin = () => {
    if (name && age) {
      const numericAge = parseInt(age, 10);
      if (!isNaN(numericAge)) {
        if (numericAge <= 0) {
          setModalMessage('La edad no puede ser negativa.');
          setShowModal(true);
        } else if (numericAge >= 70) {
          setModalMessage(' La edad no puede ser igual o mayor a 70.');
          setShowModal(true);
        } else if (numericAge > 10) {
          navigation.navigate('Registro', { name, age });
        } else {
          navigation.navigate('Home', { name, age });
        }
      } else {
        setModalMessage(' Por favor ingrese una edad válida.');
        setShowModal(true);
      }
    } else {
      setModalMessage('Error: Por favor ingrese todos los campos.');
      setShowModal(true);
    }
  };

  return (
    <LinearGradient colors={['#E0F2FE', '#7DBFDE']} style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* 🔔 Botón de notificación ahora dentro del ScrollView */}
        <View style={styles.notificationContainer}>
          <TouchableOpacity
            onPress={scheduleDailyNotification}
            activeOpacity={0.7}
            style={styles.bellButton}
          >
            <Ionicons name="notifications" size={35} color="pink" />
          </TouchableOpacity>
        </View>

        <Animated.Text
          style={[
            styles.headerLabel,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          Your journey to fluency starts here
        </Animated.Text>

        <Image style={styles.logo} source={require('../assets/Logo_Panda.png')} />

        <Animated.View style={{ width: '100%', alignItems: 'center', transform: [{ translateY: slideAnim }] }}>
          <TextInput
            style={styles.input}
            placeholder="Name"
            value={name}
            onChangeText={setName}
          />
          <TextInput
            style={styles.input}
            placeholder="Age"
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />
        </Animated.View>

        <Animated.View style={{ width: '100%', alignItems: 'center', transform: [{ scale: scaleAnim }] }}>
          <TouchableOpacity style={styles.button} onPress={enterLogin}>
            <LinearGradient colors={['#F474C6', '#C10F81']} style={styles.gradient}>
              <Text style={styles.buttonText}>Enter</Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      {/* Modal de advertencia general */}
      <Modal transparent animationType="fade" visible={showModal} onRequestClose={() => setShowModal(false)}>
        <View style={styles.overlay}>
          <LinearGradient colors={['#E55FFB', '#B40EE8']} style={styles.modalBox}>
            <Text style={styles.modalTitle}>⚠️ Atención</Text>
            <Text style={styles.modalText}>{modalMessage}</Text>
            <TouchableOpacity onPress={() => setShowModal(false)} style={styles.modalButton}>
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Modal>

      {/* Modal bonito para la notificación */}
      <Modal transparent animationType="fade" visible={showNotifyModal} onRequestClose={() => setShowNotifyModal(false)}>
        <View style={styles.overlay}>
          <LinearGradient colors={['#A78BFA', '#C084FC', '#7C3AED']} style={styles.notifyBox}>
            <Ionicons name="notifications" size={50} color="#fff" style={{ marginBottom: 15 }} />
            <Text style={styles.notifyTitle}>¡Listo! 🔔</Text>
            <Text style={styles.notifyText}>
              Te recordaremos cada día practicar y seguir mejorando. ¡Tu inglés va por buen camino!
            </Text>
            <TouchableOpacity onPress={() => setShowNotifyModal(false)} style={styles.modalButton}>
              <Text style={styles.modalButtonText}>Entendido</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </Modal>
    </LinearGradient>
  );
}

export default LoginApp;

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
  // 🔔 Ajustado: ahora es parte del ScrollView y pegado a la derecha
  notificationContainer: {
    width: '100%',
    alignItems: 'flex-end',
    marginTop: -30,
    paddingRight: -70,
  },
  bellButton: {
  backgroundColor: 'transparent', // antes era '#fff'
  borderRadius: 25,
  padding: 10,
  shadowColor: 'transparent',
  shadowOpacity: 0.15, // sombra más sutil para fondo transparente
  shadowOffset: { width: 0, height: 3 },
  shadowRadius: 4,
  elevation: 4,
  },
  headerLabel: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E3A8A',
    marginBottom: 15,
    textAlign: 'center',
    marginTop: -10,
  },
  input: {
    width: '90%',
    height: 45,
    backgroundColor: '#FFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#D8B4FE',
    paddingHorizontal: 12,
    marginBottom: 15,
    fontSize: 16,
  },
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
  gradient: {
    paddingVertical: 14,
    alignItems: 'center',
    borderRadius: 25,
  },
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
  modalButtonText: {
    color: '#7C3AED',
    fontSize: 16,
    fontWeight: 'bold',
  },
  notifyBox: {
    width: 300,
    borderRadius: 25,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  notifyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  notifyText: {
    fontSize: 16,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 20,
  },
  logo: {
    height: 350,
    width: 350,
    resizeMode: 'contain',
    marginTop: 10,
  },
});
