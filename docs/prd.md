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

## 5. Alcance del MVP

**Flujo principal de punta a punta:** Carlos crea una historia → el formulario lo guía por cada parte → agrega criterios de aceptación y casos borde → la plataforma valida que esté completa → la exporta en Markdown para pegarla en su gestor de tareas.

**El MVP son solo los Must:**

1. Crear una historia con un formulario guiado paso a paso (título, tipo de historia, Como / quiero / para) que se guarda como borrador.
2. Agregar criterios de aceptación (Dado / Cuando / Entonces) como campo obligatorio.
3. Agregar casos borde como campo obligatorio.
4. Validar la "Definición Completa" y bloquear la exportación si falta algo.
5. Exportar la historia completa en Markdown, lista para copiar y pegar en Jira, Trello u otro gestor.

### Clasificación MoSCoW

| # | Funcionalidad | MoSCoW | Por qué |
|---|---|---|---|
| 1 | Crear una historia con un formulario guiado paso a paso (título, tipo de historia, Como / quiero / para) que se guarda como borrador | Must | Es el centro de la propuesta |
| 2 | Agregar criterios de aceptación (Dado / Cuando / Entonces) como campo obligatorio | Must | Es parte de la validación de la métrica principal |
| 3 | Agregar casos borde como campo obligatorio | Must | Es parte de la validación de la métrica principal |
| 4 | Validar la "Definición Completa" y bloquear la exportación si falta algo | Must | Es la "aduana de calidad"; sin esto no se mide la métrica |
| 5 | Exportar la historia completa en Markdown, lista para pegar en Jira o Trello | Must | Cierra el flujo |
| 6 | Listar las historias con su estado (borrador / completa / exportada) | Should | Permite retomar borradores y contar exportadas sobre creadas |
| 7 | Panel con la métrica principal (% de historias con Definición Completa exportadas) | Should | Sirve para medir la meta del 75%; mientras no exista, se puede calcular a mano |
| 8 | Plantillas reutilizables por tipo de requerimiento (p. ej. reporte, cálculo, integración) | Should | Está en la propuesta, pero el MVP funciona con una sola plantilla fija |
| 9 | Detectar palabras ambiguas ("rápido", "etc.", "fácil") con reglas fijas, sin IA | Could | Refuerza "libre de ambigüedad", pero no es imprescindible |
| 10 | Bloques lógicos reutilizables (reglas o casos borde frecuentes, p. ej. contables) | Could | Ahorra tiempo cuando ya hay varias historias |
| 11 | Integración directa con la API de Jira o Trello | Won't | Ver sección 6 |
| 12 | Colaboración con negocio (comentarios, aprobaciones) | Won't | Ver sección 6 |
| 13 | Generación o sugerencias de texto con IA | Won't | Ver sección 6 |
| 14 | Gestión de sprints, tableros o asignación de tareas | Won't | Ver sección 6 |
| 15 | Cuentas de usuario y varias empresas | Won't | Ver sección 6 |

## 6. Fuera del MVP

- **Integración directa con la API de Jira o Trello:** exige autenticación externa y un desarrollo por herramienta; exportar en Markdown y pegar basta para validar.
- **Colaboración con negocio (comentarios, aprobaciones):** el único perfil de usuario es Carlos.
- **Generación o sugerencias de texto con IA:** el producto no es una herramienta de IA (ver ficha, sección 6).
- **Gestión de sprints, tableros o asignación de tareas:** el producto no compite con Jira, Trello, Linear ni ClickUp; solo los alimenta.
- **Cuentas de usuario y varias empresas:** en el MVP hay un solo usuario.

## 7. Supuestos y riesgos

*Pendiente.*
