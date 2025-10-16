import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  ImageBackground,
} from "react-native";

interface Task {
  id: string;
  text: string;
  done: boolean;
}

// List of background URLs
const backgrounds = [
  "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=1400&q=80",
];

const Assignment3 = () => {
  const [taskText, setTaskText] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  // Pick a random background on render
  const bg = backgrounds[Math.floor(Math.random() * backgrounds.length)];

  const addTask = () => {
    if (!taskText.trim()) {
      Alert.alert("Error", "Please enter a task");
      return;
    }
    const newTask: Task = {
      id: Date.now().toString(),
      text: taskText,
      done: false,
    };
    setTasks([...tasks, newTask]);
    setTaskText("");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const renderItem = ({ item }: { item: Task }) => (
    <TouchableOpacity
      style={[styles.taskContainer, item.done && styles.taskDoneContainer]}
      onPress={() => toggleTask(item.id)}
      onLongPress={() => deleteTask(item.id)}
    >
      <View style={styles.taskRow}>
        <Text style={[styles.taskText, item.done && styles.doneText]}>
          {item.text}
        </Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: item.done ? "#28a745" : "#ff9800" },
          ]}
        >
          <Text style={styles.statusText}>
            {item.done ? "✔️ Done" : "⏳ Pending"}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ImageBackground source={{ uri: bg }} style={styles.background}>
      <View style={styles.overlay}>
        {/* App Name */}
        <Text style={styles.headerName}>📋 Todo App</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter task here..."
            placeholderTextColor="#888"
            value={taskText}
            onChangeText={setTaskText}
          />
          <TouchableOpacity style={styles.addButton} onPress={addTask}>
            <Text style={styles.addButtonText}>Add Task</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 30 }}
        />
      </View>
    </ImageBackground>
  );
};

export default Assignment3;

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  headerName: {
    fontSize: 35,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    marginBottom: 50,
    textShadowColor: "#000",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    marginTop:30,
  },
  inputContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderWidth: 2,
    borderColor: "#b0c4de",
    borderRadius: 12,
    paddingHorizontal: 22,
    fontSize: 22,
    height: 60,
    backgroundColor: "#fff",
    elevation: 3,
  },
  addButton: {
    marginLeft: 10,
    backgroundColor: "#007bff",
    width: 100,
    height: 60,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  taskContainer: {
    padding: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
    elevation: 4,
  },
  taskDoneContainer: {
    backgroundColor: "#d1e7dd",
  },
  taskRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskText: {
    fontSize: 20,
    fontWeight: "500",
    flex: 1,
  },
  doneText: {
    textDecorationLine: "line-through",
    color: "#555",
    fontStyle: "italic",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
