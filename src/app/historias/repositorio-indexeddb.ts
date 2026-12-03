import type { Historia, HistoriaRepository } from "@/dominio/historia";

// Implementación de HistoriaRepository con IndexedDB, en el navegador de Carlos (ADR 0002).
// Cualquier fallo se propaga como error; el dominio lo traduce a E4.

const BASE = "reqforge";
const VERSION = 1;
const ALMACEN = "historias";

function abrirBase(): Promise<IDBDatabase> {
  return new Promise((resolver, rechazar) => {
    if (typeof indexedDB === "undefined") {
      rechazar(new Error("IndexedDB no está disponible"));
      return;
    }
    const peticion = indexedDB.open(BASE, VERSION);
    peticion.onupgradeneeded = () => {
      peticion.result.createObjectStore(ALMACEN, { keyPath: "id" });
    };
    peticion.onsuccess = () => resolver(peticion.result);
    peticion.onerror = () => rechazar(peticion.error);
    peticion.onblocked = () => rechazar(new Error("IndexedDB bloqueada"));
  });
}

async function usarAlmacen<T>(
  modo: IDBTransactionMode,
  accion: (almacen: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  const base = await abrirBase();
  try {
    return await new Promise<T>((resolver, rechazar) => {
      const transaccion = base.transaction(ALMACEN, modo);
      const peticion = accion(transaccion.objectStore(ALMACEN));
      transaccion.oncomplete = () => resolver(peticion.result);
      transaccion.onerror = () => rechazar(transaccion.error);
      transaccion.onabort = () => rechazar(transaccion.error ?? new Error("Escritura cancelada"));
    });
  } finally {
    base.close();
  }
}

export const repositorioIndexedDB: HistoriaRepository = {
  async guardar(historia: Historia): Promise<void> {
    await usarAlmacen("readwrite", (almacen) => almacen.put(historia));
  },

  async obtener(id: string): Promise<Historia | null> {
    const historia = await usarAlmacen<Historia | undefined>("readonly", (almacen) =>
      almacen.get(id),
    );
    return historia ?? null;
  },

  async listar(): Promise<Historia[]> {
    return usarAlmacen<Historia[]>("readonly", (almacen) => almacen.getAll());
  },
};
