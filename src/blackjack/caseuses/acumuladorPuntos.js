import { valorCarta } from "./valorCarta";

/**
 * 
 * @param {String} carta 
 * @param {int} turno 
 * @param {Array<int>} puntosJugadores 
 * @returns {int}
 */

export const acumuladorPuntos = ( carta, turno, puntosJugadores ) => {
    let valor = valorCarta( carta );
    puntosJugadores[turno] = (valor + puntosJugadores[turno] > 21) ? ( (valor + puntosJugadores[turno] - 21 )) : (valor + puntosJugadores[turno]);
    return puntosJugadores[turno];
};