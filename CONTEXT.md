# CONTEXT.md

Memoria del proyecto entre clases. El agente lee la sección **Estado actual** al iniciar (desde la clase 5, con un hook). Mantenla corta.

## Estado actual

| Campo | Valor |
|---|---|
| Producto | ReqForge |
| Clase en curso | 4 · Especificación y arquitectura |
| Última clase completada | 3 · Tu PRD con IA |
| Fecha | 2026-12-01 |
| Siguiente paso | Laboratorio de la clase 4 (spec de HU-002) y PR de `clase-04-spec-arquitectura` |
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

### Laboratorio 1 · Revisión crítica del PRD · 2026-12-01
- Entregable: PRD y backlog refinados. 6 historias (HU-001 a HU-006) con criterios Gherkin y orden de construcción en `docs/prd.md` §5.
- Decisiones:
  - Supuestos S1 a S4 de la revisión de spec: `Como` en texto libre, autoguardado al avanzar de paso y al perder el foco, nombre de archivo sanitizado, marca de exportada con fecha.
  - Revisión crítica (12 hallazgos): el listado mínimo sube a Must (HU-006, MVP de 6 Must); una historia cuenta como "creada" al completar la narrativa base; el estado (`Borrador` / `Completa` / `Exportada`) se recalcula con cada cambio y la fecha de primera exportación se conserva; sin botón "Validar"; título de máximo 100 caracteres; `historia.md` si el nombre queda vacío.
  - Entrevista simulada con Carlos, 3 cambios: Supuesto 4 (5 a 8 min por historia), Should "Excepción o regla de negocio específica" y Should "Copiar dudas pendientes".
  - Orden de construcción: HU-001 → 002 → 003 → 004 → 005 (primer punta a punta) → 006.
- Aprendí: _(completar)_
- Pendiente:
  - Clase 4: arquitectura y persistencia, escapar el Markdown exportado, textos de la interfaz en `design.md`.
  - HU-006: orden del listado y estado vacío.
  - Llevar `docs/spec-review.md` a la rama de la clase 4.
  - Los pendientes de HU-001 y HU-005 de la entrada de la clase 3 quedaron resueltos con S1 a S3.

### Clase 3 · Tu PRD con IA · 2026-12-01
- Entregable: `docs/prd.md` con las 7 secciones y 5 historias con criterios Gherkin en `docs/historias/` (HU-001 a HU-005).
- Decisiones: un solo perfil de usuario (Carlos); segmento ampliado a equipos de 2 a 15 devs; MVP de 5 Must; exportación en Markdown (copiar y descargar), sin integración por API; "Definición Completa" con 3 condiciones; catálogo de 3 casos borde obligatorios por cada uno de los 4 tipos de historia.
- Aprendí: _(completar)_
- Pendiente: en HU-001, de dónde salen los roles del selector `Como` y si el autoguardado ocurre al avanzar de paso, al perder el foco o en ambos; manejo de tildes en el nombre del archivo exportado (HU-005).
