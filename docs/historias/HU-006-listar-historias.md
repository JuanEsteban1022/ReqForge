# HU-006 · Listar las historias

**Historia:** Como Carlos, jefe de área del proyecto X, quiero ver la lista de mis historias con su estado y crear una nueva desde ahí, para retomar los borradores y saber cuáles ya están listas o exportadas.

**Prioridad:** Must (orden 6 de 6)
**Depende de:** HU-001 (las historias existen), HU-004 (estado `Borrador` / `Completa`), HU-005 (estado `Exportada`)

> **Sobre los ejemplos:** los escenarios usan historias de ejemplo ("Registrar cliente nuevo", "Consultar clientes activos") que Carlos escribiría en ReqForge para entregárselas a sus desarrolladores. Son datos de prueba: no son funcionalidades de ReqForge.

## Notas: reglas de negocio conocidas

- El listado es mínimo. Por cada historia muestra solo:
  - el **título**;
  - el **estado visible**: `Borrador`, `Completa` o `Exportada`, según las reglas de HU-004.
- Tiene un botón **"Nueva historia"** que abre el formulario guiado de HU-001.
- Al elegir una historia del listado, se abre para seguir editándola (HU-001).
- Sin filtros ni búsqueda (fuera del MVP).
- Sin eliminar historias (fuera del MVP).

## Pendiente de definir

- Orden de las historias en el listado.
- (Clase 4, `design.md`) Qué se muestra cuando todavía no hay ninguna historia.

## Criterios de aceptación

```gherkin
Escenario: Ver las historias con su estado
  Dado que Carlos tiene la historia "Registrar cliente nuevo" en estado "Exportada"
  Y tiene la historia "Consultar clientes activos" en estado "Borrador"
  Cuando abre el listado
  Entonces ve "Registrar cliente nuevo" con estado "Exportada"
  Y ve "Consultar clientes activos" con estado "Borrador"

Escenario: Retomar un borrador desde el listado
  Dado que la historia "Consultar clientes activos" está en estado "Borrador" con Como "asesor comercial"
  Cuando Carlos la elige en el listado
  Entonces se abre la historia "Consultar clientes activos" con Como "asesor comercial" ya lleno

Escenario: Crear una historia nueva desde el listado
  Dado que Carlos está en el listado
  Cuando pulsa "Nueva historia"
  Entonces se abre el formulario guiado de una historia nueva y vacía

Escenario: El estado del listado se actualiza tras una edición
  Dado que la historia "Registrar cliente nuevo" aparece en el listado con estado "Exportada"
  Cuando Carlos borra el texto del campo Para de esa historia y vuelve al listado
  Entonces ve "Registrar cliente nuevo" con estado "Borrador"

Escenario: El listado no ofrece filtros, búsqueda ni eliminación
  Dado que Carlos tiene 2 historias
  Cuando abre el listado
  Entonces no ve controles para filtrar, buscar ni eliminar historias
```
