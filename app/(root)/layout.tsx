import type { Metadata } from "next";
import { translations } from "@/data/translations";
import "../globals.css";

export const metadata: Metadata = {
  title: translations.en.metadata.title,
  description: translations.en.metadata.description,
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      pl: "/pl",
      ru: "/ru"
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
