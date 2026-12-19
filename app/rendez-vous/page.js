import { rdvMeta } from "@/content/rendezvous";
import RendezVous from "@/components/RendezVous";

export const metadata = {
  title: rdvMeta.title,
  description: rdvMeta.description,
  alternates: { canonical: "/rendez-vous" },
};

export default function RendezVousPage() {
  return <RendezVous />;
}
