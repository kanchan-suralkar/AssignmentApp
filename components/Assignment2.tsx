import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const Assignment2 = () => {
  const [count, setCount] = useState(0);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);

  return (
    <View style={styles.container}>
      {/* Header Text at Top */}
      <Text style={styles.headerText}>🧮 Counter App</Text>

      {/* Counter Card Centered */}
      <View style={styles.centerWrapper}>
        <View style={styles.card}>
          <View style={styles.counterContainer}>
            <TouchableOpacity style={styles.button} onPress={decrement}>
              <Text style={styles.buttonText}>-</Text>
            </TouchableOpacity>

            <Text style={styles.countText}>{count}</Text>

            <TouchableOpacity style={styles.button} onPress={increment}>
              <Text style={styles.buttonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Assignment2;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e6f0ff",
    padding: 20,
    alignItems: "center",
  },
  headerText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#4a90e2",
    textAlign: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  centerWrapper: {
    flex: 1,
    justifyContent: "center", // centers the card vertically
    alignItems: "center",
    width: "100%",
  },
  card: {
    backgroundColor: "#fff",
    width: "80%",
    borderRadius: 30,
    padding: 30,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5,
  },
  counterContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#4a90e2",
    width: 90,
    height: 90,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 50,
    fontWeight: "bold",
  },
  countText: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#333",
    minWidth: 70,
    textAlign: "center",
  },
});
