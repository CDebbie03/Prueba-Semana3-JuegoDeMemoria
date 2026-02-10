import React, {createContext, useContext, useMemo, useState, useEffect} from "react";
import type {Carta} from "../modelos/carta";
import type {Partida, ResultadoPartida} from "../modelos/Partida";
import {barajar} from "../utils/barajar";
import {Alert} from "react-native";

type JuegoContextoTipo = {
    partidas: Partida[];
    totalPartidas:number;
    enJuego:boolean;
    terminado:boolean;
    bloqueado:boolean;
    mensaje:string;
    cartas:Carta[];
    iniciarJuego: () => void;
    reiniciarJuego: () => void;
    salir: () => void;
    tocarCarta: (indice: number) => void;
};
const JuegoContexto = createContext<JuegoContextoTipo | undefined>(undefined);
function idSimple(){
    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;


}

function fechaLegible(){
    return new Date().toLocaleString();

}
function crearCartas(): Carta[]{
    const valores = ["A","B","C","D"];
    const duplicadas = {...valores,...valores};
    const cartas: Carta [] = duplicadas.map((valor) => ({
        id:idSimple(),
        valor,
        volteada:false,
        encontrada:false,
    }));
    return barajar(cartas);
}
export function JuegoProveedor({children}: {children: React.ReactNode  }) {
const [partidas,setPartidas] = useState<Partida[]>([]);
const registrarPartida = (resultado: ResultadoPartida) => {
    const nueva: Partida = {
        id: idSimple(),
        fecha: fechaLegible(),
        resultado,
    };
    setPartidas((prev) => [nueva, ...prev]);
    };

    const value = useMemo(
        () => ({
            partidas, 
            totalPartidas: partidas.length,
             registrarPartida,
        }),
        [partidas]
    );


return <JuegoContexto.Provider value={value}>{children}</JuegoContexto.Provider>;
}

export function usarJuegoContexto() {
    const ctx = useContext(JuegoContexto);
    if(!ctx)
        throw new Error("usarJuegoContexto debe usarse dentro de un JuegoProveedor");
        return ctx;
    
}
    
