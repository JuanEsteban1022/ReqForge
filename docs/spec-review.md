# Revisión de spec · ReqForge (clase 4)

> Evaluación con la skill `evaluate-spec` (`referencia/harness/skills/cierre-de-clase/SKILL_Evaluate.md`). Fecha: 2026-12-01. Rama: `clase-04-spec-arquitectura`. Hecha desde cero; reemplaza la revisión de la clase 3.
>
> **Artefactos evaluados:** `docs/prd.md`, `docs/historias/HU-001` a `HU-006`, `specs/HU-001/spec.md`, `docs/dominio.md`, `docs/arquitectura.md`, `docs/adr/0001-stack.md`, `docs/adr/0002-persistencia.md`, `CLAUDE.md`, `AGENTS.md`, `package.json`, `CONTEXT.md`.
> **Artefactos que no existen:** `design.md`, specs de HU-002 a HU-006, runner de pruebas (no hay script `test` ni Vitest o Playwright en `package.json`). Se registran como vacíos.

## 1. Olas y nota

Las olas siguen el orden de construcción de `docs/prd.md` §5.

| Ola | Historias | Nota | Por qué |
|---|---|---|---|
| 1 · Crear historia | HU-001 | **B** | Tiene spec viva completa: reglas R1 a R16, contrato, errores con mensaje exacto y sin preguntas abiertas. La arquitectura y la persistencia están decididas (ADR 0001 y 0002). Faltan escenarios para los errores E2 a E4 y el contrato de `HistoriaRepository`, que se cierran con supuestos (S5 a S7). |
| 2 · Criterios y casos borde | HU-002, HU-003 | **C** | Tienen historia con Gherkin, pero no tienen spec viva. HU-003 deja sin definir el texto de la confirmación al cambiar de tipo, que los tests deben comparar. Las reglas no están numeradas. |
| 3 · Validación, exportación y listado | HU-004, HU-005, HU-006 | **C** | Sin spec viva. Quedan decisiones abiertas que afectan las pruebas: texto de cada faltante (HU-004), escapar el Markdown y mensaje si falla el portapapeles (HU-005), orden y estado vacío del listado (HU-006). |

## 2. Recomendación

- **Planificar primero la Ola 1 (HU-001)** con nota **B**, registrando en las tareas los supuestos S5 a S7 una vez aprobados. Es la que construye la clase 5 con TDD.
- **Ola 2:** escribir `specs/HU-002/spec.md` (tarea del laboratorio) y `specs/HU-003/spec.md`, y decidir el texto de la confirmación de cambio de tipo. Con eso pasaría a B.
- **Ola 3:** vuelve a diseño. Necesita `design.md` (textos de la interfaz) y la decisión técnica de escapar el Markdown antes de su spec.

## 3. Evaluación por lente

### Producto

| Criterio | Estado | Evidencia | Corrección mínima |
|---|---|---|---|
| P1 (*) Problema y usuario | Cumple | `docs/prd.md` §2 y §3 | — |
| P2 (*) Alcance | Cumple | `docs/prd.md` §5: 6 Must y orden de construcción. `specs/HU-001/spec.md` §1 | — |
| P3 (*) Fuera de alcance | Cumple | `docs/prd.md` §6; `specs/HU-001/spec.md` §5 (l. 145) | — |
| P4 (*) Reglas de negocio | **Ola 1:** Cumple · **Olas 2 y 3:** Parcial | Ola 1: R1 a R16 numeradas con fuente (`spec.md` l. 84-103). Olas 2 y 3: reglas en "Notas" de cada historia, sin identificador. | Numerarlas al escribir la spec de cada historia. |
| P5 Criterio de éxito | Cumple | `docs/prd.md` §4 ("Cómo se mide"); fechas de creación (R9, R10b) y de primera exportación (HU-005) | — |
| P6 Decisiones pendientes | Cumple | `spec.md` §6 (l. 155) sin abiertas; "Pendiente de definir" en HU-003 (l. 48), HU-004 (l. 39), HU-005 (l. 50), HU-006 (l. 20) | — |

### TDD

| Criterio | Estado | Evidencia | Corrección mínima |
|---|---|---|---|
| T1 (*) Aceptación observable | Cumple | 10 escenarios en `spec.md` §2; Gherkin con resultados observables en las 6 historias | — |
| T2 (*) Casos de prueba | **Ola 1:** Parcial · **Ola 2:** Parcial · **Ola 3:** Falta | **Ola 1:** E1 solo se prueba en la interfaz (escenario de 101 caracteres); **E2, E3 y E4 no tienen ningún caso de prueba** (`spec.md` l. 139-141). Tampoco R2b (NFC), R7b (recorte de espacios), R10b (UTC) ni R15 (volver de paso). **Ola 2:** el texto de la confirmación al cambiar de tipo no existe (HU-003 l. 50). **Ola 3:** textos de faltantes provisionales (HU-004 l. 41) y comportamiento del Markdown con `#` o `**` sin decidir (HU-005 l. 52). | Ola 1: supuesto S5. Olas 2 y 3: decidir los textos y el escape. |
| T3 Runner y comando | Falta | `package.json` solo tiene `dev`, `build`, `start` y `lint`; Vitest y Playwright no están instalados. El ADR 0001 los elige pero no hay comando. | Instalar en la clase 5 y agregar `test` y `test:e2e`. |
| T4 Declaración TDD | Parcial | `docs/adr/0001-stack.md` §Decisión: "TDD del dominio (`src/dominio`)" con Vitest. No dice dónde viven las pruebas ni que se escriben antes del código. `CLAUDE.md` no lo menciona. | Agregar a `CLAUDE.md` la regla de TDD y la carpeta de pruebas (clase 5). |

### Diseño

| Criterio | Estado | Evidencia | Corrección mínima |
|---|---|---|---|
| D1 (*) Arquitectura | Cumple | `docs/arquitectura.md` niveles 1 y 2; `docs/dominio.md` §3 (agregado `Historia`); `docs/adr/0002-persistencia.md` (IndexedDB detrás de `HistoriaRepository`) | — |
| D2 Contratos | Parcial | `spec.md` §4 define datos y operaciones de HU-001, pero **`HistoriaRepository` no tiene contrato**: no están sus métodos, qué devuelve si no encuentra un `id` ni cómo informa un fallo. Los datos de criterios y respuestas solo están en `docs/dominio.md` §2. | Supuesto S6. |
| D3 design.md | Falta | No existe. El producto tiene interfaz, y 4 historias dejan textos para `design.md` (HU-003 l. 50, HU-004 l. 41, HU-005 l. 53, HU-006 l. 23). | Crear `design.md` antes de las tareas de interfaz de las Olas 2 y 3. HU-001 no lo bloquea: sus textos están en la spec. |
| D4 Restricciones | Parcial | Privacidad y datos locales: ADR 0002. Sin IA: `docs/ficha-idea.md` §6. No hay navegadores soportados, rendimiento ni accesibilidad. | Anotar los navegadores soportados (afecta IndexedDB y Playwright). |

## 4. Coherencia entre artefactos

1. **Tabla rota en la spec de HU-001.** En `spec.md` §6 la fila P8 quedó separada de la tabla por una línea en blanco, y la fila P7 quedó **después** de "No quedan preguntas abiertas" (l. 164-169). En Markdown esas filas no se ven como tabla. Es un error de edición; no cambia el contenido.
2. **El ADR 0001 no dice que fue modificado.** El ADR 0002 declara "Modifica: ADR 0001" (l. 5), pero el ADR 0001 sigue diciendo "API con route handlers" en su Decisión (l. 14) y su estado es solo "Aceptado". Conviene agregar "Modificado por ADR 0002".
3. **El PRD no refleja la persistencia local.** El riesgo "los datos viven en un solo navegador" está en el ADR 0002 (§Consecuencias negativas) pero no en `docs/prd.md` §7. Tampoco el impacto en la métrica: solo se puede calcular en el navegador de Carlos.
4. **Escenarios de la Ola 1 que dependen de historias posteriores.** "Retomar un borrador guardado" abre la historia "desde el listado (HU-006)", y "Editar un campo de una historia exportada" necesita el estado `Exportada` (HU-004 y HU-005). Ambas historias se construyen después de HU-001. Ver S7.
5. **`HistoriaRepository` no está en el glosario.** Aparece en `docs/dominio.md` §3 y en la spec, pero no en el glosario (§1). Además, es el único término en inglés en un lenguaje ubicuo en español.
6. **Estado del proceso desactualizado.** `CONTEXT.md` (Estado actual, l. 13) dice "Fusionar el PR de `clase-03-prd` e iniciar la clase 4", que ya ocurrió.
7. **Diagramas HTML de archify desactualizados.** Los de `.archify/` (ignorados por git) todavía muestran la API del servidor. No afectan el repo.
8. **Dependencias técnicas a verificar:**
   - **IndexedDB en modo privado:** el comportamiento depende del navegador. Verificar en los que se soporten (E4).
   - **Conteo de caracteres visibles (R2b):** la spec no dice cómo se cuentan. `Intl.Segmenter` es una opción, pero hay que verificar su disponibilidad en los navegadores soportados.
   - **Next.js 16.4.6:** `AGENTS.md` advierte cambios incompatibles respecto de lo que conoce el agente. Verificar en `node_modules/next/dist/docs/` antes de escribir la app web.
   - **Portapapeles y descargas en Playwright** (HU-005): verificar los permisos necesarios en el runner.

## 5. Los tres vacíos más graves

1. **Contrato de `HistoriaRepository` sin definir (D2).** Es lo primero que se implementa en HU-001, y de él dependen E3 y E4. Sin contrato, el agente lo inventa.
2. **Los errores E2, E3 y E4 no tienen casos de prueba (T2, Ola 1).** Los mensajes exactos existen, pero ningún escenario los ejercita. En la clase 5, con TDD, quedarían sin prueba.
3. **No hay runner ni declaración TDD (T3 y T4).** La clase 5 los instala, pero hasta entonces no hay comando para correr pruebas ni regla escrita de "prueba antes del código".

## 6. Supuestos propuestos (pendientes de aprobación)

| # | Supuesto | Cierra |
|---|---|---|
| S5 | Los errores E1 a E4 y las reglas R2b, R6b, R7b, R10b y R15 se prueban con **pruebas unitarias del dominio** (Vitest) derivadas del contrato. Cada error tiene al menos una prueba que compara su mensaje exacto. No se agregan escenarios Gherkin. | T2 Ola 1 |
| S6 | `HistoriaRepository` tiene 3 operaciones: **guardar** una Historia completa (crea o reemplaza por `id`), **obtener** por `id` (devuelve la Historia o "no encontrada", que el dominio traduce a E3) y **listar** todas (la usará HU-006). Cualquier fallo de almacenamiento se informa como un error que el dominio traduce a E4. | D2, vacío 1 |
| S7 | En la Ola 1, los escenarios que dependen de HU-004, HU-005 o HU-006 se verifican con **historias precargadas en el repositorio**, y "abrir desde el listado" se prueba con la operación **Abrir historia** por `id`. El recorrido completo desde el listado se vuelve a probar al construir HU-006. | Coherencia 4 |

> No se proponen como supuestos (requieren decisión o diseño): textos de la interfaz para `design.md`, escape del Markdown exportado, orden del listado y navegadores soportados.

## 7. Resolución (2026-12-01)

- **S5, S6 y S7 aprobados** e incorporados en `specs/HU-001/spec.md` §4 ("Contrato de `HistoriaRepository`" y "Cómo se prueba"). Con ellos, la **Ola 1 queda en B** y lista para planificar.
- **Coherencia corregida:**
  1. Tabla de preguntas abiertas de la spec reconstruida en orden (P1 a P8).
  2. ADR 0001 marcado como "modificado por ADR 0002", con una nota sobre la API.
  3. Riesgo 6 "Datos en un solo navegador" agregado a `docs/prd.md` §7.
  4. Escenarios de la Ola 1 que dependen de historias posteriores: cubiertos por S7.
  5. `HistoriaRepository` agregado al glosario de `docs/dominio.md`, con la razón del nombre en inglés.
  6. `CONTEXT.md`: "Siguiente paso" actualizado.
  7. Diagrama de contenedores de `.archify/` regenerado sin la API.
- **Siguen abiertos**, y no se cierran con supuestos: T3 y T4 (runner y regla TDD, clase 5), D3 (`design.md`), D4 (navegadores soportados), y las specs de las Olas 2 y 3.
