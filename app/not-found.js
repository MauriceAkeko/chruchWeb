import Button from "@/components/Button";

export const metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <section className="wrap" style={{ paddingBlock: "9rem 6rem" }}>
      <h1 style={{ fontSize: "clamp(2.5rem, 7vw, 4.5rem)" }}>Cette page n’existe pas.</h1>
      <p style={{ margin: "1rem 0 2rem", color: "var(--muted)" }}>
        Le lien est peut-être ancien. Retournez à l’accueil pour retrouver nos horaires.
      </p>
      <Button href="/">Retour à l’accueil</Button>
    </section>
  );
}
