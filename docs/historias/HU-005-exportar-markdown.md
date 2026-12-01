# HU-005 · Exportar la historia en Markdown

**Historia:** Como Carlos, jefe de área del proyecto X, quiero exportar la historia completa en Markdown, copiándola o descargándola, para pegarla en Jira, Trello u otro gestor de tareas de mi equipo.

**Prioridad:** Must (orden 5 de 6)
**Depende de:** HU-004

> **Sobre los ejemplos:** los escenarios usan historias de ejemplo ("Registrar cliente nuevo", "Consultar clientes activos") que Carlos escribiría en ReqForge para entregárselas a sus desarrolladores. Son datos de prueba: no son funcionalidades de ReqForge.

## Notas: reglas de negocio conocidas

- Solo se puede exportar una historia que cumple la Definición Completa (HU-004), es decir, en estado `Completa` o `Exportada`. Mientras esté en `Borrador`, los botones "Copiar" y "Descargar" están deshabilitados.
- Dos formas de exportar:
  - **Copiar:** pone el Markdown en el portapapeles.
  - **Descargar:** genera un archivo `.md`.
- Sin integración por API con Jira ni Trello (fuera del MVP).
- **Estructura del Markdown exportado:**

  ```markdown
  # <Título>

  **Tipo:** <Tipo de historia>

  **Como** <Como>, **quiero** <Quiero>, **para** <Para>.

  ## Criterios de aceptación

  ### Criterio <N>
  - **Dado que** <Dado que>
  - **Cuando** <Cuando>
  - **Entonces** <Entonces>

  ## Casos borde

  - **<Nombre del caso borde>:** <Descripción del comportamiento esperado>
  ```

- Se exportan solo los criterios de aceptación completos (los 3 bloques con contenido). Los incompletos se omiten aunque la historia tenga otros completos.
- Se exportan solo los casos borde del tipo seleccionado que tienen descripción. Los marcados "No aplica" se omiten.
- Si los 3 casos borde están marcados "No aplica", se omite también el encabezado "## Casos borde".
- Las respuestas ocultas de otros tipos de historia (HU-003) no se exportan.
- El archivo descargado se nombra con el título de la historia, sanitizado:
  - en minúsculas, con guiones en lugar de espacios;
  - las letras con tilde y la `ñ` pasan a su letra sin tilde (`á` → `a`, `ñ` → `n`);
  - se eliminan los demás signos: solo quedan `a-z`, `0-9` y `-`;
  - si el resultado queda vacío (p. ej. un título "¿¿??"), el archivo se llama `historia.md`.
  - Ejemplos: "Registrar cliente nuevo" → `registrar-cliente-nuevo.md`; "Acción rápida: año fiscal" → `accion-rapida-ano-fiscal.md`.
- **Marca de exportada (para la métrica principal):** la primera vez que una historia se exporta, ya sea con "Copiar" o con "Descargar", queda marcada como exportada con la fecha de esa primera exportación, y su estado visible pasa a `Exportada` (HU-004). Las exportaciones siguientes no cambian esa fecha. La marca se conserva aunque la historia vuelva a `Borrador` por una edición. Con esta marca se calcula la métrica principal (`docs/prd.md` §4).

## Pendiente de definir

- (Clase 4) Si se escapan los caracteres de Markdown (`#`, `**`, etc.) que Carlos escriba dentro de los campos, para que no rompan la estructura exportada.
- (Clase 4, `design.md`) Mensaje si el navegador no permite copiar al portapapeles.

## Criterios de aceptación

```gherkin
Escenario: Copiar al portapapeles una historia completa
  Dado que la historia "Registrar cliente nuevo" está en estado "Completa"
  Y es de tipo "Formulario", con Como "asesor comercial", Quiero "registrar un cliente nuevo" y Para "tener sus datos de contacto disponibles"
  Y tiene 1 criterio con Dado que "el cliente no está registrado", Cuando "guardo sus datos", Entonces "el cliente queda en estado activo"
  Y tiene "Campos vacíos o formato inválido" respondido con "Se muestra 'El correo es obligatorio' y el campo se resalta en rojo"
  Y tiene "Doble envío / clic múltiple" respondido con "El botón Guardar se deshabilita tras el primer clic"
  Y tiene "Permisos insuficientes" marcado como "No aplica"
  Cuando Carlos pulsa "Copiar"
  Entonces el portapapeles contiene el Markdown con el título "# Registrar cliente nuevo"
  Y contiene "**Tipo:** Formulario"
  Y contiene "**Como** asesor comercial, **quiero** registrar un cliente nuevo, **para** tener sus datos de contacto disponibles."
  Y contiene el "Criterio 1" con sus bloques Dado que, Cuando y Entonces
  Y contiene los casos borde "Campos vacíos o formato inválido" y "Doble envío / clic múltiple"
  Y no contiene "Permisos insuficientes"

Escenario: Descargar la historia como archivo .md
  Dado que la historia "Registrar cliente nuevo" está en estado "Completa"
  Cuando Carlos pulsa "Descargar"
  Entonces se descarga el archivo "registrar-cliente-nuevo.md"
  Y su contenido es igual al Markdown que se obtiene con "Copiar"

Escenario: El nombre del archivo quita tildes y signos
  Dado que la historia "Acción rápida: año fiscal" está en estado "Completa"
  Cuando Carlos pulsa "Descargar"
  Entonces se descarga el archivo "accion-rapida-ano-fiscal.md"

Escenario: Título que queda vacío al sanitizarlo
  Dado que la historia "¿¿??" está en estado "Completa"
  Cuando Carlos pulsa "Descargar"
  Entonces se descarga el archivo "historia.md"

Escenario: La primera exportación marca la historia como exportada
  Dado que la historia "Registrar cliente nuevo" está en estado "Completa"
  Y nunca se ha exportado
  Cuando Carlos pulsa "Copiar" el 3 de diciembre de 2026
  Entonces la historia pasa a estado "Exportada" con fecha de primera exportación 3 de diciembre de 2026

Escenario: Exportar de nuevo no cambia la fecha de la primera exportación
  Dado que la historia "Registrar cliente nuevo" está en estado "Exportada" con fecha de primera exportación 3 de diciembre de 2026
  Cuando Carlos pulsa "Descargar" el 5 de diciembre de 2026
  Entonces la historia sigue con fecha de primera exportación 3 de diciembre de 2026

Escenario: Una historia en Borrador no se puede exportar
  Dado que la historia "Consultar clientes activos" está en estado "Borrador" porque no tiene respondido "Alcance de visibilidad (permisos)"
  Y nunca se ha exportado
  Entonces los botones "Copiar" y "Descargar" están deshabilitados
  Y la historia no tiene fecha de primera exportación

Escenario: Si todos los casos borde son "No aplica" se omite la sección
  Dado que la historia "Registrar cliente nuevo" está en estado "Completa"
  Y tiene marcados como "No aplica" "Campos vacíos o formato inválido", "Doble envío / clic múltiple" y "Permisos insuficientes"
  Cuando Carlos pulsa "Copiar"
  Entonces el Markdown no contiene el encabezado "## Casos borde"

Escenario: Los criterios de aceptación incompletos no se exportan
  Dado que la historia "Registrar cliente nuevo" está en estado "Completa"
  Y tiene 1 criterio completo con Dado que "el cliente no está registrado", Cuando "guardo sus datos", Entonces "el cliente queda en estado activo"
  Y tiene un segundo criterio con Dado que "el correo ya está registrado", Cuando "guardo sus datos" y Entonces vacío
  Cuando Carlos pulsa "Copiar"
  Entonces el Markdown contiene "### Criterio 1"
  Y no contiene "el correo ya está registrado"

Escenario: Las respuestas ocultas de otro tipo no se exportan
  Dado que la historia "Consultar clientes activos" cambió de "Listado/Reporte" a "Acción/Proceso"
  Y conserva oculta la respuesta de "Estado vacío (sin resultados)"
  Y está en estado "Completa" con los casos borde de "Acción/Proceso" respondidos
  Cuando Carlos pulsa "Copiar"
  Entonces el Markdown contiene "**Tipo:** Acción/Proceso"
  Y no contiene "Estado vacío (sin resultados)"
```
