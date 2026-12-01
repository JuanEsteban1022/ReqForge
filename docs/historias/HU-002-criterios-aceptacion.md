# HU-002 · Agregar criterios de aceptación

**Historia:** Como Carlos, jefe de área del proyecto X, quiero agregar criterios de aceptación en formato Dado que / Cuando / Entonces para que mis desarrolladores no adivinen reglas de negocio.

**Prioridad:** Must (orden 2 de 6)
**Depende de:** HU-001

> **Sobre los ejemplos:** los escenarios usan historias de ejemplo ("Registrar cliente nuevo", "Consultar clientes activos") que Carlos escribiría en ReqForge para entregárselas a sus desarrolladores. Son datos de prueba: no son funcionalidades de ReqForge.

## Notas: reglas de negocio conocidas

- Cada criterio tiene 3 bloques: `Dado que`, `Cuando` y `Entonces`.
- Un criterio está **completo** solo si sus 3 bloques tienen contenido. Texto vacío o solo espacios cuenta como no lleno.
- Para que la historia sea "Completa" (HU-004) debe existir **al menos 1 criterio completo**.
- Se pueden agregar más criterios; los incompletos se guardan con la historia en estado `Borrador` (HU-001).
- Carlos puede **editar** los bloques de cualquier criterio y **eliminar** un criterio. Cada cambio recalcula el estado de la historia (HU-004).

## Pendiente de definir

- Nada por ahora.

## Criterios de aceptación

```gherkin
Escenario: Agregar un criterio completo
  Dado que Carlos edita la historia "Registrar cliente nuevo"
  Cuando agrega un criterio con Dado que "el cliente no está registrado", Cuando "guardo sus datos" y Entonces "el cliente queda en estado activo"
  Entonces la historia tiene 1 criterio de aceptación completo

Escenario: Criterio con un bloque vacío queda incompleto
  Dado que Carlos edita la historia "Registrar cliente nuevo"
  Cuando agrega un criterio con Dado que "el cliente no está registrado", Cuando "guardo sus datos" y Entonces vacío
  Entonces el criterio se guarda como incompleto
  Y la historia tiene 0 criterios de aceptación completos

Escenario: Un bloque con solo espacios no cuenta como lleno
  Dado que Carlos edita la historia "Registrar cliente nuevo"
  Cuando agrega un criterio con Dado que "   " (solo espacios), Cuando "guardo sus datos" y Entonces "el cliente queda en estado activo"
  Entonces el criterio se guarda como incompleto

Escenario: Agregar varios criterios
  Dado que la historia "Registrar cliente nuevo" tiene 1 criterio completo
  Cuando Carlos agrega un segundo criterio con Dado que "el correo ya está registrado", Cuando "guardo sus datos" y Entonces "se muestra el mensaje 'Ese correo ya existe'"
  Entonces la historia tiene 2 criterios de aceptación completos

Escenario: Eliminar un criterio
  Dado que la historia "Registrar cliente nuevo" tiene 2 criterios completos
  Cuando Carlos elimina el criterio con Dado que "el correo ya está registrado"
  Entonces la historia tiene 1 criterio de aceptación completo
  Y ese criterio es el de Dado que "el cliente no está registrado"

Escenario: Eliminar el único criterio completo devuelve la historia a Borrador
  Dado que la historia "Registrar cliente nuevo" está en estado "Completa" con 1 solo criterio completo
  Cuando Carlos elimina ese criterio
  Entonces la historia tiene 0 criterios de aceptación completos
  Y la historia vuelve a estado "Borrador"
```
