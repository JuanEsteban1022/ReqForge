import { BotonNuevaHistoria } from "./boton-nueva-historia";
import styles from "./page.module.css";

export default function Inicio() {
  return (
    <main className={styles.inicio}>
      <h1>ReqForge</h1>
      <BotonNuevaHistoria />
    </main>
  );
}
