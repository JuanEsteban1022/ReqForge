# PRD · ReqForge

> Fuente: `docs/ficha-idea.md`.

## 1. Visión

Que ninguna historia de usuario llegue a desarrollo sin una definición completa: criterios de aceptación y casos borde.

## 2. Problema

Los requerimientos que nacen desde negocio o jefatura llegan ambiguos y sin estructura. Suelen llegar en reuniones o documentos Word que no dimensionan el alcance.

Hoy el líder del equipo intenta resolverlo así:

- Copia y pega correos o mensajes de chat directamente en tickets de Jira o Trello.
- Hace reuniones largas de aclaración sobre la marcha.
- Usa ChatGPT genérico, redactando prompts desde cero cada vez.

Consecuencias:

- El líder pierde horas valiosas redactando documentación repetitiva.
- Los desarrolladores pierden tiempo adivinando reglas de negocio o casos borde.
- El proyecto sufre retrasos por tickets incompletos que rebotan entre desarrollo y revisión.
- Aparecen retrabajos, malentendidos, bloqueos y entregas que no cumplen lo esperado.

**Evidencia:** no hay medición formal. Ejemplo real: un desarrollo que con una buena especificación habría tomado ~2 días ha llegado a requerir ~1 semana por retrabajo.

## 3. Usuarios

### Carlos, jefe de área del proyecto X

- **Contexto:** dirige un equipo de 2 desarrolladores en una empresa de software contable, sin Product Owner ni Scrum Master.
- **Objetivo:** traducir los pedidos de gerencia o clientes en tareas ejecutables para su equipo.
- **Dolor:** pierde horas redactando documentación repetitiva. Sus desarrolladores adivinan reglas de negocio y casos borde. Los tickets incompletos rebotan entre desarrollo y revisión.

> Es el único perfil de usuario del producto. El segmento objetivo son líderes técnicos de equipos de 2 a 15 desarrolladores sin roles ágiles formales.

## 4. Métricas de éxito

| Tipo | Métrica | Meta | Plazo |
|---|---|---|---|
| Principal | % de historias creadas en la plataforma que superan todas las validaciones obligatorias (criterios de aceptación y casos borde) y se exportan al gestor de tareas del equipo ("Definición Completa", Definition of Ready al 100%) | Más del 75% | Primeras 3 semanas de uso de Carlos o sus primeras 10 historias creadas, lo que ocurra primero |
| Secundaria | Tickets devueltos por falta de claridad | Se medirá; sin meta aún (requiere establecer una línea base con Carlos antes de fijar un porcentaje) | — |

**Cómo se mide la principal:** el % se calcula como historias exportadas / historias creadas, aunque el panel de la métrica sea Should.

- **Creada:** una historia cuenta como creada desde que su narrativa base está completa por primera vez (Título, Tipo, Como, Quiero y Para). Se guarda esa fecha de creación (HU-001). Los borradores que nunca la completan no cuentan.
- **Exportada:** cada historia guarda la fecha de su primera exportación (HU-005). Esa marca se conserva aunque la historia vuelva a `Borrador` por una edición.

## 5. Alcance del MVP

**Flujo principal de punta a punta:** Carlos crea una historia desde el listado → el formulario lo guía por cada parte → agrega criterios de aceptación y casos borde → la plataforma valida que esté completa → la exporta en Markdown (copiándola o descargando un `.md`) para llevarla a su gestor de tareas.

**El MVP son solo los Must:**

1. Crear una historia con un formulario guiado paso a paso (título, tipo de historia, Como / quiero / para) que se guarda como borrador.
2. Agregar criterios de aceptación (Dado que / Cuando / Entonces) como campo obligatorio.
3. Agregar casos borde como campo obligatorio.
4. Validar la "Definición Completa" y bloquear la exportación si falta algo.
5. Exportar la historia completa en Markdown, copiándola al portapapeles o descargando un archivo `.md`, para llevarla a Jira, Trello u otro gestor.
6. Listar las historias con su título y estado (`Borrador`, `Completa` o `Exportada`) y crear una nueva desde ahí, sin filtros ni búsqueda.

> **Excepción a la regla de 5 Must:** el listado subió a Must en la revisión crítica del laboratorio. Sin él, Carlos no tiene cómo retomar un borrador (HU-001) ni hay registro de historias creadas y exportadas para la métrica.

### Orden de construcción

| Orden | Historia | Qué se puede usar al terminarla |
|---|---|---|
| 1 | HU-001 Crear historia guiada | Crear una historia y que se guarde como borrador |
| 2 | HU-002 Criterios de aceptación | Agregar, editar y eliminar criterios |
| 3 | HU-003 Casos borde | Responder los 3 casos del tipo elegido |
| 4 | HU-004 Definición Completa | Ver qué falta y pasar de `Borrador` a `Completa` |
| 5 | HU-005 Exportar Markdown | **Primer punta a punta:** crear → completar → exportar |
| 6 | HU-006 Listado | Retomar borradores y ver los 3 estados |

- HU-001 va primero porque todas las demás dependen de ella.
- HU-006 va al final aunque el flujo empiece en el listado: sus escenarios necesitan los estados `Completa` y `Exportada` (HU-004 y HU-005). Mientras no exista, la app abre directo en una historia nueva.
- Si se quiere algo visible antes, HU-001 a HU-005 se pueden construir primero como esqueleto delgado (solo el escenario feliz de cada una) y los escenarios de error en una segunda pasada.

### Clasificación MoSCoW

| # | Funcionalidad | MoSCoW | Por qué |
|---|---|---|---|
| 1 | Crear una historia con un formulario guiado paso a paso (título, tipo de historia, Como / quiero / para) que se guarda como borrador | Must | Es el centro de la propuesta |
| 2 | Agregar criterios de aceptación (Dado que / Cuando / Entonces) como campo obligatorio | Must | Es parte de la validación de la métrica principal |
| 3 | Agregar casos borde como campo obligatorio | Must | Es parte de la validación de la métrica principal |
| 4 | Validar la "Definición Completa" y bloquear la exportación si falta algo | Must | Es la "aduana de calidad"; sin esto no se mide la métrica |
| 5 | Exportar la historia completa en Markdown (copiar o descargar `.md`) para llevarla a Jira o Trello | Must | Cierra el flujo |
| 6 | Listar las historias con su título y estado (Borrador / Completa / Exportada) y crear una nueva desde ahí, sin filtros ni búsqueda | Must | Permite retomar borradores y contar exportadas sobre creadas (subió de Should en la revisión del laboratorio) |
| 7 | Panel con la métrica principal (% de historias con Definición Completa exportadas) | Should | Sirve para medir la meta del 75%; mientras no exista, se puede calcular a mano |
| 8 | Plantillas reutilizables por tipo de requerimiento (p. ej. reporte, cálculo, integración) | Should | Está en la propuesta, pero el MVP funciona con una sola plantilla fija |
| 9 | Detectar palabras ambiguas ("rápido", "etc.", "fácil") con reglas fijas, sin IA | Could | Refuerza "libre de ambigüedad", pero no es imprescindible |
| 10 | Bloques lógicos reutilizables (reglas o casos borde frecuentes, p. ej. contables), incluida una V2 de preguntas obligatorias de dominio configurables (p. ej. "Contabilidad") | Could | Ahorra tiempo cuando ya hay varias historias; las preguntas de dominio surgieron en la entrevista simulada |
| 11 | Integración directa con la API de Jira o Trello | Won't | Ver sección 6 |
| 12 | Colaboración con negocio (comentarios, aprobaciones) | Won't | Ver sección 6 |
| 13 | Generación o sugerencias de texto con IA | Won't | Ver sección 6 |
| 14 | Gestión de sprints, tableros o asignación de tareas | Won't | Ver sección 6 |
| 15 | Cuentas de usuario y varias empresas | Won't | Ver sección 6 |
| 16 | Campo opcional "Excepción o regla de negocio específica" en el paso de casos borde, con la pregunta guía: "¿Hay alguna regla de cálculo, estado o excepción propia de tu negocio que altere este flujo?" | Should | Reduce el olvido de reglas de dominio (impuestos, retenciones, cierres de mes) que el catálogo genérico no cubre. Surgió en la entrevista simulada |
| 17 | "Copiar dudas pendientes": con la historia en `Borrador`, copiar en un clic la lista de lo que falta para enviársela a negocio; la exportación sigue bloqueada | Should | Quita fricción cuando la respuesta depende de otra persona, sin incluir la colaboración en la app (Won't). Reutiliza la lista de faltantes de HU-004. Surgió en la entrevista simulada |

## 6. Fuera del MVP

- **Integración directa con la API de Jira o Trello:** exige autenticación externa y un desarrollo por herramienta; exportar en Markdown y pegar basta para validar.
- **Colaboración con negocio (comentarios, aprobaciones):** el único perfil de usuario es Carlos.
- **Generación o sugerencias de texto con IA:** el producto no es una herramienta de IA (ver ficha, sección 6).
- **Gestión de sprints, tableros o asignación de tareas:** el producto no compite con Jira, Trello, Linear ni ClickUp; solo los alimenta.
- **Cuentas de usuario y varias empresas:** en el MVP hay un solo usuario.
- **Eliminar historias, y filtrar o buscar en el listado:** el listado mínimo basta para retomar borradores; dentro de una historia sí se pueden editar campos y eliminar criterios.

## 7. Supuestos y riesgos

### Supuestos (validar con el MVP)

1. **Preferencia por estructura guiada:** Carlos prefiere un formulario rígido y guiado antes que escribir en texto libre.
2. **Exportación manual suficiente:** copiar y pegar Markdown basta para llevar la historia a Jira o Trello, sin necesidad de integración vía API en el MVP.
3. **Cobertura del catálogo:** los 4 tipos de historia (*Formulario*, *Listado/Reporte*, *Acción/Proceso*, *Integración/API*) y sus 3 casos borde obligatorios cubren la mayoría de los requerimientos de Carlos.
4. **Tiempo de redacción aceptable:** redactar una historia en ReqForge toma de 5 a 8 minutos (frente a ~2 minutos copiando el correo en Jira hoy), y Carlos acepta ese tiempo porque evita ~45 minutos de interrupciones, aclaraciones y tickets devueltos. Se valida observando las primeras 10 historias de Carlos.

### Riesgos (del producto y la métrica)

1. **"No aplica" como atajo:** Carlos podría marcar casos borde como "No aplica" para llegar rápido al 100% de Definition of Ready. La métrica principal subiría sin que mejore la calidad real del ticket. **Riesgo aceptado en el MVP:** no se pone límite; se observará en las primeras 10 historias de Carlos.
2. **Ausencia de línea base:** hoy no se miden formalmente los tickets devueltos en el equipo, por lo que será difícil demostrar cuantitativamente que bajan sin un seguimiento previo.
3. **Sesgo de un solo usuario:** validar inicialmente con Carlos (equipo de 2 desarrolladores) puede no representar las necesidades de coordinación de equipos de hasta 15 desarrolladores.
4. **Fricción operativa:** si el formulario se siente lento o burocrático en el día a día, Carlos podría abandonar la herramienta y volver a copiar y pegar texto suelto directo en Jira.
5. **Carga inicial en frío (Empty State):** si Carlos entra por primera vez y debe configurar manualmente todos los roles y reglas del proyecto antes de poder crear su primera historia, podría abandonar la plataforma en los primeros 5 minutos. **Mitigación en el MVP:** el campo `Como` es texto libre (HU-001), así que no hay que configurar roles antes de crear la primera historia.
6. **Datos en un solo navegador:** las historias se guardan en el navegador de Carlos (`docs/adr/0002-persistencia.md`). Si borra los datos del sitio o cambia de equipo, las pierde; sus copias reales son los Markdown exportados. Además, la métrica principal solo se puede calcular en ese navegador: mientras el panel sea Should, hay que pedirle el dato a Carlos.
