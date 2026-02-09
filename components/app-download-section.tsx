import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { APP_STORE_URL } from "@/data/site-config";
import type { TranslationDictionary } from "@/data/translations";

type AppDownloadSectionProps = {
  t: TranslationDictionary["download"];
};

export function AppDownloadSection({ t }: AppDownloadSectionProps) {
  return (
    <section id="download" className="section-shell pb-16 md:pb-20" aria-labelledby="download-heading">
      <Reveal>
        <div className="surface-card rounded-[2rem] p-8 text-center md:p-11">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            {t.eyebrow}
          </p>
          <h2
            id="download-heading"
            className="mx-auto mt-4 max-w-2xl text-3xl font-semibold leading-tight text-[var(--color-text)] md:text-4xl"
          >
            {t.title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--color-muted)]">
            {t.description}
          </p>

          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={t.appStoreAriaLabel}
            className="mx-auto mt-8 inline-flex rounded-2xl border border-white/12 bg-black/35 p-2 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Image
              src="/app-store-badge-placeholder.svg"
              alt={t.appStoreBadgeAlt}
              width={184}
              height={58}
              priority
            />
          </a>
        </div>
      </Reveal>
    </section>
  );
}
