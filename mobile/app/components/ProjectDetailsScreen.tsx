import axios from "axios";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

const ProjectDetailsScreen = () => {
  const { projectId } = useLocalSearchParams();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`http://192.168.1.105:3000/transactions?projectId=${projectId}`)
      .then((response) => {
        setTransactions(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setError("Failed to load transactions.");
        setLoading(false);
      });
  }, [projectId]);

  const renderTransaction = ({ item }: any) => (
    <View style={styles.transactionCard}>
      <Text style={styles.label}>Buyer:</Text>
      <Text style={styles.transactionText}>{item?.buyerId}</Text>

      <Text style={styles.label}>Seller:</Text>
      <Text style={styles.transactionText}>{item?.sellerId}</Text>

      <Text style={styles.label}>Amount:</Text>
      <Text style={styles.amountText}>${item?.amount.toFixed(2)}</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={transactions}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={renderTransaction}
        contentContainerStyle={styles.listContainer}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#f8f9fa",
  },
  listContainer: {
    paddingBottom: 20,
  },
  transactionCard: {
    backgroundColor: "#ffffff",
    padding: 20,
    marginBottom: 15,
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
  },
  label: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  transactionText: {
    fontSize: 16,
    color: "#555",
    marginBottom: 10,
  },
  amountText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#4CAF50", // Green for amounts
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  errorText: {
    fontSize: 16,
    color: "#f44336", // Red for error message
  },
});

export default ProjectDetailsScreen;
