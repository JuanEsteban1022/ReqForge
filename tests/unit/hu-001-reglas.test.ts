import { describe, it, expect, beforeEach } from "vitest";
import {
  iniciarHistoria,
  guardarBorrador,
  abrirHistoria,
  limitarTitulo,
  type Historia,
  type HistoriaRepository,
} from "@/dominio/historia";

// Reglas de specs/HU-001/spec.md §3 y §4 que no son escenarios Gherkin.

const E1 = "El título no puede tener más de 100 caracteres.";
const E4 =
  "No se pudo guardar el borrador en este navegador. Revisa el espacio disponible o si estás en modo privado.";

class RepositorioEnMemoria implements HistoriaRepository {
  historias = new Map<string, Historia>();
  falla = false;

  async guardar(historia: Historia): Promise<void> {
    if (this.falla) throw new Error("QuotaExceededError");
    this.historias.set(historia.id, structuredClone(historia));
  }

  async obtener(id: string): Promise<Historia | null> {
    if (this.falla) throw new Error("IndexedDB no disponible");
    const historia = this.historias.get(id);
    return historia ? structuredClone(historia) : null;
  }

  async listar(): Promise<Historia[]> {
    return [...this.historias.values()];
  }
}

describe("HU-001 · Reglas del dominio", () => {
  let repo: RepositorioEnMemoria;

  beforeEach(() => {
    repo = new RepositorioEnMemoria();
  });

  describe("E1 · Título demasiado largo (R2)", () => {
    it("Guardar borrador rechaza un título de 101 caracteres y no guarda nada", async () => {
      const nueva = await iniciarHistoria(repo);

      await expect(
        guardarBorrador(repo, nueva.id, { titulo: "a".repeat(101), como: "asesor comercial" }),
      ).rejects.toThrow(E1);

      const guardada = await abrirHistoria(repo, nueva.id);
      expect(guardada.titulo).toBe("");
      expect(guardada.como).toBe("");
    });

    it("Guardar borrador acepta un título de exactamente 100 caracteres", async () => {
      const nueva = await iniciarHistoria(repo);

      await guardarBorrador(repo, nueva.id, { titulo: "a".repeat(100) });

      expect((await abrirHistoria(repo, nueva.id)).titulo).toBe("a".repeat(100));
    });
  });

  describe("R2b · Caracteres visibles tras normalizar a NFC", () => {
    it("Un emoji cuenta como 1 carácter", async () => {
      const nueva = await iniciarHistoria(repo);
      const titulo = "🚀".repeat(100);

      await guardarBorrador(repo, nueva.id, { titulo });

      expect((await abrirHistoria(repo, nueva.id)).titulo).toBe(titulo);
    });

    it("Una tilde descompuesta (a + ◌́) cuenta como 1 carácter", async () => {
      const nueva = await iniciarHistoria(repo);
      const titulo = "á".repeat(100);

      await expect(guardarBorrador(repo, nueva.id, { titulo })).resolves.toBeDefined();
    });

    it("limitarTitulo recorta a 100 emojis sin partirlos", () => {
      expect(limitarTitulo("🚀".repeat(101))).toBe("🚀".repeat(100));
    });

    it("limitarTitulo cuenta una tilde descompuesta como 1 carácter", () => {
      const recortado = limitarTitulo("á".repeat(101));

      expect(recortado).toBe("á".repeat(100));
    });
  });

  describe("E3 · Historia no encontrada", () => {
    it("Abrir una historia que no existe muestra E3", async () => {
      await expect(abrirHistoria(repo, "no-existe")).rejects.toThrow(
        "No encontramos esa historia.",
      );
    });

    it("Guardar una historia que no existe muestra E3", async () => {
      await expect(guardarBorrador(repo, "no-existe", { como: "x" })).rejects.toThrow(
        "No encontramos esa historia.",
      );
    });
  });

  describe("E4 · Fallo al guardar", () => {
    it("Si el repositorio no puede guardar, Guardar borrador muestra E4", async () => {
      const nueva = await iniciarHistoria(repo);
      repo.falla = true;

      await expect(guardarBorrador(repo, nueva.id, { como: "asesor comercial" })).rejects.toThrow(
        E4,
      );
    });

    it("Si el repositorio no puede guardar, Iniciar historia muestra E4", async () => {
      repo.falla = true;

      await expect(iniciarHistoria(repo)).rejects.toThrow(E4);
    });

    it("Si el almacenamiento no está disponible, Abrir historia muestra E4", async () => {
      repo.falla = true;

      await expect(abrirHistoria(repo, "cualquiera")).rejects.toThrow(E4);
    });
  });
});
