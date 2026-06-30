import _ from 'underscore';

/**
 * Esta funcion crea un nuevo deck 
 * @param {Array<string>} tiposCartas 
 * @param {Array<string>} tiposEspeciales 
 * @returns {Array} retorna un nuevo deck de carta
 */
export const crearDeck = function ( tiposCartas, tiposEspeciales ) { 
    let deck = [];
    const formato = '.png';

    if ( !tiposCartas || tiposCartas.length === 0 ) throw new Error('Debe mandar el array (tiposCartas) con valores string');
    if ( !tiposEspeciales || tiposEspeciales.length === 0 ) throw new Error('Debe mandar el array (tiposEspeciales) con valores string');
    

        for ( let i = 2 ; i <= 10 ; i++ ){
            for( let tipo of tiposCartas ){
                deck.push( i + tipo + formato );
            }
        }
        for (let tipo of tiposCartas ){
            for( let especial of tiposEspeciales ){
                deck.push( especial + tipo + formato );
            }
        }
        return _.shuffle( deck );
};