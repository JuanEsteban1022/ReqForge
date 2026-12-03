import {
  abrirHistoria,
  guardarHistoria,
  type CriterioDeAceptacion,
  type Historia,
  type HistoriaRepository,
} from "./historia";

export type BloquesDeCriterio = Omit<CriterioDeAceptacion, "id">;

const E5_CRITERIO_NO_ENCONTRADO = "No encontramos ese criterio.";

// R7: se quitan los espacios de los extremos; un bloque con solo espacios queda vacío.
function limpiar(bloques: Partial<BloquesDeCriterio>): Partial<BloquesDeCriterio> {
  const limpios: Partial<BloquesDeCriterio> = {};
  for (const bloque of ["dadoQue", "cuando", "entonces"] as const) {
    const valor = bloques[bloque];
    if (valor !== undefined) limpios[bloque] = valor.trim();
  }
  return limpios;
}

// R2: completo solo si los 3 bloques tienen contenido.
export function criterioCompleto(criterio: CriterioDeAceptacion): boolean {
  return [criterio.dadoQue, criterio.cuando, criterio.entonces].every((b) => b.trim() !== "");
}

export function contarCriteriosCompletos(historia: Historia): number {
  return (historia.criterios ?? []).filter(criterioCompleto).length;
}

export async function agregarCriterio(
  repo: HistoriaRepository,
  historiaId: string,
  bloques: Partial<BloquesDeCriterio> = {},
): Promise<Historia> {
  const historia = await abrirHistoria(repo, historiaId);
  const nuevo: CriterioDeAceptacion = {
    id: crypto.randomUUID(),
    dadoQue: "",
    cuando: "",
    entonces: "",
    ...limpiar(bloques),
  };
  return guardarHistoria(repo, { ...historia, criterios: [...(historia.criterios ?? []), nuevo] });
}

// E5: devuelve los criterios de la historia si incluyen el pedido; si no, lanza E5.
function criteriosConEste(historia: Historia, criterioId: string): CriterioDeAceptacion[] {
  const criterios = historia.criterios ?? [];
  if (!criterios.some((c) => c.id === criterioId)) throw new Error(E5_CRITERIO_NO_ENCONTRADO);
  return criterios;
}

export async function editarCriterio(
  repo: HistoriaRepository,
  historiaId: string,
  criterioId: string,
  bloques: Partial<BloquesDeCriterio>,
): Promise<Historia> {
  const historia = await abrirHistoria(repo, historiaId);
  const criterios = criteriosConEste(historia, criterioId);

  return guardarHistoria(repo, {
    ...historia,
    criterios: criterios.map((c) => (c.id === criterioId ? { ...c, ...limpiar(bloques) } : c)),
  });
}

export async function eliminarCriterio(
  repo: HistoriaRepository,
  historiaId: string,
  criterioId: string,
): Promise<Historia> {
  const historia = await abrirHistoria(repo, historiaId);
  const criterios = criteriosConEste(historia, criterioId);

  return guardarHistoria(repo, {
    ...historia,
    criterios: criterios.filter((c) => c.id !== criterioId),
  });
}
