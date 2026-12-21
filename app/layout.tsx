import type { Metadata } from "next";
import "@fontsource/newsreader/600.css";
import "@fontsource/literata/400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bayrange",
  description:
    "A field desk that joins two cyber-range networks, ranks the dangerous paths, and shows what a patch changes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
