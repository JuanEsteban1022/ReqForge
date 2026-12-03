import { BotonNuevaHistoria } from "./boton-nueva-historia";
import styles from "./page.module.css";

export default function Inicio() {
  return (
    <main className={styles.inicio}>
      <section className={styles.tarjeta}>
        <h1>ReqForge</h1>
        <p className={styles.lema}>Formulario guiado para redactar historias de usuario completas.</p>
        <BotonNuevaHistoria />
      </section>
    </main>
  );
}
