import React from "react";
import { JuegoProveedor } from "./contexto/JuegoContexto";
import { PantallaJuego } from "./pantallas/PantallaJuego";

export default function App() {
  return (
    <JuegoProveedor>
      <PantallaJuego />
    </JuegoProveedor>
  );
}
