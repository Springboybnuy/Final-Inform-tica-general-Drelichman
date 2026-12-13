document.addEventListener('DOMContentLoaded', function() {

    // Los 4 palos posibles: cada rodillo muestra uno de ellos
    const palos = [
        { nombre: 'Picas', imagen: '../media/pica.jpg' },
        { nombre: 'Corazones', imagen: '../media/corazon.jpg' },
        { nombre: 'Tréboles', imagen: '../media/trebol.jpg' },
        { nombre: 'Diamantes', imagen: '../media/diamante.jpg' }
    ];

    // Multiplicador de la apuesta según las veces que se repite el palo más frecuente
    // (1 = todas distintas, 4 = las cuatro iguales)
    const premios = { 1: 0, 2: 1, 3: 1.5, 4: 2 };

    const monedasIniciales = 1000;
    const tiradasMaximas = 10;

    // Elementos del HTML con los que interactúa el juego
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

    // Refleja en pantalla los valores actuales del estado
    function actualizarMarcador() {
        textoMonedas.textContent = juego.monedas;
        textoTiradas.textContent = juego.tiradas;
    }

    // Devuelve un array con un palo al azar por cada rodillo
    function sortearPalos() {
        const resultado = [];
        for (let i = 0; i < rodillos.length; i++) {
            // Math.random() da un decimal entre 0 y 1; al multiplicarlo por la cantidad
            // de palos y redondear hacia abajo obtenemos un índice válido (0 a 3)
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
        // Para cada palo posible, cuenta cuántos rodillos lo muestran
        for (let i = 0; i < palos.length; i++) {
            let cantidad = 0;
            for (let j = 0; j < resultado.length; j++) {
                if (resultado[j].nombre === palos[i].nombre) {
                    cantidad++;
                }
            }
            // Se queda con la mayor cantidad encontrada
            if (cantidad > maximo) {
                maximo = cantidad;
            }
        }
        return maximo;
    }

    // Devuelve el texto del error, o "" si la apuesta es válida
    function validarApuesta(apuesta) {
        // NaN aparece cuando el campo está vacío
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
        // Se agrega al mensaje de la última tirada (+=) en lugar de reemplazarlo
        mensaje.textContent += ' ¡Te llevaste ' + juego.monedas + ' monedas!';
    }

    // Una tirada completa: validar, sortear, calcular premio y actualizar
    function tirar() {
        // valueAsNumber devuelve el valor del input como número (NaN si está vacío)
        const apuesta = campoApuesta.valueAsNumber;
        const error = validarApuesta(apuesta);

        // Si la apuesta no es válida se muestra el error y no se juega
        if (error !== '') {
            mensaje.textContent = error;
            return;
        }

        const resultado = sortearPalos();
        const repeticiones = repeticionesMaximas(resultado);

        // premio = lo que se cobra; ganancia = lo que cambia en las monedas
        // (ya descontada la apuesta, puede ser negativa)
        const premio = Math.round(apuesta * premios[repeticiones]);
        const ganancia = premio - apuesta;

        mostrarPalos(resultado);
        juego.monedas += ganancia;
        juego.tiradas--;
        actualizarMarcador();

        //condicional mensaje resultado
        if (ganancia > 0) {
            mensaje.textContent = '¡Ganaste ' + ganancia + ' monedas!';
        } else if (ganancia === 0) {
            mensaje.textContent = 'Recuperás tu apuesta.';
        } else {
            mensaje.textContent = 'Perdiste ' + apuesta + ' monedas.';
        }

        // La partida termina al quedarse sin tiradas o sin monedas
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

    // Deja el marcador cargado apenas se abre la página
    reiniciar();
});