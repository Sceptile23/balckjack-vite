export const valorCarta = ( carta ) => {
    let valor = carta.substring(0, carta.length - 5);
    let punto = (isNaN(valor)) ? ((valor == 'A') ? 11 : 10) : valor * 1;
    return punto;
}