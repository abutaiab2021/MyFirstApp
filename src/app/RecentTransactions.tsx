import { StyleSheet, Text, View } from "react-native";

export default function RecentTransactions() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Transactions</Text>

      <View style={styles.item}>
        <Text>Grocery Shopping</Text>
        <Text style={styles.expense}>- ৳ 2,500</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
  },
  item: {
    backgroundColor: "#f1f5f9",
    padding: 15,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  expense: {
    color: "#dc2626",
    fontWeight: "bold",
  },
});
