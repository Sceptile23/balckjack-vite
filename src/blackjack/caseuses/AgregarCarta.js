/**
 * Función que se encarga de agregar cartas a el contenedor de cada jugador
 * @param {String} carta 
 * @param {Int} tipoContenedor 
 * @param {HTMLElement} jugadorContainer - hace referencia a una etiqueta div, siendo el contenedor del jugador 
 * @param {HTMLElement} computadorContainer - hace referencia a una etiqueta div, siendo el contenedor del computador
 */

export const agregarCarta = function ( carta, tipoContenedor, jugadorContainer, computadorContainer ) {
    let nuevaCarta = document.createElement( 'img' );
    nuevaCarta.classList.add( 'carta' );
    nuevaCarta.src = `assets/cartas/${carta}`;

    if ( tipoContenedor === 0 ){
        jugadorContainer.append( nuevaCarta );
    }else{
        computadorContainer.append( nuevaCarta );
    }
};