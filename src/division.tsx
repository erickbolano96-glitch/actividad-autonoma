import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import InputNumero from "../componentes/componentes";

export default function Division() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [resultado, setResultado] = useState("");

    const dividir = () => {
        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);

        if (n1 === 0 && n2 === 0) {
            setResultado("INDETERMINACIÓN");
        } else if (n2 === 0) {
            setResultado("NO EXISTE DIVISIÓN PARA CERO");
        } else {
            setResultado(`Resultado: ${n1 / n2}`);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>División</Text>

            <InputNumero
                placeholder="Ingrese número 1"
                valor={num1}
                cambiarTexto={setNum1}
            />

            <InputNumero
                placeholder="Ingrese número 2"
                valor={num2}
                cambiarTexto={setNum2}
            />

            <Button title="Dividir" onPress={dividir} />

            <Text style={styles.resultado}>{resultado}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    titulo: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 20,
    },
    resultado: {
        marginTop: 20,
        fontSize: 18,
        fontWeight: "bold",
    },
});