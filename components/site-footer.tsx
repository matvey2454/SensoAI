import Image from "next/image";
import type { TranslationDictionary } from "@/data/translations";

type SiteFooterProps = {
  t: TranslationDictionary["footer"];
};

export function SiteFooter({ t }: SiteFooterProps) {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src="/sensoai-logo.svg"
              alt="sensoAI logo"
              width={34}
              height={34}
              className="rounded-xl"
            />
            <span className="text-[15px] font-semibold tracking-[0.01em] text-[var(--color-text)]">
              sensoAI
            </span>
          </div>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            {t.tagline}
          </p>
        </div>
        <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-muted)]/80">
          © {new Date().getFullYear()} sensoAI
        </p>
      </div>
    </footer>
  );
}
