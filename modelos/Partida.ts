export type ResultadoPartida = "Ganada" | "Perdida";

export type Partida = {
    id:string;
    fecha: string;
    resultado: ResultadoPartida;


};