const urlUsuarios = 'https://jsonplaceholder.typicode.com/users';
const urlPublicaciones = 'https://jsonplaceholder.typicode.com/posts';
const urlComentarios = 'https://jsonplaceholder.typicode.com/comments';
const urlTareas = 'https://jsonplaceholder.typicode.com/todos';

window.onload = function () {
    $('#divTablaUsuarios').hide();
    $('#divTablaPublicaciones').hide();
    $('#divTablaComentarios').hide();
    $('#divTablaTareas').hide();
    seleccionarData();
};

function destruirTablas() {
    ['tablaUsuarios', 'tablaPublicaciones', 'tablaComentarios', 'tablaTareas'].forEach(function (id) {
        const selector = '#' + id;
        if ($.fn.dataTable.isDataTable(selector)) {
            $(selector).DataTable().destroy();
        }
    });
}

function seleccionarData() {
    const select = $('#selectDatos');
    destruirTablas();

    const opciones = {
        '1': {
            selector: '#tablaUsuarios',
            contenedor: '#divTablaUsuarios',
            ajax: { url: urlUsuarios, dataSrc: '' },
            columns: [
                { data: 'id' },
                { data: 'name' },
                { data: 'username' },
                { data: 'email' },
                { data: 'website' }
            ]
        },
        '2': {
            selector: '#tablaPublicaciones',
            contenedor: '#divTablaPublicaciones',
            ajax: { url: urlPublicaciones, dataSrc: '' },
            columns: [
                { data: 'id' },
                { data: 'userId' },
                { data: 'title' },
                { data: 'body' }
            ]
        },
        '3': {
            selector: '#tablaComentarios',
            contenedor: '#divTablaComentarios',
            ajax: { url: urlComentarios, dataSrc: '' },
            columns: [
                { data: 'id' },
                { data: 'postId' },
                { data: 'name' },
                { data: 'email' },
                { data: 'body' }
            ]
        },
        '4': {
            selector: '#tablaTareas',
            contenedor: '#divTablaTareas',
            ajax: { url: urlTareas, dataSrc: '' },
            columns: [
                { data: 'id' },
                { data: 'userId' },
                { data: 'title' },
                { data: 'completed', render: function (data) { return data ? 'Finalizada' : 'Pendiente'; } }
            ]
        }
    };

    const config = opciones[select.val()];
    if (!config) return;

    const tablaOptions = {
        ajax: config.ajax,
        columns: config.columns
    };

    if (window.lenguaje) {
        tablaOptions.language = window.lenguaje;
    }

    $('#divTablaUsuarios').hide();
    $('#divTablaPublicaciones').hide();
    $('#divTablaComentarios').hide();
    $('#divTablaTareas').hide();
    $(config.contenedor).show();
    $(config.selector).DataTable(tablaOptions);
};