import { StyleSheet, Text, View } from "react-native";

export default function Summary() {
  return (
    <View style={styles.container}>
      <Text>Total Income</Text>
      <Text>৳ 80,000</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#dcfce7",
    padding: 15,
    borderRadius: 12,
  },
});
