"use client";

import { useState } from "react";
import { site } from "@/site.config";
import { rdvModes, rdvSent } from "@/content/rendezvous";
import { telHref, whatsappUrl } from "@/lib/format";
import SceneCanvas from "@/components/SceneCanvas";
import Button from "@/components/Button";
import styles from "./RendezVous.module.css";

/** Objet 3D et pose pour chaque onglet. */
const SCENES = {
  rdv: { model: "book", poses: [{ x: 0, y: 0.1, rx: -0.55, ry: -0.2, s: 1.3 }] },
  demande: { model: "candle", poses: [{ x: 0, y: -0.1, rx: 0.05, ry: 0, s: 1.3 }] },
};

const INITIAL = {
  name: "",
  phone: "",
  email: "",
  subject: "",
  date: "",
  slot: "",
  type: "",
  message: "",
};

const todayISO = () => new Date().toLocaleDateString("en-CA"); // AAAA-MM-JJ, heure locale

function validate(mode, v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Indiquez votre nom complet.";
  if (v.phone.replace(/\D/g, "").length < 8) e.phone = "Indiquez un numéro de téléphone valide (8 chiffres minimum).";
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Cette adresse e-mail semble incorrecte.";
  if (mode === "rdv") {
    if (!v.subject) e.subject = "Choisissez un motif.";
    if (!v.date) e.date = "Choisissez une date.";
    else if (v.date < todayISO()) e.date = "Choisissez une date à partir d’aujourd’hui.";
    if (!v.slot) e.slot = "Choisissez un créneau.";
  } else {
    if (!v.type) e.type = "Choisissez le type de demande.";
    if (v.message.trim().length < 5) e.message = "Écrivez quelques mots pour que nous comprenions votre demande.";
  }
  return e;
}

function buildMessage(mode, v) {
  const fr = (d) => d.split("-").reverse().join("/");
  const lines =
    mode === "rdv"
      ? [
          `*Demande de rendez-vous* · ${site.name}`,
          `Nom : ${v.name.trim()}`,
          `Téléphone : ${v.phone.trim()}`,
          v.email && `E-mail : ${v.email.trim()}`,
          `Motif : ${v.subject}`,
          `Date souhaitée : ${fr(v.date)} (${v.slot.toLowerCase()})`,
          v.message.trim() && `Message : ${v.message.trim()}`,
        ]
      : [
          `*${v.type}* · ${site.name}`,
          `Nom : ${v.name.trim()}`,
          `Téléphone : ${v.phone.trim()}`,
          v.email && `E-mail : ${v.email.trim()}`,
          `Message : ${v.message.trim()}`,
        ];
  return lines.filter(Boolean).join("\n");
}

function Field({ id, label, error, optional, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>
        {label}
        {optional && <span className={styles.optional}> (facultatif)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default function RendezVous() {
  const [mode, setMode] = useState("rdv");
  const [values, setValues] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const m = rdvModes[mode];
  const scene = SCENES[mode];

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const inputProps = (key) => ({
    id: `f-${key}`,
    value: values[key],
    onChange: set(key),
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `f-${key}-error` : undefined,
  });

  const switchMode = (next) => {
    setMode(next);
    setErrors({});
    setSent(null);
  };

  const onTabKey = (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const keys = Object.keys(rdvModes);
    const next = keys[(keys.indexOf(mode) + 1) % keys.length];
    switchMode(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(mode, values);
    setErrors(errs);
    const firstKey = Object.keys(errs)[0];
    if (firstKey) {
      document.getElementById(`f-${firstKey}`)?.focus();
      return;
    }
    const url = whatsappUrl(buildMessage(mode, values));
    window.open(url, "_blank", "noopener");
    setSent({ url });
  };

  return (
    <section className={styles.page} data-mode={mode} aria-labelledby="rdv-title">
      <div className={styles.stage}>
        <SceneCanvas model={scene.model} poses={scene.poses} />
      </div>

      <div className={styles.panel}>
        <h1 id="rdv-title" className={styles.title}>
          {m.title}
        </h1>

        <div role="tablist" aria-label="Type de demande" className={styles.tabs} onKeyDown={onTabKey}>
          {Object.entries(rdvModes).map(([key, val]) => (
            <button
              key={key}
              id={`tab-${key}`}
              role="tab"
              type="button"
              aria-selected={mode === key}
              aria-controls="rdv-panel"
              tabIndex={mode === key ? 0 : -1}
              className={styles.tab}
              onClick={() => switchMode(key)}
            >
              {val.tab}
            </button>
          ))}
        </div>

        <div id="rdv-panel" role="tabpanel" aria-labelledby={`tab-${mode}`} className={styles.card}>
          {sent ? (
            <div className={styles.sent} role="status">
              <h2>{rdvSent.title}</h2>
              <p>{rdvSent.text}</p>
              <div className={styles.sentActions}>
                <Button href={sent.url} target="_blank" rel="noopener noreferrer">
                  {rdvSent.reopen}
                </Button>
                <button type="button" className={styles.link} onClick={() => { setSent(null); setValues(INITIAL); }}>
                  {rdvSent.again}
                </button>
              </div>
              {site.phones[0] && (
                <p className={styles.alt}>
                  Vous préférez appeler ? <a href={telHref(site.phones[0].value)}>{site.phones[0].value}</a>
                </p>
              )}
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <p className={styles.intro}>{m.intro}</p>

              <div className={styles.grid}>
                <Field id="f-name" label="Nom complet" error={errors.name}>
                  <input {...inputProps("name")} type="text" autoComplete="name" />
                </Field>
                <Field id="f-phone" label="Téléphone" error={errors.phone}>
                  <input {...inputProps("phone")} type="tel" inputMode="tel" autoComplete="tel" />
                </Field>
              </div>

              <Field id="f-email" label="E-mail" optional error={errors.email}>
                <input {...inputProps("email")} type="email" autoComplete="email" />
              </Field>

              {mode === "rdv" ? (
                <>
                  <Field id="f-subject" label="Motif du rendez-vous" error={errors.subject}>
                    <select {...inputProps("subject")}>
                      <option value="">Choisir…</option>
                      {m.subjects.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                  <div className={styles.grid}>
                    <Field id="f-date" label="Date souhaitée" error={errors.date}>
                      <input
                        {...inputProps("date")}
                        type="date"
                        ref={(el) => {
                          if (el) el.min = todayISO();
                        }}
                      />
                    </Field>
                    <Field id="f-slot" label="Créneau" error={errors.slot}>
                      <select {...inputProps("slot")}>
                        <option value="">Choisir…</option>
                        {m.slots.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </Field>
                  </div>
                  <Field id="f-message" label="Un mot pour nous" optional error={errors.message}>
                    <textarea {...inputProps("message")} rows={3} />
                  </Field>
                </>
              ) : (
                <>
                  <Field id="f-type" label="Type de demande" error={errors.type}>
                    <select {...inputProps("type")}>
                      <option value="">Choisir…</option>
                      {m.types.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                  <Field id="f-message" label="Votre message" error={errors.message}>
                    <textarea {...inputProps("message")} rows={5} />
                  </Field>
                </>
              )}

              <button type="submit" className={styles.submit}>
                {m.submit}
              </button>
              <p className={styles.note}>
                Votre message s’ouvre dans WhatsApp, prêt à être envoyé à l’église.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
