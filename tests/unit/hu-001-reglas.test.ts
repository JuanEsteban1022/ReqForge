import { describe, it, expect, beforeEach } from "vitest";
import {
  iniciarHistoria,
  guardarBorrador,
  abrirHistoria,
  limitarTitulo,
  puedeIrAlPaso,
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
  fallaAlGuardar = false;

  async guardar(historia: Historia): Promise<void> {
    if (this.falla || this.fallaAlGuardar) throw new Error("QuotaExceededError");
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

  describe("R6b · Un autoguardado fallido no pierde lo ya guardado", () => {
    it("Si falla el guardado, la historia guardada queda como estaba", async () => {
      const nueva = await iniciarHistoria(repo);
      await guardarBorrador(repo, nueva.id, { titulo: "Registrar cliente nuevo" });
      repo.fallaAlGuardar = true;

      await expect(
        guardarBorrador(repo, nueva.id, { como: "asesor comercial" }),
      ).rejects.toThrow(E4);

      repo.fallaAlGuardar = false;
      const guardada = await abrirHistoria(repo, nueva.id);
      expect(guardada.titulo).toBe("Registrar cliente nuevo");
      expect(guardada.como).toBe("");
    });

    it("El siguiente guardado tras un fallo guarda todo lo pendiente", async () => {
      const nueva = await iniciarHistoria(repo);
      repo.fallaAlGuardar = true;
      await expect(
        guardarBorrador(repo, nueva.id, { como: "asesor comercial" }),
      ).rejects.toThrow(E4);

      repo.fallaAlGuardar = false;
      await guardarBorrador(repo, nueva.id, {
        como: "asesor comercial",
        quiero: "registrar un cliente nuevo",
      });

      const guardada = await abrirHistoria(repo, nueva.id);
      expect(guardada.como).toBe("asesor comercial");
      expect(guardada.quiero).toBe("registrar un cliente nuevo");
    });
  });

  describe("R7b · Se quitan los espacios de los extremos y se conservan los del medio", () => {
    it("Recorta los extremos de cada campo de texto", async () => {
      const nueva = await iniciarHistoria(repo);

      await guardarBorrador(repo, nueva.id, {
        titulo: "  Registrar cliente nuevo  ",
        como: "  asesor comercial ",
        quiero: " registrar un cliente nuevo  ",
        para: "  tener sus datos de contacto disponibles ",
      });

      const guardada = await abrirHistoria(repo, nueva.id);
      expect(guardada.titulo).toBe("Registrar cliente nuevo");
      expect(guardada.como).toBe("asesor comercial");
      expect(guardada.quiero).toBe("registrar un cliente nuevo");
      expect(guardada.para).toBe("tener sus datos de contacto disponibles");
    });

    it("Conserva los espacios del medio tal como se escribieron", async () => {
      const nueva = await iniciarHistoria(repo);

      await guardarBorrador(repo, nueva.id, { quiero: "registrar  un   cliente" });

      expect((await abrirHistoria(repo, nueva.id)).quiero).toBe("registrar  un   cliente");
    });
  });

  describe("R10b · La fecha de creación se guarda en UTC (ISO 8601)", () => {
    it("Un momento con desfase horario se guarda convertido a UTC", async () => {
      const nueva = await iniciarHistoria(repo);
      const nocheEnBogota = new Date("2026-12-02T23:30:00-05:00");

      await guardarBorrador(
        repo,
        nueva.id,
        {
          titulo: "Registrar cliente nuevo",
          tipo: "Formulario",
          como: "asesor comercial",
          quiero: "registrar un cliente nuevo",
          para: "tener sus datos de contacto disponibles",
        },
        nocheEnBogota,
      );

      const guardada = await abrirHistoria(repo, nueva.id);
      expect(guardada.fechaCreacion).toBe("2026-12-03T04:30:00.000Z");
    });

    it("Vaciar un campo después no borra la fecha de creación (R10)", async () => {
      const nueva = await iniciarHistoria(repo);
      const ahora = new Date("2026-12-02T15:30:00Z");
      await guardarBorrador(
        repo,
        nueva.id,
        {
          titulo: "Registrar cliente nuevo",
          tipo: "Formulario",
          como: "asesor comercial",
          quiero: "registrar un cliente nuevo",
          para: "tener sus datos de contacto disponibles",
        },
        ahora,
      );

      await guardarBorrador(repo, nueva.id, { para: "" }, new Date("2026-12-05T10:00:00Z"));

      const guardada = await abrirHistoria(repo, nueva.id);
      expect(guardada.para).toBe("");
      expect(guardada.fechaCreacion).toBe(ahora.toISOString());
    });
  });

  describe("R15 y R16 · Navegación entre los 4 pasos", () => {
    const vacia: Historia = {
      id: "h",
      titulo: "",
      tipo: null,
      como: "",
      quiero: "",
      para: "",
      estado: "Borrador",
      fechaCreacion: null,
    };

    it("R15 · Siempre se puede volver a los pasos 1, 2 y 3", () => {
      expect(puedeIrAlPaso(vacia, 1)).toBe(true);
      expect(puedeIrAlPaso(vacia, 2)).toBe(true);
      expect(puedeIrAlPaso(vacia, 3)).toBe(true);
    });

    it("R16 · Se puede avanzar a los pasos 2 y 3 con campos vacíos", () => {
      const soloTitulo = { ...vacia, titulo: "Consultar clientes activos" };

      expect(puedeIrAlPaso(soloTitulo, 2)).toBe(true);
      expect(puedeIrAlPaso(soloTitulo, 3)).toBe(true);
    });

    it("R16 · No se puede entrar al paso 4 sin Tipo de historia", () => {
      expect(puedeIrAlPaso(vacia, 4)).toBe(false);
    });

    it("R16 · Se puede entrar al paso 4 con Tipo de historia elegido", () => {
      expect(puedeIrAlPaso({ ...vacia, tipo: "Listado/Reporte" }, 4)).toBe(true);
    });
  });
});
