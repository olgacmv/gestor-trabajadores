# Casos de prueba

Pruebas funcionales de la aplicación de registro de personal, ejecutadas manualmente en el navegador.

## Datos de la ejecución

| Dato | Valor |
|---|---|
| Versión probada | v1.3 |
| Ejecutado por | Olga Méndez |
| Fecha | 28-12-2026 |
| Navegador y versión | Google Chrome Versión 159.0.8154.113 (Build oficial) (64 bits) |
| Sistema operativo | Windows 11 Pro 26H2 |

## Cómo ejecutar

1. Elimina todos los trabajadores del listado antes de comenzar.
2. Ejecuta los casos **en orden**, porque algunos usan los datos que dejó el anterior.
3. En **Obtenido**, escribe lo que viste.
4. En **Estado**, escribe `Aprobado`, `Falló` o `Bloqueado` (si no se pudo ejecutar).
5. Si un caso falla, crea un issue y anota su número en **Obtenido**.

### Datos ficticios

| Nombre | Apellido | Nacimiento | Correo | Cargo | Ingreso |
|---|---|---|---|---|---|
| José | Muñoz | 10-05-1990 | jose@example.com | Maestro | 15-01-2020 |
| Ana | Pérez | 20-08-1985 | ana@example.com | Ayudante | 01-03-2019 |
| Leo | Rojas | 03-11-1992 | leo@example.com | Maestro | 10-06-2021 |
| Eva | Soto | 12-02-1995 | eva@example.com | Ayudante | 05-04-2022 |

Eva se usa solo para probar validaciones: no debe quedar registrada.

## Registro

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-01 | Lista vacía | Revisar el listado sin trabajadores. | Aparece "No hay trabajadores registrados." | Aparece "No hay trabajadores registrados." | Aprobado |
| CP-02 | Registro válido | Completar los datos de José, agregar y confirmar. | Aparece un mensaje de éxito y José queda en el listado. | Aparece un mensaje de éxito y José queda en el listado | Aprobado |
| CP-03 | Cancelar y luego confirmar | Completar los datos de Ana, agregar y cancelar. Agregar otra vez y confirmar. | Al cancelar, Ana no aparece en el listado y el formulario conserva sus datos. Al confirmar, queda registrada. | Al cancelar, Ana no aparece en el listado y el formulario conserva sus datos.  Al confirmar, queda registrada. | Aprobado |

## Validaciones

En estos casos, usar los datos de Eva y cambiar solo lo indicado. Si se abre la confirmación, cancelar.

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-04 | Formulario vacío | Recargar la página y presionar "Agregar trabajador" sin completar nada. | Los seis campos quedan en rojo y la lista muestra seis errores. | Los seis campos quedan en rojo y la lista muestra seis errores. | Aprobado |
| CP-05 | Correos inválidos | Probar `a@@b.com`, `hola@.com` y `hola@dominio..com`. | Los tres muestran "El correo no tiene un formato válido." | Los tres muestran "El correo no tiene un formato válido." | Aprobado |
| CP-06 | Correo duplicado | Usar `JOSE@example.com`. | Muestra "Ese correo ya está registrado para otro trabajador." | Muestra "Ese correo ya está registrado para otro trabajador." | Aprobado |
| CP-07 | Nacimiento futuro | Usar la fecha de mañana como nacimiento. | Muestra "La fecha de nacimiento no puede ser futura." También aparece el error de los 18 años. | Muestra "La fecha de nacimiento no puede ser futura." También aparece el error de los 18 años. | Aprobado |
| CP-08 | Ingreso futuro | Usar la fecha de mañana como ingreso. | Muestra "La fecha de ingreso no puede ser futura." | Muestra "La fecha de ingreso no puede ser futura." | Aprobado |
| CP-09 | Ingreso hoy | Usar la fecha de hoy como ingreso. | No hay errores y se abre la confirmación. | No hay errores y se abre la confirmación. | Aprobado |
| CP-10 | Día anterior a cumplir 18 | Nacimiento 01-03-2000 e ingreso 28-02-2018. | Muestra el error de los 18 años. | Muestra el error de los 18 años. | Aprobado |
| CP-11 | Día en que cumple 18 | Nacimiento 01-03-2000 e ingreso 01-03-2018. | No hay errores y se abre la confirmación. | No hay errores y se abre la confirmación. | Aprobado |
| CP-12 | Los errores no se borran solos | Registrar a Leo y confirmar. Antes de 4 segundos, presionar "Agregar trabajador" con el formulario vacío y esperar 5 segundos. | Leo queda registrado y la lista de errores sigue visible. | Leo queda registrado y la lista de errores sigue visible. | Aprobado |

## Edición

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-13 | Editar sin cambiar el correo | Editar a Ana, cambiar su cargo a Administrativo, guardar y confirmar. | El cargo cambia y no aparece el error de correo duplicado. | El cargo cambia y no aparece el error de correo duplicado. | Aprobado |
| CP-14 | Usar un correo ajeno | Editar a Ana, poner `leo@example.com` y guardar. | Muestra "Ese correo ya está registrado para otro trabajador." | Muestra "Ese correo ya está registrado para otro trabajador." | Aprobado |
| CP-15 | Cancelar la edición | Sin salir de la edición anterior, presionar "Cancelar edición". | El formulario queda vacío, el botón vuelve a "Agregar trabajador" y Ana conserva su correo. | El formulario queda vacío, el botón vuelve a "Agregar trabajador" y Ana conserva su correo. | Aprobado |
| CP-16 | Cambiar a un correo nuevo | Editar a Ana, poner `ana.perez@example.com`, guardar y confirmar. | El listado muestra el correo nuevo. | El listado muestra el correo nuevo. | Aprobado |

## Búsqueda y filtro

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-17 | Buscar sin tildes y en mayúsculas | Escribir `MUNOZ` en el buscador. | Aparece solo José. | Aparece solo José. | Aprobado |
| CP-18 | Sin resultados | Escribir `zzz` en el buscador. | Aparece "Ningún trabajador coincide con la búsqueda." | Aparece "Ningún trabajador coincide con la búsqueda." | Aprobado |
| CP-19 | Filtrar por cargo | Borrar la búsqueda y elegir el cargo Maestro. | Aparecen solo José y Leo. | Aparecen solo José y Leo. | Aprobado |
| CP-20 | Combinar filtro y búsqueda | Mantener el filtro Maestro y escribir `leo`. | Aparece solo Leo. | Aparece solo Leo. | Aprobado |

## Datos guardados y eliminación

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-21 | Conservar los datos | Presionar F5. | Aparecen José, Ana y Leo, sin búsqueda ni filtro. | Aparecen José, Ana y Leo, sin búsqueda ni filtro. | Aprobado |
| CP-22 | Eliminar | Eliminar a Leo y cancelar. Eliminarlo otra vez, confirmar y presionar F5. | Al cancelar, Leo sigue en el listado. Al confirmar, desaparece y no vuelve al recargar. | Al cancelar, Leo sigue en el listado. Al confirmar, desaparece y no vuelve al recargar. | Aprobado |
| CP-23 | Eliminar durante la edición | Presionar Editar en Ana y luego Eliminar en la misma fila. Confirmar. | Ana desaparece y el formulario vuelve a "Agregar trabajador", vacío. | Ana desaparece y el formulario vuelve a "Agregar trabajador", vacío. | Aprobado |

## Navegación

| ID | Caso | Pasos | Resultado esperado | Obtenido | Estado |
|---|---|---|---|---|---|
| CP-24 | Menú en computador | Presionar cada enlace del menú. | El título de cada sección se ve completo. | El título de cada sección se ve completo. | Aprobado |
| CP-25 | Menú en celular | Con un ancho de 390 px, abrir el menú y elegir cada sección. | El menú se cierra y el título se ve completo. | El menú se cierra y el título se ve completo. | Aprobado |

## Resumen

| Total | Aprobados | Fallidos | Bloqueados |
|---|---|---|---|
| 25 | 25 | 0 | 0 |
