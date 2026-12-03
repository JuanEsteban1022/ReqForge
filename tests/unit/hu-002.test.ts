import { describe, it, expect, beforeEach } from "vitest";
import { abrirHistoria, type Historia, type HistoriaRepository } from "@/dominio/historia";
import {
  agregarCriterio,
  editarCriterio,
  eliminarCriterio,
  criterioCompleto,
  contarCriteriosCompletos,
} from "@/dominio/criterios";

const E3 = "No encontramos esa historia.";
const E4 =
  "No se pudo guardar el borrador en este navegador. Revisa el espacio disponible o si estás en modo privado.";
const E5 = "No encontramos ese criterio.";

// Implementación en memoria de HistoriaRepository.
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

const ID = "hu-precargada";

function historiaPrecargada(datos: Partial<Historia> = {}): Historia {
  return {
    id: ID,
    titulo: "Registrar cliente nuevo",
    tipo: "Formulario",
    como: "asesor comercial",
    quiero: "registrar un cliente nuevo",
    para: "tener sus datos de contacto disponibles",
    estado: "Borrador",
    fechaCreacion: null,
    criterios: [],
    ...datos,
  };
}

const clienteNoRegistrado = {
  dadoQue: "el cliente no está registrado",
  cuando: "guardo sus datos",
  entonces: "el cliente queda en estado activo",
};

const correoYaRegistrado = {
  dadoQue: "el correo ya está registrado",
  cuando: "guardo sus datos",
  entonces: "se muestra el mensaje 'Ese correo ya existe'",
};

describe("HU-002 · Agregar criterios de aceptación", () => {
  let repo: RepositorioEnMemoria;

  beforeEach(async () => {
    repo = new RepositorioEnMemoria();
    await repo.guardar(historiaPrecargada());
  });

  describe("Escenarios", () => {
    it("Agregar un criterio completo", async () => {
      await agregarCriterio(repo, ID, clienteNoRegistrado);

      const historia = await abrirHistoria(repo, ID);
      expect(contarCriteriosCompletos(historia)).toBe(1);
    });

    it("Criterio con un bloque vacío queda incompleto", async () => {
      await agregarCriterio(repo, ID, { ...clienteNoRegistrado, entonces: "" });

      const historia = await abrirHistoria(repo, ID);
      expect(historia.criterios).toHaveLength(1);
      expect(criterioCompleto(historia.criterios![0])).toBe(false);
      expect(contarCriteriosCompletos(historia)).toBe(0);
    });

    it("Un bloque con solo espacios no cuenta como lleno", async () => {
      await agregarCriterio(repo, ID, { ...clienteNoRegistrado, dadoQue: "   " });

      const historia = await abrirHistoria(repo, ID);
      expect(criterioCompleto(historia.criterios![0])).toBe(false);
    });

    it("Agregar varios criterios", async () => {
      await agregarCriterio(repo, ID, clienteNoRegistrado);

      await agregarCriterio(repo, ID, correoYaRegistrado);

      const historia = await abrirHistoria(repo, ID);
      expect(contarCriteriosCompletos(historia)).toBe(2);
    });

    it("Eliminar un criterio", async () => {
      await agregarCriterio(repo, ID, clienteNoRegistrado);
      const conDos = await agregarCriterio(repo, ID, correoYaRegistrado);
      const aEliminar = conDos.criterios!.find((c) => c.dadoQue === "el correo ya está registrado")!;

      await eliminarCriterio(repo, ID, aEliminar.id);

      const historia = await abrirHistoria(repo, ID);
      expect(contarCriteriosCompletos(historia)).toBe(1);
      expect(historia.criterios![0].dadoQue).toBe("el cliente no está registrado");
    });

    // Supuesto S8: el paso a "Borrador" se verifica al construir HU-004.
    it("Eliminar el único criterio completo devuelve la historia a Borrador", async () => {
      await repo.guardar(
        historiaPrecargada({
          estado: "Completa",
          criterios: [{ id: "c1", ...clienteNoRegistrado }],
        }),
      );

      await eliminarCriterio(repo, ID, "c1");

      const historia = await abrirHistoria(repo, ID);
      expect(contarCriteriosCompletos(historia)).toBe(0);
    });
  });

  describe("Reglas", () => {
    it("R4 · Editar un bloque de un criterio", async () => {
      const conUno = await agregarCriterio(repo, ID, { ...clienteNoRegistrado, entonces: "" });

      await editarCriterio(repo, ID, conUno.criterios![0].id, {
        entonces: "el cliente queda en estado activo",
      });

      const historia = await abrirHistoria(repo, ID);
      expect(historia.criterios![0]).toMatchObject(clienteNoRegistrado);
      expect(contarCriteriosCompletos(historia)).toBe(1);
    });

    it("R2 y R7 · Editar un bloque a solo espacios lo deja vacío y el criterio incompleto", async () => {
      const conUno = await agregarCriterio(repo, ID, clienteNoRegistrado);

      await editarCriterio(repo, ID, conUno.criterios![0].id, { cuando: "   " });

      const historia = await abrirHistoria(repo, ID);
      expect(historia.criterios![0].cuando).toBe("");
      expect(criterioCompleto(historia.criterios![0])).toBe(false);
      expect(contarCriteriosCompletos(historia)).toBe(0);
    });

    it("R5 · Eliminar un criterio del medio conserva el orden de los demás", async () => {
      await agregarCriterio(repo, ID, { dadoQue: "uno", cuando: "a", entonces: "b" });
      const conDos = await agregarCriterio(repo, ID, { dadoQue: "dos", cuando: "a", entonces: "b" });
      await agregarCriterio(repo, ID, { dadoQue: "tres", cuando: "a", entonces: "b" });

      await eliminarCriterio(repo, ID, conDos.criterios![1].id);

      const historia = await abrirHistoria(repo, ID);
      expect(historia.criterios!.map((c) => c.dadoQue)).toEqual(["uno", "tres"]);
    });

    it("R6 · Cada criterio tiene un id distinto", async () => {
      await agregarCriterio(repo, ID, clienteNoRegistrado);
      const historia = await agregarCriterio(repo, ID, clienteNoRegistrado);

      const [a, b] = historia.criterios!;
      expect(a.id).not.toBe(b.id);
    });

    it("R7 · Se quitan los espacios de los extremos y se conservan los del medio", async () => {
      await agregarCriterio(repo, ID, {
        dadoQue: "  el cliente  no está registrado ",
        cuando: "   ",
        entonces: " el cliente queda en estado activo  ",
      });

      const [criterio] = (await abrirHistoria(repo, ID)).criterios!;
      expect(criterio.dadoQue).toBe("el cliente  no está registrado");
      expect(criterio.cuando).toBe("");
      expect(criterio.entonces).toBe("el cliente queda en estado activo");
    });

    it("R7 · Editar también quita los espacios de los extremos", async () => {
      const conUno = await agregarCriterio(repo, ID, clienteNoRegistrado);

      await editarCriterio(repo, ID, conUno.criterios![0].id, { cuando: "  guardo sus datos  " });

      expect((await abrirHistoria(repo, ID)).criterios![0].cuando).toBe("guardo sus datos");
    });

    it("R10 · Una historia guardada sin lista de criterios tiene 0 criterios", async () => {
      const sinLista = historiaPrecargada();
      delete sinLista.criterios;
      await repo.guardar(sinLista);

      expect(contarCriteriosCompletos(await abrirHistoria(repo, ID))).toBe(0);

      const historia = await agregarCriterio(repo, ID, clienteNoRegistrado);
      expect(historia.criterios).toHaveLength(1);
    });
  });

  describe("Errores", () => {
    it("E3 · Agregar un criterio a una historia que no existe", async () => {
      await expect(agregarCriterio(repo, "no-existe", clienteNoRegistrado)).rejects.toThrow(E3);
    });

    it("E3 · Editar un criterio de una historia que no existe", async () => {
      await expect(editarCriterio(repo, "no-existe", "c1", { cuando: "x" })).rejects.toThrow(E3);
    });

    it("E3 · Eliminar un criterio de una historia que no existe", async () => {
      await expect(eliminarCriterio(repo, "no-existe", "c1")).rejects.toThrow(E3);
    });

    it("E4 · Si el almacenamiento no se puede leer, agregar un criterio muestra E4", async () => {
      repo.falla = true;

      await expect(agregarCriterio(repo, ID, clienteNoRegistrado)).rejects.toThrow(E4);
    });

    it("E4 · Si falla al guardar, agregar un criterio muestra E4 y no guarda nada", async () => {
      repo.fallaAlGuardar = true;

      await expect(agregarCriterio(repo, ID, clienteNoRegistrado)).rejects.toThrow(E4);

      repo.fallaAlGuardar = false;
      expect((await abrirHistoria(repo, ID)).criterios).toHaveLength(0);
    });

    it("E4 · Si falla al guardar, editar un criterio muestra E4 y no cambia nada", async () => {
      const conUno = await agregarCriterio(repo, ID, clienteNoRegistrado);
      repo.fallaAlGuardar = true;

      await expect(
        editarCriterio(repo, ID, conUno.criterios![0].id, { cuando: "otra cosa" }),
      ).rejects.toThrow(E4);

      repo.fallaAlGuardar = false;
      expect((await abrirHistoria(repo, ID)).criterios![0].cuando).toBe("guardo sus datos");
    });

    it("E4 · Si falla al guardar, eliminar un criterio muestra E4 y el criterio sigue", async () => {
      const conUno = await agregarCriterio(repo, ID, clienteNoRegistrado);
      repo.fallaAlGuardar = true;

      await expect(eliminarCriterio(repo, ID, conUno.criterios![0].id)).rejects.toThrow(E4);

      repo.fallaAlGuardar = false;
      expect((await abrirHistoria(repo, ID)).criterios).toHaveLength(1);
    });

    it("E5 · Editar un criterio que no existe", async () => {
      await expect(editarCriterio(repo, ID, "no-existe", { cuando: "x" })).rejects.toThrow(E5);
    });

    it("E5 · Eliminar un criterio que no existe no guarda nada", async () => {
      await agregarCriterio(repo, ID, clienteNoRegistrado);

      await expect(eliminarCriterio(repo, ID, "no-existe")).rejects.toThrow(E5);

      expect((await abrirHistoria(repo, ID)).criterios).toHaveLength(1);
    });
  });
});
