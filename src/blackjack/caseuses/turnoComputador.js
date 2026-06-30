import { agregarCarta } from "./AgregarCarta";
import { tomarCarta } from "./Tomarcarta";
import { acumuladorPuntos } from "./acumuladorPuntos";

/**
 * 
 * @param {Array<string>} deck 
 * @param {HTMLElement} contador 
 * @param {Array<int>} puntosJugadores 
 * @param {HTMLElement} jugadorContainer 
 * @param {HTMLElement} computadorContainer 
 */

export const turnoComputador = ( deck, contador, jugadorContainer, computadorContainer, puntosJugadores ) => {
    for (let i = 0 ; i < 4 ; i ++) {
        const carta = tomarCarta( deck ); 
        agregarCarta(carta, 1, jugadorContainer, computadorContainer);
        contador[1].innerText = acumuladorPuntos( carta, 1, puntosJugadores);
        if (puntosJugadores[ puntosJugadores.length - 1 ] > puntosJugadores[0] ){
            break;
        }
    }
};