import { StyleSheet } from "react-native";

export default StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#272a31ff",
        padding: 25,
        justifyContent: "flex-start",
        paddingTop: 150,
        fontFamily: "sans-serif",
    },

    title: {
        color: "white",
        fontSize: 26,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 30,
    },

    inputLabel: {
        color: "#fff",
        fontSize: 14,
        marginBottom: 6,
        fontWeight: "500",
    },

    input: {
        backgroundColor: "#15171aff",
        padding: 20,
        borderRadius: 10,
        color: "white",
        marginBottom: 30,
    },

    passwordContainer: {
        flexDirection: "row",
        backgroundColor: "#15171aff",
        padding: 20,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 30,
    },

    passwordInput: {
        color: "white",
        flex: 1,
        marginRight: 10,
    },

    esqueci: {
        color: "#7879c9ff",
        marginBottom: 20,
        textAlign: "center",
        fontSize: 15,
    },

    button: {
        backgroundColor: "#5865f2",
        padding: 15,
        borderRadius: 50,
        alignItems: "center",
        marginBottom: 30,
    },

    buttonText: {
        color: "white",
        fontWeight: "bold",
        fontSize: 16,
    },

    passkeyButton: {
        backgroundColor: "#424450ff",
        padding: 15,
        borderRadius: 50,
        alignItems: "center",
        marginBottom: 30,
    },

    dividerContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 20,
    },

    line: {
        flex: 1,
        height: 1,
        backgroundColor: "#4d4c4cff",
    },

    dividerText: {
        color: "#bdb6b6ff",
        marginHorizontal: 10,
        fontWeight: "500",
    },

});
