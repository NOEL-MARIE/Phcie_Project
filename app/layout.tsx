import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/NavBar";
import Footer from "./components/Footer";
import CursorCustom from "./components/CursorCustom";
// import Background from "./components/Background";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pharmacie a domicile",
  description: "Plateforme officielle de vente de produit medicamenteux et de consultation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* <!-- Meta balises --> */}
        <meta name="title" content="Pharmacie a domicile" />
        <meta
          name="description"
          content="Plateforme officielle de vente de produit medicamenteux et de consultation"
        />

        <meta property="og:title" content="Pharmacie a domicile" />
        <meta
          property="og:description"
          content="Plateforme officielle de vente de produit medicamenteux et de consultation "
        />
        <meta property="og:image" content="/assets/Logo.svg" />
        {/* <!-- End Meta balises --> */}
        <link
          rel="icon"
          type="image/svg+xml"
          href="/assets/Logo.svg"
        />
        <link rel="stylesheet" href="./src/output.css" />

        <title>Pharmacie a domicile</title>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable}`}
        // style={{ backgroundImage: 'url("/assets/bg_morph.png")  '  }}
      >
        <CursorCustom />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
