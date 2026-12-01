# CLAUDE.md

> Plantilla inicial. En la **clase 2** la completas con tu producto y la vas mejorando en cada clase.

## Producto
- Nombre (tentativo): ReqForge
- En una frase: Una plataforma web de formularios inteligentes, plantillas reutilizables y bloques lógicos que obliga y guía paso a paso a líderes técnicos de equipos pequeños/medianos (2 a 15 devs, sin PO ni Scrum Master) a redactar historias de usuario completas, estandarizadas y libres de ambigüedad antes de pasarlas a desarrollo.
- Fuentes de verdad, en este orden: `docs/ficha-idea.md` → `docs/prd.md` → `specs/` → `docs/adr/`.

## Cómo trabajamos
- Explica antes de cambiar código: qué harás y por qué.
- Si el cambio toca varios archivos, propón un plan y espera mi "ok".
- Construye solo lo de la clase actual (guía en `docs/clases/`). Si algo es de otra clase, anótalo y no lo hagas.
- No inventes requisitos: si algo no está en el PRD o la spec, pregúntame.

## Código
- Lee `AGENTS.md` antes de escribir código de Next.js: la versión instalada puede diferir de lo que conoces.
- El dominio va en `src/dominio` y no depende de Next.js.
- La UI va en `src/app`.

## Git
- Trabaja en la rama de la clase (`clase-NN-slug`). Nunca hagas commit en `main`.
- Commits pequeños, en español, con prefijo: `feat:`, `fix:`, `docs:`, `test:`, `chore:`.
- No hagas merge ni push a `main`: los PR los fusiono yo.

## Idioma
Español, Markdown limpio.
