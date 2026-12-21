import type { Metadata } from "next";
import "@fontsource/newsreader/600.css";
import "@fontsource/literata/400.css";
import "./globals.css";

const site = "https://mafzalkalwardev.github.io/bayrange";
const description =
  "A field desk that joins two cyber-range networks, ranks the dangerous paths, and shows what a patch changes.";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Bayrange",
  description,
  alternates: { canonical: `${site}/` },
  openGraph: {
    title: "Bayrange",
    description,
    url: `${site}/`,
    type: "website",
    images: [{ url: `${site}/og.png`, width: 1200, height: 630, alt: "Bayrange logo on the olive range map" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bayrange",
    description,
    images: [`${site}/og.png`],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Bayrange",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description,
  url: `${site}/`,
  author: {
    "@type": "Person",
    name: "Muhammad Afzal Kalwar",
    url: "https://github.com/mafzalkalwardev",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
