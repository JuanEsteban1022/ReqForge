import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReqForge",
  description: "Formulario guiado para redactar historias de usuario completas.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <header className="encabezado">
          <div className="encabezado-contenido">
            <Link href="/" className="marca">
              <span className="marca-icono" aria-hidden="true">
                R
              </span>
              ReqForge
            </Link>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
