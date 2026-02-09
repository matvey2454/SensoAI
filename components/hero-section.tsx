import { Reveal } from "@/components/reveal";
import type { TranslationDictionary } from "@/data/translations";

type HeroSectionProps = {
  t: TranslationDictionary["hero"];
};

export function HeroSection({ t }: HeroSectionProps) {
  return (
    <section id="top" className="section-shell relative pb-20 pt-7 md:pb-24 md:pt-8">
      <Reveal className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_430px] md:items-center md:gap-12">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
            {t.eyebrow}
          </p>
          <h1 className="max-w-xl text-4xl font-semibold leading-[1.05] md:text-6xl">
            <span className="shine-text">{t.title}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
            {t.description}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#download"
              className="mint-ring rounded-full bg-[rgba(118,240,226,0.14)] px-6 py-3 text-sm font-semibold tracking-wide text-[var(--color-text)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              {t.primaryCta}
            </a>
            <a
              href="#video"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold tracking-wide text-[var(--color-muted)] transition-colors duration-200 hover:text-[var(--color-text)]"
            >
              {t.secondaryCta}
            </a>
          </div>
        </div>

        <div className="phone-float relative mx-auto w-full max-w-[21rem] md:max-w-[24rem]">
          <div className="relative aspect-[9/19.5] rounded-[3.2rem] border border-white/20 bg-[linear-gradient(160deg,#3c4047_0%,#1e242d_38%,#0f1217_100%)] p-[7px] shadow-[0_30px_80px_rgba(2,7,10,0.6)]">
            <div className="relative h-full overflow-hidden rounded-[2.8rem] border border-white/15 bg-[linear-gradient(170deg,#181d22_0%,#090b0f_100%)] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-12px_30px_rgba(0,0,0,0.45)]">
              <div className="absolute -left-[1px] top-24 h-11 w-[2px] rounded-full bg-white/20" />
              <div className="absolute -right-[1px] top-28 h-16 w-[2px] rounded-full bg-white/20" />
              <div className="absolute -right-[1px] top-48 h-11 w-[2px] rounded-full bg-white/20" />

              <div className="absolute left-1/2 top-2.5 z-20 h-7 w-32 -translate-x-1/2 rounded-full border border-white/10 bg-black/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_8px_18px_rgba(0,0,0,0.5)]" />

              <div className="relative flex h-full flex-col rounded-[2.25rem] border border-[rgba(153,236,255,0.14)] bg-[radial-gradient(circle_at_20%_12%,rgba(153,236,255,0.18),transparent_34%),linear-gradient(180deg,#101318_0%,#0a0d12_100%)] p-4 pt-12">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)] shadow-[0_0_10px_rgba(118,240,226,0.85)]" />
                    <span className="text-[10px] font-semibold tracking-[0.08em] text-[var(--color-text)]">
                      sensoAI
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]/90" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                  </div>
                </div>

                <div className="mt-3 flex-1 rounded-2xl border border-white/10 bg-black/20 p-2">
                  <div className="relative h-full overflow-hidden rounded-[0.95rem] border border-white/10">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(153,236,255,0.4),transparent_45%),radial-gradient(circle_at_76%_18%,rgba(118,240,226,0.26),transparent_35%),linear-gradient(145deg,#102435_0%,#1c2a38_45%,#0f131b_100%)]" />
                    <div className="absolute -left-8 top-6 h-24 w-24 rounded-full bg-[rgba(118,240,226,0.26)] blur-2xl" />
                    <div className="absolute -right-10 bottom-12 h-28 w-28 rounded-full bg-[rgba(153,236,255,0.22)] blur-2xl" />
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-white/15 bg-black/30 px-3 py-2 backdrop-blur">
                      <span className="text-[10px] font-medium text-[var(--color-muted)]">
                        {t.previewLabel}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[var(--color-accent)] shadow-[0_0_14px_rgba(118,240,226,0.9)]" />
                    </div>
                  </div>
                </div>

                <div className="mt-3 rounded-2xl border border-white/10 bg-black/25 p-3">
                  <input
                    aria-label={t.promptInputAria}
                    readOnly
                    placeholder={t.promptPlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[11px] text-[var(--color-text)] placeholder:text-[var(--color-muted)]/80 focus:outline-none"
                  />
                  <div className="mt-2.5 flex items-center gap-1.5">
                    {t.stylePills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium text-[var(--color-muted)]"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="mt-2.5 w-full rounded-xl border border-[rgba(153,236,255,0.45)] bg-[linear-gradient(120deg,rgba(118,240,226,0.28),rgba(153,236,255,0.16))] px-3 py-2 text-xs font-semibold tracking-[0.08em] text-[var(--color-text)] shadow-[0_10px_30px_rgba(79,200,190,0.24)]"
                  >
                    {t.generateButton}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
