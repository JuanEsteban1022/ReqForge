# Arquitectura · ReqForge (C4)

> Fuentes: `docs/prd.md`, `docs/dominio.md` y `specs/HU-001/spec.md`. Solo incluye lo que está en el MVP.
> El tipo de almacenamiento está **pendiente** y se decide en `docs/adr/0002-…` (laboratorio de la clase 4).

## Nivel 1 · Contexto

```mermaid
flowchart LR
  carlos([Carlos<br/>jefe de area]) -->|redacta, valida y exporta historias| reqforge[ReqForge<br/>app web]
  carlos -.->|pega el Markdown a mano| gestor[Gestor de tareas<br/>Jira / Trello]
  devs([Desarrolladores<br/>del equipo]) -.->|leen la historia| gestor
```

- Carlos es la única persona que usa ReqForge: crea las historias, las completa hasta la Definición Completa y las exporta en Markdown.
- ReqForge **no** se conecta con ningún sistema externo: Carlos copia o descarga el Markdown y lo pega él mismo en Jira o Trello (la integración por API está fuera del MVP).
- Los desarrolladores no usan ReqForge: reciben la historia en su gestor de tareas. Las líneas punteadas son interacciones fuera de ReqForge.

## Nivel 2 · Contenedores

```mermaid
flowchart LR
  carlos([Carlos]) -->|usa en el navegador| web[App web<br/>Next.js<br/>formulario, listado,<br/>copiar y descargar]
  web -->|guardar borrador, abrir,<br/>listar historias| api[API<br/>route handlers]
  api --> dominio[Dominio<br/>src/dominio<br/>agregado Historia]
  api -->|lee y escribe historias| datos[(Almacenamiento<br/>pendiente ADR 0002)]
  web -.->|portapapeles o archivo .md| carlos
```

- La **app web** (Next.js, `src/app`) muestra el formulario de 4 pasos, la lista de faltantes y el listado. Copiar al portapapeles y descargar el `.md` ocurren en el navegador, sin pasar por el servidor.
- La **API** (route handlers) recibe las operaciones de la spec (crear, guardar borrador, abrir, listar) y delega las reglas al **dominio** (`src/dominio`), que no depende de Next.js y calcula estado, faltantes, Markdown y nombre de archivo.
- El **almacenamiento** guarda las historias con sus fechas de creación y de primera exportación. Su tipo se decide en el ADR 0002. No hay servicios externos en el MVP: ni IA ni integración con Jira o Trello.
