import React from "react";
import { StyleSheet, Text } from "react-native";
import { usarJuegoContexto } from "../contexto/juegoContexto";

export function MensajeJuego() {
  const { mensaje } = usarJuegoContexto();
  if (!mensaje) return null;
  return <Text style={estilos.mensaje}>{mensaje}</Text>;
}

const estilos = StyleSheet.create({
  mensaje: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "700",
  },
});