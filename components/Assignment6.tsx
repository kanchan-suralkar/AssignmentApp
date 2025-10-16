// Assignment6.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Image,
  ActivityIndicator,
} from "react-native";

const API_KEY = "4458313b8bdc4d8898116a83ceaa19ab";
const API_URL = `https://newsapi.org/v2/everything?q=india&apiKey=${API_KEY}&pageSize=20`;

interface Article {
  title: string;
  description?: string;
  urlToImage?: string;
  content?: string;
}

const Assignment6: React.FC<any> = ({ navigation }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchNews = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(API_URL);
      const data = await response.json();

      if (data.status === "ok" && data.articles) {
        setArticles(data.articles);
      } else {
        setError("No articles found.");
      }
    } catch (err) {
      setError("Network error. Check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const renderItem = ({ item }: { item: Article }) => (
    <TouchableOpacity
      style={styles.articleContainer}
      onPress={() => navigation.navigate("Assignment6Details", { article: item })}
    >
      {item.urlToImage ? (
        <Image source={{ uri: item.urlToImage }} style={styles.articleImage} />
      ) : (
        <View style={[styles.articleImage, { backgroundColor: "#ccc" }]} />
      )}
      <Text style={styles.articleTitle}>📰 {item.title}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading News...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={fetchNews} style={styles.retryButton}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Latest News</Text>
      <FlatList
        data={articles}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
};

export const Assignment6Details: React.FC<any> = ({ route }) => {
  const { article } = route.params;

  return (
    <View style={styles.detailsContainer}>
      {article.urlToImage ? (
        <Image source={{ uri: article.urlToImage }} style={styles.detailsImage} />
      ) : null}
      <Text style={styles.detailsTitle}>{article.title}</Text>
      <Text style={styles.detailsContent}>
        {article.content?.replace(/\[\+\d+ chars\]/, "") || article.description || "No content available."}
      </Text>
    </View>
  );
};

export default Assignment6;

// ---------------- Styles ----------------
const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: "#f2f2f2" },
  header: { fontSize: 28, fontWeight: "bold", marginBottom: 15, textAlign: "center" },
  articleContainer: {
    flexDirection: "row",
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 10,
    overflow: "hidden",
    elevation: 2,
  },
  articleImage: { width: 100, height: 100 },
  articleTitle: { flex: 1, padding: 10, fontSize: 16, fontWeight: "600", color: "#333" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, fontSize: 18 },
  errorText: { fontSize: 18, color: "red", marginBottom: 10, textAlign: "center" },
  retryButton: { backgroundColor: "#007AFF", padding: 12, borderRadius: 8 },
  retryText: { color: "#fff", fontWeight: "600" },
  detailsContainer: { flex: 1, padding: 15, backgroundColor: "#fff" },
  detailsImage: { width: "100%", height: 200, borderRadius: 10, marginBottom: 15 },
  detailsTitle: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  detailsContent: { fontSize: 18, lineHeight: 25 },
});
