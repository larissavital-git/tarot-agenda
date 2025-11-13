import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔮 Bem-vindo(a) ao Tarot Agenda 🔮</Text>
      <Text style={styles.subtitle}>Agende sua leitura e descubra o que as cartas revelam.</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/agendar')}
      >
        <Text style={styles.buttonText}>Agendar Atendimento</Text>
      </TouchableOpacity>

      <Text style={styles.instagram}>Instagram: @quiron_tarot</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 10,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    marginTop: 30,
    backgroundColor: '#A1CEDC',
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  instagram: {
    marginTop: 20,
    fontSize: 16,
    color: '#555',
  },
});
