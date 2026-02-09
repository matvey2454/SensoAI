import Image from "next/image";
import Link from "next/link";
import type { Locale, TranslationDictionary } from "@/data/translations";

type SiteHeaderProps = {
  locale: Locale;
  t: TranslationDictionary["header"];
};

export function SiteHeader({ locale, t }: SiteHeaderProps) {
  const navItems = [
    { href: "#gallery", label: t.navGallery },
    { href: "#video", label: t.navVideo },
    { href: "#download", label: t.navDownload }
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-[rgba(8,10,11,0.72)] backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between">
        <Link href={`/${locale}`} aria-label={t.homeAriaLabel} className="flex items-center gap-2.5">
          <Image
            src="/sensoai-logo.svg"
            alt="sensoAI logo"
            width={34}
            height={34}
            className="rounded-xl"
            priority
          />
          <span className="text-[15px] font-semibold tracking-[0.01em] text-[var(--color-text)]">
            sensoAI
          </span>
        </Link>

        <div className="flex items-center gap-4 md:gap-7">
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-4 text-sm md:gap-7">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[var(--color-muted)] transition-colors duration-200 hover:text-[var(--color-text)]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            aria-label={t.languageSwitcherAriaLabel}
            className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.03] px-2 py-1 text-[11px] font-semibold tracking-[0.08em]"
          >
            <Link
              href="/ru"
              className={`px-1.5 transition-colors ${
                locale === "ru" ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"
              }`}
            >
              RU
            </Link>
            <span className="text-white/25">|</span>
            <Link
              href="/pl"
              className={`px-1.5 transition-colors ${
                locale === "pl" ? "text-[var(--color-accent)]" : "text-[var(--color-muted)]"
              }`}
            >
              PL
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
