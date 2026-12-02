import type { Metadata, Viewport } from "next";
import { playfair, bodoni, cormorant, libreCaslon, montserrat, jost } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://carmenchung.com"),
  title: { default: "Carmen Chung", template: "%s — Carmen Chung" },
  description:
    "The product leader who gets stuff done. Group Product Lead at Canva, previously a corporate lawyer and software engineer.",
  openGraph: {
    title: "Carmen Chung",
    description: "The product leader who gets stuff done.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f1eeea",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${bodoni.variable} ${cormorant.variable} ${libreCaslon.variable} ${montserrat.variable} ${jost.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
