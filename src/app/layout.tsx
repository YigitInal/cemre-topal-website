import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Fontlar projeye gömülü (Google'a istek atılmaz; KVKK açısından da temiz).
const newsreader = localFont({
  src: [
    { path: "../fonts/Newsreader.woff2", weight: "400 600", style: "normal" },
    { path: "../fonts/Newsreader-Italic.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--font-newsreader",
  display: "swap",
});

const schibsted = localFont({
  src: [{ path: "../fonts/SchibstedGrotesk.woff2", weight: "400 900", style: "normal" }],
  variable: "--font-schibsted",
  display: "swap",
});

const caslon = localFont({
  src: [{ path: "../fonts/LibreCaslonDisplay.woff2", weight: "400", style: "normal" }],
  variable: "--font-caslon",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cemretopal.av.tr"), // TODO: domain alınınca güncelle
  title: {
    default: "Av. Cemre Topal",
    template: "%s — Av. Cemre Topal",
  },
  description:
    "Av. Cemre Topal — İstanbul Barosu'na kayıtlı avukat. Hukuki konularda bilgilendirici makaleler ve iletişim bilgileri.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    siteName: "Av. Cemre Topal",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${newsreader.variable} ${schibsted.variable} ${caslon.variable}`}>
      <body className="flex min-h-screen flex-col">
        {children}
      </body>
    </html>
  );
}
