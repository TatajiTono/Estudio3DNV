import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aura 3D Studio — Veladores de Diseño en Impresión 3D",
  description:
    "Explorá veladores de diseño industrial impresos en 3D en vista 360° y probalos en tu ambiente antes de encargar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-AR" className="h-full scroll-smooth antialiased">
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-zinc-900 font-sans">
        {children}
      </body>
    </html>
  );
}
