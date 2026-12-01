# CONTEXT.md

Memoria del proyecto entre clases. El agente lee la sección **Estado actual** al iniciar (desde la clase 5, con un hook). Mantenla corta.

## Estado actual

| Campo | Valor |
|---|---|
| Producto | ReqForge |
| Clase en curso | 4 · Especificación y arquitectura |
| Última clase completada | 3 · Tu PRD con IA |
| Fecha | 2026-12-01 |
| Siguiente paso | Fusionar el PR de `clase-03-prd` e iniciar la clase 4 |
| Progreso | 3 / 7 |

---

## Mi perfil

- Rol actual y experiencia: _(p. ej., backend 3 años, frontend 1 año)_
- Lo que quiero lograr en la cohorte: _(una frase)_
- Horas por semana fuera de clase: _(número)_

## Stack

Por defecto: Next.js + TypeScript, Vitest, Playwright, GitHub Actions, Docker, Terraform, k6. Si cambias algo, enlaza el ADR.

## Bitácora

Entradas nuevas **arriba**. No se reescriben las anteriores.

```
### Clase N · Título · AAAA-MM-DD
- Entregable: …
- Decisiones: … (enlace al ADR si aplica)
- Aprendí: …
- Pendiente: …
```

### Clase 3 · Tu PRD con IA · 2026-12-01
- Entregable: `docs/prd.md` con las 7 secciones y 5 historias con criterios Gherkin en `docs/historias/` (HU-001 a HU-005).
- Decisiones: un solo perfil de usuario (Carlos); segmento ampliado a equipos de 2 a 15 devs; MVP de 5 Must; exportación en Markdown (copiar y descargar), sin integración por API; "Definición Completa" con 3 condiciones; catálogo de 3 casos borde obligatorios por cada uno de los 4 tipos de historia.
- Aprendí: _(completar)_
- Pendiente: en HU-001, de dónde salen los roles del selector `Como` y si el autoguardado ocurre al avanzar de paso, al perder el foco o en ambos; manejo de tildes en el nombre del archivo exportado (HU-005).
