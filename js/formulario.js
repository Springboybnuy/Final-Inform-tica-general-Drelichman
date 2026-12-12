document.addEventListener('DOMContentLoaded', function() {

    const form = document.querySelector('.nv-form');

    const validate = (e) => {
        e.preventDefault();
        const mail = document.querySelector('#mail');
        const nombre = document.querySelector('#nombre');
        const comentarios = document.querySelector('#comentarios');

        const mailRegex = /^\S+@\S+\.\S+$/;
        const nombreRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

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