import { StyleSheet, Text, View } from "react-native";

export default function Balance() {
  return (
    <View style={styles.container}>
      <Text>Total Balance</Text>
      <Text>৳ 50,000</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#2563eb",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
});
