import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const font = Inter({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  title: "Quiosco NextJS",
  description: "Quiosco con AppRouter y Prisma",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${font.className} bg-gray-100 antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
