import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  FlatList,
  Image,
  SafeAreaView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Camera, useCameraDevice, useCameraPermission } from "react-native-vision-camera";

const Assignment9: React.FC = () => {
  const cameraRef = useRef<Camera>(null);
  const [isFront, setIsFront] = useState(false);
  const [screen, setScreen] = useState<"camera" | "gallery">("camera");
  const [photos, setPhotos] = useState<string[]>([]);

  const device = useCameraDevice(isFront ? "front" : "back");
  const { hasPermission, requestPermission } = useCameraPermission();

  useEffect(() => {
    (async () => {
      if (!hasPermission) await requestPermission();
    })();
  }, [hasPermission]);

  useEffect(() => {
    if (screen === "gallery") loadPhotos();
  }, [screen]);

  const loadPhotos = async () => {
    const stored = await AsyncStorage.getItem("photos");
    if (stored) setPhotos(JSON.parse(stored));
  };

  const savePhotoPath = async (path: string) => {
    const stored = await AsyncStorage.getItem("photos");
    const all = stored ? JSON.parse(stored) : [];
    all.push(path);
    await AsyncStorage.setItem("photos", JSON.stringify(all));
  };

  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current?.takePhoto();
      if (photo) {
        await savePhotoPath(photo.path);
        Alert.alert("📸 Photo Captured!", `Saved at: ${photo.path}`);
      }
    } catch (error) {
      console.error("Error capturing photo:", error);
    }
  };

  if (device == null)
    return (
      <View style={styles.center}>
        <Text>Loading camera...</Text>
      </View>
    );

  if (!hasPermission)
    return (
      <View style={styles.center}>
        <Text>No camera permission granted</Text>
      </View>
    );

  // =====================
  // CAMERA SCREEN
  // =====================
  if (screen === "camera") {
    return (
      <View style={styles.container}>
        <Camera
          ref={cameraRef}
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={true}
          photo={true}
        />

        {/* Control Buttons */}
        <View style={styles.controls}>
          {/* Gallery Button */}
          <TouchableOpacity onPress={() => setScreen("gallery")} style={styles.iconButton}>
            <Text style={styles.iconText}>🖼️</Text>
          </TouchableOpacity>

          {/* Capture Circle */}
          <TouchableOpacity onPress={takePhoto} style={styles.captureOuter}>
            <View style={styles.captureInner} />
          </TouchableOpacity>

          {/* Flip Camera */}
          <TouchableOpacity onPress={() => setIsFront(!isFront)} style={styles.iconButton}>
            <Text style={styles.iconText}>🔄</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // =====================
  // GALLERY SCREEN
  // =====================
  return (
    <SafeAreaView style={styles.galleryContainer}>
      <Text style={styles.header}>My Gallery</Text>

      {photos.length === 0 ? (
        <View style={styles.center}>
          <Text>No photos yet 📷</Text>
        </View>
      ) : (
        <FlatList
          data={photos.reverse()}
          keyExtractor={(item, i) => i.toString()}
          numColumns={3}
          renderItem={({ item }) => (
            <Image source={{ uri: "file://" + item }} style={styles.photo} resizeMode="cover" />
          )}
        />
      )}

      <TouchableOpacity
        style={styles.fabButton}
        onPress={() => setScreen("camera")}
        activeOpacity={0.8}
      >
        <Text style={{ fontSize: 26 }}>📷</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  controls: {
    position: "absolute",
    bottom: 40,
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
  },

  iconButton: {
    padding: 20,
    borderRadius: 50,
  },
  iconText: { fontSize: 50, color: "white" },

  captureOuter: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 5,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },
  captureInner: {
    width: 70,
    height: 70,
    borderRadius: 40,
    backgroundColor: "white",
  },

  galleryContainer: { flex: 1, backgroundColor: "#9cd3ecff" },
  header: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },
  photo: {
    width: "32%",
    height: 120,
    margin: "1%",
    borderRadius: 10,
  },

  fabButton: {
    position: "absolute",
    bottom: 25,
    right: 25,
    backgroundColor: "black",
    padding: 18,
    borderRadius: 50,
    elevation: 6,
  },
});

export default Assignment9;
