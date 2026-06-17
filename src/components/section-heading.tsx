type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  tone?: "default" | "light";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";
  const headingColor =
    tone === "light" ? "text-white" : "text-[var(--brand-blue)]";
  const bodyColor = tone === "light" ? "text-slate-300" : "text-slate-600";
  const eyebrowColor =
    tone === "light" ? "text-[var(--brand-gold)]" : "text-[var(--sky-blue)]";

  return (
    <div className={alignment}>
      <p
        className={`mb-3 text-sm font-semibold uppercase tracking-[0.28em] ${eyebrowColor}`}
      >
        {eyebrow}
      </p>
      <h2 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${headingColor}`}>
        {title}
      </h2>
      <p className={`mt-4 text-base leading-8 sm:text-lg ${bodyColor}`}>
        {description}
      </p>
    </div>
  );
}
