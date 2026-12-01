# ADR 0002 · Persistencia del MVP: IndexedDB en el navegador detrás de `HistoriaRepository`

- **Estado:** Aceptado
- **Fecha:** 2026-12-01
- **Modifica:** ADR 0001 en lo que respecta a la API. Los route handlers de Next.js no se usan para guardar historias en el MVP.

## Contexto

- El MVP tiene **un solo usuario** (Carlos) y **no tiene cuentas** (PRD §6, Won't).
- La clase 7 publica la app en **Vercel**, con una URL pública. En Vercel el disco del servidor es temporal: un archivo guardado allí se pierde.
- Las historias de Carlos son **información interna de su empresa**. La ficha dice que el producto no debe exponer la propiedad intelectual de la empresa (`docs/ficha-idea.md` §6).
- Sin cuentas, cualquier almacenamiento en el servidor dejaría las historias visibles para cualquiera que tenga la URL.
- La spec de HU-001 necesita guardar, abrir y crear historias, con autoguardado frecuente (al avanzar de paso y al perder el foco).

## Decisión

- Las historias se guardan en **IndexedDB, en el navegador de Carlos**.
- El acceso pasa siempre por una interfaz de repositorio, **`HistoriaRepository`**, definida en `src/dominio`. El dominio solo conoce la interfaz.
- La implementación con IndexedDB vive **fuera del dominio**, del lado de la app web.
- Se guarda la **Historia completa** (el agregado de `docs/dominio.md`): narrativa, criterios, respuestas de casos borde, fecha de creación y fecha de primera exportación. El estado y los faltantes no se guardan: se calculan.

## Alternativas consideradas

| Alternativa | Por qué no |
|---|---|
| **Archivo SQLite en el servidor** | En Vercel los datos se pierden porque el disco es temporal. Solo serviría en local o en Docker con un volumen. Además, sin cuentas, cualquiera con la URL vería las historias. |
| **PostgreSQL gestionado** (p. ej. Neon o Vercel Postgres) | Funciona en Vercel, pero sin cuentas deja las historias internas de la empresa visibles en una URL pública. Agrega además una cuenta externa, una cadena de conexión secreta y un servicio externo en el C4. Tiene sentido cuando existan cuentas (V2). |
| **`localStorage`** | Es síncrono y tiene poco espacio (unos pocos MB, solo texto). IndexedDB es asíncrono, guarda objetos estructurados y tiene más cuota. |

## Consecuencias

### Positivas

- **Privacidad:** las historias nunca salen del navegador de Carlos y no quedan expuestas en una URL pública.
- **Funciona igual en todas partes:** local, Docker y Vercel, sin servicios externos ni secretos.
- **Pruebas simples:** con Vitest el dominio se prueba con una implementación en memoria de `HistoriaRepository`, sin IndexedDB.
- **Migración preparada:** cuando haya cuentas (V2), basta con una nueva implementación de `HistoriaRepository` que hable con un servidor. El dominio no cambia.

### Negativas

- **Los datos viven en un solo navegador.** Si Carlos borra los datos del sitio o cambia de equipo, pierde sus historias. Sus copias de seguridad reales son los Markdown exportados.
- **Pueden fallar los guardados:** IndexedDB puede no estar disponible (algunos modos privados) o rechazar escrituras por falta de cuota. Se maneja con el error E4 de la spec de HU-001 (aviso que no bloquea, sin perder lo escrito).
- **La métrica solo existe en el navegador de Carlos.** Para medir la meta del 75% hay que calcularla allí (el panel es Should) o pedirle a Carlos el dato.
- **La API queda sin uso en el MVP.** Next.js solo sirve la app web; el nivel 2 del C4 cambia (`docs/arquitectura.md`).
- **Las pruebas de punta a punta** (Playwright) deben limpiar IndexedDB entre escenarios.
