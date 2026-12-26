import {
    StyleSheet,
    Text,
    View
} from "react-native";

// Reusable Component
type ProfileInfoProps = {
    label: string;
    value: string;
};

function ProfileInfo({ label, value }: ProfileInfoProps) {
    return (
        <View style={styles.infoCard}>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f8fafc",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 15,
    },

    name: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#1e293b",
    },

    designation: {
        fontSize: 17,
        color: "#64748b",
        marginBottom: 20,
    },

    infoCard: {
        width: "100%",
        backgroundColor: "#ffffff",
        padding: 15,
        marginBottom: 10,
        borderRadius: 12,
    },

    label: {
        fontSize: 14,
        color: "#64748b",
    },

    value: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#2563eb",
        marginTop: 5,
    },

    customButton: {
        width: "100%",
        backgroundColor: "#2563eb",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 15,
    },

    secondButton: {
        width: "100%",
        backgroundColor: "#16a34a",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },

    buttonText: {
        color: "#ffffff",
        fontSize: 17,
        fontWeight: "bold",
    },
});