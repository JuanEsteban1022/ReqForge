# HU-004 · Validar la "Definición Completa"

**Historia:** Como Carlos, jefe de área del proyecto X, quiero que la plataforma valide la "Definición Completa" de la historia, me muestre exactamente qué falta y bloquee la exportación si está incompleta, para que no llegue a desarrollo una historia incompleta.

**Prioridad:** Must (orden 4 de 5)
**Depende de:** HU-001, HU-002, HU-003

> **Sobre los ejemplos:** los escenarios usan historias de ejemplo ("Registrar cliente nuevo", "Consultar clientes activos") que Carlos escribiría en ReqForge para entregárselas a sus desarrolladores. Son datos de prueba: no son funcionalidades de ReqForge.

## Notas: reglas de negocio conocidas

Una historia alcanza el estado **Completa (DoR = 100%)** única y exclusivamente si cumple a la vez estas 3 condiciones:

1. **Narrativa base completa (HU-001):** `Título`, `Tipo de historia`, `Como`, `Quiero` y `Para` están llenos. Texto vacío o solo espacios cuenta como no lleno.
2. **Criterios de aceptación (HU-002):** existe al menos 1 criterio de aceptación completo, con sus 3 bloques (`Dado que`, `Cuando`, `Entonces`) con contenido.
3. **Casos borde (HU-003):** están respondidos los 3 casos borde obligatorios (100%) del `Tipo de historia` **seleccionado en ese momento**, según el catálogo de HU-003. Un caso cuenta como respondido si tiene la descripción del comportamiento esperado o si está marcado explícitamente "No aplica". Las respuestas guardadas de otros tipos no cuentan.

- **Si está Incompleta:** se bloquea la exportación final y se muestra la lista exacta de los ítems que faltan.
- Es la base de la métrica principal: % de historias que pasan todas las validaciones y se exportan (meta: más del 75%).

## Pendiente de definir

- Nada por ahora.

## Criterios de aceptación

```gherkin
Escenario: Historia que cumple las 3 condiciones queda Completa
  Dado que la historia "Registrar cliente nuevo" tiene Tipo "Formulario", Como "asesor comercial", Quiero "registrar un cliente nuevo" y Para "tener sus datos de contacto disponibles"
  Y tiene 1 criterio con Dado que "el cliente no está registrado", Cuando "guardo sus datos", Entonces "el cliente queda en estado activo"
  Y tiene respondidos "Campos vacíos o formato inválido" y "Doble envío / clic múltiple"
  Y tiene "Permisos insuficientes" marcado como "No aplica"
  Cuando Carlos solicita validar la historia
  Entonces la historia queda en estado "Completa (DoR = 100%)"
  Y la exportación queda habilitada

Escenario: Falta un campo de la narrativa base
  Dado que la historia "Registrar cliente nuevo" cumple las condiciones 2 y 3
  Pero el campo Para contiene solo espacios
  Cuando Carlos solicita exportar la historia
  Entonces la exportación se bloquea
  Y la lista de faltantes contiene exactamente "Para"

Escenario: El único criterio de aceptación está incompleto
  Dado que la historia "Registrar cliente nuevo" cumple las condiciones 1 y 3
  Y tiene 1 criterio con Dado que "el cliente no está registrado", Cuando "guardo sus datos" y Entonces vacío
  Cuando Carlos solicita exportar la historia
  Entonces la exportación se bloquea
  Y la lista de faltantes indica que el criterio 1 no tiene el bloque "Entonces"

Escenario: Falta responder un caso borde obligatorio
  Dado que la historia "Consultar clientes activos" es de tipo "Listado/Reporte" y cumple las condiciones 1 y 2
  Y tiene respondidos "Estado vacío (sin resultados)" y "Volumen alto de datos"
  Y "Alcance de visibilidad (permisos)" no tiene descripción ni está marcado "No aplica"
  Cuando Carlos solicita exportar la historia
  Entonces la exportación se bloquea
  Y la lista de faltantes contiene exactamente "Alcance de visibilidad (permisos)"

Escenario: Tras cambiar de tipo solo cuentan los casos borde del tipo actual
  Dado que la historia "Consultar clientes activos" cumple las condiciones 1 y 2
  Y tenía respondidos los 3 casos borde de "Listado/Reporte"
  Y Carlos cambió el tipo a "Acción/Proceso" sin responder ninguno de sus casos borde
  Cuando Carlos solicita exportar la historia
  Entonces la exportación se bloquea
  Y la lista de faltantes contiene exactamente "Confirmación previa", "Fallo durante la ejecución" y "Precondición no cumplida"

Escenario: Fallan varias condiciones a la vez
  Dado que la historia "Registrar cliente nuevo" tiene Quiero vacío
  Y no tiene ningún criterio de aceptación
  Y tiene respondidos los 3 casos borde de "Formulario"
  Cuando Carlos solicita exportar la historia
  Entonces la exportación se bloquea
  Y la lista de faltantes contiene exactamente "Quiero" y "Al menos 1 criterio de aceptación completo"
```
