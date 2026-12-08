import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NG3 WEB - Gestão Empresarial",
  description: "NG3 Sistemas de Gestão",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased bg-sidebar text-sidebar-texto">{children}</body>
    </html>
  );
}
