document.addEventListener('DOMContentLoaded', function() {

    const palos = [
        { nombre: 'Picas', imagen: '../media/pica.jpg' },
        { nombre: 'Corazones', imagen: '../media/corazon.jpg' },
        { nombre: 'Tréboles', imagen: '../media/trebol.jpg' },
        { nombre: 'Diamantes', imagen: '../media/diamante.jpg' }
    ];

    // Multiplicador de la apuesta según las veces que se repite el palo más frecuente
    const premios = { 1: 0, 2: 1, 3: 1.5, 4: 2 };

    const monedasIniciales = 1000;
    const tiradasMaximas = 10;

    const rodillos = document.querySelectorAll('.nv-rodillo');
    const campoApuesta = document.querySelector('#apuesta');
    const textoMonedas = document.querySelector('.nv-monedas');
    const textoTiradas = document.querySelector('.nv-tiradas');
    const mensaje = document.querySelector('.nv-mensaje');
    const botonJugar = document.querySelector('.nv-jugar');
    const botonReiniciar = document.querySelector('.nv-reiniciar');

    // Estado de la partida en curso
    const juego = {
        monedas: monedasIniciales,
        tiradas: tiradasMaximas
    };

    function actualizarMarcador() {
        textoMonedas.textContent = juego.monedas;
        textoTiradas.textContent = juego.tiradas;
    }

    // Devuelve un array con un palo al azar por cada rodillo
    function sortearPalos() {
        const resultado = [];
        for (let i = 0; i < rodillos.length; i++) {
            const indice = Math.floor(Math.random() * palos.length);
            resultado.push(palos[indice]);
        }
        return resultado;
    }

    // Cambia la imagen y el texto alternativo de cada rodillo
    function mostrarPalos(resultado) {
        for (let i = 0; i < rodillos.length; i++) {
            rodillos[i].src = resultado[i].imagen;
            rodillos[i].alt = resultado[i].nombre;
        }
    }

    // Cuenta cuántas veces aparece el palo más repetido
    function repeticionesMaximas(resultado) {
        let maximo = 0;
        for (let i = 0; i < palos.length; i++) {
            let cantidad = 0;
            for (let j = 0; j < resultado.length; j++) {
                if (resultado[j].nombre === palos[i].nombre) {
                    cantidad++;
                }
            }
            if (cantidad > maximo) {
                maximo = cantidad;
            }
        }
        return maximo;
    }

    // Devuelve el texto del error, o "" si la apuesta es válida
    function validarApuesta(apuesta) {
        if (Number.isNaN(apuesta)) {
            return 'Ingresá una apuesta.';
        }
        if (!Number.isInteger(apuesta) || apuesta < 1) {
            return 'La apuesta debe ser un número entero mayor a 0.';
        }
        if (apuesta > juego.monedas) {
            return 'No tenés suficientes monedas.';
        }
        return '';
    }

    // Bloquea el juego y muestra el resultado final
    function terminarPartida() {
        botonJugar.disabled = true;
        campoApuesta.disabled = true;
        mensaje.textContent += ' ¡Te llevaste ' + juego.monedas + ' monedas!';
    }

    // Una tirada completa: validar, sortear, calcular premio y actualizar
    function tirar() {
        const apuesta = campoApuesta.valueAsNumber;
        const error = validarApuesta(apuesta);

        if (error !== '') {
            mensaje.textContent = error;
            return;
        }

        const resultado = sortearPalos();
        const repeticiones = repeticionesMaximas(resultado);
        const premio = Math.round(apuesta * premios[repeticiones]);
        const ganancia = premio - apuesta;

        mostrarPalos(resultado);
        juego.monedas += ganancia;
        juego.tiradas--;
        actualizarMarcador();

        if (ganancia > 0) {
            mensaje.textContent = '¡Ganaste ' + ganancia + ' monedas!';
        } else if (ganancia === 0) {
            mensaje.textContent = 'Recuperás tu apuesta.';
        } else {
            mensaje.textContent = 'Perdiste ' + apuesta + ' monedas.';
        }

        if (juego.tiradas === 0 || juego.monedas === 0) {
            terminarPartida();
        }
    }

    // Vuelve todo al estado inicial
    function reiniciar() {
        juego.monedas = monedasIniciales;
        juego.tiradas = tiradasMaximas;
        botonJugar.disabled = false;
        campoApuesta.disabled = false;
        campoApuesta.value = '';
        mensaje.textContent = '';
        actualizarMarcador();
    }

    botonJugar.addEventListener('click', tirar);
    botonReiniciar.addEventListener('click', reiniciar);

    reiniciar();
});