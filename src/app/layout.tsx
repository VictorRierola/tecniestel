import type { Metadata, Viewport } from "next";
import { Lexend } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { site } from "@/content/site";
import "./globals.css";

const lexend = Lexend({ variable: "--font-lexend", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Tecniestel | Señalización fotoluminiscente para edificios y empresas", template: "%s | Tecniestel" },
  description: site.description,
  openGraph: { type: "website", locale: "es_ES", siteName: site.name },
  twitter: { card: "summary_large_image" },
  robots: site.indexable ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#050908" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={lexend.variable} data-scroll-behavior="smooth">
      <body>
        <a href="#contenido" className="fixed top-3 left-3 z-50 -translate-y-24 rounded-placa bg-lima px-4 py-3 font-medium text-noche focus:translate-y-0">Saltar al contenido</a>
        <Header />
        <main id="contenido" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
