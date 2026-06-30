/**
 * Función para retornar y eliminar una carta del mazo
 * @param {Array<strings>} deck 
 * @returns {string}
 */
export const tomarCarta = function ( deck ) { 
    if ( deck.length === 0){
        throw ' No hay cartas en el mazo.';
    }
    return deck.pop();
};