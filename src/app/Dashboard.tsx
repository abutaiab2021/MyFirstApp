import { StyleSheet, Text, View } from "react-native";

export default function Dashboard() {
  return (
    <View style={styles.constainer}>
      <Text style={styles.title}>My Dashboard</Text>
      <Text style={styles.title}>Welcome Back, Abu Taiab!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  constainer: {
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1e293b",
  },
  subtitle: {
    fontSize: 15,
    color: "#64748b",
    marginTop: 5,
  },
});
