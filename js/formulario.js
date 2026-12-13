document.addEventListener('DOMContentLoaded', function() {

    const form = document.querySelector('.nv-form');

    // Valida los campos uno por uno
    const validate = (e) => {
        // Frena el envío automático para poder validar primero
        e.preventDefault();
        const mail = document.querySelector('#mail');
        const nombre = document.querySelector('#nombre');
        const comentarios = document.querySelector('#comentarios');

        // Mail: algo + @ + algo + . + algo, sin espacios
        const mailRegex = /^\S+@\S+\.\S+$/;
        // Nombre: solo letras (con tildes y ñ) y espacios
        const nombreRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

        // trim() elimina espacios al inicio y al final, así un campo con solo espacios cuenta como vacío
        const mailValor = mail.value.trim();
        const nombreValor = nombre.value.trim();
        const comentariosValor = comentarios.value.trim();

        if (mailValor === "") {
            alert("Por favor, ingresa tu dirección de Mail.");
            mail.focus();
            return false;
        } else if (!mailRegex.test(mailValor)) {
            alert("El Mail no es válido. Ejemplo: nombre@correo.com");
            mail.focus();
            return false;
        }

        if (nombreValor === "") {
            alert("Por favor, ingresa tu Nombre.");
            nombre.focus();
            return false;
        } else if (!nombreRegex.test(nombreValor)) {
            alert("El campo Nombre solo puede contener letras y espacios.");
            nombre.focus();
            return false;
        }

        if (comentariosValor === "") {
            alert("Por favor, escribe un comentario.");
            comentarios.focus();
            return false;
        }

        form.submit();
    };

    if (form) {
        form.addEventListener('submit', validate);
    }
});