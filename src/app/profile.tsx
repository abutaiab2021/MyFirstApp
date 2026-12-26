import { Alert, Image, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";


export default function ProfileInfo() {

    return (
        <View style={styles.card}>
            <Image source={require("../../assets/profile.png")}
                style={{
                    width: 120,
                    height: 120,
                    borderRadius: 60,
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>

            </Image>
            <Text style={styles.name}>Md. Abu Taiab</Text>

            <Text>
                Software Engineer
            </Text>

            <Pressable
                onPress={() => Alert.alert("Press")}
                style={{
                    backgroundColor: "blue",
                    padding: 15,
                    borderRadius: 10,
                    marginBottom: 10
                }}>
                <Text style={{ color: 'white', textAlign: 'center' }}>Press Me</Text>
            </Pressable>

            <TouchableOpacity onPress={() => Alert.alert("Touch Me!")}
                style={{
                    backgroundColor: "green",
                    padding: 15,
                    borderRadius: 10,
                }}>

                <Text style={{ color: 'white', textAlign: 'center' }}>Touch Me</Text>
            </TouchableOpacity>
        </View>
    )

}

const styles = StyleSheet.create({
    card: {
        padding: 20,
        backgroundColor: '#e0f2fe',
        marginBottom: 10,
        borderRadius: 10
    },

    name: {
        color: 'Red',
        fontSize: 25,
        fontWeight: 'bold'
    }

})