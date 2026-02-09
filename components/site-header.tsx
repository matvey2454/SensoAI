"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale, TranslationDictionary } from "@/data/translations";

type SiteHeaderProps = {
  locale: Locale;
  t: TranslationDictionary["header"];
};

function resolveLocale(pathname: string): Locale {
  if (pathname === "/pl" || pathname.startsWith("/pl/")) {
    return "pl";
  }
  if (pathname === "/ru" || pathname.startsWith("/ru/")) {
    return "ru";
  }
  return "en";
}

function stripLocalePrefix(pathname: string): string {
  if (pathname === "/pl") {
    return "/";
  }
  if (pathname.startsWith("/pl/")) {
    return pathname.slice(3);
  }
  if (pathname === "/ru") {
    return "/";
  }
  if (pathname.startsWith("/ru/")) {
    return pathname.slice(3);
  }
  return pathname || "/";
}

function withLocalePrefix(target: Locale, barePath: string): string {
  const normalized = barePath || "/";
  if (target === "en") {
    return normalized;
  }
  return normalized === "/" ? `/${target}` : `/${target}${normalized}`;
}

export function SiteHeader({ locale, t }: SiteHeaderProps) {
  const pathname = usePathname();
  const [urlSuffix, setUrlSuffix] = useState("");

  useEffect(() => {
    setUrlSuffix(`${window.location.search}${window.location.hash}`);
  }, [pathname]);

  const navItems = [
    { href: "#gallery", label: t.navGallery },
    { href: "#video", label: t.navVideo },
    { href: "#download", label: t.navDownload }
  ];

  const effectiveLocale = resolveLocale(pathname);
  const barePath = stripLocalePrefix(pathname);

  const makeLocaleHref = (target: Locale) => {
    const localizedPath = withLocalePrefix(target, barePath);
    return `${localizedPath}${urlSuffix}`;
  };

  const homeHref = locale === "en" ? "/" : `/${locale}`;

  return (
    <header className="sticky top-0 z-30 border-b border-white/5 bg-[rgba(8,10,11,0.72)] backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between">
        <Link href={homeHref} aria-label={t.homeAriaLabel} className="flex items-center gap-2.5">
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
            {(["en", "pl", "ru"] as const).map((code, index) => (
              <span key={code} className="inline-flex items-center">
                {index > 0 ? <span className="text-white/25">|</span> : null}
                <Link
                  href={makeLocaleHref(code)}
                  className={`px-1.5 transition-colors ${
                    effectiveLocale === code
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-muted)]"
                  }`}
                >
                  {code.toUpperCase()}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
