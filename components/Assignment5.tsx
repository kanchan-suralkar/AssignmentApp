import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
  Linking,
  Platform,
} from "react-native";

const API_KEY = "67cddabff31162a76634a98aecdd3423"; // Your OpenWeatherMap API key

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();

      if (response.ok) {
        setWeather(data);
      } else {
        setError(data.message || "City not found");
      }
    } catch (err) {
      setError("Failed to fetch data. Check your internet connection.");
    } finally {
      setLoading(false);
    }
  };

  // Open city location in device map app
  const openLocationInMap = (lat: number, lon: number, label: string) => {
    console.log({lat,lon,label})
    const url = Platform.select({
      ios: `maps:0,0?q=${label}@${lat},${lon}`,
      android: `geo:0,0?q=${lat},${lon}(${label})`,
    }) ?? `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🌤 Weather App</Text>

      {/* Input + Search */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.input}
          placeholder="Enter city"
          value={city}
          onChangeText={setCity}
        />
        <TouchableOpacity style={styles.button} onPress={getWeather}>
          <Text style={styles.buttonText}>🔍</Text>
        </TouchableOpacity>
      </View>

      {/* Loading */}
      {loading && (
        <ActivityIndicator size="large" color="blue" style={{ marginTop: 20 }} />
      )}

      {/* Error */}
      {error ? <Text style={styles.error}>{error}</Text> : null}

      {/* Weather Info */}
      {weather && (
        <View style={styles.card}>
          <Text style={styles.city}>📍 City: {weather.name}</Text>
          <Text style={styles.info}>🌡 Temperature: {weather.main.temp}°C</Text>
          <Text style={styles.info}>💧 Humidity: {weather.main.humidity}%</Text>
          <Text style={styles.info}>
            ☁ Condition: {weather.weather[0].description}
          </Text>
          <Image
            style={{ width: 100, height: 100, marginTop: 10 }}
            source={{
              uri: `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`,
            }}
          />

          {/* Open Map Button */}
          <TouchableOpacity
            style={[styles.button, { marginTop: 15, backgroundColor: "#28a745" }]}
            onPress={() =>
              
              openLocationInMap(weather.coord.lat, weather.coord.lon, weather.name)
            }
          >
            <Text style={styles.buttonText}>Show Location on Map</Text>
          </TouchableOpacity>
          </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "flex-start",
    backgroundColor: "#c0f3f0ff",
  },
  title: {
    fontSize: 40,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 50,
    marginBottom: 30,
  },
  searchRow: {
    flexDirection: "row",
    marginBottom: 25,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 18,
    backgroundColor: "#fff",
  },
  button: {
    marginLeft: 10,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 15,
    justifyContent: "center",
  },
  buttonText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },
  card: {
    backgroundColor: "#fff",
    padding: 25,
    borderRadius: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    marginTop: 25,
  },
  city: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
  },
  info: {
    fontSize: 20,
    marginVertical: 4,
  },
  error: {
    color: "red",
    textAlign: "center",
    marginVertical: 12,
    fontSize: 18,
  },
});
