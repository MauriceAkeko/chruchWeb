import { Inter } from "next/font/google";
import { site } from "@/site.config";
import { DAY_EN } from "@/lib/format";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.city}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "fr_CI",
    siteName: site.name,
    title: `${site.name} · ${site.city}`,
    description: site.description,
  },
  // Pour l'image de partage (WhatsApp, Facebook) : déposez un fichier
  // app/opengraph-image.png (1200 × 630). Next.js l'ajoutera automatiquement.
};

export const viewport = {
  themeColor: "#fbfbfd",
  width: "device-width",
  initialScale: 1,
};

function jsonLd() {
  const { address } = site;
  const data = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: site.name,
    url: site.url,
    description: site.description,
    telephone: site.phones[0]?.value,
    address: {
      "@type": "PostalAddress",
      streetAddress: address.lines[0],
      addressLocality: site.city,
      addressCountry: "CI",
    },
    ...(address.lat && address.lng
      ? { geo: { "@type": "GeoCoordinates", latitude: address.lat, longitude: address.lng } }
      : {}),
    sameAs: Object.values(site.social).filter(Boolean),
    event: site.services.map((s) => ({
      "@type": "Event",
      name: s.name,
      eventSchedule: {
        "@type": "Schedule",
        byDay: `https://schema.org/${DAY_EN[s.day] ?? s.day}`,
        startTime: s.start,
        endTime: s.end,
        repeatFrequency: "P1W",
      },
    })),
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body>
        <a href="#contenu" className="skip">
          Aller au contenu
        </a>
        <Header />
        <main id="contenu">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd() }} />
      </body>
    </html>
  );
}
