# CONTEXT.md

Memoria del proyecto entre clases. El agente lee la sección **Estado actual** al iniciar (desde la clase 5, con un hook). Mantenla corta.

## Estado actual

| Campo | Valor |
|---|---|
| Producto | ReqForge |
| Clase en curso | 6 · Construcción dirigida y calidad |
| Última clase completada | 5 · Taller agéntico |
| Fecha | 2026-12-02 |
| Siguiente paso | Fusionar el PR de cierre de la clase 5, iniciar la clase 6 y elegir las dos historias en paralelo (propuesta: HU-002 + pantalla de HU-001) |
| Progreso | 5 / 7 |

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

### Clase 5 · Taller agéntico · 2026-12-02
- Entregable:
  - Harness: subagente `revisor` de solo lectura, skill `/cierre-de-clase`, hooks que protegen git (con su prueba) y servidor MCP `playwright` en `.mcp.json`.
  - Vitest configurado (`vitest.config.mts`, alias `@` → `src`, `npm test`).
  - HU-001 con TDD en `src/dominio/historia.ts`: iniciar, guardar borrador y abrir historia, `limitarTitulo`, `puedeIrAlPaso` y la interfaz `HistoriaRepository`.
  - 31 tests en verde: un test por cada uno de los 10 escenarios Gherkin (`tests/unit/hu-001.test.ts`) y 21 de reglas (`tests/unit/hu-001-reglas.test.ts`): E1 a E4, R2b, R6b, R7b, R10b, R15 y R16.
  - PR #4 fusionado.
- Horas fuera de clase: 3.
- Decisiones:
  - Rojo → verde → refactor. En el refactor, el `revisor` encontró 3 hallazgos altos (E1, R2b y E4), que se aplicaron con su test primero.
  - Los tests de reglas van en un archivo aparte, para que el de escenarios tenga exactamente un test por escenario.
  - E1 cuenta los 100 caracteres visibles después de quitar los espacios de los extremos.
  - `puedeIrAlPaso` (R15 y R16) vive en el dominio.
  - La hora actual se pasa como argumento a `guardarBorrador`, para que los tests de fechas sean repetibles.
- Aprendí: _(completar)_
- Pendiente:
  - Error de dominio para un campo que no es texto: la spec no define el mensaje.
  - El día calendario en la zona horaria local (R10b) se resuelve en la interfaz.
  - La pantalla del formulario de HU-001 y la implementación de `HistoriaRepository` con IndexedDB.
  - Specs de HU-002 a HU-006.

### Clase 4 · Especificación y arquitectura · 2026-12-01
- Entregable:
  - `specs/HU-001/spec.md`: reglas R1 a R16, contrato con `HistoriaRepository` y errores E1 a E4 con mensaje exacto; sin preguntas abiertas.
  - `docs/dominio.md`, `docs/arquitectura.md` (C4 niveles 1 y 2), `docs/adr/0001-stack.md`, `docs/adr/0002-persistencia.md`.
  - Esqueleto Next.js 16.4.6 (`npm run build` OK).
  - `docs/spec-review.md`: Ola 1 (HU-001) en B; Olas 2 y 3 en C.
- Decisiones:
  - Stack: Next.js + TypeScript, Vitest y Playwright.
  - Persistencia en IndexedDB del navegador detrás de `HistoriaRepository`; sin API de datos ni cuentas. Protege las historias, que son propiedad intelectual de la empresa de Carlos.
  - Un solo agregado, `Historia`; el estado y los faltantes se calculan, no se guardan.
  - HU-001: título con defensa en dos capas y conteo en NFC, recorte de espacios, fecha de creación en UTC, aviso de E4 que no bloquea, formulario de 4 pasos.
  - Supuestos S5 a S7 para probar HU-001. La operación "Crear historia" pasa a "Iniciar historia", para no confundirla con "creada".
  - Se conserva el `.gitignore` del esqueleto, porque el repo no tenía uno, y se ignora `.archify/`.
- Aprendí: _(completar)_
- Pendiente:
  - Specs de HU-002 a HU-006 (plan aprobado por tandas: primero HU-002 y HU-003).
  - `design.md` (textos de la interfaz) y navegadores soportados.
  - Escape del Markdown exportado (HU-005); orden y estado vacío del listado (HU-006).
  - Clase 5: instalar Vitest y Playwright y escribir la regla TDD en `CLAUDE.md`.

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
