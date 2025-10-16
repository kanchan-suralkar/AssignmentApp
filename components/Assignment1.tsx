import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, StatusBar } from 'react-native';

export default function Assignment1() {
  const [message, setMessage] = useState(
    'Hello, Splendid Infosystems! Welcome to React Native 🚀'
  );

  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80',
      }}
      style={styles.background}
    >
      {/* Status Bar */}
      <StatusBar barStyle="light-content" backgroundColor="#ff6f61" />

      <View style={styles.overlay}>
        {/* Header Text */}
        <Text style={styles.headerText}>🚀 Hello World App</Text>

        {/* Center Content */}
        <View style={styles.content}>
          <Text style={styles.text}>{message}</Text>

          {message !== 'You clicked me!' && (
            <TouchableOpacity
              style={styles.button}
              onPress={() => setMessage('You clicked me!')}
            >
              <Text style={styles.buttonText}>Click Me</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  overlay: {
    flex: 1,
    paddingTop: StatusBar.currentHeight || 40, // space for status bar
    paddingHorizontal: 20,
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    marginBottom: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: 'black',
  },
  button: {
    backgroundColor: 'blue',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
});
