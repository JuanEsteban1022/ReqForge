"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { iniciarHistoria } from "@/dominio/historia";
import { repositorioIndexedDB } from "./historias/repositorio-indexeddb";
import styles from "./page.module.css";

// Iniciar historia (HU-001): crea una historia vacía en Borrador y abre el formulario guiado.
export function BotonNuevaHistoria() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [iniciando, setIniciando] = useState(false);

  async function iniciar() {
    setIniciando(true);
    try {
      const historia = await iniciarHistoria(repositorioIndexedDB);
      router.push(`/historias/${historia.id}`);
    } catch (e) {
      setError((e as Error).message);
      setIniciando(false);
    }
  }

  return (
    <>
      <button type="button" className={styles.boton} disabled={iniciando} onClick={iniciar}>
        Nueva historia
      </button>
      {error && (
        <p role="alert" className={styles.aviso}>
          {error}
        </p>
      )}
    </>
  );
}
