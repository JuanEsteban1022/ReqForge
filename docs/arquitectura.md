# Arquitectura · ReqForge (C4)

> Fuentes: `docs/prd.md`, `docs/dominio.md`, `specs/HU-001/spec.md` y los ADR de `docs/adr/`. Solo incluye lo que está en el MVP.
> Persistencia: IndexedDB en el navegador de Carlos, detrás de `HistoriaRepository` (`docs/adr/0002-persistencia.md`).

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
  carlos([Carlos]) -->|usa| web
  subgraph navegador [Navegador de Carlos]
    web[App web<br/>Next.js, src/app<br/>formulario, listado,<br/>copiar y descargar] --> dominio[Dominio<br/>src/dominio<br/>agregado Historia]
    web -->|HistoriaRepository| datos[(IndexedDB<br/>historias)]
  end
  servidor[Servidor Next.js<br/>Vercel o Docker] -.->|entrega la app| web
```

- La **app web** (Next.js, `src/app`) se ejecuta en el navegador de Carlos: muestra el formulario de 4 pasos, la lista de faltantes y el listado, y copia o descarga el `.md` sin pasar por el servidor.
- El **dominio** (`src/dominio`) no depende de Next.js: calcula estado, faltantes, Markdown y nombre de archivo, y define la interfaz `HistoriaRepository`. Su implementación con **IndexedDB** guarda las historias en el mismo navegador (ADR 0002).
- El **servidor Next.js** solo entrega la app (en Vercel o en Docker); no guarda historias y no hay API de datos en el MVP. No hay servicios externos: ni IA ni integración con Jira o Trello.
