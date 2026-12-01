# HU-002 · Agregar criterios de aceptación

**Historia:** Como Carlos, jefe de área del proyecto X, quiero agregar criterios de aceptación en formato Dado que / Cuando / Entonces para que mis desarrolladores no adivinen reglas de negocio.

**Prioridad:** Must (orden 2 de 5)
**Depende de:** HU-001

## Notas: reglas de negocio conocidas

- Cada criterio tiene 3 bloques: `Dado que`, `Cuando` y `Entonces`.
- Un criterio está **completo** solo si sus 3 bloques tienen contenido. Texto vacío o solo espacios cuenta como no lleno.
- Para que la historia sea "Completa" (HU-004) debe existir **al menos 1 criterio completo**.
- Se pueden agregar más criterios; los incompletos se guardan con la historia en estado `Incompleta / Borrador` (HU-001).

## Pendiente de definir

- Nada por ahora.

## Criterios de aceptación

```gherkin
Escenario: Agregar un criterio completo
  Dado que Carlos edita la historia "Registrar factura de proveedor"
  Cuando agrega un criterio con Dado que "el proveedor existe", Cuando "registro una factura" y Entonces "la factura queda pendiente de pago"
  Entonces la historia tiene 1 criterio de aceptación completo

Escenario: Criterio con un bloque vacío queda incompleto
  Dado que Carlos edita la historia "Registrar factura de proveedor"
  Cuando agrega un criterio con Dado que "el proveedor existe", Cuando "registro una factura" y Entonces vacío
  Entonces el criterio se guarda como incompleto
  Y la historia tiene 0 criterios de aceptación completos

Escenario: Un bloque con solo espacios no cuenta como lleno
  Dado que Carlos edita la historia "Registrar factura de proveedor"
  Cuando agrega un criterio con Dado que "   " (solo espacios), Cuando "registro una factura" y Entonces "la factura queda pendiente de pago"
  Entonces el criterio se guarda como incompleto

Escenario: Agregar varios criterios
  Dado que la historia "Registrar factura de proveedor" tiene 1 criterio completo
  Cuando Carlos agrega un segundo criterio con Dado que "el proveedor no existe", Cuando "registro una factura" y Entonces "se pide crear el proveedor primero"
  Entonces la historia tiene 2 criterios de aceptación completos
```
