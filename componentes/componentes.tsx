import React from "react";
import { TextInput, StyleSheet } from "react-native";

interface Props {
    valor: string;
    cambiarTexto: (texto: string) => void;
    placeholder: string;
}

export default function InputNumero({ valor, cambiarTexto, placeholder }: Props) {
    return (
        <TextInput
            style={styles.input}
            placeholder={placeholder}
            keyboardType="numeric"
            value={valor}
            onChangeText={cambiarTexto}
        />
    );
}

const styles = StyleSheet.create({
    input: {
        borderWidth: 1,
        borderRadius: 8,
        padding: 10,
        marginBottom: 10,
        width: "80%",
    },
});