import Button from "@/components/Button";
import styles from "./CtaBand.module.css";

/** Bandeau d’appel à l’action : carte grise claire aux coins arrondis. */
export default function CtaBand({ title, text, button }) {
  return (
    <section className={styles.band} aria-labelledby="cta-title">
      <div className="wrap">
        <div className={styles.inner}>
          <div>
            <h2 id="cta-title" className={styles.title}>
              {title}
            </h2>
            <p className={styles.text}>{text}</p>
          </div>
          <Button href={button.href} variant="dark">
            {button.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
