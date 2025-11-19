import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import styles from "./style";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Boas-vindas de volta!</Text>

            <Text style={styles.inputLabel}>Email ou número de telefone</Text>
            <TextInput style={styles.input}/>

            <Text style={styles.inputLabel}>Senha</Text>
            <View style={styles.passwordContainer}>
                <TextInput
                    secureTextEntry={!showPassword}
                    style={styles.passwordInput}
                />

                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    <Text style={{ color: "#fff" }}>{showPassword}</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity>
                <Text style={styles.esqueci}>Esqueceu a senha?</Text>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
                <View style={styles.line} />
                <Text style={styles.dividerText}>OU</Text>
                <View style={styles.line} />
            </View>

            <TouchableOpacity style={styles.passkeyButton}>
                <Text style={styles.buttonText}>Entre com a passkey</Text>
            </TouchableOpacity>

        </View>
    );
}

