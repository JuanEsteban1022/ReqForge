# ADR 0001 · Stack del MVP: Next.js con TypeScript, Vitest y Playwright

- **Estado:** Aceptado, modificado por [ADR 0002](0002-persistencia.md)
- **Fecha:** 2026-12-01

> **Nota (ADR 0002):** en el MVP las historias se guardan en IndexedDB, en el navegador. Los route handlers de Next.js que menciona la Decisión **no se usan** para guardar datos; el servidor solo entrega la app. El resto de este ADR sigue vigente.

## Contexto

- ReqForge es una **app web de un solo usuario** (Carlos) con un formulario guiado de 4 pasos, una lista de faltantes en tiempo real, un listado de historias y la exportación a Markdown (copiar o descargar). Ver `docs/prd.md` §5 y `docs/arquitectura.md`.
- Varias reglas deben aplicarse **igual en la interfaz y en el servidor**. Por ejemplo, el título se cuenta en caracteres visibles tras normalizar a NFC (`specs/HU-001/spec.md`, R2 y R2b), y el estado y los faltantes se calculan desde el mismo agregado `Historia` (`docs/dominio.md` §3).
- El dominio tiene muchas reglas puras (Definición Completa, estados, nombre de archivo, Markdown exportado) que en la clase 5 se construyen con **TDD**.
- Los criterios de aceptación están en Gherkin y describen recorridos completos en el navegador: autoguardado al perder el foco, botones deshabilitados, portapapeles y descarga de un `.md`.
- El MVP debe construirse en 4 clases con un agente, y el stack por defecto de la cohorte es Next.js + TypeScript, Vitest y Playwright (`CONTEXT.md`, Stack).

## Decisión

Para el MVP usamos:

| Pieza | Elección | Para qué |
|---|---|---|
| Framework | **Next.js** (App Router) | App web (`src/app`) y API con route handlers en un solo proyecto |
| Lenguaje | **TypeScript** | Un solo lenguaje para interfaz, API y dominio |
| Pruebas unitarias | **Vitest** | TDD del dominio (`src/dominio`) y de la API |
| Pruebas de punta a punta | **Playwright** | Escenarios Gherkin en un navegador real |

El dominio vive en `src/dominio`, **sin depender de Next.js**, para poder probarlo con Vitest sin levantar la app y reutilizarlo desde la interfaz y desde la API.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| **React con Vite (SPA) + servidor Express aparte** | Son dos proyectos, con dos configuraciones de build y despliegue, para un MVP de un usuario. Next.js da interfaz y API en un solo proyecto. |
| **Backend en Python (FastAPI o Django) + frontend en JavaScript** | Obliga a escribir dos veces reglas que deben coincidir en interfaz y servidor (conteo de caracteres del título, Definición Completa), en dos lenguajes. Con TypeScript el dominio se comparte. |
| **Jest en lugar de Vitest** | Funciona, pero requiere más configuración con TypeScript y módulos ES, y es más lento en el ciclo de TDD. Vitest es el estándar de la cohorte. |
| **Cypress en lugar de Playwright** | Su soporte para portapapeles, descargas de archivos y varios navegadores es más limitado, y esas acciones son centrales en HU-005. Playwright es el estándar de la cohorte. |

## Consecuencias

### Positivas

- **Un solo lenguaje y un solo proyecto:** interfaz, API y dominio en TypeScript, con un solo build y un solo despliegue.
- **Reglas compartidas:** la misma función del dominio valida el título en la interfaz (recorte a 100) y en la API (E1), sin riesgo de que discrepen.
- **TDD rápido:** Vitest prueba `src/dominio` en milisegundos, sin navegador ni servidor.
- **Gherkin verificable de punta a punta:** Playwright cubre autoguardado, botones deshabilitados, portapapeles y descarga del `.md`.
- **Alineado con la cohorte:** las guías de las clases 5 a 7 (TDD, E2E, CI, Docker) asumen este stack.

### Negativas

- **Curva de Next.js:** el App Router mezcla componentes de servidor y de cliente. El formulario con autoguardado será de cliente, y hay que cuidar esa frontera.
- **Versión más nueva que el conocimiento del agente:** la versión instalada de Next.js puede tener cambios que el modelo no conoce. Se mitiga leyendo `AGENTS.md` antes de escribir código de Next.js (paso 5).
- **Playwright pesa:** descarga navegadores propios y hace más lentos la instalación y el CI.
- **Persistencia sin resolver:** este ADR no decide dónde se guardan las historias. Queda para `docs/adr/0002-…`.
