export const TIPOS_DE_HISTORIA = [
  "Formulario",
  "Listado/Reporte",
  "Acción/Proceso",
  "Integración/API",
] as const;

export type TipoDeHistoria = (typeof TIPOS_DE_HISTORIA)[number];

export type Estado = "Borrador" | "Completa" | "Exportada";

export interface Historia {
  id: string;
  titulo: string;
  tipo: TipoDeHistoria | null;
  como: string;
  quiero: string;
  para: string;
  estado: Estado;
  fechaCreacion: string | null;
  // HU-002. Opcional: una historia guardada antes de HU-002 no la tiene y cuenta como [] (R10).
  criterios?: CriterioDeAceptacion[];
}

export interface CriterioDeAceptacion {
  id: string;
  dadoQue: string;
  cuando: string;
  entonces: string;
}

export interface HistoriaRepository {
  guardar(historia: Historia): Promise<void>;
  obtener(id: string): Promise<Historia | null>;
  listar(): Promise<Historia[]>;
}

export type CamposNarrativa = Partial<
  Pick<Historia, "titulo" | "tipo" | "como" | "quiero" | "para">
>;

const LARGO_MAXIMO_TITULO = 100;

const E1_TITULO_LARGO = "El título no puede tener más de 100 caracteres.";
const E2_TIPO_NO_VALIDO =
  "El tipo de historia debe ser Formulario, Listado/Reporte, Acción/Proceso o Integración/API.";
const E3_NO_ENCONTRADA = "No encontramos esa historia.";
const E4_FALLO_AL_GUARDAR =
  "No se pudo guardar el borrador en este navegador. Revisa el espacio disponible o si estás en modo privado.";

// E4: cualquier fallo del almacenamiento se traduce al mensaje del dominio.
async function usarRepositorio<T>(operacion: () => Promise<T>): Promise<T> {
  try {
    return await operacion();
  } catch {
    throw new Error(E4_FALLO_AL_GUARDAR);
  }
}

export async function iniciarHistoria(repo: HistoriaRepository): Promise<Historia> {
  const historia: Historia = {
    id: crypto.randomUUID(),
    titulo: "",
    tipo: null,
    como: "",
    quiero: "",
    para: "",
    estado: "Borrador",
    fechaCreacion: null,
    criterios: [],
  };
  await usarRepositorio(() => repo.guardar(historia));
  return historia;
}

// Guarda la historia completa; un fallo del almacenamiento se informa como E4.
export async function guardarHistoria(
  repo: HistoriaRepository,
  historia: Historia,
): Promise<Historia> {
  await usarRepositorio(() => repo.guardar(historia));
  return historia;
}

export async function abrirHistoria(repo: HistoriaRepository, id: string): Promise<Historia> {
  const historia = await usarRepositorio(() => repo.obtener(id));
  if (!historia) throw new Error(E3_NO_ENCONTRADA);
  return historia;
}

export async function guardarBorrador(
  repo: HistoriaRepository,
  id: string,
  campos: CamposNarrativa,
  ahora: Date = new Date(),
): Promise<Historia> {
  if (campos.tipo != null && !TIPOS_DE_HISTORIA.includes(campos.tipo)) {
    throw new Error(E2_TIPO_NO_VALIDO);
  }
  if (campos.titulo !== undefined && contarCaracteres(campos.titulo.trim()) > LARGO_MAXIMO_TITULO) {
    throw new Error(E1_TITULO_LARGO);
  }

  const actual = await abrirHistoria(repo, id);
  const historia: Historia = { ...actual };

  for (const campo of ["titulo", "como", "quiero", "para"] as const) {
    const valor = campos[campo];
    if (valor !== undefined) historia[campo] = valor.trim();
  }
  if (campos.tipo !== undefined) historia.tipo = campos.tipo;

  if (historia.fechaCreacion === null && narrativaBaseCompleta(historia)) {
    historia.fechaCreacion = ahora.toISOString();
  }

  await usarRepositorio(() => repo.guardar(historia));
  return historia;
}

export type Paso = 1 | 2 | 3 | 4;

// R15 y R16: se puede ir a cualquier paso; entrar al paso 4 exige tener elegido el tipo.
export function puedeIrAlPaso(historia: Historia, paso: Paso): boolean {
  return paso !== 4 || historia.tipo !== null;
}

// R2b: se cuentan caracteres visibles (grafemas) tras normalizar a NFC.
// La interfaz usa limitarTitulo y la operación usa la misma regla para E1.
function caracteresVisibles(texto: string): string[] {
  const segmentador = new Intl.Segmenter("es", { granularity: "grapheme" });
  return Array.from(segmentador.segment(texto.normalize("NFC")), (s) => s.segment);
}

function contarCaracteres(texto: string): number {
  return caracteresVisibles(texto).length;
}

export function limitarTitulo(texto: string): string {
  return caracteresVisibles(texto).slice(0, LARGO_MAXIMO_TITULO).join("");
}

function narrativaBaseCompleta(h: Historia): boolean {
  return h.tipo !== null && [h.titulo, h.como, h.quiero, h.para].every((t) => t !== "");
}
