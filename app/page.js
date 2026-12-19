import Link from "next/link";
import { site } from "@/site.config";
import { fmtTime } from "@/lib/format";
import {
  homeMeta,
  homePoses,
  homeChapters,
  homeSchedule,
  homeTeaser,
  homeCta,
} from "@/content/home";
import Pinned from "@/components/Pinned";
import Photo from "@/components/Photo";
import CtaBand from "@/components/CtaBand";
import styles from "./page.module.css";

export const metadata = {
  title: { absolute: `${site.name} · ${site.city}` },
  description: homeMeta.description,
};

export default function HomePage() {
  return (
    <>
      <Pinned model="cross" poses={homePoses} chapters={homeChapters} />

      <section id="horaires" className={styles.schedule} aria-labelledby="horaires-title">
        <div className={`wrap ${styles.scheduleGrid}`}>
          <div>
            <h2 id="horaires-title" className={styles.h2}>
              {homeSchedule.title}
            </h2>
            <p className={styles.lede}>{homeSchedule.text}</p>
          </div>
          <ul className={styles.rows}>
            {site.services.map((s) => (
              <li key={s.day + s.start} className={styles.row}>
                <span className={styles.day}>{s.day}</span>
                <span className={styles.time}>
                  {fmtTime(s.start)} – {fmtTime(s.end)}
                </span>
                <span className={styles.what}>
                  <strong>{s.name}</strong>
                  {s.note && <span>{s.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.teaser} aria-labelledby="teaser-title">
        <div className={`wrap ${styles.teaserGrid}`}>
          <Photo src={site.images.homeTeaser} alt={homeTeaser.imageAlt} ratio="4 / 3" />
          <div>
            <h2 id="teaser-title" className={styles.h2}>
              {homeTeaser.title}
            </h2>
            <p className={styles.lede}>{homeTeaser.text}</p>
            <Link href={homeTeaser.link.href} className={styles.more}>
              {homeTeaser.link.label}
            </Link>
          </div>
        </div>
      </section>

      <CtaBand title={homeCta.title} text={homeCta.text} button={homeCta.button} />
    </>
  );
}
