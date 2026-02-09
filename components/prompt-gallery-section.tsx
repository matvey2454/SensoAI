"use client";

import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import { prompts } from "@/data/prompts";
import type { TranslationDictionary } from "@/data/translations";
import { useState } from "react";

type PromptGallerySectionProps = {
  t: TranslationDictionary["promptGallery"];
};

export function PromptGallerySection({ t }: PromptGallerySectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function copyToClipboard(text: string): Promise<boolean> {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Continue to legacy fallback.
      }
    }

    try {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "true");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      const didCopy = document.execCommand("copy");
      document.body.removeChild(helper);
      return didCopy;
    } catch {
      return false;
    }
  }

  async function onCopy(promptValue: string, promptId: string) {
    const didCopy = await copyToClipboard(promptValue);
    if (didCopy) {
      setCopiedId(promptId);
      window.setTimeout(() => setCopiedId(null), 1600);
    } else {
      setCopiedId(null);
    }
  }

  return (
    <section id="gallery" className="section-shell pb-20 md:pb-24" aria-labelledby="prompt-heading">
      <Reveal>
        <SectionTitle
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          titleId="prompt-heading"
        />
      </Reveal>

      <div className="prompt-grid mt-10">
        {prompts.map((item) => (
          <Reveal key={item.id}>
            <article className="surface-card glow-hover h-full rounded-3xl p-5 md:p-6">
              <h3 className="text-lg font-semibold text-[var(--color-text)]">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">
                {item.description}
              </p>
              <button
                type="button"
                onClick={() => onCopy(item.prompt, item.id)}
                className="mt-5 rounded-full border border-[rgba(153,236,255,0.3)] bg-black/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-soft)] transition-colors duration-200 hover:bg-black/40"
              >
                {copiedId === item.id ? t.copied : t.copyPrompt}
              </button>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
