import { ScrollView, StyleSheet, View } from "react-native";
import Action from "./Action";
import Balance from "./Balance";
import Dashboard from "./Dashboard";
import RecentTransactions from "./RecentTransactions";
import Summary from "./Summary";

// Main Screen
export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <Dashboard />
        <Balance />
        <Summary />
        <Action />
        <RecentTransactions />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 20,
  },
});
