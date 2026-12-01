# HU-003 · Responder los casos borde obligatorios

**Historia:** Como Carlos, jefe de área del proyecto X, quiero responder los casos borde obligatorios del tipo de historia que elegí para que no se olviden escenarios críticos.

**Prioridad:** Must (orden 3 de 6)
**Depende de:** HU-001 (el `Tipo de historia` define qué casos borde son obligatorios)

> **Sobre los ejemplos:** los escenarios usan historias de ejemplo ("Registrar cliente nuevo", "Consultar clientes activos") que Carlos escribiría en ReqForge para entregárselas a sus desarrolladores. Son datos de prueba: no son funcionalidades de ReqForge.

## Notas: reglas de negocio conocidas

### Catálogo de casos borde obligatorios (MVP)

Cada tipo de historia tiene exactamente 3 casos borde obligatorios:

| Tipo de historia | # | Caso borde | Pregunta que debe responderse |
|---|---|---|---|
| Formulario | 1 | Campos vacíos o formato inválido | Qué mensaje exacto se muestra y cómo se resaltan los campos |
| Formulario | 2 | Doble envío / clic múltiple | Cómo se evita duplicar el registro al hacer clic repetido en guardar |
| Formulario | 3 | Permisos insuficientes | Qué ocurre si un rol no autorizado intenta enviar el formulario |
| Listado/Reporte | 1 | Estado vacío (sin resultados) | Qué mensaje o vista se muestra cuando no hay datos que coincidan |
| Listado/Reporte | 2 | Volumen alto de datos | Cómo se pagina o limita la carga cuando existen miles de registros |
| Listado/Reporte | 3 | Alcance de visibilidad (permisos) | Si el usuario ve todos los registros o solo los propios o de su área |
| Acción/Proceso | 1 | Confirmación previa | Si requiere modal de confirmación antes de ejecutarse o si es reversible |
| Acción/Proceso | 2 | Fallo durante la ejecución | Qué pasa con los datos si falla la red o el servidor a mitad del proceso |
| Acción/Proceso | 3 | Precondición no cumplida | Si la acción se oculta, se deshabilita o muestra alerta cuando no se cumple el estado previo |
| Integración/API | 1 | Timeout o servicio externo caído | Si reintenta automáticamente, encola o muestra error inmediato |
| Integración/API | 2 | Payload inválido o incompleto | Si rechaza toda la operación o procesa parciales registrando el error |
| Integración/API | 3 | Fallo de autenticación / token | Cómo responde o notifica el sistema si la credencial externa es rechazada |

### Cuándo un caso borde está respondido

- Tiene la descripción del comportamiento esperado, o
- está marcado explícitamente "No aplica".
- Una descripción vacía o con solo espacios no cuenta como respondida.
- Para que la historia sea "Completa" (HU-004) deben estar respondidos los 3 casos borde (100%) del tipo seleccionado.

### Cambio de tipo de historia con respuestas previas

- Si Carlos ya respondió al menos 1 caso borde e intenta cambiar el `Tipo de historia`, se muestra una confirmación. Advierte que cambiarán los casos borde requeridos y que sus respuestas previas se conservarán por si vuelve al tipo anterior.
- Las respuestas del tipo anterior **no se eliminan**: se ocultan al cambiar de tipo y se restauran si vuelve a seleccionarlo.
- La validación de HU-004 evalúa exclusivamente los casos borde del tipo seleccionado en ese momento.

### Tipo obligatorio para avanzar

- Carlos no puede avanzar al paso de casos borde sin haber elegido el `Tipo de historia`.

## Pendiente de definir

- (Clase 4, `design.md`) Texto exacto de la confirmación al cambiar de tipo.

## Criterios de aceptación

```gherkin
Escenario: Ver los casos borde obligatorios del tipo seleccionado
  Dado que la historia "Consultar clientes activos" es de tipo "Listado/Reporte"
  Cuando Carlos abre el paso de casos borde
  Entonces ve exactamente 3 casos borde: "Estado vacío (sin resultados)", "Volumen alto de datos" y "Alcance de visibilidad (permisos)"

Escenario: No se puede avanzar a casos borde sin elegir el tipo
  Dado que la historia "Consultar clientes activos" no tiene tipo de historia elegido
  Cuando Carlos intenta avanzar al paso de casos borde
  Entonces sigue en el paso de tipo de historia
  Y no ve ningún caso borde

Escenario: Responder un caso borde con su comportamiento esperado
  Dado que la historia "Consultar clientes activos" es de tipo "Listado/Reporte"
  Cuando Carlos responde "Estado vacío (sin resultados)" con "Se muestra el mensaje 'No hay clientes activos'"
  Entonces el caso "Estado vacío (sin resultados)" queda respondido
  Y la historia muestra 1 de 3 casos borde respondidos

Escenario: Marcar un caso borde como "No aplica"
  Dado que la historia "Registrar cliente nuevo" es de tipo "Formulario"
  Cuando Carlos marca "Permisos insuficientes" como "No aplica"
  Entonces el caso "Permisos insuficientes" queda respondido sin descripción

Escenario: Descripción con solo espacios no cuenta como respondida
  Dado que la historia "Registrar cliente nuevo" es de tipo "Formulario"
  Cuando Carlos escribe "   " (solo espacios) en "Doble envío / clic múltiple" y no lo marca "No aplica"
  Entonces el caso "Doble envío / clic múltiple" queda sin responder

Escenario: Casos borde respondidos al 100%
  Dado que la historia "Registrar cliente nuevo" es de tipo "Formulario"
  Cuando Carlos responde "Campos vacíos o formato inválido" con "Se muestra 'El correo es obligatorio' y el campo se resalta en rojo"
  Y responde "Doble envío / clic múltiple" con "El botón Guardar se deshabilita tras el primer clic"
  Y marca "Permisos insuficientes" como "No aplica"
  Entonces la historia muestra 3 de 3 casos borde respondidos

Escenario: Cambiar de tipo con respuestas previas pide confirmación y conserva las respuestas
  Dado que la historia "Consultar clientes activos" es de tipo "Listado/Reporte"
  Y tiene respondido "Estado vacío (sin resultados)" con "Se muestra el mensaje 'No hay clientes activos'"
  Cuando Carlos cambia el tipo a "Acción/Proceso"
  Entonces se muestra una confirmación que advierte que cambiarán los casos borde requeridos y que las respuestas previas se conservarán
  Y al confirmar ve los casos "Confirmación previa", "Fallo durante la ejecución" y "Precondición no cumplida" sin responder
  Y la respuesta de "Estado vacío (sin resultados)" sigue guardada pero oculta

Escenario: Volver al tipo anterior restaura las respuestas
  Dado que la historia "Consultar clientes activos" cambió de "Listado/Reporte" a "Acción/Proceso"
  Y antes tenía respondido "Estado vacío (sin resultados)" con "Se muestra el mensaje 'No hay clientes activos'"
  Cuando Carlos vuelve a seleccionar el tipo "Listado/Reporte"
  Entonces "Estado vacío (sin resultados)" aparece respondido con "Se muestra el mensaje 'No hay clientes activos'"

Escenario: Cambiar de tipo sin respuestas previas no pide confirmación
  Dado que la historia "Registrar cliente nuevo" es de tipo "Formulario"
  Y no tiene ningún caso borde respondido
  Cuando Carlos cambia el tipo a "Integración/API"
  Entonces el tipo cambia sin mostrar confirmación
  Y ve los casos "Timeout o servicio externo caído", "Payload inválido o incompleto" y "Fallo de autenticación / token"
```
