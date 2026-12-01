# Dominio · ReqForge

> Fuentes: `docs/prd.md`, `docs/historias/HU-001` a `HU-006` y `specs/HU-001/spec.md`.
> Las palabras del glosario se usan **igual** en el PRD, las specs y el código: "historia", no "story"; "caso borde", no "edge case".
> 🆕 marca un término que **no** aparece en el PRD ni en las historias y que se propone aquí.

## 1. Glosario (lenguaje ubicuo)

| Término | Definición | Ejemplo |
|---|---|---|
| **Historia** | Historia de usuario que Carlos redacta en ReqForge para entregársela a sus desarrolladores. Es el centro del dominio. | "Registrar cliente nuevo" |
| **Título** | Nombre corto de la historia. Máximo 100 caracteres visibles, sin espacios en los extremos. | "Consultar clientes activos" |
| **Tipo de historia** | Clasificación fija que define qué casos borde son obligatorios. Solo 4 valores. | `Formulario`, `Listado/Reporte`, `Acción/Proceso`, `Integración/API` |
| **Narrativa base** | Los 5 campos que describen la historia: Título, Tipo de historia, Como, Quiero y Para. | Como "asesor comercial", quiero "registrar un cliente nuevo", para "tener sus datos de contacto disponibles" |
| **Como / Quiero / Para** | Partes de la narrativa: el rol (texto libre), la acción y el beneficio. | Como "analista de cartera" |
| **Criterio de aceptación** | Condición verificable de la historia, con 3 bloques: Dado que, Cuando, Entonces. Está **completo** si los 3 tienen contenido. | Dado que "el cliente no está registrado", Cuando "guardo sus datos", Entonces "el cliente queda en estado activo" |
| **Caso borde** | Pregunta obligatoria del catálogo que Carlos debe responder según el tipo de historia. | "Doble envío / clic múltiple" (tipo Formulario) |
| **Catálogo de casos borde** | Lista fija de 3 casos borde por cada tipo de historia (12 en total). | Listado/Reporte: "Estado vacío (sin resultados)", "Volumen alto de datos", "Alcance de visibilidad (permisos)" |
| **Respuesta** (de un caso borde) | Lo que Carlos contesta a un caso borde: la descripción del comportamiento esperado, o la marca "No aplica". | "El botón Guardar se deshabilita tras el primer clic" |
| **No aplica** | Marca explícita que da por respondido un caso borde sin descripción. No se exporta. | "Permisos insuficientes" → No aplica |
| **Definición Completa** (DoR = 100%) | La historia cumple a la vez: narrativa base completa, al menos 1 criterio completo y los 3 casos borde de su tipo actual respondidos. | — |
| **Faltante** | Cada ítem que impide la Definición Completa. Se muestran juntos en la **lista de faltantes**. | "Para", "Alcance de visibilidad (permisos)" |
| **Estado** (visible) | `Borrador`, `Completa` o `Exportada`. Se recalcula con cada cambio. | Una historia exportada que pierde el campo Para vuelve a `Borrador` |
| **Borrador** | Estado de una historia que no cumple la Definición Completa. | — |
| **Completa** | Estado de una historia que cumple la Definición Completa y nunca se exportó. | — |
| **Exportada** | Estado de una historia que cumple la Definición Completa y se exportó al menos una vez. | — |
| **Iniciar** (una historia) | Crear una historia nueva y vacía, en estado `Borrador`, al pulsar "Nueva historia". Todavía **no** cuenta como creada. Genera el evento `HistoriaIniciada`. | Carlos inicia una historia nueva |
| **Creada** | Una historia cuenta como creada desde que su narrativa base está completa por primera vez. Es el denominador de la métrica. No confundir con **iniciar**. | — |
| **Fecha de creación** | Momento en que la historia quedó creada, en UTC (ISO 8601). No cambia después. | `2026-12-02T15:30:00Z` |
| **Exportar** | Sacar la historia en Markdown, con **Copiar** (portapapeles) o **Descargar** (archivo `.md`). Solo con Definición Completa. | — |
| **Fecha de primera exportación** | Momento de la primera exportación. No cambia y se conserva aunque la historia vuelva a `Borrador`. | `2026-12-03T14:00:00Z` |
| **Markdown exportado** | Texto con la estructura fija de HU-005: título, tipo, narrativa, criterios completos y casos borde con descripción. | `# Registrar cliente nuevo` … |
| **Nombre de archivo** | Título sanitizado (minúsculas, sin tildes ni signos, con guiones) + `.md`; `historia.md` si queda vacío. | "Acción rápida: año fiscal" → `accion-rapida-ano-fiscal.md` |
| **Formulario guiado** | Secuencia fija de 4 pasos con la que Carlos redacta una historia. Plantilla única en el MVP, sin IA. | — |
| **Retomar** | Abrir de nuevo una historia guardada, con todos sus campos como quedaron. Se hace desde el listado. | Retomar "Consultar clientes activos" |
| **Caracteres visibles** | Forma de contar el largo del título: cada letra, tilde incluida, o emoji cuenta como 1, tras normalizar el texto a NFC. | "año" = 3 caracteres |
| **Paso** | Cada una de las 4 pantallas del formulario guiado: 1. Título y tipo, 2. Narrativa, 3. Criterios de aceptación, 4. Casos borde. | — |
| **Autoguardado** | Guardado automático del borrador al avanzar de paso o al perder el foco en un campo. | — |
| **Listado** | Vista de todas las historias con su título y estado, desde la que se crea una nueva o se retoma una existente. | — |
| **Métrica principal** | Historias exportadas / historias creadas. Meta: más del 75%. | — |
| **Carlos** (jefe de área) | El único usuario del MVP. | — |
| **`HistoriaRepository`** | Interfaz del dominio para guardar, obtener y listar Historias completas. En el MVP se implementa con IndexedDB en el navegador (ADR 0002). Es un nombre técnico: conserva la palabra en inglés *Repository* por convención de diseño, aplicada sobre el término del dominio *Historia*. | `guardar(historia)`, `obtener(id)`, `listar()` |

## 2. Entidades y objetos de valor

### Entidades (tienen identidad propia)

| Entidad | Atributos | Notas |
|---|---|---|
| **Historia** | `id`, `titulo` (Título), `tipo` (Tipo de historia, o sin elegir), `narrativa` (Como, Quiero, Para), `criterios` (lista de Criterio de aceptación), `respuestas` (Respuestas por caso borde, de **todos** los tipos usados), `fechaCreacion` (o vacía), `fechaPrimeraExportacion` (o vacía) | Raíz del agregado. `estado` y `faltantes` **no se guardan**: se calculan (ver §3). |
| **Criterio de aceptación** | `id` 🆕, `dadoQue`, `cuando`, `entonces` | Necesita identidad propia porque se edita y se elimina uno concreto (HU-002). Solo existe dentro de una Historia. |

### Objetos de valor (importan por lo que valen, no tienen identidad)

| Objeto de valor | Atributos | Regla que encapsula |
|---|---|---|
| **Título** | `texto` | Máx. 100 caracteres visibles tras normalizar a NFC; sin espacios en los extremos (E1). |
| **Tipo de historia** | uno de 4 valores | Solo `Formulario`, `Listado/Reporte`, `Acción/Proceso` o `Integración/API` (E2). |
| **Narrativa** | `como`, `quiero`, `para` | Textos sin espacios en los extremos; "solo espacios" se guarda vacío. |
| **Caso borde** | `tipo`, `numero` (1 a 3), `nombre`, `pregunta` | Viene del catálogo fijo; no lo crea Carlos. |
| **Respuesta** | `descripcion` **o** `noAplica` | Cuenta como respondida si tiene descripción no vacía o si es "No aplica". |
| **Estado** | `Borrador` \| `Completa` \| `Exportada` | Se deriva de la Definición Completa y de `fechaPrimeraExportacion`. |
| **Faltante** | `texto` | Un ítem de la lista de faltantes. |
| **Markdown exportado** | `contenido` | Se genera a partir de la Historia; no se guarda. |
| **Nombre de archivo** | `valor` | Título sanitizado + `.md`, o `historia.md`. |

### Datos de referencia (constantes del dominio)

- **Catálogo de casos borde:** 12 Casos borde fijos, 3 por tipo (`docs/historias/HU-003-casos-borde.md`). No es una entidad editable en el MVP.

## 3. Agregados

### Agregado `Historia` (raíz: Historia)

Contiene la narrativa, los criterios de aceptación y las respuestas a casos borde. Todo se guarda y se valida junto.

| Regla que protege | Fuente |
|---|---|
| **La Definición Completa y el estado siempre son coherentes con los datos.** Se calculan a partir de la historia en cada cambio y nunca se guardan por separado. | HU-004 |
| **Solo una historia con Definición Completa se puede exportar.** | HU-004, HU-005 |
| **La fecha de creación se asigna una sola vez**, la primera vez que la narrativa base queda completa, y no cambia después. | HU-001 (R9, R10) |
| **La fecha de primera exportación se asigna una sola vez**, solo si la historia cumple la Definición Completa, y se conserva aunque vuelva a `Borrador`. | HU-005 |
| **Solo cuentan los casos borde del tipo actual.** Las respuestas de otros tipos se conservan, pero no cuentan para la Definición Completa ni se exportan. | HU-003 |
| **El título y el tipo siempre son válidos** (E1, E2); los demás campos pueden estar vacíos mientras la historia es `Borrador`. | HU-001 (spec §4) |

> Hay **un solo agregado**. El Listado (HU-006) no es un agregado: es una **consulta** de solo lectura sobre las Historias.

**Persistencia del agregado:** la Historia se guarda y se lee completa a través de la interfaz **`HistoriaRepository`**, definida en `src/dominio`. En el MVP su implementación usa IndexedDB en el navegador de Carlos (`docs/adr/0002-persistencia.md`).

## 4. Eventos de dominio

Todos los nombres son 🆕 (los eventos no aparecen en el PRD), pero se forman con términos del glosario.

| Evento | Cuándo ocurre | Historia |
|---|---|---|
| `HistoriaIniciada` | Carlos pulsa "Nueva historia" y se crea una historia vacía. | HU-001, HU-006 |
| `BorradorGuardado` | El autoguardado guarda cambios en la narrativa. | HU-001 |
| `HistoriaCreada` | La narrativa base queda completa por primera vez; se asigna la fecha de creación. | HU-001 |
| `TipoDeHistoriaCambiado` | Carlos cambia el tipo; las respuestas del tipo anterior quedan ocultas. | HU-003 |
| `CriterioAgregado` · `CriterioEditado` · `CriterioEliminado` | Carlos agrega, edita o elimina un criterio de aceptación. | HU-002 |
| `CasoBordeRespondido` | Carlos responde un caso borde con descripción o "No aplica". | HU-003 |
| `DefinicionCompletaAlcanzada` 🆕 | La historia pasa a cumplir la Definición Completa. | HU-004 |
| `DefinicionCompletaPerdida` 🆕 | Una historia `Completa` o `Exportada` deja de cumplirla y vuelve a `Borrador`. | HU-004 |
| `HistoriaExportada` | Carlos copia o descarga la historia. La primera vez se asigna la fecha de primera exportación. | HU-005 |

## 5. Contextos delimitados

**Uno solo: Redacción de historias** 🆕 (nombre propuesto). Abarca crear, completar, validar, exportar y listar historias. Todo comparte el mismo lenguaje y el mismo agregado, y el MVP tiene un solo usuario. Separarlo en varios contextos sería complejidad sin beneficio.

**Posible división futura**, fuera del MVP: un contexto de **Métricas** (panel de la métrica principal, Should) que solo lea `fechaCreacion` y `fechaPrimeraExportacion`, y un contexto de **Integraciones** si algún día se integra con Jira o Trello (Won't).

## 6. Términos nuevos propuestos

| Término | Por qué se propone |
|---|---|
| `id` del Criterio de aceptación | Hace falta para editar o eliminar un criterio concreto (HU-002). |
| `DefinicionCompletaAlcanzada` / `DefinicionCompletaPerdida` | Nombran los dos cambios de estado de HU-004. |
| Nombres de los eventos de dominio | El PRD no define eventos; se forman con términos del glosario. |
| "Redacción de historias" | Nombre del único contexto delimitado. |
