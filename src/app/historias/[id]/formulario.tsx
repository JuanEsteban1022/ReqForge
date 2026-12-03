"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import {
  TIPOS_DE_HISTORIA,
  abrirHistoria,
  guardarBorrador,
  limitarTitulo,
  puedeIrAlPaso,
  type CamposNarrativa,
  type Historia,
  type Paso,
  type TipoDeHistoria,
} from "@/dominio/historia";
import { repositorioIndexedDB } from "../repositorio-indexeddb";
import styles from "./formulario.module.css";

// R14: los 4 pasos del formulario guiado.
const PASOS: { numero: Paso; nombre: string }[] = [
  { numero: 1, nombre: "Título y tipo de historia" },
  { numero: 2, nombre: "Narrativa" },
  { numero: 3, nombre: "Criterios de aceptación" },
  { numero: 4, nombre: "Casos borde" },
];

const MENSAJE_SIN_TIPO = "Elige el tipo de historia para ver los casos borde.";

type Campos = {
  titulo: string;
  tipo: TipoDeHistoria | null;
  como: string;
  quiero: string;
  para: string;
};

type CampoDeTexto = "como" | "quiero" | "para";

export function Formulario() {
  const { id } = useParams<{ id: string }>();
  const [historia, setHistoria] = useState<Historia | null>(null);
  const [campos, setCampos] = useState<Campos | null>(null);
  const [errorDeCarga, setErrorDeCarga] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);
  const [paso, setPaso] = useState<Paso>(1);

  // R6b: lo escrito y no guardado se acumula hasta el siguiente guardado que funcione.
  const pendientes = useRef<CamposNarrativa>({});
  // Los guardados van en fila: uno empieza cuando termina el anterior (evita que un
  // guardado fallido deje el aviso E4 visible después de otro que sí funcionó).
  const fila = useRef<Promise<void>>(Promise.resolve());

  // R12: retomar la historia con sus campos tal como quedaron.
  useEffect(() => {
    let vigente = true;
    abrirHistoria(repositorioIndexedDB, id).then(
      (abierta) => {
        if (!vigente) return;
        setHistoria(abierta);
        setCampos({
          titulo: abierta.titulo,
          tipo: abierta.tipo,
          como: abierta.como,
          quiero: abierta.quiero,
          para: abierta.para,
        });
      },
      (error: Error) => {
        if (vigente) setErrorDeCarga(error.message);
      },
    );
    return () => {
      vigente = false;
    };
  }, [id]);

  if (errorDeCarga) {
    return (
      <main className={styles.formulario}>
        <p role="alert" className={styles.aviso}>
          {errorDeCarga}
        </p>
      </main>
    );
  }

  if (!historia || !campos) return null;

  function cambiar<K extends keyof Campos>(campo: K, valor: Campos[K]) {
    setCampos((actuales) => (actuales ? { ...actuales, [campo]: valor } : actuales));
    pendientes.current = { ...pendientes.current, [campo]: valor };
  }

  // R6: autoguardado al perder el foco y al cambiar de paso.
  function guardar(): Promise<void> {
    fila.current = fila.current.then(guardarPendientes);
    return fila.current;
  }

  async function guardarPendientes() {
    const cambios = pendientes.current;
    if (Object.keys(cambios).length === 0) return;
    try {
      const guardada = await guardarBorrador(repositorioIndexedDB, id, cambios);
      // Solo se limpia lo que se guardó; lo escrito mientras tanto sigue pendiente.
      const restantes = { ...pendientes.current };
      const guardados: Partial<Campos> = {};
      for (const campo of Object.keys(cambios) as (keyof CamposNarrativa)[]) {
        if (restantes[campo] === cambios[campo]) {
          delete restantes[campo];
          // R7b: el campo muestra el valor guardado (sin espacios en los extremos).
          Object.assign(guardados, { [campo]: guardada[campo] });
        }
      }
      pendientes.current = restantes;
      setHistoria(guardada);
      setCampos((actuales) => (actuales ? { ...actuales, ...guardados } : actuales));
      setAviso(null);
    } catch (error) {
      // R6b: aviso que no bloquea; lo escrito sigue en el formulario.
      setAviso((error as Error).message);
    }
  }

  // R15 y R16: se puede ir a cualquier paso; el 4 exige tener elegido el tipo.
  const conTipoActual: Historia = { ...historia, tipo: campos.tipo };
  const puedeIr = (destino: Paso) => puedeIrAlPaso(conTipoActual, destino);

  async function irAlPaso(destino: Paso) {
    if (destino === paso || !puedeIr(destino)) return;
    await guardar();
    setPaso(destino);
  }

  const siguiente = paso < 4 ? ((paso + 1) as Paso) : null;
  const anterior = paso > 1 ? ((paso - 1) as Paso) : null;
  const pasoActual = PASOS[paso - 1];

  function campoDeTexto(campo: CampoDeTexto, etiqueta: string) {
    return (
      <label className={styles.campo}>
        <span>{etiqueta}</span>
        <textarea
          name={campo}
          rows={2}
          value={campos![campo]}
          onChange={(e) => cambiar(campo, e.target.value)}
          onBlur={guardar}
        />
      </label>
    );
  }

  return (
    <main className={styles.formulario}>
      <div className={styles.progreso}>
        <p className={styles.progresoTexto}>
          Paso {paso} de {PASOS.length}
        </p>
        <div
          className={styles.progresoBarra}
          role="progressbar"
          aria-label="Avance del formulario"
          aria-valuemin={1}
          aria-valuemax={PASOS.length}
          aria-valuenow={paso}
        >
          <span style={{ width: `${(paso / PASOS.length) * 100}%` }} />
        </div>
      </div>

      <nav aria-label="Pasos" className={styles.pasos}>
        <ol>
          {PASOS.map(({ numero, nombre }) => {
            const estado = numero === paso ? "actual" : numero < paso ? "anterior" : "siguiente";
            return (
              <li key={numero} className={styles[estado]}>
                <button
                  type="button"
                  aria-label={`${numero}. ${nombre}`}
                  aria-current={numero === paso ? "step" : undefined}
                  disabled={!puedeIr(numero)}
                  onClick={() => irAlPaso(numero)}
                >
                  <span className={styles.circulo} aria-hidden="true">
                    {estado === "anterior" ? "✓" : numero}
                  </span>
                  <span className={styles.etiqueta}>{nombre}</span>
                </button>
              </li>
            );
          })}
        </ol>
        {!puedeIr(4) && <p className={styles.nota}>{MENSAJE_SIN_TIPO}</p>}
      </nav>

      {aviso && (
        <p role="alert" className={styles.aviso}>
          {aviso}
        </p>
      )}

      <section className={styles.paso}>
        <h2>
          {pasoActual.numero}. {pasoActual.nombre}
        </h2>

        {paso === 1 && (
          <>
            <label className={styles.campo}>
              <span>Título</span>
              <input
                name="titulo"
                type="text"
                value={campos.titulo}
                onChange={(e) => cambiar("titulo", limitarTitulo(e.target.value))}
                onBlur={guardar}
              />
            </label>
            <label className={styles.campo}>
              <span>Tipo de historia</span>
              <select
                name="tipo"
                value={campos.tipo ?? ""}
                onChange={(e) =>
                  cambiar("tipo", e.target.value === "" ? null : (e.target.value as TipoDeHistoria))
                }
                onBlur={guardar}
              >
                <option value="" disabled>
                  Elige un tipo
                </option>
                {TIPOS_DE_HISTORIA.map((tipo) => (
                  <option key={tipo} value={tipo}>
                    {tipo}
                  </option>
                ))}
              </select>
            </label>
          </>
        )}

        {paso === 2 && (
          <>
            {campoDeTexto("como", "Como")}
            {campoDeTexto("quiero", "Quiero")}
            {campoDeTexto("para", "Para")}
          </>
        )}
      </section>

      <div className={styles.acciones}>
        <button
          type="button"
          className={styles.secundario}
          disabled={!anterior}
          onClick={() => anterior && irAlPaso(anterior)}
        >
          <span aria-hidden="true">← </span>Anterior
        </button>
        <button
          type="button"
          className={styles.primario}
          disabled={!siguiente || !puedeIr(siguiente)}
          onClick={() => siguiente && irAlPaso(siguiente)}
        >
          Siguiente<span aria-hidden="true"> →</span>
        </button>
      </div>
    </main>
  );
}
