import { site } from "@/site.config";
import {
  aboutMeta,
  aboutPoses,
  aboutChapters,
  aboutValues,
  aboutLeaders,
} from "@/content/about";
import { homeCta } from "@/content/home";
import Pinned from "@/components/Pinned";
import Photo from "@/components/Photo";
import CtaBand from "@/components/CtaBand";
import styles from "./page.module.css";

export const metadata = {
  title: aboutMeta.title,
  description: aboutMeta.description,
  alternates: { canonical: "/a-propos" },
};

export default function AboutPage() {
  return (
    <>
      <Pinned model="chain" poses={aboutPoses} chapters={aboutChapters} />

      <section className={styles.values} aria-labelledby="values-title">
        <div className="wrap">
          <h2 id="values-title" className={styles.h2}>
            {aboutValues.title}
          </h2>
          <ul className={styles.valueGrid}>
            {aboutValues.items.map((v) => (
              <li key={v.title} className={styles.value}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.leaders} aria-labelledby="leaders-title">
        <div className="wrap">
          <h2 id="leaders-title" className={styles.h2}>
            {aboutLeaders.title}
          </h2>
          <ul className={styles.leaderGrid}>
            {aboutLeaders.items.map((l, i) => (
              <li key={l.name + i} className={styles.leader}>
                <Photo
                  src={l.photo || site.images.leaders[i]}
                  alt={l.photo ? `Portrait de ${l.name}` : ""}
                  ratio="4 / 5"
                  sizes="(max-width: 760px) 100vw, 33vw"
                  hint="Portrait à ajouter"
                />
                <h3>{l.name}</h3>
                <p className={styles.role}>{l.role}</p>
                <p className={styles.bio}>{l.bio}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={homeCta.title} text={homeCta.text} button={homeCta.button} />
    </>
  );
}
