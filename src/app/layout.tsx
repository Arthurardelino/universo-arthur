import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Universo Arthur — Desenvolvedor, Criador, Entusiasta de Tecnologia",
    template: "%s | Universo Arthur",
  },
  description:
    "Explore o universo pessoal de Arthur Ardelino — projetos, infraestrutura, empresa, hobbies, ideias e visão de futuro em uma experiência digital interativa.",
  keywords: ["Arthur Ardelino", "desenvolvedor", "tecnologia", "portfólio", "projetos", "Templaty"],
  authors: [{ name: "Arthur Ardelino" }],
  openGraph: {
    title: "Universo Arthur",
    description: "Uma experiência interativa pelo universo de Arthur Ardelino.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
