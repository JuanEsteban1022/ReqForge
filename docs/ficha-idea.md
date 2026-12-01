# Ficha de idea

**Nombre tentativo:** ReqForge

---

## 1. ¿Qué problema resuelve?

Los requerimientos que nacen desde negocio o jefatura llegan ambiguos y sin estructura. Suelen llegar en reuniones o documentos Word que no dimensionan el alcance. Esto provoca retrabajos, malentendidos, bloqueos en el desarrollo y entregas que no cumplen lo esperado, porque falta una definición clara antes de programar.

**Evidencia:** no hay medición formal. Ejemplo real: un desarrollo que con una buena especificación habría tomado ~2 días ha llegado a requerir ~1 semana por retrabajo.

## 2. ¿Para quién?

**Usuario principal:** el Líder Técnico (Tech Lead), Coordinador de Desarrollo o Jefe de Proyecto que:

- trabaja en equipos pequeños o medianos (2 a 15 desarrolladores),
- opera sin roles ágiles formales (sin Product Owner ni Scrum Master),
- debe traducir pedidos de gerencia o clientes en tareas ejecutables para su equipo.

## 3. ¿Cómo lo resuelven hoy y qué les duele?

**Cómo lo resuelven hoy:**

- Copian y pegan correos o mensajes de chat directamente en tickets de Jira o Trello.
- Hacen reuniones largas de aclaración sobre la marcha.
- Usan ChatGPT genérico, redactando prompts desde cero cada vez.

**Qué les duele:**

- El líder pierde horas valiosas redactando documentación repetitiva.
- Los desarrolladores pierden tiempo adivinando reglas de negocio o casos borde.
- El proyecto sufre retrasos por tickets incompletos que rebotan entre desarrollo y revisión.

## 4. ¿Qué proponemos?

Una plataforma web de formularios inteligentes, plantillas reutilizables y bloques lógicos que obliga y guía paso a paso a los líderes de proyecto a redactar historias de usuario completas, estandarizadas y libres de ambigüedad antes de pasarlas a desarrollo.

## 5. ¿Cómo sabremos que funciona?

**Métrica:** tasa de historias exportadas con "Definición Completa" (Definition of Ready al 100%).

- **Definición:** porcentaje de historias creadas en la plataforma que superan todas las validaciones obligatorias (criterios de aceptación y casos borde) y se exportan al gestor de tareas del equipo.
- **Meta para el MVP:** más del 75%.
- **Resultado esperado:** menos tickets devueltos por falta de claridad.

## 6. ¿Qué NO es este producto?

- **No es una herramienta de Inteligencia Artificial.** No inventa texto, no alucina reglas de negocio y no expone la propiedad intelectual de la empresa a modelos externos.
- **No es un gestor de proyectos ni de tableros Kanban.** No compite con Jira, Trello, Linear o ClickUp. Es el paso previo ("aduana de calidad") que alimenta a esas herramientas.
- **No es un procesador de texto en blanco (como Word o Notion).** En una hoja en blanco cualquiera escribe de forma desordenada. Este producto impone una estructura rígida y guiada que impide olvidar escenarios críticos.
