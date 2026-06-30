// import _ from 'underscore';g

//IMPORTACION POR ARCHVIO BARRIL
import { crearDeck, tomarCarta, agregarCarta, valorCarta, turnoComputador, acumuladorPuntos } from './caseuses';

    let deck = [];
    const tipos = ['C', 'D', 'H', 'S'],
    especiales = ['A', 'J', 'Q', 'K'];


    let puntosJugadores = [];
    let peticiones = 0;

    //REFERENCIAS DEL HTML
    const btnPedir = document.querySelector('#btn-pedir'),
    btnDetener = document.querySelector('#btn-detener'),
    btnNuevoJuego = document.querySelector('#btn-nuevoJuego');

    const contador = document.querySelectorAll("small"),
    jugadorContainer = document.querySelector('#jugador-cartas'),
    computadorContainer = document.querySelector('#computadora-cartas');


    //INICIALIZAR JUEGO 
    const inicializarJuego = (jugadores = 2) => {
        puntosJugadores = [];
        deck = crearDeck(tipos, especiales);
        for ( let i = 0 ; i < jugadores ; i ++){
            puntosJugadores.push(0);
        }
    };
    inicializarJuego();

    //VALOR DE UNA CARTA 
    // function valorCarta ( carta ) {
    //     let valor = carta.substring(0, carta.length - 5);
    //     let punto = (isNaN(valor)) ? ((valor == 'A') ? 11 : 10 ) : valor * 1 ;
    //     return punto;
    // };

    function validarPuntos(puntosJugadores){
        if( puntosJugadores[0] === puntosJugadores[1] ){
            alert('Ha quedado en empate.');
        }else if ( puntosJugadores[0] > puntosJugadores[1] ){
            alert('Felicidades has ganado.');
        }else{
            alert('Lastima, el computador ha ganado.');
        }
    }
    
    // const acumuladorPuntos = (carta, turno) => {
    //     let valor = valorCarta(carta);
    //     puntosJugadores[turno] = ((valor + puntosJugadores[turno]) > 21) ? ( (valor + puntosJugadores[turno]) - 21 ) : (valor + puntosJugadores[turno])
    //     return puntosJugadores[turno];
    // };

    // const turnoComputadora = () => {
    //     for(let i = 0 ; i < 4 ; i++){
    //         const carta = tomarCarta( deck );
    //         agregarCarta(carta, 1, jugadorContainer, computadorContainer);
    //         contador[1].innerText = acumuladorPuntos(carta, puntosJugadores.length - 1);
    //         if (puntosJugadores[puntosJugadores.length - 1] > puntosJugadores[0]){
    //             break;
    //         }
    //     }
    // }

    //ENVENTOS 
    btnPedir.addEventListener('click', () => {
        if (peticiones < 5){
            const carta = tomarCarta( deck );
            agregarCarta(carta, 0, jugadorContainer, computadorContainer);
            let puntoJugador = acumuladorPuntos(carta, 0, puntosJugadores );
            contador[0].innerText = puntoJugador;

            if ( puntoJugador == 21 ){
                btnPedir.disabled = true;
            }
            peticiones += 1;
        }else{ 
            btnPedir.disabled = true;
        }
    });

    const espera = (ms) => new Promise(resolves => setTimeout(resolves, ms));
    btnDetener.addEventListener('click', async () => {
        //VAMOS A PROGRAMAR EL COMPORTAMIENTO DEL COMPUTADOR
        btnPedir.disabled = true;
        btnDetener.disabled = true;
        turnoComputador( deck, contador, jugadorContainer, computadorContainer, puntosJugadores );
        await espera(900);
        validarPuntos(puntosJugadores);
    });


    btnNuevoJuego.addEventListener('click', () => {
        console.clear();
        inicializarJuego();
        peticiones = 0 ;
        contador[0].innerText = 0;
        contador[1].innerText = 0;
        jugadorContainer.innerHTML = '';
        computadorContainer.innerHTML = '';
        btnPedir.disabled = false;
        btnDetener.disabled = false;
    });

