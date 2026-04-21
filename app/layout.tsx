import type { Metadata } from "next";
import { Fredoka } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
});

export const metadata: Metadata = {
  title: "Frisson l'écureuil à la plage — Présentation",
  description:
    "Présentation interactive sur Mélanie Watt et Frisson l'écureuil à la plage pour la classe de 3e année.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${fredoka.variable} h-full`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-fredoka)] antialiased">
        {children}
      </body>
    </html>
  );
}
