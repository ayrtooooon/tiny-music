import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/unifrakturmaguntia/latin-400.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "John Doe | Tiny Music",
  description: "La ficha musical de John Doe en Tiny Music.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es-AR">
      <body>{children}</body>
    </html>
  );
}
