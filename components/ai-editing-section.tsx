import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import type { TranslationDictionary } from "@/data/translations";

type AiEditingSectionProps = {
  t: TranslationDictionary["editing"];
};

export function AiEditingSection({ t }: AiEditingSectionProps) {
  return (
    <section className="section-shell pb-20 md:pb-24" aria-labelledby="editing-heading">
      <Reveal>
        <div className="surface-card rounded-[2rem] p-7 md:p-10">
          <SectionTitle
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
            titleId="editing-heading"
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {t.features.map((feature) => (
              <div key={feature.title} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                <h3 className="text-lg font-medium text-[var(--color-text)]">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
