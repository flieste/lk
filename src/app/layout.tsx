import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LinkedIn | Simulador de Perfil Profesional",
  description:
    "Editor y simulador privado del perfil de LinkedIn para uso personal.",
  icons: {
    icon: "/brand/linkedin-logo.svg",
    shortcut: "/brand/linkedin-logo.svg",
    apple: "/brand/linkedin-logo.svg",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body className="min-h-screen bg-[#F4F2EE] text-black/90 antialiased">
        {children}
      </body>
    </html>
  );
}
