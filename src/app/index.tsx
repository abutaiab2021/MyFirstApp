import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My First Mobile App!
      </Text>
      <Text style={styles.personal}>
        My Name is Abu Taiab
      </Text>
      <Text style={styles.personal}>
        I am 32 Years Old.
      </Text>
      <Text style={styles.personal}>
        I am sofware Engineer.
      </Text>
      <Text style={styles.subtitle}>I learn React native.!</Text>
      <Text style={styles.description}>I am learning to build Andriod and IOS Apps</Text>
      <Pressable
        onPress={() => { Alert.alert("Hello, My Dear Sweet Heart. I love you so Much....?") }}
        style={{
          backgroundColor: 'blue',
          padding: 25,
          borderRadius: 10,
          marginTop: 20
        }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 20 }}>Clcik Me</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "blue",
  },

  subtitle: {
    fontSize: 16,
    marginTop: 10,
    fontWeight: 'bold',
    color: 'red',
    marginBottom: '10px'
  },

  personal: {
    fontSize: 20,
    fontWeight: 'bold',
    color: "green",
    borderBlockColor: '2px solid red',
    textAlign: 'center'
  },

  description: {
    fontSize: 15,
    marginTop: 10,
    textAlign: 'center',
    color: "Green",
    fontWeight: "bold"
  }

});