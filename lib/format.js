import { site } from "@/site.config";

/** "08:30" -> "08h30" */
export function fmtTime(hhmm = "") {
  const [h = "", m = "00"] = hhmm.split(":");
  return `${h}h${m}`;
}

/** "08:30" -> { h: 8, m: 30 } */
export function parseTime(hhmm = "00:00") {
  const [h, m] = hhmm.split(":").map(Number);
  return { h: h || 0, m: m || 0 };
}

/** "+225 07 00 00 00 00" -> "tel:+2250700000000" */
export function telHref(value = "") {
  return `tel:${value.replace(/[^\d+]/g, "")}`;
}

/** Lien WhatsApp avec message pré-rempli. */
export function whatsappUrl(text = "") {
  const base = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Lien d'itinéraire / ouverture dans Google Maps. */
export function mapsUrl() {
  const { lat, lng, mapQuery } = site.address;
  const query = lat && lng ? `${lat},${lng}` : mapQuery;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** Source de l'iframe de carte (chargée uniquement au clic). */
export function mapEmbedUrl() {
  const { lat, lng, mapQuery, embedUrl } = site.address;
  if (embedUrl) return embedUrl;
  const query = lat && lng ? `${lat},${lng}` : mapQuery;
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`;
}

export const DAY_EN = {
  Lundi: "Monday",
  Mardi: "Tuesday",
  Mercredi: "Wednesday",
  Jeudi: "Thursday",
  Vendredi: "Friday",
  Samedi: "Saturday",
  Dimanche: "Sunday",
};
