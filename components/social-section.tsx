import { Reveal } from "@/components/reveal";
import { SOCIAL_URLS } from "@/data/site-config";
import type { TranslationDictionary } from "@/data/translations";
import type { ReactNode } from "react";

type SocialLink = {
  name: string;
  href: string;
  label: string;
  icon: ReactNode;
};

const iconClass = "h-[18px] w-[18px] fill-current";

const links: SocialLink[] = [
  {
    name: "Instagram",
    href: SOCIAL_URLS.instagram,
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.7a4.05 4.05 0 0 0-4.05 4.05v8.5a4.05 4.05 0 0 0 4.05 4.05h8.5a4.05 4.05 0 0 0 4.05-4.05v-8.5a4.05 4.05 0 0 0-4.05-4.05h-8.5Zm4.25 2.8a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 1.7a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Zm5.8-.9a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 0 1 2.6 0Z" />
      </svg>
    )
  },
  {
    name: "TikTok",
    href: SOCIAL_URLS.tiktok,
    label: "TikTok",
    icon: (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path d="M13.4 2h2.6c.2 1.6 1.2 3.1 2.8 3.8.9.4 1.9.5 2.9.5v2.7c-1.3 0-2.6-.3-3.8-.8-.7-.3-1.3-.7-1.9-1.2v7.6a6.1 6.1 0 1 1-5.2-6c.6-.1 1.1-.1 1.7 0v2.8a3.4 3.4 0 1 0 1 2.4V2Z" />
      </svg>
    )
  },
  {
    name: "YouTube",
    href: SOCIAL_URLS.youtube,
    label: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path d="M23 8.3a3.2 3.2 0 0 0-2.2-2.3C18.8 5.4 12 5.4 12 5.4s-6.8 0-8.8.6A3.2 3.2 0 0 0 1 8.3 34.7 34.7 0 0 0 .5 12c0 1.3.2 2.6.5 3.7a3.2 3.2 0 0 0 2.2 2.3c2 .6 8.8.6 8.8.6s6.8 0 8.8-.6a3.2 3.2 0 0 0 2.2-2.3c.3-1.1.5-2.4.5-3.7 0-1.3-.2-2.6-.5-3.7ZM9.8 15.4V8.6L15.7 12l-5.9 3.4Z" />
      </svg>
    )
  },
  {
    name: "X",
    href: SOCIAL_URLS.x,
    label: "X",
    icon: (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path d="M18.6 2H22l-7.4 8.4L23.4 22h-6.9l-5.4-7.1L4.8 22H1.4l8-9.1L.9 2h7l4.9 6.5L18.6 2Zm-1.2 18h1.9L6.8 3.9H4.8L17.4 20Z" />
      </svg>
    )
  },
  {
    name: "LinkedIn",
    href: SOCIAL_URLS.linkedin,
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" className={iconClass} aria-hidden="true">
        <path d="M4.7 3.5a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM3 8.7h3.4V21H3V8.7Zm5.4 0h3.2v1.7h.1c.4-.9 1.5-2 3.4-2 3.6 0 4.3 2.3 4.3 5.4V21h-3.4v-6.3c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H8.4V8.7Z" />
      </svg>
    )
  }
];

type SocialSectionProps = {
  t: TranslationDictionary["social"];
};

export function SocialSection({ t }: SocialSectionProps) {
  return (
    <section className="section-shell pb-16" aria-label={t.sectionAriaLabel}>
      <Reveal>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {links.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={item.label}
              className="glow-hover inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[var(--color-muted)] transition-colors duration-200 hover:text-[var(--color-accent)]"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
