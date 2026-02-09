import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isPrefixedLocale, prefixedLocales, translations } from "@/data/translations";
import "../../globals.css";

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return prefixedLocales.map((locale) => ({ locale }));
}

type MetadataProps = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: MetadataProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isPrefixedLocale(locale)) {
    return {
      title: translations.en.metadata.title,
      description: translations.en.metadata.description
    };
  }

  const t = translations[locale].metadata;
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/",
        pl: "/pl",
        ru: "/ru"
      }
    }
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isPrefixedLocale(locale)) {
    notFound();
  }

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
