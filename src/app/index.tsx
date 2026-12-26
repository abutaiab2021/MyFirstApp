import { StyleSheet, View } from "react-native";
import ProfileInfo from "./profile";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ProfileInfo></ProfileInfo>
      <ProfileInfo></ProfileInfo>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 20
  },

});