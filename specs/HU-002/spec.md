# Spec · HU-002 Agregar criterios de aceptación

> Spec viva: cambia en el mismo PR que el código. Fuentes: `docs/prd.md` §5 (Must 2), `docs/historias/HU-002-criterios-aceptacion.md` y `docs/dominio.md` §2.

## 1. Contexto

- **Qué:** en el paso 3 del formulario guiado (HU-001 R14), Carlos agrega, edita y elimina criterios de aceptación de la historia. Cada criterio tiene 3 bloques: Dado que, Cuando y Entonces.
- **Por qué:** para que los desarrolladores no adivinen las reglas de negocio.
- **Para qué más:** tener al menos 1 criterio completo es la condición 2 de la Definición Completa (HU-004). HU-005 exporta solo los criterios completos.

## 2. Criterios de aceptación

Copiados de `docs/historias/HU-002-criterios-aceptacion.md`, sin cambios.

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

## 3. Reglas de negocio

| # | Regla | Fuente |
|---|---|---|
| R1 | Cada criterio tiene exactamente 3 bloques de texto: `Dado que`, `Cuando` y `Entonces`. | HU-002 §Notas |
| R2 | Un criterio está **completo** solo si sus 3 bloques tienen contenido. Un bloque vacío o con solo espacios cuenta como no lleno. | HU-002 §Notas; glosario |
| R3 | Una historia puede tener cualquier cantidad de criterios, también 0. Los incompletos se guardan con la historia, que sigue en `Borrador`. | HU-002 §Notas |
| R4 | Carlos puede editar cualquier bloque de cualquier criterio y eliminar un criterio concreto. | HU-002 §Notas |
| R5 | Los criterios conservan el orden en que se agregaron. Eliminar uno no cambia el orden de los demás. | HU-005 (se exportan como "Criterio 1", "Criterio 2"…); escenario "Eliminar un criterio" |
| R6 | Cada criterio tiene un `id` propio, único dentro de la historia, para poder editarlo o eliminarlo. | `docs/dominio.md` §2 |
| R7 | Al guardar, se quitan los espacios de los extremos de cada bloque y se conservan los del medio; un bloque con solo espacios se guarda vacío. Es la misma regla que HU-001 R7b. | P1; HU-001 R7b |
| R8 | **Agregar** y **eliminar** un criterio guardan la historia como borrador en ese momento. **Editar** un bloque guarda como en HU-001 R6: al avanzar de paso y al perder el foco en el bloque. Si un guardado falla, aplica HU-001 R6b (aviso E4 que no bloquea). | P2; HU-001 R6 y R6b |
| R9 | Cada cambio en los criterios recalcula el estado de la historia (HU-004). HU-002 solo ofrece las funciones para saber si un criterio está completo y cuántos hay completos; el recálculo es de HU-004. | HU-002 §Notas; HU-004 |
| R10 | Una historia guardada antes de esta historia, sin lista de criterios, se trata como si tuviera 0 criterios. | Compatibilidad con las historias ya guardadas por HU-001 |

## 4. Contrato

Igual que HU-001: las operaciones ocurren **en el navegador**, en el dominio, y leen y guardan la historia completa a través de `HistoriaRepository` (`docs/adr/0002-persistencia.md`).

### Datos que HU-002 agrega a la historia

| Dato | Tipo | Regla |
|---|---|---|
| `criterios` | Lista ordenada de Criterio de aceptación, puede estar vacía | R3, R5, R10 |
| Criterio · `id` | Identificador único dentro de la historia | R6 |
| Criterio · `dadoQue` | Texto, puede estar vacío | R1, R2, R7 |
| Criterio · `cuando` | Texto, puede estar vacío | R1, R2, R7 |
| Criterio · `entonces` | Texto, puede estar vacío | R1, R2, R7 |

### Operaciones

| Operación | Entradas | Salida si va bien |
|---|---|---|
| **Agregar criterio** | `id` de la historia y los 3 bloques (cada uno puede venir vacío) | La historia guardada con el criterio nuevo al final de la lista |
| **Editar criterio** | `id` de la historia, `id` del criterio y uno o más bloques con su valor nuevo | La historia guardada con esos bloques cambiados |
| **Eliminar criterio** | `id` de la historia e `id` del criterio | La historia guardada sin ese criterio; los demás, en el mismo orden |
| **Criterio completo** | Un criterio | Sí o no, según R2 |
| **Contar criterios completos** | Una historia | Cuántos criterios completos tiene (0 si no tiene lista, R10) |

### Errores

| Caso | Cuándo ocurre | Mensaje exacto |
|---|---|---|
| E3 · Historia no encontrada | El `id` de la historia no existe | "No encontramos esa historia." (el mismo de HU-001) |
| E4 · Fallo al guardar | `HistoriaRepository` no puede leer ni guardar | El mismo de HU-001 |
| E5 · Criterio no encontrado | Se pide editar o eliminar un `id` de criterio que la historia no tiene | "No encontramos ese criterio." |

> Un criterio con bloques vacíos **no** es un error: se guarda y cuenta como incompleto (R2, R3).

### Cómo se prueba

- **Pruebas unitarias del dominio (Vitest):** un test por escenario Gherkin, con una implementación en memoria de `HistoriaRepository`, más pruebas de E3, E4 y E5 con su mensaje exacto, de R5 (orden), R7 (recorte de espacios) y R10 (historia sin lista de criterios).
- **Supuesto S8 (aprobado):** en el escenario "Eliminar el único criterio completo devuelve la historia a Borrador", HU-002 verifica que quedan 0 criterios completos. El cambio de estado a `Borrador` se verifica al construir HU-004, que es la dueña del recálculo del estado. Es el mismo criterio que el supuesto S7 de HU-001.

## 5. Fuera de alcance

- Recalcular el estado y mostrar la lista de faltantes (HU-004).
- Exportar los criterios a Markdown (HU-005).
- La pantalla del paso 3. Esta spec cubre el dominio; la pantalla del formulario se construye aparte.
- Reordenar criterios, duplicarlos o usar plantillas de criterios.
- Sugerir o generar texto de criterios (sin IA, PRD §6).

## 6. Preguntas abiertas

| # | Pregunta | Por qué importa |
|---|---|---|
| ~~P1~~ | ~~¿Se quitan los espacios de los extremos de cada bloque al guardar?~~ **Resuelta:** sí, igual que HU-001 R7b (ver R7). | — |
| ~~P2~~ | ~~¿Cuándo se guarda la historia al trabajar con criterios?~~ **Resuelta:** agregar y eliminar guardan al momento; editar guarda como HU-001 R6 (ver R8). | — |
| ~~P3~~ | ~~¿Se aprueba el mensaje de E5?~~ **Resuelta:** aprobado "No encontramos ese criterio." (ver §4 Errores). | — |
| ~~P4~~ | ~~¿Se aprueba el supuesto S8?~~ **Resuelta:** aprobado; el paso a `Borrador` se verifica en HU-004 (ver §4 Cómo se prueba). | — |

**No quedan preguntas abiertas.**
