import type { Metadata } from "next";
import Link from "@/components/plain-link";
import "./globals.css";

const SITE = "https://meshugaat.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: "./" },
  openGraph: {
    siteName: "מזל טוב סולומון",
    locale: "he_IL",
    type: "website",
    images: ["/images/mazi-hero-color.webp"],
  },
  twitter: { card: "summary_large_image" },
  title: "מזל טוב סולומון — החיים, בגוף ראשון",
  description: "מזל טוב סולומון, מחברת ״משוגעת״. כתיבה, מפגשים אישיים ומכתב אישי לנשים שמחזיקות הכול.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/icon-512.png", type: "image/png", sizes: "512x512" }],
    apple: "/apple-touch-icon.png",
  },
};

const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "מזל טוב סולומון",
      url: SITE,
      image: `${SITE}/images/mazi-hero-color.webp`,
      jobTitle: "סופרת ומנחת תהליכים רגשיים",
      description:
        "סופרת, מחברת הספר ״משוגעת״, ומנחת תהליכים רגשיים לנשים. כותבת על גוף, רצון, גבולות ועונג.",
      knowsLanguage: ["he"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "מזל טוב סולומון — החיים, בגוף ראשון",
      inLanguage: "he",
      publisher: { "@id": `${SITE}/#person` },
    },
    {
      "@type": "Book",
      "@id": `${SITE}/book#book`,
      name: "משוגעת",
      url: `${SITE}/book`,
      inLanguage: "he",
      image: `${SITE}/images/meshugaat-cover.webp`,
      author: { "@id": `${SITE}/#person` },
      description: "היומן שהפך לרומן. ספר מאת מזל טוב סולומון.",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body>
        <script
          type="application/ld+json"
          // Structured data for search engines and AI answer engines (GEO).
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        {children}
        <nav className="legal-links" aria-label="מידע משפטי">
          <Link href="/privacy">פרטיות</Link>
          <Link href="/accessibility">נגישות</Link>
        </nav>
      </body>
    </html>
  );
}
