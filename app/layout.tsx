import type { Metadata, Viewport } from "next";
import { Figtree, Gloock, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const gloock = Gloock({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-gloock",
});

const figtree = Figtree({
  subsets: ["latin", "latin-ext"],
  variable: "--font-figtree",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "Roteiro Europa 2026 · Paris, Londres e Lisboa",
  description:
    "Roteiro de viagem: Natal em Paris, pré-réveillon em Londres e despedida do ano em Lisboa.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
};

export const viewport: Viewport = {
  themeColor: "#0e1830",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${gloock.variable} ${figtree.variable} ${plexMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
