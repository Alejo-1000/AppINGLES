import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import * as Speech from 'expo-speech';

export default function VocabularyAlto() {

  const speakText = () => {
    const text = "Hello, can you help me?";
    Speech.speak(text, { language: "en-US" });
  };
  const speakTexto = () => {
    const text = "Good Morning";
    Speech.speak(text, { language: "en-US" });
  };
  const escucharTexto = () => {
    const text = "How are you?";
    Speech.speak(text, { language: "en-US" });
  };
  const escucharTexto2 = () => {
    const text = "Nice to meet you";
    Speech.speak(text, { language: "en-US"});
  };
  const escucharTexto3 = () => {
    const text = "My name is";
    Speech.speak(text, {language: "en-US"});
  };
  const escucharTexto4 = () => {
    const text  = "Good bye";
    Speech.speak(text, {language: "en-US"});
  }
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        
        <View style={styles.card}>
          <Text style={styles.title}>Hello, can you help me?</Text>
          <TouchableOpacity style={styles.btnEscuchar} onPress={speakText}>
            <Text style={styles.btnText}>🔊 Listen</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text style={styles.titulo}>Good Morning</Text>
          <TouchableOpacity style={styles.btnListen} onPress={speakTexto}>
            <Text style={styles.btnTexto}>🔊 Listen</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content1}>
          <Text style={styles.subtitle}>How are you?</Text>
          <TouchableOpacity style={styles.btnListen1} onPress={escucharTexto}>
            <Text style={styles.btnText1}>🔊 Listen</Text>
          </TouchableOpacity>
        </View>   

        <View style={styles.content2}>
          <Text style={styles.subtitle2}>Nice to meet you</Text>
          <TouchableOpacity style={styles.btnListen2} onPress={escucharTexto2}>
           <Text style={styles.btnText2}>🔊 Listen</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content3}>
          <Text style={styles.subtittle3}>My name is</Text>
          <TouchableOpacity style={styles.btnListen3} onPress={escucharTexto3}>
            <Text style={styles.btnText3}>🔊 Listen</Text>
          </TouchableOpacity>
        </View>
       
       <View style={styles.content4}>
         <Text style={styles.subtittle4}>Good bye</Text>
         <TouchableOpacity style={styles.btnListen4} onPress={escucharTexto4}>
          <Text style={styles.btnText4}>🔊 Listen</Text>
         </TouchableOpacity>
      </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#fff',
  },
  container: {
    alignItems: 'center',
    width: '100%',
  },
  card: {
    backgroundColor: '#E0E7FF',
    width: '85%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1E3A8A',
    textAlign: 'center',
  },
  btnEscuchar: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  btnText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  content: {
    backgroundColor: '#E0E7FF',
    width: '85%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1E3A8A',
    textAlign: 'center',
  },
  btnListen: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  btnTexto: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  content1: {
    backgroundColor: '#E0E7FF',
    width: '85%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1E3A8A',
    textAlign: 'center',
  },
  btnListen1: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  btnText1: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  content2:{
    backgroundColor: '#E0E7FF',
    width: '85%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  subtitle2:{
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1E3A8A',
    textAlign: 'center',
  },
  btnListen2:{
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  btnText2:{
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  content3: {
    backgroundColor: '#E0E7FF',
    width: '85%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  subtittle3: {
     fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1E3A8A',
    textAlign: 'center',
  },
  btnListen3: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  btnText3: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  },
  content4: {
    backgroundColor: '#E0E7FF',
    width: '85%',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 5,
  },
  subtittle4: {
     fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#1E3A8A',
    textAlign: 'center',
  },
  btnListen4: {
    backgroundColor: '#4F46E5',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  btnText4: {
     fontSize: 18,
    color: '#fff',
    fontWeight: '600',
  }
});
