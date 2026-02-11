import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { usarJuego } from "../contexto/JuegoContexto";

export function Tablero() {
const { cartas, tocarCarta } = usarJuego();

return (
   <View style={estilos.tablero}>
      {cartas.map((carta) => {
      const visible = carta.volteada || carta.encontrada;
        const texto = visible ? carta.valor : "?";

return (
    <Pressable
        key={carta.id}
         onPress={() => tocarCarta(carta.id)}
        style={[estilos.carta, carta.encontrada && estilos.cartaEncontrada]}
          >
            <Text style={estilos.texto}>{texto}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  tablero: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 16,
    maxWidth: 260,
  },
  carta: {
    width: 70,
    height: 70,
    margin: 8,
    borderWidth: 2,
    borderColor: "#333",
    borderRadius: 12,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  cartaEncontrada: {
    borderColor: "#7d2e76",
    backgroundColor: "#E8FFE8",
  },
  texto: {
    fontSize: 24,
    fontWeight: "700",
  },
});
