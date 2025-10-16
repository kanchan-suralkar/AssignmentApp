// App.tsx
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  ScrollView,
  Animated,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from "@react-navigation/native-stack";

// Import your assignments
import Assignment1 from "./components/Assignment1";
import Assignment2 from "./components/Assignment2";
import Assignment3 from "./components/Assignment3";
import Assignment4 from "./components/Assignment4";
import Assignment5 from "./components/Assignment5";
import Assignment6, { Assignment6Details } from "./components/Assignment6";
import Assignment7 from "./components/Assignment7";
import Assignment8 from "./components/Assignment8";
import Assignment9 from "./components/Assignment9";

// Define navigation types
type RootStackParamList = {
  Home: undefined;
  Assignment1: undefined;
  Assignment2: undefined;
  Assignment3: undefined;
  Assignment4: undefined;
  Assignment5: undefined;
  Assignment6: undefined;
  Assignment6Details: { article: any };
  Assignment7: undefined;
  Assignment8: undefined;
  Assignment9: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type HomeProps = NativeStackScreenProps<RootStackParamList, "Home">;

const HomeScreen: React.FC<HomeProps> = ({ navigation }) => {
  const assignments = [
    "Assignment1",
    "Assignment2",
    "Assignment3",
    "Assignment4",
    "Assignment5",
    "Assignment6",
    "Assignment7",
    "Assignment8",
    "Assignment9",
  ];

  const colors = [
    "#007bff",
    "#28a745",
    "#ff9800",
    "skyblue",
    "#6f42c1",
    "#e91e63",
    "#00b894",
    "#00b85cff",
    "purple"
  ];

  // Fade animation using React Native's Animated API
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ImageBackground
      source={{
        uri: "https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=800&q=80",
      }}
      style={styles.background}
    >
      <View style={styles.overlay}>
        <Animated.Text style={[styles.title, { opacity: fadeAnim }]}>
          🚀 React Native Assignments
        </Animated.Text>

        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {assignments.map((assignment, idx) => (
            <Animated.View
              key={assignment}
              style={{
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [30, 0],
                    }),
                  },
                ],
              }}
            >
              <TouchableOpacity
                style={[styles.button, { backgroundColor: colors[idx] }]}
                onPress={() =>
                  navigation.navigate(
                    assignment as keyof Omit<
                      RootStackParamList,
                      "Assignment6Details" | "Home"
                    >
                  )
                }
              >
                <Text style={styles.buttonText}>Go to {assignment}</Text>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Assignment1" component={Assignment1} />
        <Stack.Screen name="Assignment2" component={Assignment2} />
        <Stack.Screen name="Assignment3" component={Assignment3} />
        <Stack.Screen name="Assignment4" component={Assignment4} />
        <Stack.Screen name="Assignment5" component={Assignment5} />
        <Stack.Screen name="Assignment6" component={Assignment6} />
        <Stack.Screen name="Assignment6Details" component={Assignment6Details} />
        <Stack.Screen name="Assignment7" component={Assignment7} />
          <Stack.Screen name="Assignment8" component={Assignment8} />
            <Stack.Screen name="Assignment9" component={Assignment9} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// Styles
const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  scrollContainer: {
    alignItems: "center",
    paddingBottom: 60,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginVertical: 40,
    color: "#fff",
    textAlign: "center",
  },
  button: {
    width: 280,
    paddingVertical: 15,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
  },
});
