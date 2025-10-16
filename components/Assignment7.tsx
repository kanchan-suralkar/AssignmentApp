import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Animated,
  Alert,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { PieChart } from "react-native-chart-kit";

interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: "income" | "expense";
}

interface ToastMessage {
  message: string;
  color: string;
}

const screenWidth = Dimensions.get("window").width;

const ExpenseTracker = () => {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [toastQueue, setToastQueue] = useState<ToastMessage[]>([]);
  const [currentToast, setCurrentToast] = useState<ToastMessage | null>(null);
  const toastAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    calculateBalance();
    saveData();
  }, [transactions]);

  useEffect(() => {
    if (!currentToast && toastQueue.length > 0) {
      const next = toastQueue[0];
      setCurrentToast(next);
      setToastQueue((q) => q.slice(1));

      Animated.timing(toastAnim, {
        toValue: 1,
        duration: 400,
        useNativeDriver: true,
      }).start(() => {
        setTimeout(() => {
          Animated.timing(toastAnim, {
            toValue: 0,
            duration: 400,
            useNativeDriver: true,
          }).start(() => setCurrentToast(null));
        }, 2000);
      });
    }
  }, [toastQueue, currentToast]);

  const saveData = async () => {
    try {
      await AsyncStorage.setItem("transactions", JSON.stringify(transactions));
    } catch (e) {
      console.log("Save error", e);
    }
  };

  const loadData = async () => {
    try {
      const stored = await AsyncStorage.getItem("transactions");
      if (stored) setTransactions(JSON.parse(stored));
    } catch (e) {
      console.log("Load error", e);
    }
  };

  const calculateBalance = () => {
    const total = transactions.reduce(
      (acc, t) => (t.type === "income" ? acc + t.amount : acc - t.amount),
      0
    );
    setBalance(total);
  };

  const showToast = (message: string, color: string) => {
    setToastQueue((q) => [...q, { message, color }]);
  };

  const addTransaction = (type: "income" | "expense") => {
    if (!title || !amount) {
      showToast("Please enter title and amount", "#333");
      return;
    }

    const amt = parseFloat(amount);
     if (type === "expense" && amt > balance) {
    showToast("Insufficient Balance", "#D50000"); 
    return; 
  }
    const newTx: Transaction = {
      id: Date.now().toString(),
      title,
      amount: amt,
      type,
    };

    setTransactions([newTx, ...transactions]);
    setTitle("");
    setAmount("");

    if (type === "income") {
      showToast(`₹${amt} credited to your account`, "#00C853");
    } else {
      showToast(`₹${amt} debited from your account`, "#D50000");
    }
  };

  const deleteTransaction = (id: string) => {
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
    showToast("Transaction deleted", "#ff6f00");
  };

  const confirmDelete = (id: string) => {
    Alert.alert(
      "Delete Transaction",
      "Are you sure you want to delete this transaction?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteTransaction(id) },
      ]
    );
  };

  const incomeTotal = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expenseTotal = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const pieData = [
    {
      name: "Income",
      population: incomeTotal,
      color: "#4CAF50",
      legendFontColor: "#FFFFFF",
      legendFontSize: 14,
    },
    {
      name: "Expense",
      population: expenseTotal,
      color: "#f44336",
      legendFontColor: "#FFFFFF",
      legendFontSize: 14,
    },
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <>
            <Text style={styles.header}>💰 Expense Tracker</Text>

            <View style={styles.balanceContainer}>
              <Text style={styles.balanceText}>Balance: ₹{balance}</Text>
            </View>

            {/* Input Section */}
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Title"
                value={title}
                onChangeText={setTitle}
                style={styles.input}
              />
              <TextInput
                placeholder="Amount"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                style={styles.input}
              />
            </View>

            {/* Buttons */}
            <View style={styles.buttonContainer}>
              <TouchableOpacity
                style={[styles.button, { backgroundColor: "#4CAF50" }]}
                onPress={() => addTransaction("income")}
              >
                <Text style={styles.buttonText}>+ Income</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, { backgroundColor: "#f44336" }]}
                onPress={() => addTransaction("expense")}
              >
                <Text style={styles.buttonText}>- Expense</Text>
              </TouchableOpacity>
            </View>

            {/* Pie Chart */}
            <View style={styles.chartContainer}>
              <PieChart
                data={pieData}
                width={screenWidth - 50}
                height={80}
                chartConfig={{
                  backgroundColor: "#3b3f75",
                  backgroundGradientFrom: "#3b3f75",
                  backgroundGradientTo: "#3b3f75",
                  color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
                }}
                accessor={"population"}
                backgroundColor={"transparent"}
                paddingLeft={"15"}
                absolute
              />
            </View>

            <Text style={styles.sectionHeader}>Transactions:</Text>
          </>
        }
        renderItem={({ item }) => (
          <TouchableOpacity onLongPress={() => confirmDelete(item.id)} delayLongPress={400}>
            <View
              style={[
                styles.transactionItem,
                item.type === "income" ? styles.incomeItem : styles.expenseItem,
              ]}
            >
              <Text style={styles.transactionText}>
                {item.type === "income" ? "＋" : "－"} {item.title}
              </Text>
              <Text style={styles.transactionAmount}>₹{item.amount.toFixed(2)}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      {/* Toast Notification */}
      {currentToast && (
        <Animated.View
          style={[
            styles.toast,
            {
              backgroundColor: currentToast.color,
              opacity: toastAnim,
              transform: [
                {
                  translateY: toastAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [300, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.toastText}>{currentToast.message}</Text>
        </Animated.View>
      )}
    </View>
  );
};

export default ExpenseTracker;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "rgba(48, 23, 39, 1)", padding: 19 },
  header: {
    fontSize: 35,
    paddingTop: 30,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 16,
    color: "#d8ee13ff",
  },
  balanceContainer: {
    backgroundColor: "#ecd1e6ff",
    padding: 20,
    borderRadius: 15,
    marginVertical: 10,
    elevation: 3,
  },
  balanceText: { fontSize: 24, fontWeight: "bold", color: "#4A148C", textAlign: "center" },
  inputContainer: { flexDirection: "row", justifyContent: "space-between" },
  input: {
    flex: 1,
    backgroundColor: "#e9e4e4ff",
    margin: 6,
    borderRadius: 12,
    padding: 12,
    fontSize: 20,
  },
  buttonContainer: { flexDirection: "row", justifyContent: "space-around", marginVertical: 12 },
  button: { padding: 15, borderRadius: 12, width: "40%" },
  buttonText: { color: "#fff", textAlign: "center", fontSize: 18, fontWeight: "bold" },
  chartContainer: {
    alignItems: "center",
    marginVertical: 10,
   
 borderRadius: 2,
    padding: 10,
  },
  sectionHeader: {
    fontSize: 25,
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 8,
    color: "#91e6f5ff",
  },
  transactionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#f2f3baff",
    padding: 15,
    marginVertical: 6,
    borderRadius: 12,
    elevation: 2,
  },
  transactionText: { fontSize: 20, fontWeight: "500" },
  transactionAmount: { fontSize: 18, fontWeight: "600" },
  incomeItem: { borderLeftWidth: 10, borderLeftColor: "#4CAF50" },
  expenseItem: { borderLeftWidth: 10, borderLeftColor: "#f50c0cff" },
  toast: {
    position: "absolute",
    bottom: "50%",
    left: 30,
    right: 30,
    padding: 15,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    elevation: 8,
  },
  toastText: { color: "#fff", fontSize: 20, fontWeight: "700" },
});
