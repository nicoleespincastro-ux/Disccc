import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Evaluación DISC | Informe PDA Profesional",
  description:
    "Evaluación de perfil conductual DISC con informe profesional tipo PDA (Personal Development Analysis)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        {children}
      </body>
    </html>
  );
}
