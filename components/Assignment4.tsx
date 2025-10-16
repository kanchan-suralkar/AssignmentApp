// Assignment4.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  ImageBackground,
  ScrollView,
} from "react-native";

type Screen = "home" | "quiz" | "result";

interface Question {
  question: string;
  options: string[];
  answer: string;
}

const API_URL = "https://opentdb.com/api.php?amount=5&type=multiple";
const BACKGROUND_URL =
  "https://singlecolorimage.com/get/301934/800x600";
const Assignment4: React.FC = () => {
  const [screen, setScreen] = useState<Screen>("home");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answeredOptions, setAnsweredOptions] = useState<
    { wrongClicked: string[]; correctShown: boolean; locked: boolean }[]
  >([]);
  const [score, setScore] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      const formattedQuestions: Question[] = data.results.map((q: any) => {
        const allOptions = [...q.incorrect_answers];
        const randomIndex = Math.floor(Math.random() * (allOptions.length + 1));
        allOptions.splice(randomIndex, 0, q.correct_answer);
        return {
          question: q.question,
          options: allOptions,
          answer: q.correct_answer,
        };
      });
      setQuestions(formattedQuestions);
      setAnsweredOptions(
        formattedQuestions.map(() => ({
          wrongClicked: [],
          correctShown: false,
          locked: false,
        }))
      );
      setScore(0);
      setCurrentIndex(0);
    } catch (error) {
      console.error("Failed to fetch questions", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClickOption = (option: string) => {
    setAnsweredOptions((prev) => {
      const newState = [...prev];
      const qState = { ...newState[currentIndex] };

      if (qState.locked) return prev;

      if (option === questions[currentIndex].answer) {
        qState.correctShown = true;
        setScore((prev) => prev + 1); // Increment score immediately
      } else {
        if (!qState.wrongClicked.includes(option)) {
          qState.wrongClicked.push(option);
        }
        qState.correctShown = true;
      }

      qState.locked = true;
      newState[currentIndex] = qState;
      return newState;
    });
  };

  const restartQuiz = () => {
    fetchQuestions();
    setScreen("quiz");
  };

  const AppName = () => <Text style={styles.appName}>Quiz App</Text>;

  // ---------------- SCREENS ----------------
  const renderHome = () => (
    <ImageBackground source={{ uri: BACKGROUND_URL }} style={styles.bgImage}>
      <View style={styles.overlay}>
        <AppName />
        <View style={styles.content}>
          <Text style={styles.welcome}>Welcome to Quiz</Text>
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => {
              fetchQuestions();
              setScreen("quiz");
            }}
          >
            <Text style={styles.buttonText}>Start Quiz</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );

  const getOptionStyle = (option: string, questionIndex: number) => {
    const qState = answeredOptions[questionIndex];
    if (!qState) return styles.optionButton;

    const correctAnswer = questions[questionIndex].answer;

    if (qState.correctShown) {
      if (option === correctAnswer) return styles.correctOption;
      if (qState.wrongClicked.includes(option)) return styles.wrongOption;
    }

    return styles.optionButton;
  };

  const renderProgressBar = () => (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 15 }}>
      {questions.map((_, idx) => {
        const answered =
          answeredOptions[idx]?.correctShown || answeredOptions[idx]?.wrongClicked.length > 0;
        return (
          <TouchableOpacity
            key={idx}
            style={[
              styles.progressCircle,
              answered ? { backgroundColor: "green" } : { backgroundColor: "#ccc" },
              idx === currentIndex && { borderWidth: 2, borderColor: "#fff" },
            ]}
            onPress={() => setCurrentIndex(idx)}
          >
            <Text style={styles.progressText}>{idx + 1}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );

  const renderQuiz = () => {
    if (loading) {
      return (
        <ImageBackground source={{ uri: BACKGROUND_URL }} style={styles.bgImage}>
          <View style={styles.overlay}>
            <AppName />
            <View style={styles.loaderContainer}>
              <ActivityIndicator size={90} color="#fff" />
              <Text style={styles.loaderText}>Loading Questions...</Text>
            </View>
          </View>
        </ImageBackground>
      );
    }

    const currentQuestion = questions[currentIndex];

    return (
      <ImageBackground source={{ uri: BACKGROUND_URL }} style={styles.bgImage}>
        <View style={styles.overlay}>
          <AppName />
          {renderProgressBar()}
          <Text style={styles.question}>
            Q{currentIndex + 1}: {decodeURIComponent(currentQuestion?.question)}
          </Text>

          <FlatList
            data={currentQuestion?.options}
            keyExtractor={(_, idx) => idx.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={getOptionStyle(item, currentIndex)}
                onPress={() => handleClickOption(item)}
                disabled={answeredOptions[currentIndex]?.locked}
              >
                <Text style={styles.optionText}>{decodeURIComponent(item)}</Text>
              </TouchableOpacity>
            )}
          />

          <View style={styles.navButtons}>
            <TouchableOpacity
              style={[styles.navButton, currentIndex === 0 && { backgroundColor: "#ccc" }]}
              onPress={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)}
              disabled={currentIndex === 0}
            >
              <Text style={styles.buttonText}>Previous</Text>
            </TouchableOpacity>

            {currentIndex + 1 < questions.length ? (
              <TouchableOpacity
                style={styles.navButton}
                onPress={() => setCurrentIndex(currentIndex + 1)}
              >
                <Text style={styles.buttonText}>Next</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                style={styles.navButton}
                onPress={() => setScreen("result")}
              >
                <Text style={styles.buttonText}>Submit</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ImageBackground>
    );
  };

  const renderResult = () => (
    <ImageBackground source={{ uri: BACKGROUND_URL }} style={styles.bgImage}>
      <View style={styles.overlay}>
        <AppName />
        <View style={styles.content}>
          <Text style={styles.resultTitle}>
            🎯 Your Score: {score}/{questions.length}
          </Text>
          {score === questions.length && (
            <Text style={[styles.resultTitle, { color: "#ffd700", fontSize: 26 }]}>
              🎉 Congratulation! You Won! 🎉
            </Text>
          )}
          <TouchableOpacity style={styles.startButton} onPress={restartQuiz}>
            <Text style={styles.buttonText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );

  if (screen === "home") return renderHome();
  if (screen === "quiz") return renderQuiz();
  if (screen === "result") return renderResult();

  return null;
};

export default Assignment4;

const styles = StyleSheet.create({
  bgImage: { flex: 1, resizeMode: "cover" },
  overlay: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", padding: 20 },
  content: { flex: 1, justifyContent: "center", alignItems: "center" },
  appName: { fontSize: 35, fontWeight: "bold", color: "#fff", textAlign: "center", marginTop: 40, marginBottom: 20 },
  welcome: { fontSize: 25, marginBottom: 20, color: "yellow" },
  question: { fontSize: 25, fontWeight: "600", marginBottom: 20, color: "white" },
  startButton: { backgroundColor: "#FF6B6B", paddingVertical: 14, paddingHorizontal: 30, borderRadius: 10, marginTop: 10 },
  loaderContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loaderText: { marginTop: 10, fontSize: 19, color: "#fff", textAlign: "center" },
  navButtons: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  navButton: { backgroundColor: "#4E89FF", paddingVertical: 14, paddingHorizontal: 30, borderRadius: 10 },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  optionButton: { backgroundColor: "rgba(219, 230, 200, 0.9)", borderWidth: 1, borderColor: "#ccc", paddingVertical: 12, paddingHorizontal: 10, borderRadius: 10, marginBottom: 10 },
  correctOption: { backgroundColor: "#23d41d", borderColor: "#4E89FF", paddingVertical: 12, paddingHorizontal: 10, borderRadius: 10, marginBottom: 10 },
  wrongOption: { backgroundColor: "#ff4d4d", borderColor: "#4E89FF", paddingVertical: 12, paddingHorizontal: 10, borderRadius: 10, marginBottom: 10 },
  optionText: { fontSize: 20, textAlign: "center", color: "#333" },
  resultTitle: { fontSize: 32, fontWeight: "600", marginBottom: 20, color: "#fff", textAlign: "center" },
  winnerText: { fontSize: 36, fontWeight: "bold", color: "#ffd700", textAlign: "center", marginBottom: 20 },
  progressCircle: { width: 35, height: 35, borderRadius: 35 / 2, justifyContent: "center", alignItems: "center", marginRight: 8 },
  progressText: { color: "#fff", fontWeight: "bold" },
});
