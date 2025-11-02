import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

function ResetPasswordApp({ route, navigation }) {
  const { mail } = route.params || {};
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const saveNewPassword = async () => {
    if (!newPassword) {
      Alert.alert('⚠️ Error', 'Please enter a new password.');
      return;
    }

    const usersJSON = await AsyncStorage.getItem('users');
    const users = usersJSON ? JSON.parse(usersJSON) : {};

    // Guardar nueva contraseña
    users[mail] = newPassword;
    await AsyncStorage.setItem('users', JSON.stringify(users));

    Alert.alert('✅ Success', 'Your password has been updated.');
    navigation.goBack();
  };

  return (
    <LinearGradient colors={['#E0F2FE', '#7DBFDE']} style={styles.container}>
      <Text style={styles.label}>Reset password for:</Text>
      <Text style={styles.email}>{mail}</Text>

      <View style={styles.passwordWrapper}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="New Password"
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry={!showPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
          <Ionicons name={showPassword ? "eye" : "eye-off"} size={22} color="#7C3AED" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={saveNewPassword}>
        <LinearGradient colors={['#C33AED', '#7C3AED']} style={styles.gradient}>
          <Text style={styles.buttonText}>Save</Text>
        </LinearGradient>
      </TouchableOpacity>
    </LinearGradient>
  );
}

export default ResetPasswordApp;

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20 
  },

  label: { 
    fontSize: 18, 
    color: '#1E3A8A', 
    marginBottom: 5 
  },

  email: { 
    fontSize: 16, 
    color: '#7C3AED', 
    marginBottom: 15 
  },

  passwordWrapper: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    width: '90%', 
    marginBottom: 15 
  },

  eyeButton: { 
    position: 'absolute', 
    right: 15 
  },

  input: { 
    width: '100%', 
    height: 45, 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    borderWidth: 1, 
    borderColor: '#D8B4FE', 
    paddingHorizontal: 12, 
    fontSize: 16 
  },

  button: { 
    width: '90%', 
    marginVertical: 8, 
    borderRadius: 25, 
    overflow: 'hidden' 
  },

  gradient: { 
    paddingVertical: 14, 
    alignItems: 'center', 
    borderRadius: 15 
  },

  buttonText: { 
    color: '#fff', 
    fontSize: 20, 
    fontWeight: 'bold' 
  },
});
