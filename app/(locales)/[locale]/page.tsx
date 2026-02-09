import { LandingPage } from "@/components/landing-page";
import { isPrefixedLocale, translations } from "@/data/translations";
import { notFound } from "next/navigation";

type LocalePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (!isPrefixedLocale(locale)) {
    notFound();
  }

  return <LandingPage locale={locale} t={translations[locale]} />;
}

