import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Brasil em Dados — Condições de Vida, Desigualdade e Pobreza",
  description: "Painel interativo com dados do IBGE sobre condições de vida, desigualdade e pobreza no Brasil. Autenticação via Supabase, deploy na Vercel, artefatos gerados por Z.ai.",
  keywords: ["IBGE", "pobreza", "desigualdade", "Brasil", "PNAD Contínua", "Gini", "Supabase", "Z.ai"],
  authors: [{ name: "Brasil em Dados" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Brasil em Dados — IBGE",
    description: "Condições de Vida, Desigualdade e Pobreza no Brasil",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
