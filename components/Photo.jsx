import Image from "next/image";
import styles from "./Photo.module.css";

/**
 * Photo à ratio fixe (pas de saut de mise en page).
 * src vide : affiche un cadre à remplir. Mettez vos images dans /public/images.
 */
export default function Photo({
  src,
  alt,
  ratio = "4 / 3",
  priority = false,
  sizes = "(max-width: 760px) 100vw, 50vw",
  hint = "Photo à ajouter",
}) {
  return (
    <div className={styles.frame} style={{ aspectRatio: ratio }}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.img} />
      ) : (
        <div className={styles.empty}>
          <span>{hint}</span>
        </div>
      )}
    </div>
  );
}
