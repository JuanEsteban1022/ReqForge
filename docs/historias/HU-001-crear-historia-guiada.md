# HU-001 · Crear una historia con formulario guiado

**Historia:** Como Carlos, jefe de área del proyecto X, quiero crear una historia con un formulario guiado paso a paso (título, tipo de historia, Como / Quiero / Para) que se guarde como borrador mientras avanzo, para no partir de una hoja en blanco, no olvidar partes y poder retomarla después.

**Prioridad:** Must (orden 1 de 5)
**Depende de:** ninguna

## Notas: reglas de negocio conocidas

- En el MVP hay una sola plantilla fija (las plantillas personalizables son Should).
- La estructura es rígida y guiada: no es un procesador de texto en blanco.
- Sin IA: el formulario no genera ni sugiere texto.
- **Campos exactos:**

  | Campo | Tipo de dato |
  |---|---|
  | `Título` | Texto corto |
  | `Tipo de historia` | Selector fijo: *Formulario*, *Listado/Reporte*, *Acción/Proceso*, *Integración/API* |
  | `Como` | Selector de rol del proyecto o texto |
  | `Quiero` | Texto |
  | `Para` | Texto |

- **Persistencia:** la historia se guarda automáticamente como borrador al avanzar entre pasos (o al perder el foco en un campo). Queda en estado `Incompleta / Borrador` y se puede retomar y ser evaluada por HU-002, HU-003 y HU-004.
- Un campo con texto vacío o solo espacios cuenta como no lleno (regla usada por HU-004).

## Pendiente de definir

- De dónde salen los roles del selector `Como` y cuándo se usa texto libre.
- Si el autoguardado ocurre en ambos momentos (al avanzar de paso y al perder el foco) o basta con uno.

## Criterios de aceptación

```gherkin
Escenario: Crear una historia y guardarla como borrador al avanzar de paso
  Dado que Carlos inicia una historia nueva
  Cuando escribe el título "Registrar factura de proveedor"
  Y selecciona el tipo de historia "Formulario"
  Y avanza al siguiente paso
  Entonces la historia "Registrar factura de proveedor" queda guardada en estado "Incompleta / Borrador"
  Y conserva el título "Registrar factura de proveedor" y el tipo "Formulario"

Escenario: Retomar un borrador guardado
  Dado que existe la historia "Registrar factura de proveedor" en estado "Incompleta / Borrador"
  Y tiene Como "contador", Quiero "registrar una factura de proveedor" y Para vacío
  Cuando Carlos abre esa historia
  Entonces ve los campos Como "contador" y Quiero "registrar una factura de proveedor" ya llenos
  Y el campo Para vacío, listo para completarse

Escenario: El tipo de historia solo acepta las opciones fijas
  Dado que Carlos está en el paso de tipo de historia
  Cuando abre el selector "Tipo de historia"
  Entonces ve exactamente las opciones "Formulario", "Listado/Reporte", "Acción/Proceso" e "Integración/API"
  Y no puede escribir un tipo distinto

Escenario: Un campo con solo espacios no cuenta como lleno
  Dado que Carlos está editando la historia "Registrar factura de proveedor"
  Cuando escribe "   " (solo espacios) en el campo Para
  Y avanza al siguiente paso
  Entonces la historia se guarda en estado "Incompleta / Borrador"
  Y el campo Para se considera vacío
```
