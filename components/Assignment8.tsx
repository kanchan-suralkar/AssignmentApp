import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Animated,
} from "react-native";

interface Message {
  id: number;
  text: string;
  sender: "me" | "friend";
  time: string;
}

export default function Assignment8() {
  const scrollViewRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hi 👋", sender: "me", time: "10:00 AM" },
    { id: 2, text: "Hello!", sender: "friend", time: "10:01 AM" },
    { id: 3, text: "How are you?", sender: "me", time: "10:02 AM" },
    { id: 4, text: "I’m fine 👍", sender: "friend", time: "10:03 AM" },
  ]);

  const [inputText, setInputText] = useState("");

  // ---------- Send Message ----------
  const handleSend = () => {
    if (inputText.trim() === "") return;

    const newMessage: Message = {
      id: Date.now(),
      text: inputText,
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText("");

    // Optional friend reply
    setTimeout(() => {
      const reply: Message = {
        id: Date.now() + 1,
        text: "👍",
        sender: "friend",
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, reply]);
    }, 1200);
  };

  // ---------- Delete Message ----------
  const handleDelete = (id: number) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar backgroundColor="#075E54" barStyle="light-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>💬 Chat UI Clone</Text>
      </View>

      {/* Chat Messages */}
      <ScrollView
        style={styles.chatContainer}
        ref={scrollViewRef}
        onContentSizeChange={() =>
          scrollViewRef.current?.scrollToEnd({ animated: true })
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {messages.map((msg) => (
          <TouchableOpacity
            key={msg.id}
            activeOpacity={0.8}
            onLongPress={() => handleDelete(msg.id)}
            style={[
              styles.messageRow,
              msg.sender === "me" ? styles.myRow : styles.friendRow,
            ]}
          >
            <Animated.View
              style={[
                styles.messageBubble,
                msg.sender === "me"
                  ? styles.myMessage
                  : styles.friendMessage,
              ]}
            >
              <Text style={styles.messageText}>{msg.text}</Text>
              <Text style={styles.timeText}>{msg.time}</Text>
            </Animated.View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Input */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type a message"
          placeholderTextColor="#aaa"
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#ECE5DD" },
  header: {
    backgroundColor: "#075E54",
    paddingVertical: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  headerText: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  chatContainer: { flex: 1, paddingHorizontal: 12 },

  messageRow: { marginVertical: 6 },
  myRow: { alignItems: "flex-end" },
  friendRow: { alignItems: "flex-start" },

  messageBubble: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    maxWidth: "75%",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  myMessage: { backgroundColor: "#DCF8C6", borderBottomRightRadius: 0 },
  friendMessage: { backgroundColor: "#fff", borderBottomLeftRadius: 0 },

  messageText: { fontSize: 20, color: "#000" },
  timeText: { fontSize: 11, color: "#555", textAlign: "right", marginTop: 4 },

  inputContainer: {
    position: "absolute",
    bottom: 0,
    flexDirection: "row",
    width: "100%",
    backgroundColor: "#9ff0a9ff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderColor: "#ddd",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: -2 },
    elevation: 5,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 25,
    paddingHorizontal: 22,
    height: 55,
    fontSize: 22,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  sendButton: {
    marginLeft: 10,
    backgroundColor: "#1b5831ff",
    width: 55,
    height: 55,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
  },
  sendText: {
    color: "#e6dfdfff",
    fontSize: 30,
    fontWeight: "bold",
    transform: [{ rotate: "-15deg" }],
  },
});
