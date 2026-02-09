import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import type { TranslationDictionary } from "@/data/translations";

type ProductCreateGridProps = {
  t: TranslationDictionary["create"];
};

export function ProductCreateGrid({ t }: ProductCreateGridProps) {
  return (
    <section className="section-shell pb-20 md:pb-24" aria-labelledby="create-heading">
      <Reveal>
        <SectionTitle
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          titleId="create-heading"
        />
      </Reveal>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {t.cards.map((card) => (
          <Reveal key={card.title}>
            <article className="surface-card glow-hover h-full rounded-3xl p-6 md:p-7">
              <h3 className="text-xl font-semibold text-[var(--color-text)]">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                {card.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
