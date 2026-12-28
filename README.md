# Constructora LUNDEZ: registro de personal

Aplicación web para registrar, buscar, editar y eliminar trabajadores de una empresa constructora. Funciona completamente en el navegador, sin servidor ni instalación.

> LUNDEZ es una empresa ficticia, creada para un trabajo académico.

**[Probar la aplicación en línea](https://olgacmv.github.io/gestor-trabajadores/)**

## Capturas

**Listado con búsqueda y filtro**

![Listado de trabajadores ficticios con buscador, filtro por cargo y botones para editar y eliminar](docs/capturas/listado.png)

**Validación del formulario**

![Formulario con los seis campos en rojo y la lista de errores](docs/capturas/validaciones.png)

**Edición en celular**

![Formulario de edición en una pantalla de celular](docs/capturas/celular.png)

## Funcionalidades

- Registro de trabajadores con nombre, apellido, fecha de nacimiento, correo, cargo y fecha de ingreso.
- Validación al salir de cada campo y al enviar el formulario.
- Validación del formato del correo y control de duplicados, sin distinguir mayúsculas de minúsculas.
- Rechazo de fechas de nacimiento y de ingreso futuras.
- Verificación de que el trabajador tenga 18 años cumplidos a la fecha de ingreso.
- Edición de los datos de un trabajador en el mismo formulario.
- Búsqueda por nombre, apellido o correo, sin distinguir mayúsculas ni tildes.
- Filtro por cargo, que se puede combinar con la búsqueda.
- Confirmación en una ventana modal antes de agregar, editar o eliminar.
- Listado que se actualiza con cada cambio.
- Conservación de los registros al recargar o cerrar la página, con `localStorage`.
- Diseño adaptable a computador y celular.

## Tecnologías

- HTML5
- CSS3
- JavaScript, sin frameworks
- Bootstrap 5.3.8 y Bootstrap Icons 1.11.3, cargados desde internet

## Cómo ejecutarlo

La forma más simple es abrir el [sitio publicado](https://olgacmv.github.io/gestor-trabajadores/). Para usarlo en tu computador:

1. Descarga o clona este repositorio.
2. Abre `index.html` en el navegador.

Se necesita conexión a internet para cargar Bootstrap.

## Estructura

```text
├── index.html            Página principal
├── css/
│   └── styles.css        Estilos propios
├── docs/
│   ├── capturas/         Imágenes del README
│   └── casos-de-prueba.md  Casos de prueba y resultados
└── assets/
    ├── js/
    │   └── personal.js   Lógica de la aplicación
    └── img/
        └── favicon/      Íconos del sitio
```

## Documentación técnica

El proyecto no usa clases de JavaScript: la lógica se organiza en funciones cortas, cada una con una sola tarea.

### HTML (`index.html`)

| Elemento | Uso en el proyecto |
|---|---|
| `header`, `nav`, `main`, `section`, `footer` | Estructura semántica de la página |
| `form`, `fieldset`, `legend`, `label` | Formulario de registro y edición |
| `novalidate` | Desactiva los mensajes del navegador, para mostrar los propios |
| `data-error` | Indica qué elemento muestra el error de cada campo |
| `aria-live`, `aria-label`, `role` | Apoyo a lectores de pantalla |
| Modal de Bootstrap | Confirmación antes de agregar, editar o eliminar |

### CSS (`css/styles.css`)

| Recurso | Uso en el proyecto |
|---|---|
| Variables en `:root` | Colores del sitio en un solo lugar |
| Flexbox en `body` | Mantiene el pie de página al final |
| `@media` | Ajustes para pantallas de hasta 575 px y 340 px |
| `scroll-padding-top` | Evita que el encabezado fijo tape los títulos |
| `.bloque-contenido` | Tarjeta blanca de cada sección |
| `.boton-enviar`, `.boton-eliminar` | Colores de los botones y su cambio al pasar el cursor |

### JavaScript (`assets/js/personal.js`)

| Grupo | Funciones principales | Qué hacen |
|---|---|---|
| Datos | `agregarTrabajador`, `actualizarTrabajador`, `eliminarTrabajador`, `buscarTrabajador` | Administran el arreglo `trabajadores` |
| Almacenamiento | `guardarTrabajadores`, `cargarTrabajadores` | Guardan y leen los datos en `localStorage` |
| Validación | `obtenerErrores`, `validarCorreo`, `validarIngreso`, `ingresoEsValido` | Revisan cada campo y reúnen los errores |
| Edición | `iniciarEdicion`, `terminarEdicion`, `mostrarModoEdicion` | Cambian el formulario entre registro y edición |
| Búsqueda | `normalizarTexto`, `obtenerTrabajadoresVisibles`, `limpiarBusqueda` | Filtran el listado por texto y cargo |
| Tabla | `crearFila`, `dibujarTabla`, `actualizarAvisoVacio` | Construyen el listado en pantalla |
| Eventos | `manejarEnvio`, `manejarConfirmacion`, `manejarClicEditar`, `manejarClicEliminar` | Responden a las acciones de la persona |
| Inicio | `inicializar` | Conecta los eventos y carga los datos guardados |

Sintaxis y técnicas utilizadas:

- **Métodos de arreglos:** `push`, `find`, `findIndex`, `some`, `filter` y `forEach`.
- **Plantillas de texto:** por ejemplo, `${datos.nombre} ${datos.apellido}`.
- **Expresión regular:** comprueba el formato del correo.
- **`try/catch`:** si los datos guardados están dañados, la aplicación inicia con la lista vacía.
- **`textContent`:** muestra los datos ingresados como texto, para que no se ejecuten como código HTML.
- **Fechas como texto `AAAA-MM-DD`:** se comparan directamente, sin errores por la zona horaria.
- **`normalize('NFD')`:** permite buscar sin distinguir tildes.

## Pruebas

La versión 1.3 se probó manualmente con 25 casos, todos aprobados. El detalle está en [docs/casos-de-prueba.md](docs/casos-de-prueba.md).

## Limitaciones conocidas

- Los registros se guardan sin cifrar y solo en el navegador usado. La aplicación es una demostración: no debe usarse con datos reales de personas.
- La validación del correo revisa el formato, no que la dirección exista.

## Versiones

| Versión | Contenido | Estado |
|---|---|---|
| v1.0 | Versión entregada en la evaluación | Lista |
| v1.1 | README y corrección de seis errores | Lista |
| v1.2 | Guardado de los datos en el navegador | Lista |
| v1.3 | Edición, búsqueda y filtro de trabajadores | Lista |
| v1.4 | Casos de prueba documentados | Lista |
| v2.0 | Publicación en línea con GitHub Pages | Lista |

## Autoría

- **Versión 1.0:** trabajo grupal del Instituto Profesional San Sebastián. Integrantes: Gerson Osterlund y Olga Méndez.
- **Mejoras desde la versión 1.1:** Olga Méndez ([olgacmv](https://github.com/olgacmv)).

## Uso de inteligencia artificial

Las mejoras desde la versión 1.1 se desarrollaron con apoyo de IA:

- **Claude:** planificación, redacción de los prompts y la documentación, y revisión del código.
- **GitHub Copilot:** escritura del código en Visual Studio Code.

Las decisiones, la aprobación de cada cambio y la ejecución de los 25 casos de prueba documentados son mías.

## Créditos

- [Bootstrap](https://getbootstrap.com) y [Bootstrap Icons](https://icons.getbootstrap.com), con licencia MIT. El ícono del sitio usa el dibujo `buildings-fill`, de Bootstrap Icons.
