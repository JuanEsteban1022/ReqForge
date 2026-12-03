import { describe, it, expect, beforeEach } from "vitest";
import {
  iniciarHistoria,
  guardarBorrador,
  abrirHistoria,
  limitarTitulo,
  TIPOS_DE_HISTORIA,
  type Historia,
  type HistoriaRepository,
} from "@/dominio/historia";

// Implementación en memoria de HistoriaRepository (spec §4, supuesto S5).
class RepositorioEnMemoria implements HistoriaRepository {
  private historias = new Map<string, Historia>();

  async guardar(historia: Historia): Promise<void> {
    this.historias.set(historia.id, structuredClone(historia));
  }

  async obtener(id: string): Promise<Historia | null> {
    const historia = this.historias.get(id);
    return historia ? structuredClone(historia) : null;
  }

  async listar(): Promise<Historia[]> {
    return [...this.historias.values()].map((h) => structuredClone(h));
  }
}

function historiaPrecargada(datos: Partial<Historia>): Historia {
  return {
    id: "hu-precargada",
    titulo: "",
    tipo: null,
    como: "",
    quiero: "",
    para: "",
    estado: "Borrador",
    fechaCreacion: null,
    ...datos,
  };
}

const el2dic = new Date("2026-12-02T15:30:00Z");

describe("HU-001 · Crear una historia con formulario guiado", () => {
  let repo: RepositorioEnMemoria;

  beforeEach(() => {
    repo = new RepositorioEnMemoria();
  });

  it("Crear una historia y guardarla como borrador al avanzar de paso", async () => {
    const nueva = await iniciarHistoria(repo);

    await guardarBorrador(repo, nueva.id, {
      titulo: "Registrar cliente nuevo",
      tipo: "Formulario",
    });

    const guardada = await abrirHistoria(repo, nueva.id);
    expect(guardada.estado).toBe("Borrador");
    expect(guardada.titulo).toBe("Registrar cliente nuevo");
    expect(guardada.tipo).toBe("Formulario");
  });

  it("Guardar como borrador al perder el foco en un campo", async () => {
    await repo.guardar(
      historiaPrecargada({ titulo: "Registrar cliente nuevo", tipo: "Formulario" }),
    );

    await guardarBorrador(repo, "hu-precargada", { como: "asesor comercial" });

    const guardada = await abrirHistoria(repo, "hu-precargada");
    expect(guardada.como).toBe("asesor comercial");
    expect(guardada.estado).toBe("Borrador");
  });

  it("El campo Como acepta texto libre", async () => {
    await repo.guardar(
      historiaPrecargada({ titulo: "Registrar cliente nuevo", tipo: "Formulario" }),
    );

    await guardarBorrador(repo, "hu-precargada", { como: "analista de cartera" });

    const guardada = await abrirHistoria(repo, "hu-precargada");
    expect(guardada.como).toBe("analista de cartera");
  });

  it("Retomar un borrador guardado", async () => {
    await repo.guardar(
      historiaPrecargada({
        titulo: "Registrar cliente nuevo",
        tipo: "Formulario",
        como: "asesor comercial",
        quiero: "registrar un cliente nuevo",
        para: "",
      }),
    );

    const retomada = await abrirHistoria(repo, "hu-precargada");

    expect(retomada.como).toBe("asesor comercial");
    expect(retomada.quiero).toBe("registrar un cliente nuevo");
    expect(retomada.para).toBe("");
  });

  it("El tipo de historia solo acepta las opciones fijas", async () => {
    expect(TIPOS_DE_HISTORIA).toEqual([
      "Formulario",
      "Listado/Reporte",
      "Acción/Proceso",
      "Integración/API",
    ]);

    const nueva = await iniciarHistoria(repo);
    await expect(
      guardarBorrador(repo, nueva.id, { tipo: "Otro tipo" as never }),
    ).rejects.toThrow(
      "El tipo de historia debe ser Formulario, Listado/Reporte, Acción/Proceso o Integración/API.",
    );
  });

  it("Un campo con solo espacios no cuenta como lleno", async () => {
    await repo.guardar(
      historiaPrecargada({
        titulo: "Registrar cliente nuevo",
        tipo: "Formulario",
        como: "asesor comercial",
        quiero: "registrar un cliente nuevo",
      }),
    );

    await guardarBorrador(repo, "hu-precargada", { para: "   " }, el2dic);

    const guardada = await abrirHistoria(repo, "hu-precargada");
    expect(guardada.estado).toBe("Borrador");
    expect(guardada.para).toBe("");
    expect(guardada.fechaCreacion).toBeNull();
  });

  it("El título no admite más de 100 caracteres", () => {
    const titulo101 = "a".repeat(101);

    expect(limitarTitulo(titulo101)).toBe("a".repeat(100));
  });

  it("La historia cuenta como creada al completar la narrativa base", async () => {
    await repo.guardar(
      historiaPrecargada({
        titulo: "Registrar cliente nuevo",
        tipo: "Formulario",
        como: "asesor comercial",
        quiero: "registrar un cliente nuevo",
        fechaCreacion: null,
      }),
    );

    await guardarBorrador(
      repo,
      "hu-precargada",
      { para: "tener sus datos de contacto disponibles" },
      el2dic,
    );

    const guardada = await abrirHistoria(repo, "hu-precargada");
    expect(guardada.fechaCreacion).toBe(el2dic.toISOString());
  });

  it("Un borrador sin narrativa completa no cuenta como creado", async () => {
    const nueva = await iniciarHistoria(repo);

    await guardarBorrador(
      repo,
      nueva.id,
      { titulo: "Consultar clientes activos", tipo: "Listado/Reporte" },
      el2dic,
    );

    const guardada = await abrirHistoria(repo, nueva.id);
    expect(guardada.estado).toBe("Borrador");
    expect(guardada.fechaCreacion).toBeNull();
  });

  it("Editar un campo de una historia exportada", async () => {
    const fechaOriginal = "2026-11-20T10:00:00.000Z";
    await repo.guardar(
      historiaPrecargada({
        titulo: "Registrar cliente nuevo",
        tipo: "Formulario",
        como: "asesor comercial",
        quiero: "registrar un cliente nuevo",
        para: "tener sus datos de contacto disponibles",
        estado: "Exportada",
        fechaCreacion: fechaOriginal,
      }),
    );

    await guardarBorrador(
      repo,
      "hu-precargada",
      { quiero: "registrar un cliente nuevo con su teléfono" },
      el2dic,
    );

    const guardada = await abrirHistoria(repo, "hu-precargada");
    expect(guardada.quiero).toBe("registrar un cliente nuevo con su teléfono");
    expect(guardada.fechaCreacion).toBe(fechaOriginal);
  });
});
