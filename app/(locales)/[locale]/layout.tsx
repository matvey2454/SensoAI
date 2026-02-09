import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales, translations } from "@/data/translations";
import "../../globals.css";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type MetadataProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: MetadataProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {
      title: translations.pl.metadata.title,
      description: translations.pl.metadata.description
    };
  }

  const t = translations[locale].metadata;
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        pl: "/pl",
        ru: "/ru"
      }
    }
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
