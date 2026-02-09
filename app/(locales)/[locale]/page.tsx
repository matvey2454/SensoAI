import { AiEditingSection } from "@/components/ai-editing-section";
import { AppDownloadSection } from "@/components/app-download-section";
import { HeroSection } from "@/components/hero-section";
import { ProductCreateGrid } from "@/components/product-create-grid";
import { PromptGallerySection } from "@/components/prompt-gallery-section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SocialSection } from "@/components/social-section";
import { VideoSection } from "@/components/video-section";
import { isLocale, translations } from "@/data/translations";
import { notFound } from "next/navigation";

type LocalePageProps = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function LocalePage({ params }: LocalePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const t = translations[locale];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--color-bg)] text-[var(--color-text)]">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_20%,rgba(125,239,226,0.16),transparent_34%),radial-gradient(circle_at_85%_10%,rgba(102,194,228,0.12),transparent_28%),linear-gradient(180deg,#050607_0%,#090b0c_54%,#040506_100%)]" />
      <SiteHeader locale={locale} t={t.header} />
      <main>
        <HeroSection t={t.hero} />
        <ProductCreateGrid t={t.create} />
        <AiEditingSection t={t.editing} />
        <PromptGallerySection t={t.promptGallery} />
        <VideoSection t={t.video} />
        <AppDownloadSection t={t.download} />
        <SocialSection t={t.social} />
      </main>
      <SiteFooter t={t.footer} />
    </div>
  );
}
