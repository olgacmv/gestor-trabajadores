/* jshint esversion: 6 */
/* globals bootstrap */

// ===== Estado de la aplicación =====

// Array que almacena los trabajadores registrados
let trabajadores = [];

const CLAVE_ALMACENAMIENTO = 'gestor-trabajadores';

// Acción que está pendiente de confirmación en el modal
let accionPendiente = null;

// Correo del trabajador que se va a eliminar
let correoAEliminar = null;

// Correo original del trabajador que se está editando
let correoEnEdicion = null;

// Temporizador pendiente para limpiar el mensaje
let temporizadorMensaje = null;

// Instancia del modal de Bootstrap
const modalConfirmacion = new bootstrap.Modal(document.getElementById('modalConfirmacion'));

// ===== Almacenamiento en el navegador =====

// Guarda los trabajadores en el almacenamiento local
function guardarTrabajadores() {
    try {
        localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(trabajadores));
    } catch (error) {
        console.warn('No se pudieron guardar los trabajadores en localStorage.', error);
    }
}

// Carga los trabajadores guardados, o devuelve un array vacío si los datos no son válidos
function cargarTrabajadores() {
    try {
        const datos = JSON.parse(localStorage.getItem(CLAVE_ALMACENAMIENTO));
        return Array.isArray(datos) ? datos : [];
    } catch (error) {
        return [];
    }
}

// ===== Funciones utilitarias de validación =====

// Devuelve la fecha actual en formato AAAA-MM-DD usando la hora local
function obtenerFechaActual() {
    const fecha = new Date();
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const dia = String(fecha.getDate()).padStart(2, '0');
    return `${fecha.getFullYear()}-${mes}-${dia}`;
}

// Verifica si una fecha es posterior a la fecha actual
function esFechaFutura(fecha) {
    return fecha > obtenerFechaActual();
}

// Exige texto sin espacios ni @ antes del @ y un dominio con segmentos separados por puntos
function formatoCorreoValido(correo) {
    return /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(correo);
}

// Verifica si el correo ya existe en la lista
function correoYaRegistrado(correo) {
    return trabajadores.some(function (trabajador) {
        return trabajador.correo !== correoEnEdicion &&
            trabajador.correo.toLowerCase() === correo.toLowerCase();
    });
}

// Calcula la fecha en que la persona cumple 18 años
function fechaMayoriaEdad(fechaNacimiento) {
    const partes = fechaNacimiento.split('-');
    const anio = String(Number(partes[0]) + 18).padStart(4, '0');
    return `${anio}-${partes[1]}-${partes[2]}`;
}

// Verifica que el ingreso sea posterior a la mayoría de edad
function ingresoEsValido(fechaNacimiento, fechaIngreso) {
    const minima = fechaMayoriaEdad(fechaNacimiento);
    return fechaIngreso >= minima;
}

// Busca un trabajador por su correo
function buscarTrabajador(correo) {
    return trabajadores.find(function (trabajador) {
        return trabajador.correo === correo;
    });
}

// ===== Recolección y validación del formulario =====

// Devuelve un objeto con los valores del formulario
function obtenerDatosFormulario() {
    return {
        nombre: document.getElementById('nombre').value.trim(),
        apellido: document.getElementById('apellido').value.trim(),
        nacimiento: document.getElementById('nacimiento').value,
        correo: document.getElementById('correo').value.trim(),
        cargo: document.getElementById('cargo').value,
        ingreso: document.getElementById('ingreso').value
    };
}

// ===== Validación por campo =====

// Valida que el nombre tenga contenido
function validarNombre(datos, errores) {
    if (datos.nombre === '') {
        errores.push('El nombre es obligatorio.');
    }
}

// Valida que el apellido tenga contenido
function validarApellido(datos, errores) {
    if (datos.apellido === '') {
        errores.push('El apellido es obligatorio.');
    }
}

// Valida que exista fecha de nacimiento
function validarNacimiento(datos, errores) {
    if (datos.nacimiento === '') {
        errores.push('La fecha de nacimiento es obligatoria.');
    } else if (esFechaFutura(datos.nacimiento)) {
        errores.push('La fecha de nacimiento no puede ser futura.');
    }
}

// Valida presencia, formato y unicidad del correo
function validarCorreo(datos, errores) {
    if (datos.correo === '') {
        errores.push('El correo es obligatorio.');
    } else if (!formatoCorreoValido(datos.correo)) {
        errores.push('El correo no tiene un formato válido.');
    } else if (correoYaRegistrado(datos.correo)) {
        errores.push('Ese correo ya está registrado para otro trabajador.');
    }
}

// Valida que se haya seleccionado un cargo
function validarCargo(datos, errores) {
    if (datos.cargo === '') {
        errores.push('Debes seleccionar un cargo.');
    }
}

// Valida la fecha de ingreso contra la mayoría de edad
function validarIngreso(datos, errores) {
    if (datos.ingreso === '') {
        errores.push('La fecha de ingreso es obligatoria.');
    } else if (esFechaFutura(datos.ingreso)) {
        errores.push('La fecha de ingreso no puede ser futura.');
    } else if (datos.nacimiento !== '' && !ingresoEsValido(datos.nacimiento, datos.ingreso)) {
        errores.push('La fecha de ingreso debe ser posterior a que el trabajador cumpla 18 años.');
    }
}

// Reúne los errores de todos los campos
function obtenerErrores(datos) {
    const errores = [];

    validarNombre(datos, errores);
    validarApellido(datos, errores);
    validarNacimiento(datos, errores);
    validarCorreo(datos, errores);
    validarCargo(datos, errores);
    validarIngreso(datos, errores);

    return errores;
}

// ===== Mensajes de validación =====

// Limpia el contenedor de mensajes
function limpiarMensaje() {
    clearTimeout(temporizadorMensaje);
    temporizadorMensaje = null;
    const contenedor = document.getElementById('mensajeValidacion');
    contenedor.innerHTML = '';
    contenedor.className = 'mt-3';
}

// Muestra la lista de errores
function mostrarErrores(errores) {
    limpiarMensaje();
    const contenedor = document.getElementById('mensajeValidacion');
    contenedor.className = 'mt-3 alert alert-danger';

    const titulo = document.createElement('p');
    titulo.textContent = 'Revisa los siguientes campos:';
    contenedor.appendChild(titulo);

    const lista = document.createElement('ul');
    errores.forEach(function (error) {
        const item = document.createElement('li');
        item.textContent = error;
        lista.appendChild(item);
    });
    contenedor.appendChild(lista);
}

// Muestra un mensaje de éxito
function mostrarExito(mensaje) {
    limpiarMensaje();
    const contenedor = document.getElementById('mensajeValidacion');
    contenedor.className = 'mt-3 alert alert-success';
    contenedor.textContent = mensaje;
    temporizadorMensaje = setTimeout(limpiarMensaje, 4000);
}

// ===== Modal de confirmación =====

// Ajusta el título y el mensaje del modal según la acción
function prepararConfirmacion(titulo, mensaje) {
    document.getElementById('tituloConfirmacion').textContent = titulo;
    document.querySelector('#modalConfirmacion .modal-body p').textContent = mensaje;
}

// Construye el resumen de datos que se muestra en el modal
function construirResumen(datos) {
    const contenedor = document.getElementById('resumenTrabajador');
    contenedor.innerHTML = '';

    const lista = document.createElement('ul');
    lista.className = 'list-unstyled';

    const campos = [
        `Nombre: ${datos.nombre} ${datos.apellido}`,
        `Correo: ${datos.correo}`,
        `Cargo: ${datos.cargo}`,
        `Fecha de ingreso: ${datos.ingreso}`
    ];

    campos.forEach(function (texto) {
        const item = document.createElement('li');
        item.textContent = texto;
        lista.appendChild(item);
    });

    contenedor.appendChild(lista);
}

// Abre el modal para confirmar un registro
function abrirConfirmacionRegistro(datos) {
    accionPendiente = 'agregar';
    prepararConfirmacion('Confirmar registro', '¿Deseas agregar al siguiente trabajador?');
    construirResumen(datos);
    modalConfirmacion.show();
}

// Abre el modal para confirmar una eliminación
function abrirConfirmacionEliminacion(trabajador) {
    accionPendiente = 'eliminar';
    correoAEliminar = trabajador.correo;
    prepararConfirmacion('Confirmar eliminación', '¿Deseas eliminar a este trabajador del registro?');
    construirResumen(trabajador);
    modalConfirmacion.show();
}

// Abre el modal para confirmar los cambios de un trabajador
function abrirConfirmacionEdicion(datos) {
    accionPendiente = 'editar';
    prepararConfirmacion('Confirmar cambios', '¿Deseas guardar los cambios de este trabajador?');
    construirResumen(datos);
    modalConfirmacion.show();
}

// Cierra el modal
function cerrarConfirmacion() {
    document.activeElement.blur();
    modalConfirmacion.hide();
}

// ===== Gestión de los datos =====

// Agrega un trabajador al array
function agregarTrabajador(datos) {
    trabajadores.push(datos);
    guardarTrabajadores();
}

// Elimina del array el trabajador con el correo indicado
function eliminarTrabajador(correo) {
    trabajadores = trabajadores.filter(function (trabajador) {
        return trabajador.correo !== correo;
    });
    guardarTrabajadores();
}

// Actualiza los datos del trabajador sin cambiar su posición en el array
function actualizarTrabajador(correoOriginal, datos) {
    const indice = trabajadores.findIndex(function (trabajador) {
        return trabajador.correo === correoOriginal;
    });

    if (indice !== -1) {
        trabajadores[indice] = datos;
    }

    guardarTrabajadores();
}

// Cambia los textos y el botón del formulario según el modo activo
function mostrarModoEdicion(editando) {
    document.querySelector('#form-per legend').textContent = editando
        ? 'Editar trabajador'
        : 'Formulario de Registro';
    document.querySelector('#form-per button[type="submit"]').textContent = editando
        ? 'Guardar cambios'
        : 'Agregar trabajador';
    document.getElementById('btnCancelarEdicion').hidden = !editando;
}

// Carga un trabajador en el formulario y activa el modo edición
function iniciarEdicion(trabajador) {
    correoEnEdicion = trabajador.correo;
    document.getElementById('nombre').value = trabajador.nombre;
    document.getElementById('apellido').value = trabajador.apellido;
    document.getElementById('nacimiento').value = trabajador.nacimiento;
    document.getElementById('correo').value = trabajador.correo;
    document.getElementById('cargo').value = trabajador.cargo;
    document.getElementById('ingreso').value = trabajador.ingreso;
    limpiarTodasLasMarcas();
    limpiarMensaje();
    mostrarModoEdicion(true);
    document.getElementById('formularioPersonal').scrollIntoView();
    document.getElementById('nombre').focus({ preventScroll: true });
}

// Restablece el formulario y sale del modo edición
function terminarEdicion() {
    document.activeElement.blur();
    correoEnEdicion = null;
    document.getElementById('form-per').reset();
    limpiarTodasLasMarcas();
    mostrarModoEdicion(false);
}

// ===== Búsqueda =====

// Normaliza el texto para comparar sin distinguir mayúsculas ni tildes
function normalizarTexto(texto) {
    return texto.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Devuelve los trabajadores que coinciden con la búsqueda y el filtro de cargo
function obtenerTrabajadoresVisibles() {
    const busqueda = normalizarTexto(document.getElementById('buscador').value);
    const filtroCargo = document.getElementById('filtroCargo').value;

    return trabajadores.filter(function (trabajador) {
        const textoTrabajador = normalizarTexto(
            `${trabajador.nombre} ${trabajador.apellido} ${trabajador.correo}`
        );
        const coincideBusqueda = textoTrabajador.includes(busqueda);
        const coincideCargo = filtroCargo === '' || trabajador.cargo === filtroCargo;
        return coincideBusqueda && coincideCargo;
    });
}

// Limpia la búsqueda y el filtro de cargo
function limpiarBusqueda() {
    document.getElementById('buscador').value = '';
    document.getElementById('filtroCargo').value = '';
}

// ===== Construcción de la tabla =====

// Crea el botón de eliminar de una fila
function crearBotonEliminar(correo) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'btn btn-sm boton-eliminar';
    boton.textContent = 'Eliminar';
    boton.dataset.correo = correo;
    boton.addEventListener('click', manejarClicEliminar);
    return boton;
}

// Crea el botón de editar de una fila
function crearBotonEditar(correo) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'btn btn-sm boton-enviar me-2';
    boton.textContent = 'Editar';
    boton.dataset.correo = correo;
    boton.addEventListener('click', manejarClicEditar);
    return boton;
}

// Crea una fila de la tabla a partir de un trabajador
function crearFila(trabajador) {
    const fila = document.createElement('tr');
    const valores = [
        trabajador.nombre,
        trabajador.apellido,
        trabajador.nacimiento,
        trabajador.correo,
        trabajador.cargo,
        trabajador.ingreso
    ];

    valores.forEach(function (valor) {
        const celda = document.createElement('td');
        celda.textContent = valor;
        fila.appendChild(celda);
    });

    const celdaAcciones = document.createElement('td');
    celdaAcciones.className = 'text-nowrap';
    celdaAcciones.appendChild(crearBotonEditar(trabajador.correo));
    celdaAcciones.appendChild(crearBotonEliminar(trabajador.correo));
    fila.appendChild(celdaAcciones);

    return fila;
}

// Muestra el aviso correspondiente u oculta el aviso si hay resultados
function actualizarAvisoVacio(cantidadVisible) {
    const aviso = document.getElementById('sinRegistros');
    if (trabajadores.length === 0) {
        aviso.textContent = 'No hay trabajadores registrados.';
    } else if (cantidadVisible === 0) {
        aviso.textContent = 'Ningún trabajador coincide con la búsqueda.';
    }
    aviso.hidden = cantidadVisible > 0;
}

// Redibuja la tabla completa a partir del array
function dibujarTabla() {
    const cuerpo = document.getElementById('cuerpoTabla');
    const trabajadoresVisibles = obtenerTrabajadoresVisibles();
    cuerpo.innerHTML = '';

    trabajadoresVisibles.forEach(function (trabajador) {
        cuerpo.appendChild(crearFila(trabajador));
    });

    actualizarAvisoVacio(trabajadoresVisibles.length);
}

// ===== Manejadores de eventos =====

// Maneja el envío del formulario
function manejarEnvio(evento) {
    evento.preventDefault();
    const datos = obtenerDatosFormulario();
    const errores = obtenerErrores(datos);

    if (errores.length > 0) {
        mostrarErrores(errores);
        marcarTodosLosCampos();
    } else {
        limpiarMensaje();
        if (correoEnEdicion !== null) {
            abrirConfirmacionEdicion(datos);
        } else {
            abrirConfirmacionRegistro(datos);
        }
    }
}

// Maneja el clic en un botón editar de la tabla
function manejarClicEditar(evento) {
    const correo = evento.target.dataset.correo;
    const trabajador = buscarTrabajador(correo);
    iniciarEdicion(trabajador);
}

// Maneja el clic en un botón eliminar de la tabla
function manejarClicEliminar(evento) {
    const correo = evento.target.dataset.correo;
    const trabajador = buscarTrabajador(correo);
    abrirConfirmacionEliminacion(trabajador);
}

// Ejecuta la acción que estaba pendiente de confirmación
function manejarConfirmacion() {
    if (accionPendiente === 'agregar') {
        const datos = obtenerDatosFormulario();
        agregarTrabajador(datos);
        mostrarExito(`${datos.nombre} ${datos.apellido} fue agregado correctamente.`);
        document.getElementById('form-per').reset();
        limpiarTodasLasMarcas();
        limpiarBusqueda();
    } else if (accionPendiente === 'editar') {
        const datos = obtenerDatosFormulario();
        actualizarTrabajador(correoEnEdicion, datos);
        mostrarExito(`${datos.nombre} ${datos.apellido} fue actualizado correctamente.`);
        terminarEdicion();
        limpiarBusqueda();
    } else if (accionPendiente === 'eliminar') {
        const trabajador = buscarTrabajador(correoAEliminar);
        eliminarTrabajador(correoAEliminar);
        mostrarExito(`${trabajador.nombre} ${trabajador.apellido} fue eliminado del registro.`);
        if (correoAEliminar === correoEnEdicion) {
            terminarEdicion();
        }
        correoAEliminar = null;
    }

    dibujarTabla();
    cerrarConfirmacion();
    accionPendiente = null;
}

// Cancela la acción pendiente y cierra el modal
function manejarCancelacion() {
    accionPendiente = null;
    correoAEliminar = null;
    cerrarConfirmacion();
}

// ===== Validación en tiempo real =====

// Asocia cada campo con su función validadora
const validadores = {
    nombre: validarNombre,
    apellido: validarApellido,
    nacimiento: validarNacimiento,
    correo: validarCorreo,
    cargo: validarCargo,
    ingreso: validarIngreso
};

// Devuelve el primer error de un campo, o null si es válido
function obtenerErrorDeCampo(idCampo, datos) {
    const errores = [];
    const validador = validadores[idCampo];

    if (validador) {
        validador(datos, errores);
    }

    return errores.length > 0 ? errores[0] : null;
}

// Marca un campo como inválido y muestra su mensaje
function marcarInvalido(campo, mensaje) {
    campo.classList.remove('is-valid');
    campo.classList.add('is-invalid');
    document.getElementById(campo.dataset.error).textContent = mensaje;
}

// Marca un campo como válido
function marcarValido(campo) {
    campo.classList.remove('is-invalid');
    campo.classList.add('is-valid');
    document.getElementById(campo.dataset.error).textContent = '';
}

// Quita las marcas de validación de un campo
function limpiarMarca(campo) {
    campo.classList.remove('is-invalid', 'is-valid');
    document.getElementById(campo.dataset.error).textContent = '';
}

// Valida un campo individual
function validarCampo(campo) {
    const datos = obtenerDatosFormulario();
    const error = obtenerErrorDeCampo(campo.id, datos);

    if (error !== null) {
        marcarInvalido(campo, error);
    } else {
        marcarValido(campo);
    }
}

// Valida todos los campos del formulario
function marcarTodosLosCampos() {
    const campos = document.querySelectorAll('#form-per [data-error]');
    campos.forEach(validarCampo);
}

// Maneja la salida del foco de un campo
function manejarSalidaCampo(evento) {
    validarCampo(evento.target);
}

// Evita que el botón de envío quite el foco del último campo
function evitarPerdidaDeFoco(evento) {
    evento.preventDefault();
}

// Limpia todas las marcas del formulario
function limpiarTodasLasMarcas() {
    const campos = document.querySelectorAll('#form-per [data-error]');
    campos.forEach(limpiarMarca);
}

// Asocia la validación en tiempo real a cada campo
function inicializarValidacionEnVivo() {
    const campos = document.querySelectorAll('#form-per [data-error]');
    campos.forEach(function (campo) {
        campo.addEventListener('blur', manejarSalidaCampo);
    });
}

// Cierra el menú si está abierto
function cerrarMenu() {
    const menu = document.getElementById('menuPrincipal');

    if (menu && menu.classList.contains('show')) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
}

// Asocia el cierre del menú a sus enlaces
function inicializarMenu() {
    const enlaces = document.querySelectorAll('.menu a');
    enlaces.forEach(function (enlace) {
        enlace.addEventListener('click', cerrarMenu);
    });
}

// ===== Inicialización =====

function inicializar() {
    trabajadores = cargarTrabajadores();
    document.getElementById('form-per').addEventListener('submit', manejarEnvio);
    document.querySelector('#form-per button[type="submit"]').addEventListener('mousedown', evitarPerdidaDeFoco);
    document.getElementById('btnConfirmar').addEventListener('click', manejarConfirmacion);
    document.getElementById('btnCancelar').addEventListener('click', manejarCancelacion);
    document.getElementById('btnCerrarConfirmacion').addEventListener('click', manejarCancelacion);
    document.getElementById('btnCancelarEdicion').addEventListener('click', function () {
        limpiarMensaje();
        terminarEdicion();
    });
    document.getElementById('btnCancelarEdicion').addEventListener('mousedown', evitarPerdidaDeFoco);
    document.getElementById('buscador').addEventListener('input', dibujarTabla);
    document.getElementById('filtroCargo').addEventListener('change', dibujarTabla);
    inicializarValidacionEnVivo();
    inicializarMenu();
    limpiarBusqueda();
    dibujarTabla();
}

inicializar();