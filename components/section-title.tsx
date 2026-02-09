type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  titleId?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "left",
  titleId
}: SectionTitleProps) {
  const alignment = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className="text-3xl font-semibold leading-tight text-[var(--color-text)] md:text-4xl"
      >
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
        {description}
      </p>
    </div>
  );
}
