"use client";

import { useState } from "react";
import { mapEmbedUrl } from "@/lib/format";
import styles from "./MapEmbed.module.css";

/** La carte Google n'est chargée qu'au clic : la page reste légère. */
export default function MapEmbed() {
  const [show, setShow] = useState(false);

  return (
    <div className={styles.box}>
      {show ? (
        <iframe
          title="Carte : emplacement de l’église"
          src={mapEmbedUrl()}
          className={styles.frame}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <button type="button" className={styles.load} onClick={() => setShow(true)}>
          Afficher la carte
        </button>
      )}
    </div>
  );
}
