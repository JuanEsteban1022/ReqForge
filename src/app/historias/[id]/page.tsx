import { Suspense } from "react";
import { Formulario } from "./formulario";

// La historia vive en IndexedDB (ADR 0002): el formulario la carga en el navegador
// y lee el id de la URL con useParams. Suspense deja prerenderizar el resto de la página
// (cacheComponents está activo en next.config.ts).
export default function PaginaHistoria() {
  return (
    <Suspense fallback={null}>
      <Formulario />
    </Suspense>
  );
}
