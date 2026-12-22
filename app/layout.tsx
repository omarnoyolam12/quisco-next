import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "material-symbols/outlined.css";
import "./globals.css";

const font = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Kiosko El Sol — Inicio",
  description: "Snacks y bebidas al momento",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className={`${font.className} bg-light-surface text-light-on-surface antialiased`}
    >
      <body className="min-h-full flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
        {children}
      </body>
    </html>
  );
}
