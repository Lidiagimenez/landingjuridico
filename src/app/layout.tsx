import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://estudio-aurum.example"),
  title: {
    default: "Aurum Legal | Estudio Juridico Premium",
    template: "%s | Aurum Legal",
  },
  description:
    "Estudio juridico boutique para empresas, patrimonios y litigios complejos. Estrategia legal senior, trato confidencial y ejecucion precisa.",
  keywords: [
    "estudio juridico",
    "abogados corporativos",
    "derecho comercial",
    "litigios",
    "compliance",
    "derecho laboral",
  ],
  authors: [{ name: "Aurum Legal" }],
  creator: "Aurum Legal",
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://estudio-aurum.example",
    siteName: "Aurum Legal",
    title: "Aurum Legal | Estudio Juridico Premium",
    description:
      "Asesoria juridica premium para decisiones de alto impacto empresarial y patrimonial.",
    images: [
      {
        url: "/images/img1.jpg",
        width: 736,
        height: 1104,
        alt: "Aurum Legal, estudio juridico premium",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurum Legal | Estudio Juridico Premium",
    description:
      "Estrategia legal senior para empresas, patrimonios y disputas sensibles.",
    images: ["/images/img1.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
