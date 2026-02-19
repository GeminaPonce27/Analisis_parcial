// Función para cambiar entre las 3 páginas
function mostrarPagina(idPagina) {
    // Ocultar todas las secciones
    document.querySelectorAll('.seccion').forEach(seccion => {
        seccion.style.display = 'none';
    });
    // Mostrar la seleccionada
    document.getElementById(idPagina).style.display = 'block';
}

// Lógica para el Grafo (Paso a paso)
let pasoActual = 0;

function siguientePasoGrafo() {
    pasoActual++;

    if (pasoActual === 1) {
        document.getElementById('nodoA').style.display = 'flex';
    } else if (pasoActual === 2) {
        document.getElementById('nodoB').style.display = 'flex';
    } else if (pasoActual === 3) {
        document.getElementById('flecha').style.display = 'block';
        document.getElementById('info-grafo').style.display = 'block'; // Muestra dirección y peso juntos
    } else {
        // Reiniciar
        pasoActual = 0;
        document.getElementById('nodoA').style.display = 'none';
        document.getElementById('nodoB').style.display = 'none';
        document.getElementById('flecha').style.display = 'none';
        document.getElementById('info-grafo').style.display = 'none';
    }
}