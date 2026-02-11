import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { Tablero } from "../componentes/tablero";
import { usarJuego } from "../contexto/JuegoContexto";

export function PantallaJuego() {
  const { iniciar, mensaje, jugando } = usarJuego();

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>Juego de Memoria</Text>

      <View style={estilos.fila}>
        <Button title="Iniciar a jugar" onPress={iniciar} />
        <Text style={estilos.estado}>{jugando ? "Jugando" : "Detenido"}</Text>
      </View>

      <Tablero />

      {mensaje ? <Text style={estilos.mensaje}>{mensaje}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 16,
    paddingTop: 50,
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 22,
    fontWeight: "800",
  },
  fila: {
    marginTop: 12,
    gap: 8,
  },
  estado: {
    fontSize: 14,
    opacity: 0.7,
  },
  mensaje: {
    marginTop: 14,
    fontSize: 16,
    fontWeight: "700",
  },
});
