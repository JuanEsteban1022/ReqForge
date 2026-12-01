# HU-004 · Validar la "Definición Completa"

**Historia:** Como Carlos, jefe de área del proyecto X, quiero ver en todo momento si la historia cumple la "Definición Completa" y qué le falta, con la exportación deshabilitada mientras esté incompleta, para que no llegue a desarrollo una historia incompleta.

**Prioridad:** Must (orden 4 de 6)
**Depende de:** HU-001, HU-002, HU-003

> **Sobre los ejemplos:** los escenarios usan historias de ejemplo ("Registrar cliente nuevo", "Consultar clientes activos") que Carlos escribiría en ReqForge para entregárselas a sus desarrolladores. Son datos de prueba: no son funcionalidades de ReqForge.

## Notas: reglas de negocio conocidas

Una historia cumple la **Definición Completa (DoR = 100%)** única y exclusivamente si cumple a la vez estas 3 condiciones:

1. **Narrativa base completa (HU-001):** `Título`, `Tipo de historia`, `Como`, `Quiero` y `Para` están llenos. Texto vacío o solo espacios cuenta como no lleno.
2. **Criterios de aceptación (HU-002):** existe al menos 1 criterio de aceptación completo, con sus 3 bloques (`Dado que`, `Cuando`, `Entonces`) con contenido.
3. **Casos borde (HU-003):** están respondidos los 3 casos borde obligatorios (100%) del `Tipo de historia` **seleccionado en ese momento**, según el catálogo de HU-003. Un caso cuenta como respondido si tiene la descripción del comportamiento esperado o si está marcado explícitamente "No aplica". Las respuestas guardadas de otros tipos no cuentan.

### Evaluación en tiempo real

- **No hay botón "Validar".** La Definición Completa se evalúa con cada cambio en la historia.
- Mientras la historia esté incompleta:
  - la **lista de faltantes** está siempre visible y nombra cada ítem que falta;
  - los botones **"Copiar"** y **"Descargar"** (HU-005) están deshabilitados.
- Cuando cumple las 3 condiciones, la lista desaparece y los botones se habilitan.

### Estado visible de la historia

El estado se recalcula con cada cambio:

| Estado | Cuándo |
|---|---|
| `Borrador` | No cumple la Definición Completa |
| `Completa` | La cumple y nunca se ha exportado |
| `Exportada` | La cumple y ya se exportó al menos una vez (HU-005) |

- Si una historia `Completa` o `Exportada` se edita y deja de cumplir la Definición Completa, vuelve a `Borrador` y la exportación se deshabilita de nuevo.
- La marca y la fecha de la primera exportación **no se pierden** al volver a `Borrador` (HU-005); se conservan para la métrica.

## Pendiente de definir

- (Clase 4, `design.md`) Texto exacto con que se muestra cada ítem en la lista de faltantes. En los escenarios, "Al menos 1 criterio de aceptación completo" es una redacción provisional.

## Criterios de aceptación

```gherkin
Escenario: Historia que cumple las 3 condiciones queda Completa
  Dado que la historia "Registrar cliente nuevo" tiene Tipo "Formulario", Como "asesor comercial", Quiero "registrar un cliente nuevo" y Para "tener sus datos de contacto disponibles"
  Y tiene 1 criterio con Dado que "el cliente no está registrado", Cuando "guardo sus datos", Entonces "el cliente queda en estado activo"
  Y tiene respondidos "Campos vacíos o formato inválido" y "Doble envío / clic múltiple"
  Cuando Carlos marca "Permisos insuficientes" como "No aplica"
  Entonces la historia pasa a estado "Completa"
  Y la lista de faltantes deja de mostrarse
  Y los botones "Copiar" y "Descargar" quedan habilitados

Escenario: Falta un campo de la narrativa base
  Dado que la historia "Registrar cliente nuevo" cumple las condiciones 2 y 3
  Cuando Carlos deja el campo Para con solo espacios
  Entonces la historia está en estado "Borrador"
  Y la lista de faltantes muestra exactamente "Para"
  Y los botones "Copiar" y "Descargar" están deshabilitados

Escenario: El único criterio de aceptación está incompleto
  Dado que la historia "Registrar cliente nuevo" cumple las condiciones 1 y 3
  Cuando Carlos deja su único criterio con Dado que "el cliente no está registrado", Cuando "guardo sus datos" y Entonces vacío
  Entonces la historia está en estado "Borrador"
  Y la lista de faltantes indica que el criterio 1 no tiene el bloque "Entonces"
  Y los botones "Copiar" y "Descargar" están deshabilitados

Escenario: Falta responder un caso borde obligatorio
  Dado que la historia "Consultar clientes activos" es de tipo "Listado/Reporte" y cumple las condiciones 1 y 2
  Y tiene respondidos "Estado vacío (sin resultados)" y "Volumen alto de datos"
  Cuando "Alcance de visibilidad (permisos)" sigue sin descripción y sin marcar "No aplica"
  Entonces la historia está en estado "Borrador"
  Y la lista de faltantes muestra exactamente "Alcance de visibilidad (permisos)"

Escenario: Tras cambiar de tipo solo cuentan los casos borde del tipo actual
  Dado que la historia "Consultar clientes activos" está en estado "Completa" con los 3 casos borde de "Listado/Reporte" respondidos
  Cuando Carlos cambia el tipo a "Acción/Proceso" sin responder ninguno de sus casos borde
  Entonces la historia vuelve a estado "Borrador"
  Y la lista de faltantes muestra exactamente "Confirmación previa", "Fallo durante la ejecución" y "Precondición no cumplida"

Escenario: Fallan varias condiciones a la vez
  Dado que la historia "Registrar cliente nuevo" tiene respondidos los 3 casos borde de "Formulario"
  Y no tiene ningún criterio de aceptación
  Cuando Carlos deja vacío el campo Quiero
  Entonces la historia está en estado "Borrador"
  Y la lista de faltantes muestra exactamente "Quiero" y "Al menos 1 criterio de aceptación completo"

Escenario: Editar una historia exportada que deja de estar completa
  Dado que la historia "Registrar cliente nuevo" está en estado "Exportada" con primera exportación el 3 de diciembre de 2026
  Cuando Carlos borra el texto del campo Para
  Entonces la historia vuelve a estado "Borrador"
  Y los botones "Copiar" y "Descargar" están deshabilitados
  Y la historia conserva la fecha de primera exportación 3 de diciembre de 2026

Escenario: Completar de nuevo una historia exportada
  Dado que la historia "Registrar cliente nuevo" volvió a "Borrador" tras exportarse el 3 de diciembre de 2026
  Cuando Carlos escribe "tener sus datos de contacto disponibles" en el campo Para
  Entonces la historia vuelve a estado "Exportada"
  Y los botones "Copiar" y "Descargar" quedan habilitados
```
