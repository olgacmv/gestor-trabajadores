# Constructora LUNDEZ: registro de personal

Aplicación web para registrar, listar y eliminar trabajadores de una empresa constructora. Funciona completamente en el navegador, sin servidor ni instalación.

> LUNDEZ es una empresa ficticia, creada para un trabajo académico.

## Funcionalidades

- Registro de trabajadores con nombre, apellido, fecha de nacimiento, correo, cargo y fecha de ingreso.
- Validación al salir de cada campo y al enviar el formulario.
- Control de correos duplicados, sin distinguir mayúsculas de minúsculas.
- Verificación de que el trabajador tenga 18 años cumplidos a la fecha de ingreso.
- Confirmación en una ventana modal antes de agregar o eliminar.
- Listado que se actualiza con cada cambio.
- Diseño adaptable a computador y celular.

## Tecnologías

- HTML5
- CSS3
- JavaScript, sin frameworks
- Bootstrap 5.3.8 y Bootstrap Icons 1.11.3, cargados desde internet

## Cómo ejecutarlo

1. Descarga o clona este repositorio.
2. Abre `index.html` en el navegador.

Se necesita conexión a internet para cargar Bootstrap.

## Estructura

```text
├── index.html            Página principal
├── css/
│   └── styles.css        Estilos propios
└── assets/
    ├── js/
    │   └── personal.js   Lógica de la aplicación
    └── img/
        └── favicon/      Íconos del sitio
```

## Limitaciones conocidas

- Los registros se pierden al recargar la página.
- La validación del correo es básica: solo comprueba que contenga `@` y `.`.
- Se aceptan fechas de nacimiento y de ingreso futuras.

## Mejoras planificadas

| Versión | Contenido |
|---|---|
| v1.0 | Versión entregada en la evaluación |
| v1.1 | README y corrección de errores |
| v1.2 | Guardado de los datos en el navegador |
| v1.3 | Edición, búsqueda y filtro de trabajadores |
| v1.4 | Casos de prueba documentados |
| v2.0 | Publicación en línea con GitHub Pages |

## Autoría

- **Versión 1.0:** trabajo grupal del Instituto Profesional San Sebastián. Integrantes: Gerson Osterlund y Olga Mendez.
- **Mejoras desde la versión 1.1:** Olga Mendez ([olgacmv](https://github.com/olgacmv)).
