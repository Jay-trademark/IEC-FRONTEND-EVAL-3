// Deberá incluir validaciones para cada uno de los campos del formulario web.
// Estas validaciones deberán ser realizadas mediante JavaScript y deberán asegurar
// que los datos ingresados por el usuario cumplan con los criterios establecidos y 
// además mostrar de forma clara los errores encontrados, por ejemplo asignando clases 
// como "is-invalid" de bootstrap.

// Botones.
// !Cancelar.
// Botón que deberá limpiar por completo el formulario y dejar todos los campos
// en sus valores por defecto. Esta acción deberá ser realizada por una función codificada en 
// *JavaScript.

// Enviar. Deberá realizar las validaciones especificadas en el apartado anterior. 
// Además deberá realizar el “envío” de los datos cuando sea completada la validación.
// El envío será simulado mediante un mensaje de tipo 
// !alert()
// o mediante un modal indicando que el envío de datos ha sido correcto, pero sin contar con un
// backend, realmente no se enviará ningún dato. Una vez simulado el envío de datos, el 
// formulario deberá ser limpiado y dejar todos los campos en sus valores por defecto y volver
// a la página principal (index.html). Esta acción deberá ser realizada por una función codificada en
// *JavaScript.
function validarNombre(valor) {
    const regex = /^[a-zA-ZÀ-ÿ\s]{1,40}$/;
    return regex.test(valor);
}

function validarUsuario(valor) {
    const regex = /^[a-zA-Z0-9_]{4,16}$/;
    return regex.test(valor);
}

function validarFecha(valor) {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    return regex.test(valor);
}


function validarEmail(valor) {
    const regex = /^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)*@[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)*[.][a-zA-Z]{2,5}$/;
    return regex.test(valor);
}

function validarWeb(valor) {
    const regex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    return regex.test(valor);
}

function validarCampo(input) {
    const valor = input.value.trim();
    let valido = false;
    let mensaje = '';
    const esVacio = valor === '';

    switch (input.id) {
        case 'name':
            if (esVacio) {
                mensaje = 'Este campo es obligatorio.';
            } else {
                valido = validarNombre(valor);
                mensaje = 'Ingrese un nombre válido.';
            }
            break;
        case 'user':
            if (esVacio) {
                mensaje = 'Este campo es obligatorio.';
            } else {
                valido = validarUsuario(valor);
                mensaje = 'El usuario debe tener entre 4 y 16 caracteres. Solo se permiten letras, números y guiones bajos.';
            }
            break;
        case 'date':
            if (esVacio) {
                mensaje = 'Este campo es obligatorio.';
            } else {
                valido = validarFecha(valor);
                mensaje = 'Seleccione una fecha válida.';
            }
            break;
        case 'email':
            if (esVacio) {
                mensaje = 'Este campo es obligatorio.';
            } else {
                valido = validarEmail(valor);
                mensaje = 'Ingrese un correo válido.';
            }
            break;
        case 'website':
            if (esVacio) {
                valido = true;
                mensaje = '';
            } else {
                valido = validarWeb(valor);
                mensaje = 'Ingrese un sitio web válido.';
            }
            break;
    }

    input.classList.toggle('is-invalid', !valido);
    input.classList.toggle('is-valid', valido && !esVacio);

    const feedback = input.nextElementSibling;
    if (feedback && feedback.classList.contains('invalid-feedback')) {
        feedback.textContent = valido || (input.id === 'website' && esVacio) ? '' : mensaje;
    }

    return valido;
}

function validarFormulario() {
    const campos = document.querySelectorAll('#name, #user, #email, #date, #website');
    const resultados = Array.from(campos).map(validarCampo);
    const valido = resultados.every(Boolean);

    if (!valido) {
        alert('Por favor, corrige los campos marcados.');
    } else {
        alert('Formulario enviado correctamente.');
        limpiarFormulario();
    }

    return false;
}

function limpiarFormulario() {
    const formulario = document.getElementById('formRegistro');
    if (formulario) {
        formulario.reset();
        formulario.querySelectorAll('input').forEach(function (input) {
            input.classList.remove('is-invalid', 'is-valid');
        });
    }
}

function prueba() {
    limpiarFormulario();
}
