import Link from "next/link";
import { FaWhatsapp, FaFacebookF, FaYoutube, FaInstagram, FaTiktok, FaLocationDot } from "react-icons/fa6";
import { site } from "@/site.config";
import { fmtTime, mapsUrl, telHref, whatsappUrl } from "@/lib/format";
import MapEmbed from "@/components/MapEmbed";
import Button from "@/components/Button";
import styles from "./Footer.module.css";

const SOCIALS = [
  { key: "facebook", label: "Facebook", Icon: FaFacebookF },
  { key: "youtube", label: "YouTube", Icon: FaYoutube },
  { key: "instagram", label: "Instagram", Icon: FaInstagram },
  { key: "tiktok", label: "TikTok", Icon: FaTiktok },
];

export default function Footer() {
  const socials = SOCIALS.filter((s) => site.social[s.key]);

  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.grid}>
          <section aria-labelledby="f-about">
            <h2 id="f-about" className={styles.brand}>
              {site.name}
            </h2>
            <p className={styles.muted}>{site.tagline}</p>
            {socials.length > 0 && (
              <ul className={styles.socials}>
                {socials.map(({ key, label, Icon }) => (
                  <li key={key}>
                    <a href={site.social[key]} aria-label={label} target="_blank" rel="noopener noreferrer">
                      <Icon aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section aria-labelledby="f-call">
            <h2 id="f-call" className={styles.heading}>
              Nous appeler
            </h2>
            <ul className={styles.list}>
              {site.phones.map((p) => (
                <li key={p.label + p.value}>
                  <span className={styles.muted}>{p.label}</span>
                  <a href={telHref(p.value)} className={styles.phone}>
                    {p.value}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappUrl()}
                  className={styles.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp aria-hidden="true" /> Écrire sur WhatsApp
                </a>
              </li>
            </ul>
            {site.email && (
              <p className={styles.email}>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            )}
          </section>

          <section aria-labelledby="f-find">
            <h2 id="f-find" className={styles.heading}>
              Nous trouver
            </h2>
            <address className={styles.address}>
              <FaLocationDot aria-hidden="true" className={styles.pin} />
              <span>
                {site.address.lines.map((l) => (
                  <span key={l} className={styles.line}>
                    {l}
                  </span>
                ))}
                <span className={styles.line}>{site.address.country}</span>
              </span>
            </address>
            <div className={styles.route}>
              <Button href={mapsUrl()} variant="ghost" target="_blank" rel="noopener noreferrer">
                Itinéraire
              </Button>
            </div>
          </section>

          <section aria-labelledby="f-hours">
            <h2 id="f-hours" className={styles.heading}>
              Nos horaires
            </h2>
            <ul className={styles.list}>
              {site.services.map((s) => (
                <li key={s.day + s.start}>
                  <span className={styles.day}>{s.day}</span>
                  <span className={styles.muted}>
                    {fmtTime(s.start)} – {fmtTime(s.end)} · {s.name}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className={styles.map}>
          <MapEmbed />
        </div>

        <div className={styles.bottom}>
          <p>© {site.name}</p>
          <ul className={styles.links}>
            {site.nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
