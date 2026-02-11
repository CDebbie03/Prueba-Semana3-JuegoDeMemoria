import React, { createContext, useContext, useState } from "react";

type Carta = {
  id: number;
  valor: string;
  volteada: boolean;
  encontrada: boolean;
};

type JuegoContextoTipo = {
  cartas: Carta[];
  mensaje: string;
  jugando: boolean;
  iniciar: () => void;
  tocarCarta: (id: number) => void;
};

const JuegoContexto = createContext<JuegoContextoTipo | null>(null);

function crearMazo(): Carta[] {
  const letras = ["A", "B", "C", "D"];
  const valores = [...letras, ...letras];

  const mazo: Carta[] = valores.map((valor, id) => ({
    id,
    valor,
    volteada: false,
    encontrada: false,
  }));

  // este es para mantener un barajado simple
  return mazo.sort(() => Math.random() - 0.5);
}

export function JuegoProveedor({ children }: { children: React.ReactNode }) {
  const [cartas, setCartas] = useState<Carta[]>([]);
  const [jugando, setJugando] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [primera, setPrimera] = useState<number | null>(null);

  const iniciar = () => {
    setCartas(crearMazo());
    setJugando(true);
    setMensaje("Encuentra las parejas.");
    setPrimera(null);
  };

  const terminar = (texto: string) => {
    setJugando(false);
    setPrimera(null);
    setMensaje(texto);
  };

  const marcarComoVolteada = (id: number) => {
    setCartas((prev) =>
      prev.map((carta) => (carta.id === id ? { ...carta, volteada: true } : carta))
    );
  };

  const marcarComoEncontradas = (id1: number, id2: number) => {
    setCartas((prev) =>
      prev.map((carta) =>
        carta.id === id1 || carta.id === id2 ? { ...carta, encontrada: true } : carta
      )
    );
  };

  const obtenerCarta = (id: number, lista: Carta[]) => lista.find((carta) => carta.id === id);

  const tocarCarta = (id: number) => {
    if (!jugando) return;

    const cartaActual = obtenerCarta(id, cartas);
    if (!cartaActual) return;

    if (cartaActual.encontrada || cartaActual.volteada) return;

    // Aqui hacemos que se de vuelta la carta que el usuario toco
    marcarComoVolteada(id);

    /*validaciones para el toque de la carta*/
    if (primera === null) {
      setPrimera(id);
      setMensaje("");
      return;
    }

    const cartaPrimera = obtenerCarta(primera, cartas);

    if (!cartaPrimera) {
      setPrimera(null);
      setMensaje("");
      return;
    }

    if (primera === id) return;
    if (cartaPrimera.valor === cartaActual.valor) {
      marcarComoEncontradas(primera, id);
      setMensaje("¡Esooo! le diste al blanco.");
      setPrimera(null);
      return;
    }

    // cuanfo las cartas no coinciden el juego vuelve a comenzar
    terminar("sorry, perdiste. hazlo otra vez");
  };

  return (
    <JuegoContexto.Provider value={{ cartas, mensaje, jugando, iniciar, tocarCarta }}>
      {children}
    </JuegoContexto.Provider>
  );
}

export function usarJuego() {
  const ctx = useContext(JuegoContexto);
  if (!ctx) throw new Error("usarJuego debe usarse dentro de JuegoProveedor");
  return ctx;
}
