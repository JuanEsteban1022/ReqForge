# HU-001 · Crear una historia con formulario guiado

**Historia:** Como Carlos, jefe de área del proyecto X, quiero crear una historia con un formulario guiado paso a paso (título, tipo de historia, Como / Quiero / Para) que se guarde como borrador mientras avanzo, para no partir de una hoja en blanco, no olvidar partes y poder retomarla después.

**Prioridad:** Must (orden 1 de 6)
**Depende de:** ninguna

> **Sobre los ejemplos:** los escenarios usan historias de ejemplo ("Registrar cliente nuevo", "Consultar clientes activos") que Carlos escribiría en ReqForge para entregárselas a sus desarrolladores. Son datos de prueba: no son funcionalidades de ReqForge.

## Notas: reglas de negocio conocidas

- En el MVP hay una sola plantilla fija (las plantillas personalizables son Should).
- La estructura es rígida y guiada: no es un procesador de texto en blanco.
- Sin IA: el formulario no genera ni sugiere texto.
- **Campos exactos:**

  | Campo | Tipo de dato |
  |---|---|
  | `Título` | Texto, máximo 100 caracteres |
  | `Tipo de historia` | Selector fijo: *Formulario*, *Listado/Reporte*, *Acción/Proceso*, *Integración/API* |
  | `Como` | Texto libre (en el MVP no hay catálogo ni configuración de roles) |
  | `Quiero` | Texto |
  | `Para` | Texto |

- **Persistencia:** la historia se guarda automáticamente como borrador en dos momentos: al avanzar de paso y al perder el foco en un campo. Queda en estado `Borrador` y se puede retomar y ser evaluada por HU-002, HU-003 y HU-004.
- Un campo con texto vacío o solo espacios cuenta como no lleno (regla usada por HU-004).
- Todos los campos se pueden **editar** en cualquier momento, también si la historia ya está `Completa` o `Exportada`. Cada cambio recalcula el estado (HU-004).
- Las historias guardadas se retoman desde el listado (HU-006).
- **Fecha de creación (para la métrica):** una historia cuenta como "creada" desde que su narrativa base está completa por primera vez (`Título`, `Tipo de historia`, `Como`, `Quiero` y `Para` llenos). En ese momento se guarda su fecha de creación, que no cambia aunque después se vacíe algún campo. Los borradores que nunca llegan a tener la narrativa completa no cuentan en la métrica (`docs/prd.md` §4).

## Pendiente de definir

- Nada por ahora. (Dónde y cómo se persiste el borrador es una decisión de arquitectura de la clase 4.)

## Criterios de aceptación

```gherkin
Escenario: Crear una historia y guardarla como borrador al avanzar de paso
  Dado que Carlos inicia una historia nueva
  Cuando escribe el título "Registrar cliente nuevo"
  Y selecciona el tipo de historia "Formulario"
  Y avanza al siguiente paso
  Entonces la historia "Registrar cliente nuevo" queda guardada en estado "Borrador"
  Y conserva el título "Registrar cliente nuevo" y el tipo "Formulario"

Escenario: Guardar como borrador al perder el foco en un campo
  Dado que Carlos está editando la historia "Registrar cliente nuevo" en el paso de narrativa
  Cuando escribe "asesor comercial" en el campo Como
  Y sale de ese campo sin avanzar de paso
  Entonces la historia queda guardada con Como "asesor comercial" en estado "Borrador"

Escenario: El campo Como acepta texto libre
  Dado que Carlos está en el paso de narrativa de la historia "Registrar cliente nuevo"
  Cuando escribe "analista de cartera" en el campo Como
  Entonces el campo Como queda con "analista de cartera"
  Y no se le pide elegir el rol de una lista ni configurar roles antes

Escenario: Retomar un borrador guardado
  Dado que existe la historia "Registrar cliente nuevo" en estado "Borrador"
  Y tiene Como "asesor comercial", Quiero "registrar un cliente nuevo" y Para vacío
  Cuando Carlos abre esa historia desde el listado (HU-006)
  Entonces ve los campos Como "asesor comercial" y Quiero "registrar un cliente nuevo" ya llenos
  Y el campo Para vacío, listo para completarse

Escenario: El tipo de historia solo acepta las opciones fijas
  Dado que Carlos está en el paso de tipo de historia
  Cuando abre el selector "Tipo de historia"
  Entonces ve exactamente las opciones "Formulario", "Listado/Reporte", "Acción/Proceso" e "Integración/API"
  Y no puede escribir un tipo distinto

Escenario: Un campo con solo espacios no cuenta como lleno
  Dado que Carlos está editando la historia "Registrar cliente nuevo"
  Cuando escribe "   " (solo espacios) en el campo Para
  Y avanza al siguiente paso
  Entonces la historia se guarda en estado "Borrador"
  Y el campo Para se considera vacío

Escenario: El título no admite más de 100 caracteres
  Dado que Carlos está en el paso del título de una historia nueva
  Cuando intenta escribir un título de 101 caracteres
  Entonces el campo Título conserva solo 100 caracteres

Escenario: La historia cuenta como creada al completar la narrativa base
  Dado que la historia "Registrar cliente nuevo" tiene Título, Tipo "Formulario", Como "asesor comercial" y Quiero "registrar un cliente nuevo"
  Y no tiene fecha de creación
  Cuando Carlos escribe "tener sus datos de contacto disponibles" en el campo Para el 2 de diciembre de 2026
  Entonces la historia queda con fecha de creación 2 de diciembre de 2026

Escenario: Un borrador sin narrativa completa no cuenta como creado
  Dado que la historia "Consultar clientes activos" solo tiene Título y Tipo "Listado/Reporte"
  Cuando Carlos avanza al siguiente paso
  Entonces la historia se guarda en estado "Borrador"
  Y no tiene fecha de creación

Escenario: Editar un campo de una historia exportada
  Dado que la historia "Registrar cliente nuevo" está en estado "Exportada"
  Cuando Carlos cambia el campo Quiero a "registrar un cliente nuevo con su teléfono"
  Entonces el campo Quiero queda con "registrar un cliente nuevo con su teléfono"
  Y la historia conserva su fecha de creación
```
