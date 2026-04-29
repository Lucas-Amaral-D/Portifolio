import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: "Lucas Amaral de Freitas - Full-Stack Developer",
  description:
    "Portfólio de Lucas Amaral de Freitas, desenvolvedor Full-Stack em Palmas, TO, com experiência em Next.js, TypeScript, React, Node.js, PostgreSQL, SaaS, automações e integrações.",
  keywords: [
    "Lucas Amaral",
    "Full-Stack Developer",
    "Desenvolvedor Full-Stack",
    "TypeScript",
    "Next.js",
    "React",
    "Node.js",
    "PostgreSQL",
    "Palmas",
    "Tocantins",
  ],
  authors: [{ name: "Lucas Amaral de Freitas" }],
  openGraph: {
    title: "Lucas Amaral de Freitas - Full-Stack Developer",
    description: "Desenvolvedor Full-Stack com foco em produtos SaaS, portais, APIs, automações e integrações.",
    type: "website",
    images: [{ url: "/lucas-photo.jpeg", width: 900, height: 1200, alt: "Lucas Amaral de Freitas" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
