# Spec · HU-001 Crear una historia con formulario guiado

> Spec viva: cambia en el mismo PR que el código. Fuentes: `docs/prd.md` §5 (Must 1) y `docs/historias/HU-001-crear-historia-guiada.md`.

## 1. Contexto

- **Qué:** un formulario guiado por pasos para crear una historia de usuario (Título, Tipo de historia, Como, Quiero, Para), que se guarda sola como borrador mientras Carlos avanza.
- **Por qué:** Carlos no debe partir de una hoja en blanco ni olvidar partes de la narrativa, y debe poder retomar la historia después.
- **Para qué más:** registra la fecha en que la historia cuenta como "creada", que es el denominador de la métrica principal (`docs/prd.md` §4).

## 2. Criterios de aceptación

Copiados de `docs/historias/HU-001-crear-historia-guiada.md`, sin cambios.

```gherkin
Escenario: Crear una historia y guardarla como borrador al avanzar de paso
  Dado que Carlos inicia una historia nueva
  Cuando escribe el título "Registrar cliente nuevo"
  Y selecciona el tipo de historia "Formulario"
  Y avanza al siguiente paso
  Entonces la historia "Registrar cliente nuevo" queda guardada en estado "Borrador"
  Y conserva el título "Registrar cliente nuevo" y el tipo "Formulario"

Escenario: Guardar como borrador al perder el foco en un campo
  Dado que Carlos está editando la historia "Registrar cliente nuevo" en el paso de narrativa
  Cuando escribe "asesor comercial" en el campo Como
  Y sale de ese campo sin avanzar de paso
  Entonces la historia queda guardada con Como "asesor comercial" en estado "Borrador"

Escenario: El campo Como acepta texto libre
  Dado que Carlos está en el paso de narrativa de la historia "Registrar cliente nuevo"
  Cuando escribe "analista de cartera" en el campo Como
  Entonces el campo Como queda con "analista de cartera"
  Y no se le pide elegir el rol de una lista ni configurar roles antes

Escenario: Retomar un borrador guardado
  Dado que existe la historia "Registrar cliente nuevo" en estado "Borrador"
  Y tiene Como "asesor comercial", Quiero "registrar un cliente nuevo" y Para vacío
  Cuando Carlos abre esa historia desde el listado (HU-006)
  Entonces ve los campos Como "asesor comercial" y Quiero "registrar un cliente nuevo" ya llenos
  Y el campo Para vacío, listo para completarse

Escenario: El tipo de historia solo acepta las opciones fijas
  Dado que Carlos está en el paso de tipo de historia
  Cuando abre el selector "Tipo de historia"
  Entonces ve exactamente las opciones "Formulario", "Listado/Reporte", "Acción/Proceso" e "Integración/API"
  Y no puede escribir un tipo distinto

Escenario: Un campo con solo espacios no cuenta como lleno
  Dado que Carlos está editando la historia "Registrar cliente nuevo"
  Cuando escribe "   " (solo espacios) en el campo Para
  Y avanza al siguiente paso
  Entonces la historia se guarda en estado "Borrador"
  Y el campo Para se considera vacío

Escenario: El título no admite más de 100 caracteres
  Dado que Carlos está en el paso del título de una historia nueva
  Cuando intenta escribir un título de 101 caracteres
  Entonces el campo Título conserva solo 100 caracteres

Escenario: La historia cuenta como creada al completar la narrativa base
  Dado que la historia "Registrar cliente nuevo" tiene Título, Tipo "Formulario", Como "asesor comercial" y Quiero "registrar un cliente nuevo"
  Y no tiene fecha de creación
  Cuando Carlos escribe "tener sus datos de contacto disponibles" en el campo Para el 2 de diciembre de 2026
  Entonces la historia queda con fecha de creación 2 de diciembre de 2026

Escenario: Un borrador sin narrativa completa no cuenta como creado
  Dado que la historia "Consultar clientes activos" solo tiene Título y Tipo "Listado/Reporte"
  Cuando Carlos avanza al siguiente paso
  Entonces la historia se guarda en estado "Borrador"
  Y no tiene fecha de creación

Escenario: Editar un campo de una historia exportada
  Dado que la historia "Registrar cliente nuevo" está en estado "Exportada"
  Cuando Carlos cambia el campo Quiero a "registrar un cliente nuevo con su teléfono"
  Entonces el campo Quiero queda con "registrar un cliente nuevo con su teléfono"
  Y la historia conserva su fecha de creación
```

## 3. Reglas de negocio

| # | Regla | Fuente |
|---|---|---|
| R1 | La historia tiene exactamente 5 campos de narrativa base: `Título`, `Tipo de historia`, `Como`, `Quiero` y `Para`. | HU-001 §Notas (campos exactos) |
| R2 | `Título` admite como máximo 100 caracteres. Defensa en dos capas: la interfaz no deja pasar de 100 (recorta al escribir o pegar) y la operación **Guardar borrador** rechaza con E1 cualquier título de más de 100. El dato guardado nunca se recorta en silencio. | HU-001 §Notas; PRD §5; P2 |
| R2b | Los caracteres del título se cuentan como **caracteres visibles**: "á", "ñ" y un emoji cuentan como 1. Antes de contar, el texto se normaliza a la forma NFC. La interfaz y la operación usan la misma regla. | P3 |
| R3 | `Tipo de historia` solo admite uno de 4 valores fijos: `Formulario`, `Listado/Reporte`, `Acción/Proceso`, `Integración/API`. No se puede escribir otro. | HU-001 §Notas |
| R4 | `Como` es texto libre. No hay catálogo ni configuración de roles en el MVP. | HU-001 §Notas (S1) |
| R5 | `Quiero` y `Para` son texto. | HU-001 §Notas |
| R6 | La historia se guarda automáticamente como borrador en dos momentos: al avanzar de paso y al perder el foco en un campo. | HU-001 §Notas (S2) |
| R6b | Si un autoguardado falla, se muestra E4 como aviso que no bloquea: Carlos puede seguir escribiendo y no pierde lo escrito, que sigue en el formulario. No hay reintentos en segundo plano: el siguiente disparador de R6 (avanzar de paso o perder el foco) vuelve a intentar guardar todo lo pendiente. El aviso desaparece cuando un guardado funciona. | P6 |
| R7 | Un campo con texto vacío o solo espacios cuenta como no lleno. | HU-001 §Notas |
| R7b | Al guardar, se quitan los espacios de los extremos de cada campo de texto; los del medio se conservan. Un campo con solo espacios se guarda vacío. | P4 |
| R8 | Todos los campos se pueden editar en cualquier momento, también si la historia está `Completa` o `Exportada`. | HU-001 §Notas |
| R9 | Una historia cuenta como "creada" desde que los 5 campos de R1 están llenos (según R7) por primera vez. En ese momento se guarda su fecha de creación. | HU-001 §Notas; PRD §4 |
| R10 | La fecha de creación no cambia después, aunque se vacíe o edite algún campo. | HU-001 §Notas; escenario "Editar un campo de una historia exportada" |
| R10b | La fecha de creación se guarda como el momento exacto en **UTC**, en formato ISO 8601 (p. ej. `2026-12-02T15:30:00Z`). El día calendario se muestra y se compara en la **zona horaria local del navegador** de Carlos. | P5 |
| R11 | Un borrador que nunca completa los 5 campos no tiene fecha de creación y no cuenta en la métrica. | HU-001 §Notas; PRD §4 |
| R12 | Una historia guardada se puede abrir de nuevo con todos sus campos tal como quedaron. | HU-001 §Notas; escenario "Retomar un borrador guardado" |
| R13 | El formulario no genera ni sugiere texto (sin IA). | HU-001 §Notas; PRD §6 |
| R14 | El formulario tiene 4 pasos: **1. Título y tipo de historia**, **2. Narrativa** (Como, Quiero, Para), **3. Criterios de aceptación** (HU-002) y **4. Casos borde** (HU-003). En los escenarios, "paso del título" y "paso de tipo de historia" son el paso 1, y "paso de narrativa" es el paso 2. | P7 |
| R15 | Carlos puede volver a cualquier paso anterior en cualquier momento. | P7; R8 |
| R16 | Carlos puede avanzar de paso aunque haya campos vacíos. La única excepción es entrar al paso 4, que exige tener elegido el `Tipo de historia` (HU-003). | P7; escenario "Un borrador sin narrativa completa no cuenta como creado" |
| R17 | Mientras no existan las pantallas de HU-002 y HU-003, los pasos 3 y 4 muestran solo su título y la navegación, sin contenido. | P9 |
| R18 | La navegación tiene una barra con los 4 pasos, que permite saltar a cualquiera (R15), y los botones **Anterior** y **Siguiente**. Si no hay tipo elegido, el paso 4 aparece deshabilitado en la barra y en **Siguiente**, con el mensaje de la tabla de textos (R16). | P10 |
| R19 | Sobre los pasos se muestra el avance del formulario: el texto "Paso N de 4" y una barra que llena N/4. En la barra de pasos, los pasos anteriores al actual se marcan con ✓. Es solo posición en el formulario: **no** indica que la historia esté completa (eso es la Definición Completa de HU-004). | P11 |

### Textos de la interfaz (aprobados)

| Dónde | Texto exacto |
|---|---|
| Botón para iniciar una historia | "Nueva historia" |
| Botones de navegación | "Anterior" y "Siguiente" |
| Opción vacía del selector de tipo | "Elige un tipo" |
| Junto al paso 4 cuando no hay tipo elegido | "Elige el tipo de historia para ver los casos borde." |
| Nombres de los pasos | Los de R14 |
| Etiquetas de los campos | "Título", "Tipo de historia", "Como", "Quiero" y "Para" (R1) |
| Avance del formulario (R19) | "Paso N de 4"; nombre accesible de la barra: "Avance del formulario" |
| Portada, debajo del nombre | "Formulario guiado para redactar historias de usuario completas." |
| Encabezado de todas las páginas | La marca "ReqForge", que enlaza a la portada |

## 4. Contrato

Describe qué entra y qué sale de cada operación. Según `docs/adr/0002-persistencia.md`, todas ocurren **en el navegador**: la app web llama al dominio, que valida y aplica las reglas, y guarda o lee a través de la interfaz **`HistoriaRepository`**, implementada con IndexedDB. No hay API de servidor para estas operaciones.

### Datos de una historia (lo que HU-001 lee y escribe)

| Dato | Tipo | Regla |
|---|---|---|
| `id` | Identificador asignado al iniciar la historia, único en el navegador | Necesario para retomar (R12). No sale del PRD: es técnico. |
| `titulo` | Texto, máx. 100 caracteres, puede estar vacío | R2, R7 |
| `tipo` | Uno de los 4 valores de R3, o sin elegir | R3 |
| `como` | Texto, puede estar vacío | R4, R7 |
| `quiero` | Texto, puede estar vacío | R5, R7 |
| `para` | Texto, puede estar vacío | R5, R7 |
| `estado` | `Borrador` | En HU-001 siempre es `Borrador`. El recálculo a `Completa` / `Exportada` es de HU-004. |
| `fechaCreacion` | Momento en UTC, ISO 8601, o vacía | R9, R10, R10b, R11 |

> `como`, `quiero` y `para` forman el objeto de valor **Narrativa** de `docs/dominio.md` §2; aquí se listan por separado porque se guardan campo a campo. "Iniciar" una historia (crearla vacía) **no** es lo mismo que que la historia quede **creada** para la métrica (R9): ver el glosario.

### Operaciones

Son operaciones del dominio. Cada una usa `HistoriaRepository` para leer o guardar la historia completa.

| Operación | Entradas | Salida si va bien |
|---|---|---|
| **Iniciar historia** | Ninguna | Una historia nueva con `id`, todos los campos vacíos, `estado = Borrador` y sin `fechaCreacion` |
| **Guardar borrador** (R6: al avanzar de paso o al perder el foco) | `id` y uno o más campos de narrativa con su valor nuevo | La historia guardada con los valores nuevos. Si con este guardado los 5 campos quedan llenos por primera vez, `fechaCreacion` toma el momento actual en UTC (R9, R10b). Si ya tenía `fechaCreacion`, no cambia (R10). |
| **Abrir historia** (R12) | `id` | La historia con todos sus campos tal como se guardaron |

### Contrato de `HistoriaRepository` (supuesto S6, aprobado)

Interfaz definida en `src/dominio`. El dominio solo conoce esta interfaz; la implementación con IndexedDB vive fuera del dominio (ADR 0002).

| Operación | Entradas | Resultado | Si algo falla |
|---|---|---|---|
| **guardar** | Una Historia completa | Crea la historia o reemplaza la que tenga el mismo `id` | Informa un fallo de almacenamiento; el dominio lo traduce a **E4** |
| **obtener** | `id` | La Historia, o "no encontrada" | "No encontrada" → el dominio lo traduce a **E3**; un fallo de almacenamiento → **E4** |
| **listar** | Ninguna | Todas las historias guardadas (la usará HU-006) | Un fallo de almacenamiento → **E4** |

### Errores

Mensajes **aprobados** (P1). Los tests comparan el texto exacto.

| Caso | Cuándo ocurre | Mensaje exacto |
|---|---|---|
| E1 · Título demasiado largo | La operación **Guardar borrador** recibe un `titulo` de más de 100 caracteres. No guarda nada de esa petición (R2). | "El título no puede tener más de 100 caracteres." |
| E2 · Tipo no válido | Llega un `tipo` que no es uno de los 4 de R3 | "El tipo de historia debe ser Formulario, Listado/Reporte, Acción/Proceso o Integración/API." |
| E3 · Historia no encontrada | Se pide guardar o abrir un `id` que no existe | "No encontramos esa historia." |
| E4 · Fallo al guardar | `HistoriaRepository` no puede guardar: IndexedDB no está disponible (p. ej. en algunos modos privados) o rechaza la escritura por falta de cuota. Se muestra como aviso que no bloquea (R6b). | "No se pudo guardar el borrador en este navegador. Revisa el espacio disponible o si estás en modo privado." |

> Campos vacíos o con solo espacios **no** son errores: se guardan y simplemente cuentan como no llenos (R7).

### Cómo se prueba (supuestos S5 y S7, aprobados)

- **Pruebas unitarias del dominio (Vitest, S5):** cubren E1 a E4 y las reglas R2b (conteo en NFC), R6b (aviso sin pérdida de texto), R7b (recorte de espacios), R10b (UTC) y R15 (volver de paso). Cada error tiene al menos una prueba que compara su mensaje exacto. Usan una implementación en memoria de `HistoriaRepository`.
- **Escenarios que dependen de historias posteriores (S7):** "Retomar un borrador guardado" y "Editar un campo de una historia exportada" se verifican con historias precargadas en el repositorio, y "abrir desde el listado" se prueba con **Abrir historia** por `id`. El recorrido desde el listado se vuelve a probar al construir HU-006.

## 5. Fuera de alcance

- El contenido de los pasos 3 y 4: criterios de aceptación (HU-002) y casos borde (HU-003). HU-001 solo define que esos pasos existen y cómo se navega (R14 a R16).
- Recalcular el estado a `Completa` o `Exportada` y la lista de faltantes (HU-004).
- Exportar (HU-005) y la fecha de primera exportación.
- El listado de historias (HU-006). En esta spec, "retomar" es la operación **Abrir historia** por `id`; el listado que la llama es de HU-006.
- Eliminar historias, plantillas personalizables, sugerencias con IA, cuentas de usuario (PRD §5 y §6).
- La implementación técnica de IndexedDB (nombres de base y de almacén, versiones). La decisión está en `docs/adr/0002-persistencia.md`.
- Sincronizar entre equipos o navegadores, y cuentas de usuario (V2).

## 6. Preguntas abiertas

| # | Pregunta | Por qué importa |
|---|---|---|
| ~~P1~~ | ~~¿Se aprueban los mensajes de error E1 a E4?~~ **Resuelta:** aprobados tal como están en §4 Errores. | — |
| ~~P2~~ | ~~Si llega un título de 101 caracteres a la operación, ¿se rechaza o se recorta?~~ **Resuelta:** defensa en dos capas; la interfaz limita a 100 y la operación rechaza con E1 sin recortar (ver R2). | — |
| ~~P3~~ | ~~¿Cómo se cuentan los 100 caracteres?~~ **Resuelta:** caracteres visibles tras normalizar a NFC, con la misma regla en interfaz y operación (ver R2b). | — |
| ~~P4~~ | ~~¿Los campos se guardan tal como se escribieron?~~ **Resuelta:** se quitan los espacios de los extremos; solo espacios se guarda vacío (ver R7b). | — |
| ~~P5~~ | ~~La fecha de creación, ¿es solo fecha o fecha y hora? ¿En qué zona horaria?~~ **Resuelta:** momento exacto en UTC (ISO 8601); el día se muestra y compara en la zona horaria del navegador (ver R10b). | — |
| ~~P6~~ | ~~¿Qué ve Carlos si falla el autoguardado (E4)?~~ **Resuelta:** aviso que no bloquea, sin pérdida de texto y sin reintentos en segundo plano (ver R6b). | — |
| ~~P7~~ | ~~¿Cuáles son los pasos exactos del formulario?~~ **Resuelta:** 4 pasos, retroceso libre y avance libre salvo el tipo para el paso 4 (ver R14 a R16). | — |
| ~~P8~~ | ~~¿Se cambia el texto de E4, que hablaba de la conexión?~~ **Resuelta:** nuevo texto aprobado, centrado en el navegador (ver §4 Errores). | — |
| ~~P9~~ | ~~¿Qué muestran los pasos 3 y 4 antes de HU-002 y HU-003?~~ **Resuelta (decisión aprobada en la clase 6, 2026-12-02):** solo su título y la navegación (ver R17). | — |
| ~~P10~~ | ~~¿Cómo se navega entre pasos y qué textos usa la interfaz?~~ **Resuelta (decisión aprobada en la clase 6, 2026-12-02; incluye los textos de la interfaz):** barra de pasos más Anterior y Siguiente, con los textos aprobados (ver R18 y la tabla de textos). | — |
| ~~P11~~ | ~~¿Cómo se muestra el avance en el formulario?~~ **Resuelta (decisión aprobada en la clase 6, 2026-12-02):** progreso visual por posición, sin calcular si la historia está completa (ver R19). | — |

**No quedan preguntas abiertas.**
